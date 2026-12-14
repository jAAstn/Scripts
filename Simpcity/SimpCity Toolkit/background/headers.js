// =============================================================================
// Header-Engine – DNR-Dauerregeln + transiente Session-Regeln
// =============================================================================

import {
  DYNAMIC_RULE_BASE,
  SESSION_RULE_BASE,
  buildDynamicRules,
  buildSessionRule,
  findHeaderRule,
  resolveHeaderPlan,
} from "../shared/rules.js";
import { getSettings } from "./settings.js";
import { PENDING_RULES_KEY, pruneDownloadRules } from "./pending.js";

const DYNAMIC_SPAN = 1000;
const SESSION_SPAN = 1000;
const SESSION_EXPIRY_KEY = "sessionRuleExpiry";
const SESSION_RULE_TTL = 90_000;
let nextSessionId = SESSION_RULE_BASE;

async function readExpiry() {
  try {
    const data = await chrome.storage.session.get(SESSION_EXPIRY_KEY);
    return data?.[SESSION_EXPIRY_KEY] || {};
  } catch (error) {
    return {};
  }
}

async function writeExpiry(map) {
  try {
    await chrome.storage.session.set({ [SESSION_EXPIRY_KEY]: map });
  } catch (error) {
    /* storage.session fehlt – der TTL-Timer im Service Worker bleibt */
  }
}

export function sessionRuleRange() {
  return { from: SESSION_RULE_BASE, to: SESSION_RULE_BASE + SESSION_SPAN };
}

/**
 * Baut alle dauerhaften Header-Regeln neu auf. Wird beim Start, nach
 * Einstellungsänderungen und nach der Installation aufgerufen.
 */
export async function rebuildDynamicRules(settingsArg) {
  const settings = settingsArg || (await getSettings());
  const rules = buildDynamicRules(settings.headers, { baseId: DYNAMIC_RULE_BASE });
  if (rules.length > DYNAMIC_SPAN) {
    throw new Error(`Zu viele Header-Regeln (${rules.length} > ${DYNAMIC_SPAN}).`);
  }
  const existing = await chrome.declarativeNetRequest.getDynamicRules();
  const removeRuleIds = existing
    .filter((rule) => rule.id >= DYNAMIC_RULE_BASE && rule.id < DYNAMIC_RULE_BASE + DYNAMIC_SPAN)
    .map((rule) => rule.id);

  await chrome.declarativeNetRequest.updateDynamicRules({ removeRuleIds, addRules: rules });
  return { count: rules.length, ids: rules.map((rule) => rule.id) };
}

/** Räumt Session-Regeln aus früheren Service-Worker-Läufen auf. */
export async function clearSessionRules() {
  const existing = await chrome.declarativeNetRequest.getSessionRules();
  const ids = existing
    .filter((rule) => rule.id >= SESSION_RULE_BASE && rule.id < SESSION_RULE_BASE + SESSION_SPAN)
    .map((rule) => rule.id);
  if (ids.length) {
    await chrome.declarativeNetRequest.updateSessionRules({ removeRuleIds: ids });
  }
  await writeExpiry({});
  // Ohne Session-Regeln sind auch die Download-Zuordnungen wertlos.
  try {
    await chrome.storage.session.set({ [PENDING_RULES_KEY]: {} });
  } catch (error) {
    /* storage.session fehlt */
  }
  nextSessionId = SESSION_RULE_BASE;
  return ids.length;
}

/**
 * Entfernt Session-Regeln, deren Ablaufzeit vorbei ist. Wird beim Start des
 * Service Workers aufgerufen – ein beendeter Worker nimmt seinen Timer mit.
 */
export async function sweepSessionRules() {
  try {
    const expiry = await readExpiry();
    const rules = await chrome.declarativeNetRequest.getSessionRules();
    const now = Date.now();
    const ids = rules
      .filter((rule) => rule.id >= SESSION_RULE_BASE && rule.id < SESSION_RULE_BASE + SESSION_SPAN)
      .map((rule) => rule.id);
    // Nur Regeln mit abgelaufenem Eintrag entfernen. Regeln ohne Eintrag können
    // gerade erst installiert worden sein (Sweep läuft beim SW-Start parallel).
    // Ablauf-Einträge ohne zugehörige Regel (z. B. Absturz vor dem Add) weg.
    const known = new Set(ids);
    let expiryChanged = false;
    for (const key of Object.keys(expiry)) {
      if (!known.has(Number(key))) {
        delete expiry[key];
        expiryChanged = true;
      }
    }

    const stale = ids.filter((id) => expiry[id] && expiry[id] <= now);
    if (!stale.length) {
      if (expiryChanged) await writeExpiry(expiry);
      return [];
    }
    await chrome.declarativeNetRequest.updateSessionRules({ removeRuleIds: stale });
    for (const id of stale) delete expiry[id];
    await writeExpiry(expiry);
    // Zuordnungen gelöschter Regeln dürfen keine spätere Download-ID treffen.
    try {
      const data = await chrome.storage.session.get(PENDING_RULES_KEY);
      const stored = data?.[PENDING_RULES_KEY] || {};
      const pruned = pruneDownloadRules(stale, stored);
      if (Object.keys(pruned).length !== Object.keys(stored).length) {
        await chrome.storage.session.set({ [PENDING_RULES_KEY]: pruned });
      }
    } catch (error) {
      /* storage.session fehlt */
    }
    return stale;
  } catch (error) {
    return [];
  }
}

async function allocateSessionId() {
  for (let attempt = 0; attempt < SESSION_SPAN; attempt += 1) {
    const id = nextSessionId;
    nextSessionId = SESSION_RULE_BASE + ((nextSessionId - SESSION_RULE_BASE + 1) % SESSION_SPAN);
    const existing = await chrome.declarativeNetRequest.getSessionRules();
    if (!existing.some((rule) => rule.id === id)) return id;
  }
  throw new Error("Keine freie Session-Regel-ID.");
}

/**
 * Installiert die Session-Regel für genau eine URL.
 * @returns {Promise<number>} Regel-ID
 */
export async function installSessionRule({ url, plan, filename, tabId, attachment = true, resourceTypes }) {
  const id = await allocateSessionId();
  const rule = buildSessionRule({ id, url, plan, filename, tabId, attachment, resourceTypes });
  // Ablauf zuerst schreiben: Stirbt der Worker zwischen den Schritten, bleibt
  // keine Regel ohne Ablauf-Eintrag zurück.
  const expiry = await readExpiry();
  expiry[id] = Date.now() + SESSION_RULE_TTL;
  await writeExpiry(expiry);
  try {
    await chrome.declarativeNetRequest.updateSessionRules({ addRules: [rule] });
  } catch (error) {
    delete expiry[id];
    await writeExpiry(expiry);
    throw error;
  }
  return id;
}

export async function removeSessionRule(id) {
  if (!Number.isInteger(id)) return;
  try {
    await chrome.declarativeNetRequest.updateSessionRules({ removeRuleIds: [id] });
  } catch (error) {
    // Regel war schon weg (Browser-Neustart) – kein Grund für Lärm.
  }
  const expiry = await readExpiry();
  if (expiry[id]) {
    delete expiry[id];
    await writeExpiry(expiry);
  }
}

/** Ermittelt Header-Regel und konkrete Aktionen für eine URL. */
export async function planHeaders({ url, pageUrl = "", settings: settingsArg } = {}) {
  const settings = settingsArg || (await getSettings());
  const rule = findHeaderRule(settings.headers, { url });
  const plan = resolveHeaderPlan(rule, { pageUrl });
  return { rule, plan };
}

/** Prüft die DNR-Unterstützung, ohne zu werfen. */
export async function dnrAvailable() {
  try {
    return Boolean(chrome.declarativeNetRequest?.updateDynamicRules);
  } catch (error) {
    return false;
  }
}

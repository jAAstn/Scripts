// =============================================================================
// SimpCity Toolkit – Service Worker
// =============================================================================

import { findSiteRule, normalizeSettings, validateSettings } from "../shared/rules.js";
import {
  ensureSettings,
  getSettings,
  patchSettings,
  resetSettings,
  saveSettings,
} from "./settings.js";
import { clearSessionRules, rebuildDynamicRules, sweepSessionRules } from "./headers.js";
import { withPageHint } from "./pending.js";
import { probeSize } from "./media.js";
import { clearBestImageCache, resolveBestImage } from "./bestimage.js";
import { awaitPageDownload, handleDownload, pruneDownloadRuleMappings } from "./downloads.js";

// Beim Aufwachen sammeln, was ein beendeter Service Worker liegen ließ.
void sweepSessionRules().then((stale) => {
  if (stale?.length) pruneDownloadRuleMappings(stale);
});

// Listener werden synchron auf Modulebene registriert (MV3-Anforderung).
chrome.runtime.onInstalled.addListener(() => {
  void bootstrap("install");
});

chrome.runtime.onStartup.addListener(() => {
  void bootstrap("startup");
});

chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== "local" || !changes.settings) return;
  clearBestImageCache();
  const next = normalizeSettings(changes.settings.newValue);
  void rebuildDynamicRules(next).catch((error) => {
    console.warn("[Toolkit] DNR-Regeln konnten nicht neu gebaut werden:", error);
  });
});

async function bootstrap(reason) {
  try {
    await ensureSettings();
    const sessionCleared = await clearSessionRules();
    const dynamic = await rebuildDynamicRules();
    console.info(
      `[Toolkit] ${reason}: ${dynamic.count} Header-Regel(n) aktiv, ${sessionCleared} Session-Regel(n) aufgeräumt.`,
    );
  } catch (error) {
    console.error("[Toolkit] Start fehlgeschlagen:", error);
  }
}

async function siteConfig(url) {
  const settings = await getSettings();
  const site = findSiteRule(settings.sites, { url });
  return {
    ok: true,
    enabled: settings.enabled && Boolean(site),
    site: site || null,
    info: settings.info,
    download: settings.download,
    version: settings.version,
  };
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (!message || typeof message !== "object" || typeof message.type !== "string") {
    return false;
  }

  switch (message.type) {
    case "get-settings":
      getSettings()
        .then((settings) => sendResponse({ ok: true, settings }))
        .catch((error) => sendResponse({ ok: false, error: String(error?.message || error) }));
      return true;

    case "site-config":
      siteConfig(String(message.url || ""))
        .then(sendResponse)
        .catch((error) => sendResponse({ ok: false, error: String(error?.message || error) }));
      return true;

    case "probe":
      probeSize(String(message.url || ""), { pageUrl: String(message.pageUrl || "") })
        .then((size) => sendResponse({ ok: true, size }))
        .catch(() => sendResponse({ ok: true, size: 0 }));
      return true;

    case "best-image":
      (async () => {
        const settings = await getSettings();
        const best = await resolveBestImage({
          url: String(message.url || ""),
          sourceUrl: String(message.sourceUrl || ""),
          pageUrl: String(message.pageUrl || ""),
          settings,
        });
        return { ok: true, ...best };
      })()
        .then(sendResponse)
        .catch(() => sendResponse({ ok: false, url: String(message.url || ""), upgraded: false }));
      return true;

    case "download":
      handleDownload(message, sender)
        .then(sendResponse)
        .catch((error) => sendResponse({ ok: false, error: String(error?.message || error) }));
      return true;

    case "await-page":
      awaitPageDownload(message.token)
        .then((result) => sendResponse(withPageHint(result)))
        .catch(() => sendResponse(withPageHint({ ok: false, reason: "error" })));
      return true;

    case "save-settings":
      // Erst prüfen und DNR bauen, dann speichern: Ungültige Regeln dürfen die
      // gespeicherten Einstellungen nicht kaputt zurücklassen.
      (async () => {
        const next = normalizeSettings(message.settings);
        const { errors } = validateSettings(next);
        if (errors.length) return { ok: false, error: errors.join(" ") };
        try {
          await rebuildDynamicRules(next);
        } catch (error) {
          return { ok: false, error: `Header-Regeln ungültig: ${String(error?.message || error)}` };
        }
        const settings = await saveSettings(next);
        return { ok: true, settings };
      })()
        .then(sendResponse)
        .catch((error) => sendResponse({ ok: false, error: String(error?.message || error) }));
      return true;

    case "reset-settings":
      resetSettings()
        .then(async (settings) => {
          await rebuildDynamicRules(settings).catch(() => {});
          return { ok: true, settings };
        })
        .then(sendResponse)
        .catch((error) => sendResponse({ ok: false, error: String(error?.message || error) }));
      return true;

    case "set-enabled":
      patchSettings((settings) => {
        settings.enabled = Boolean(message.value);
      })
        .then((settings) => sendResponse({ ok: true, settings }))
        .catch((error) => sendResponse({ ok: false, error: String(error?.message || error) }));
      return true;

    case "set-site-flag":
      patchSettings((settings) => {
        const site = settings.sites.find(
          (entry) => entry.id === message.id || entry.pattern === message.pattern,
        );
        if (site && ["hover", "download"].includes(message.key)) {
          site[message.key] = Boolean(message.value);
        }
      })
        .then((settings) => sendResponse({ ok: true, settings }))
        .catch((error) => sendResponse({ ok: false, error: String(error?.message || error) }));
      return true;

    case "open-options":
      chrome.runtime.openOptionsPage();
      sendResponse({ ok: true });
      return false;

    default:
      return false;
  }
});

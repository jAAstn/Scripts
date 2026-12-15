// =============================================================================
// Settings – ein Objekt in chrome.storage.local, normalisiert beim Lesen.
// =============================================================================

import { DEFAULT_SETTINGS, normalizeSettings } from "../shared/rules.js";

export const SETTINGS_KEY = "settings";

let cache = null;
let loading = null;

/** @returns {Promise<object>} normalisierte Einstellungen */
export async function getSettings() {
  if (cache) return cache;
  if (!loading) {
    loading = chrome.storage.local
      .get(SETTINGS_KEY)
      .then((data) => {
        cache = normalizeSettings(data?.[SETTINGS_KEY] || DEFAULT_SETTINGS);
        loading = null;
        return cache;
      })
      .catch((error) => {
        loading = null;
        cache = normalizeSettings(DEFAULT_SETTINGS);
        console.warn("[Toolkit] Einstellungen unlesbar, Defaults aktiv:", error);
        return cache;
      });
  }
  return loading;
}

export async function saveSettings(raw) {
  const next = normalizeSettings(raw);
  cache = next;
  await chrome.storage.local.set({ [SETTINGS_KEY]: next });
  return next;
}

/** Ändert die Einstellungen über eine Mutator-Funktion. */
export async function patchSettings(mutator) {
  const current = await getSettings();
  const draft = structuredClone(current);
  mutator(draft);
  return saveSettings(draft);
}

export async function resetSettings() {
  return saveSettings(DEFAULT_SETTINGS);
}

/** Legt beim ersten Start Defaults an, ohne bestehende zu überschreiben. */
export async function ensureSettings() {
  const data = await chrome.storage.local.get(SETTINGS_KEY);
  if (!data?.[SETTINGS_KEY]) {
    await saveSettings(DEFAULT_SETTINGS);
  } else {
    cache = normalizeSettings(data[SETTINGS_KEY]);
  }
  return getSettings();
}

export function onSettingsChanged(callback) {
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "local" || !changes[SETTINGS_KEY]) return;
    cache = normalizeSettings(changes[SETTINGS_KEY].newValue || DEFAULT_SETTINGS);
    callback(cache);
  });
}

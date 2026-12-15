import { DEFAULT_SETTINGS, findSiteRule, normalizeSettings } from "../shared/rules.js";

const $ = (selector) => document.querySelector(selector);

const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
let settings = normalizeSettings(DEFAULT_SETTINGS);

const loaded = await chrome.runtime.sendMessage({ type: "get-settings" });
if (loaded?.ok && loaded.settings) settings = normalizeSettings(loaded.settings);

const url = tab?.url || "";
let site = null;
try {
  site = findSiteRule(settings.sites, { url });
} catch (error) {
  site = null;
}

function render() {
  $("#enabled").checked = settings.enabled;

  let host = "–";
  try {
    host = new URL(url).hostname;
  } catch (error) {
    host = url || "–";
  }
  $("#host").textContent = host;

  const usable = Boolean(site) && /^https?:/i.test(url);
  $("#hover").checked = Boolean(site?.hover);
  $("#hover").disabled = !usable;
  $("#download").checked = Boolean(site?.download);
  $("#download").disabled = !usable;

  $("#note").textContent = !usable
    ? "Auf dieser Seite ist kein Eingriff möglich."
    : site?.id === "default"
      ? "Gilt über die Standard-Regel."
      : `Regel: ${site.pattern}`;
}

$("#enabled").addEventListener("change", async (event) => {
  const result = await chrome.runtime.sendMessage({ type: "set-enabled", value: event.target.checked });
  if (result?.ok) {
    settings = normalizeSettings(result.settings);
    render();
  } else {
    event.target.checked = !event.target.checked;
  }
});

for (const key of ["hover", "download"]) {
  $(`#${key}`).addEventListener("change", async (event) => {
    if (!site) return;
    const result = await chrome.runtime.sendMessage({
      type: "set-site-flag",
      id: site.id,
      pattern: site.pattern,
      key,
      value: event.target.checked,
    });
    if (result?.ok) {
      settings = normalizeSettings(result.settings);
      site = findSiteRule(settings.sites, { url });
      render();
    } else {
      event.target.checked = !event.target.checked;
    }
  });
}

$("#options").addEventListener("click", () => {
  chrome.runtime.openOptionsPage();
  window.close();
});

render();

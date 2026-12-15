// =============================================================================
// Options – rendert die Einstellungen und sammelt sie beim Speichern ein
// =============================================================================

import {
  DEFAULT_SETTINGS,
  SIMPCITY_FOLDER,
  SIMPCITY_HEADER,
  SIMPCITY_SITE,
  needsPageMode,
  normalizeSettings,
  parseHeaderLines,
  resolveHeaderPlan,
  serializeHeaderLines,
  settingsFromLegacyConfig,
  validateSettings,
} from "../shared/rules.js";

const RESOURCE_SUBSET = ["main_frame", "sub_frame", "image", "media", "xmlhttprequest", "other"];
const $ = (selector, root = document) => root.querySelector(selector);

let settings = normalizeSettings(DEFAULT_SETTINGS);
let statusTimer = 0;

// --- DOM-Helfer --------------------------------------------------------------

function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value === undefined || value === null) continue;
    if (key === "class") node.className = value;
    else if (key === "text") node.textContent = value;
    else if (key.startsWith("on") && typeof value === "function") {
      node.addEventListener(key.slice(2), value);
    } else {
      node.setAttribute(key, value);
    }
  }
  for (const child of [].concat(children)) {
    if (child !== null && child !== undefined) node.append(child);
  }
  return node;
}

function field(label, control) {
  return el("label", { class: "field" }, [el("span", { text: label }), control]);
}

function textInput(value, name, type = "text") {
  const input = el("input", { type });
  input.value = value ?? "";
  input.dataset.field = name;
  return input;
}

function numberInput(value, name, min = 0, max = 200000) {
  const input = el("input", { type: "number", min, max, step: 1 });
  input.value = value ?? 0;
  input.dataset.field = name;
  return input;
}

function checkbox(checked, name, label) {
  const input = el("input", { type: "checkbox" });
  input.checked = Boolean(checked);
  input.dataset.field = name;
  return el("label", { class: "field checkbox" }, [input, el("span", { text: label })]);
}

function selectField(value, name, options) {
  const select = el("select");
  select.dataset.field = name;
  for (const [optionValue, label] of options) {
    select.append(el("option", { value: optionValue, text: label }));
  }
  select.value = value;
  return select;
}

function textarea(value, name, rows = 3) {
  const node = el("textarea", { rows });
  node.value = value ?? "";
  node.dataset.field = name;
  return node;
}

function splitList(text) {
  return String(text || "")
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);
}

function read(row, name) {
  return row.querySelector(`[data-field="${name}"]`)?.value ?? "";
}

function readBool(row, name) {
  return Boolean(row.querySelector(`[data-field="${name}"]`)?.checked);
}

// --- Rendern -----------------------------------------------------------------

function renderGeneral() {
  $("#enabled").checked = settings.enabled;
  $("#mode").value = settings.download.mode;
  $("#bestQuality").checked = settings.download.bestQuality;
  $("#resolveSource").checked = settings.download.resolveSource;
  $("#resolveSource").disabled = !settings.download.bestQuality;
  $("#conflict").value = settings.download.conflict;
  $("#skipExisting").checked = settings.download.skipExisting;
  $("#fileExtensions").value = settings.download.fileExtensions.join(", ");
  $("#maxBlobMB").value = settings.download.maxBlobMB;
  $("#maxWidth").value = settings.info.maxWidth;
  $("#maxHeight").value = settings.info.maxHeight;
  $("#font").value = settings.info.font;
  $("#opacity").value = settings.info.opacity;
  $("#anchor").value = settings.info.anchor;
  $("#showSize").checked = settings.info.showSize;
  $("#showType").checked = settings.info.showType;
}

function siteRow(site) {
  return el("div", { class: "row", "data-id": site.id }, [
    field("Muster", textInput(site.pattern, "pattern")),
    field("Match", selectField(site.match, "match", [["glob", "Glob"], ["regex", "Regex"]])),
    checkbox(site.hover, "hover", "Hover"),
    checkbox(site.download, "download", "1-Klick"),
    checkbox(site.ignoreThumbs, "ignoreThumbs", "Thumbs aus"),
    field("Min-Breite", numberInput(site.minWidth, "minWidth")),
    field("Min-Höhe", numberInput(site.minHeight, "minHeight")),
    field("Min-DL-Höhe", numberInput(site.minDownloadHeight, "minDownloadHeight")),
    field("Nur Elemente (CSS, Komma)", textInput(site.selectors.join(", "), "selectors")),
    field("Ausgenommen (CSS, Komma)", textInput(site.excludeSelectors.join(", "), "excludeSelectors")),
    checkbox(site.fileLinks, "fileLinks", "Datei-Links"),
    el("button", { type: "button", class: "danger small", onclick: () => removeEntry("sites", site.id) }, ["Entfernen"]),
  ]);
}

function folderRow(folder) {
  const typeText = Object.entries(folder.typeMap || {})
    .map(([ext, sub]) => `${ext} = ${sub}`)
    .join("\n");
  return el("div", { class: "row", "data-id": folder.id }, [
    field("Muster", textInput(folder.pattern, "pattern")),
    field("Zielordner", textInput(folder.folder, "folder")),
    checkbox(folder.byType, "byType", "Nach Typ"),
    field("Typ-Zuordnung", textarea(typeText, "typeMap")),
    field("Konflikt", selectField(folder.conflict, "conflict", [["overwrite", "Ersetzen"], ["uniquify", "Nummerieren"]])),
    checkbox(folder.skipIfExists, "skipIfExists", "Überspringen"),
    checkbox(folder.enabled, "enabled", "Aktiv"),
    el("button", { type: "button", class: "danger small", onclick: () => removeEntry("folders", folder.id) }, ["Entfernen"]),
  ]);
}

function headerRow(rule) {
  const plan = resolveHeaderPlan(rule, { pageUrl: "https://example.com/" });
  const badge = needsPageMode(plan) ? "Weg: Seite (DNR)" : "Weg: API";
  const types = el("div", { class: "types" }, RESOURCE_SUBSET.map((type) => {
    const input = el("input", { type: "checkbox", value: type, "data-type": type });
    input.checked = (rule.resourceTypes || []).includes(type);
    return el("label", { class: "chip" }, [input, el("span", { text: type })]);
  }));

  return el("div", { class: "row", "data-id": rule.id }, [
    field("Muster", textInput(rule.pattern, "pattern")),
    field("Referer", selectField(rule.referer.mode, "refererMode", [
      ["off", "Unverändert"],
      ["page", "Seite"],
      ["fixed", "Fest"],
      ["none", "Entfernen"],
    ])),
    field("Referer-Wert", textInput(rule.referer.value, "refererValue")),
    field("Header (Name: Wert)", textarea(serializeHeaderLines(rule.set), "set")),
    types,
    el("span", { class: "badge", text: badge }),
    checkbox(rule.enabled, "enabled", "Aktiv"),
    el("button", { type: "button", class: "danger small", onclick: () => removeEntry("headers", rule.id) }, ["Entfernen"]),
  ]);
}

function renderRows() {
  const sites = $("#site-rows");
  sites.textContent = "";
  for (const site of settings.sites) sites.append(siteRow(site));

  const folders = $("#folder-rows");
  folders.textContent = "";
  for (const folder of settings.folders) folders.append(folderRow(folder));

  const headers = $("#header-rows");
  headers.textContent = "";
  for (const rule of settings.headers) headers.append(headerRow(rule));
}

function render() {
  renderGeneral();
  renderRows();
}

// --- Einsammeln --------------------------------------------------------------

function collectSites() {
  return [...document.querySelectorAll("#site-rows .row")].map((row) => ({
    id: row.dataset.id,
    pattern: read(row, "pattern").trim(),
    match: read(row, "match"),
    hover: readBool(row, "hover"),
    download: readBool(row, "download"),
    ignoreThumbs: readBool(row, "ignoreThumbs"),
    minWidth: Number(read(row, "minWidth")),
    minHeight: Number(read(row, "minHeight")),
    minDownloadHeight: Number(read(row, "minDownloadHeight")),
    selectors: splitList(read(row, "selectors")),
    excludeSelectors: splitList(read(row, "excludeSelectors")),
    fileLinks: readBool(row, "fileLinks"),
  }));
}

function collectFolders() {
  return [...document.querySelectorAll("#folder-rows .row")].map((row) => {
    const typeMap = {};
    for (const line of read(row, "typeMap").split(/\r?\n/)) {
      const match = line.match(/^\s*(\.[a-z0-9]+)\s*=\s*(.+?)\s*$/i);
      if (match) typeMap[match[1].toLowerCase()] = match[2];
    }
    return {
      id: row.dataset.id,
      enabled: readBool(row, "enabled"),
      pattern: read(row, "pattern").trim(),
      folder: read(row, "folder"),
      byType: readBool(row, "byType"),
      typeMap,
      conflict: read(row, "conflict"),
      skipIfExists: readBool(row, "skipIfExists"),
    };
  });
}

function collectHeaders() {
  return [...document.querySelectorAll("#header-rows .row")].map((row) => ({
    id: row.dataset.id,
    enabled: readBool(row, "enabled"),
    pattern: read(row, "pattern").trim(),
    referer: { mode: read(row, "refererMode"), value: read(row, "refererValue") },
    set: parseHeaderLines(read(row, "set")),
    resourceTypes: [...row.querySelectorAll("[data-type]:checked")].map((input) => input.value),
  }));
}

function collect() {
  return {
    ...settings,
    enabled: $("#enabled").checked,
    info: {
      maxWidth: Number($("#maxWidth").value),
      maxHeight: Number($("#maxHeight").value),
      font: Number($("#font").value),
      opacity: Number($("#opacity").value),
      showSize: $("#showSize").checked,
      showType: $("#showType").checked,
      anchor: $("#anchor").value,
    },
    download: {
      ...settings.download,
      mode: $("#mode").value,
      bestQuality: $("#bestQuality").checked,
      resolveSource: $("#resolveSource").checked,
      conflict: $("#conflict").value,
      skipExisting: $("#skipExisting").checked,
      fileExtensions: splitList($("#fileExtensions").value)
        .map((ext) => ext.replace(/^\./, "").toLowerCase())
        .filter(Boolean),
      maxBlobMB: Number($("#maxBlobMB").value),
    },
    sites: collectSites(),
    folders: collectFolders(),
    headers: collectHeaders(),
  };
}

function syncFromDom() {
  settings = normalizeSettings(collect());
}

// --- Aktionen ----------------------------------------------------------------

function setStatus(message, kind = "info") {
  const status = $("#status");
  status.textContent = message;
  status.dataset.kind = kind;
  clearTimeout(statusTimer);
  statusTimer = setTimeout(() => {
    status.textContent = "";
    status.dataset.kind = "";
  }, 8000);
}

function newId(prefix) {
  return `${prefix}-${(crypto.randomUUID?.() || String(Date.now())).slice(0, 8)}`;
}

function removeEntry(kind, id) {
  syncFromDom();
  settings[kind] = settings[kind].filter((entry) => entry.id !== id);
  renderRows();
  setStatus("Entfernt – noch speichern.", "warn");
}

async function save() {
  const next = normalizeSettings(collect());
  const { errors, warnings } = validateSettings(next);
  if (errors.length) {
    setStatus(errors.join(" • "), "error");
    return;
  }

  if (next.download.mode === "blob") {
    const granted = await chrome.permissions.request({ permissions: ["offscreen"] }).catch(() => false);
    if (!granted) {
      setStatus("Der Blob-Modus braucht die optionale offscreen-Berechtigung.", "error");
      return;
    }
  }

  const result = await chrome.runtime.sendMessage({ type: "save-settings", settings: next });
  if (!result?.ok) {
    setStatus(result?.error || "Speichern fehlgeschlagen.", "error");
    return;
  }
  settings = result.settings;
  render();
  setStatus(warnings.length ? warnings.join(" • ") : "Gespeichert.", warnings.length ? "warn" : "ok");
}

async function load() {
  const result = await chrome.runtime.sendMessage({ type: "get-settings" });
  settings = normalizeSettings(result?.settings || DEFAULT_SETTINGS);
  render();
}

function exportJson() {
  const data = normalizeSettings(collect());
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "simpcity-toolkit-settings.json";
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  setStatus("Export gestartet.", "ok");
}

async function importJson(file) {
  try {
    const text = await file.text();
    const parsed = JSON.parse(text);
    const legacy = settingsFromLegacyConfig(parsed);
    if (legacy) {
      settings = legacy;
      render();
      setStatus("Image-Tools-Config importiert – bitte prüfen und speichern.", "warn");
      return;
    }
    if (!parsed || typeof parsed !== "object" || (!parsed.version && !Array.isArray(parsed.sites))) {
      setStatus("Unbekanntes Format – Export dieser Erweiterung oder Image-Tools-Config erwartet.", "error");
      return;
    }
    settings = normalizeSettings(parsed);
    render();
    setStatus("Importiert – bitte speichern.", "warn");
  } catch (error) {
    setStatus(`Import fehlgeschlagen: ${error.message}`, "error");
  }
}

function addPreset() {
  syncFromDom();
  let added = 0;
  if (!settings.sites.some((site) => site.id === SIMPCITY_SITE.id)) {
    settings.sites.unshift({ ...SIMPCITY_SITE });
    added += 1;
  }
  if (!settings.folders.some((folder) => folder.id === SIMPCITY_FOLDER.id)) {
    settings.folders.push({ ...SIMPCITY_FOLDER, typeMap: { ...SIMPCITY_FOLDER.typeMap } });
    added += 1;
  }
  if (!settings.headers.some((rule) => rule.id === SIMPCITY_HEADER.id)) {
    settings.headers.push({
      ...SIMPCITY_HEADER,
      referer: { ...SIMPCITY_HEADER.referer },
      resourceTypes: SIMPCITY_HEADER.resourceTypes.slice(),
    });
    added += 1;
  }
  render();
  setStatus(added ? `${added} SimpCity-Regel(n) ergänzt – noch speichern.` : "SimpCity-Regeln sind schon vorhanden.", added ? "warn" : "ok");
}

// --- Bindung -----------------------------------------------------------------

function bindTabs() {
  const buttons = [...document.querySelectorAll("#tabs button")];
  const activate = (tab) => {
    for (const button of buttons) button.classList.toggle("active", button.dataset.tab === tab);
    for (const section of document.querySelectorAll(".tab")) {
      section.hidden = section.id !== `tab-${tab}`;
    }
    localStorage.setItem("sct:tab", tab);
  };
  for (const button of buttons) {
    button.addEventListener("click", () => activate(button.dataset.tab));
  }
  activate(localStorage.getItem("sct:tab") || "general");
}

function bind() {
  bindTabs();

  $("#save").addEventListener("click", () => void save());

  $("#bestQuality").addEventListener("change", (event) => {
    $("#resolveSource").disabled = !event.target.checked;
  });

  $("#add-site").addEventListener("click", () => {
    syncFromDom();
    settings.sites.push({
      id: newId("site"),
      pattern: "example.com",
      match: "glob",
      hover: true,
      download: true,
      ignoreThumbs: true,
      minWidth: 200,
      minHeight: 200,
      minDownloadHeight: 1000,
      selectors: [],
      excludeSelectors: [],
      fileLinks: true,
    });
    renderRows();
    setStatus("Website ergänzt – noch speichern.", "warn");
  });

  $("#add-folder").addEventListener("click", () => {
    syncFromDom();
    settings.folders.push({
      id: newId("folder"),
      enabled: true,
      pattern: "example.com",
      folder: "Downloads",
      byType: false,
      typeMap: {},
      conflict: "overwrite",
      skipIfExists: false,
    });
    renderRows();
    setStatus("Ordner-Regel ergänzt – noch speichern.", "warn");
  });

  $("#add-header").addEventListener("click", () => {
    syncFromDom();
    settings.headers.push({
      id: newId("header"),
      enabled: true,
      pattern: "example.com",
      referer: { mode: "off", value: "" },
      set: [],
      resourceTypes: ["image", "media", "xmlhttprequest", "other"],
    });
    renderRows();
    setStatus("Header-Regel ergänzt – noch speichern.", "warn");
  });

  $("#export").addEventListener("click", exportJson);
  $("#import").addEventListener("change", (event) => {
    const file = event.target.files?.[0];
    if (file) void importJson(file);
  });
  $("#preset").addEventListener("click", addPreset);

  $("#reset").addEventListener("click", async () => {
    if (!confirm("Alle Einstellungen auf die Standardwerte zurücksetzen?")) return;
    const result = await chrome.runtime.sendMessage({ type: "reset-settings" });
    if (result?.ok) {
      settings = normalizeSettings(result.settings);
      render();
      setStatus("Zurückgesetzt.", "ok");
    }
  });
}

bind();
void load();

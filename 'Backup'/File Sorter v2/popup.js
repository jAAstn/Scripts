// =============================================================================
// Intelligenter Download Manager – Popup UI
// =============================================================================

const STORAGE_KEYS = ["enabled", "specialDomains", "heightThreshold", "heightFolderAbove", "heightFolderBelow", "heightRules"];

const VALID_HEIGHT_MODES = ["both", "above", "below"];

const $toggle = document.getElementById("toggle");
const $textarea = document.getElementById("domains");
const $saveBtn = document.getElementById("saveBtn");
const $hint = document.getElementById("validation-hint");
const $heightThreshold = document.getElementById("heightThreshold");
const $heightFolderAbove = document.getElementById("heightFolderAbove");
const $heightFolderBelow = document.getElementById("heightFolderBelow");
const $heightRules = document.getElementById("heightRules");

// === Initial State laden ===================================================

chrome.storage.sync.get(STORAGE_KEYS, (data) => {
  $toggle.checked = data.enabled !== false;
  $textarea.value = (data.specialDomains || []).join(", ");
  $heightThreshold.value = data.heightThreshold || 1000;
  $heightFolderAbove.value = data.heightFolderAbove || "large_images";
  $heightFolderBelow.value = data.heightFolderBelow || "small_images";
  // Rules: [{domain, mode}] → textarea
  const rules = data.heightRules || [];
  $heightRules.value = rules.map((r) => `${r.domain}:${r.mode}`).join("\n");
});

/**
 * Parst den Textarea-Inhalt in ein bereinigtes Array von Domain-Patterns.
 * Entfernt leere Einträge, trimmed, normalisiert auf Lowercase.
 * Hebt ungültige Muster hervor (z. B. leerer Stern "*").
 * @returns {{ domains: string[], invalid: string[] }}
 */
function parseDomainInput() {
  const raw = $textarea.value;
  const entries = raw
    .split(",")
    .map((d) => d.trim().toLowerCase())
    .filter(Boolean);

  const invalid = [];
  const domains = [];
  for (const entry of entries) {
    if (isLikelyInvalidPattern(entry)) {
      invalid.push(entry);
    } else {
      domains.push(entry);
    }
  }
  return { domains, invalid };
}

/**
 * Heuristik für offensichtlich kaputte Patterns:
 *  - Pattern beginnt oder endet mit `.` (z. B. ".reddit.com" oder "reddit..com")
 *  - Pattern ist nur ein Sonderzeichen ohne Bedeutung
 * @param {string} pattern
 * @returns {boolean}
 */
function isLikelyInvalidPattern(pattern) {
  if (pattern.startsWith(".") || pattern.endsWith(".") || pattern.includes("..")) {
    return true;
  }
  if (pattern.length < 3) return true;
  return false;
}

// === Live-Validierung ======================================================

$textarea.addEventListener("input", () => {
  const { invalid } = parseDomainInput();
  if (invalid.length > 0) {
    $textarea.classList.add("invalid");
    $hint.textContent = `${invalid.length} ungültige${invalid.length === 1 ? "s" : ""} Muster: ${invalid.join(", ")}`;
  } else {
    $textarea.classList.remove("invalid");
    $hint.textContent = "";
  }
});

// === Toggle-Handler =======================================================

/**
 * Bei Toggle-Änderung direkt an den Service Worker senden.
 * Bei Übertragungsfehlern den visuellen State zurücksetzen.
 */
const POPUP_DEBUG = false;
function popupLog(...args) {
  if (POPUP_DEBUG) console.log("[FileSorter:Popup]", ...args);
}

$toggle.addEventListener("change", () => {
  const desired = $toggle.checked;
  chrome.runtime.sendMessage({ action: "toggle", value: desired }, (res) => {
    if (chrome.runtime.lastError || !res || res.status !== "ok") {
      popupLog("Toggle fehlgeschlagen:", chrome.runtime.lastError || res);
      $toggle.checked = !desired; // Rollback
      showError("Status konnte nicht geändert werden.");
    }
  });
});

// === Height Rules Parser ==================================================

/**
 * Parst die Textarea-Zeilen in Height-Rules.
 * Format: "domain:mode" (z.B. "*.rule34.xxx:below")
 * @returns {{ rules: Array<{domain: string, mode: string}>, invalid: string[] }}
 */
function parseHeightRules() {
  const raw = $heightRules.value;
  const lines = raw.split("\n").map((l) => l.trim()).filter(Boolean);
  const rules = [];
  const invalid = [];

  for (const line of lines) {
    const colonIdx = line.lastIndexOf(":");
    if (colonIdx === -1) {
      invalid.push(line);
      continue;
    }
    const domain = line.substring(0, colonIdx).trim();
    const mode = line.substring(colonIdx + 1).trim().toLowerCase();
    if (!domain || !VALID_HEIGHT_MODES.includes(mode)) {
      invalid.push(line);
      continue;
    }
    rules.push({ domain, mode });
  }
  return { rules, invalid };
}

// === Save-Handler =========================================================

$saveBtn.addEventListener("click", () => {
  const { domains, invalid } = parseDomainInput();

  if (invalid.length > 0) {
    showError(`Bitte ${invalid.length} ungültige${invalid.length === 1 ? "s" : ""} Muster korrigieren.`);
    return;
  }

  // Validate height settings
  const threshold = parseInt($heightThreshold.value, 10);
  if (isNaN(threshold) || threshold < 1) {
    showError("Schwelle muss eine positive Zahl sein.");
    return;
  }

  const { rules, invalid: ruleInvalid } = parseHeightRules();
  if (ruleInvalid.length > 0) {
    showError(`Ungültige Height-Regeln: ${ruleInvalid.join(", ")}. Format: domain:mode`);
    return;
  }

  $saveBtn.disabled = true;
  const originalText = $saveBtn.textContent;
  $saveBtn.textContent = "Speichern…";

  // Save domains
  chrome.runtime.sendMessage({ action: "updateDomains", value: domains }, (res) => {
    if (chrome.runtime.lastError || !res || res.status !== "ok") {
      popupLog("Speichern fehlgeschlagen:", chrome.runtime.lastError || res);
      showError("Speichern fehlgeschlagen.");
      $saveBtn.textContent = originalText;
      $saveBtn.disabled = false;
      return;
    }

    // Save height settings
    chrome.runtime.sendMessage({
      action: "updateHeightSettings",
      heightThreshold: threshold,
      heightFolderAbove: $heightFolderAbove.value.trim() || "large_images",
      heightFolderBelow: $heightFolderBelow.value.trim() || "small_images",
      heightRules: rules,
    }, (res2) => {
      if (chrome.runtime.lastError || !res2 || res2.status !== "ok") {
        popupLog("Height-Settings fehlgeschlagen:", chrome.runtime.lastError || res2);
        showError("Speichern fehlgeschlagen.");
        $saveBtn.textContent = originalText;
        $saveBtn.disabled = false;
        return;
      }

      // Visuelle Bestätigung
      $saveBtn.textContent = "Gespeichert!";
      $saveBtn.classList.add("success");

      // Inhalt aus Storage re-rendern (defensive Normalisierung)
      chrome.storage.sync.get(STORAGE_KEYS, (data) => {
        $textarea.value = (data.specialDomains || []).join(", ");
        $heightThreshold.value = data.heightThreshold || 1000;
        $heightFolderAbove.value = data.heightFolderAbove || "large_images";
        $heightFolderBelow.value = data.heightFolderBelow || "small_images";
        const savedRules = data.heightRules || [];
        $heightRules.value = savedRules.map((r) => `${r.domain}:${r.mode}`).join("\n");

        setTimeout(() => {
          $saveBtn.textContent = originalText;
          $saveBtn.classList.remove("success");
          $saveBtn.disabled = false;
        }, 1500);
      });
    });
  });
});

// === UI Helpers ===========================================================

/**
 * Zeigt eine Fehlermeldung im Validierungshinweis-Bereich.
 * @param {string} message
 */
function showError(message) {
  $hint.textContent = message;
  $textarea.classList.add("invalid");
  setTimeout(() => {
    $hint.textContent = "";
    $textarea.classList.remove("invalid");
  }, 3500);
}

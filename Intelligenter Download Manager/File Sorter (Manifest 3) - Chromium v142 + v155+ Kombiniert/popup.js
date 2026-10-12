// =============================================================================
// Intelligenter Download Manager – Popup UI
// =============================================================================

const STORAGE_KEYS = ["enabled", "specialDomains", "ch142"];

const $toggle = document.getElementById("toggle");
const $toggle142 = document.getElementById("toggle142");
const $textarea = document.getElementById("domains");
const $saveBtn = document.getElementById("saveBtn");
const $hint = document.getElementById("validation-hint");

// === Initial State laden ===================================================

chrome.storage.sync.get(STORAGE_KEYS, (data) => {
  $toggle.checked = data.enabled !== false;
  $toggle142.checked = data.ch142 !== false;
  $textarea.value = (data.specialDomains || []).join(", ");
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

/**
 * Wechselt zwischen Chrome-142-Modus (an) und Chrome-155+-Modus (aus).
 * Bei Übertragungsfehlern den visuellen State zurücksetzen.
 */
$toggle142.addEventListener("change", () => {
  const desired = $toggle142.checked;
  chrome.runtime.sendMessage({ action: "toggleCh142", value: desired }, (res) => {
    if (chrome.runtime.lastError || !res || res.status !== "ok") {
      popupLog("Modus-Wechsel fehlgeschlagen:", chrome.runtime.lastError || res);
      $toggle142.checked = !desired; // Rollback
      showError("Modus konnte nicht geändert werden.");
    }
  });
});

// === Save-Handler =========================================================

$saveBtn.addEventListener("click", () => {
  const { domains, invalid } = parseDomainInput();

  if (invalid.length > 0) {
    showError(`Bitte ${invalid.length} ungültige${invalid.length === 1 ? "s" : ""} Muster korrigieren.`);
    return;
  }

  $saveBtn.disabled = true;
  const originalText = $saveBtn.textContent;
  $saveBtn.textContent = "Speichern…";

  chrome.runtime.sendMessage({ action: "updateDomains", value: domains }, (res) => {
    if (chrome.runtime.lastError || !res || res.status !== "ok") {
      popupLog("Speichern fehlgeschlagen:", chrome.runtime.lastError || res);
      showError("Speichern fehlgeschlagen.");
      $saveBtn.textContent = originalText;
      $saveBtn.disabled = false;
      return;
    }

    // Visuelle Bestätigung
    $saveBtn.textContent = "Gespeichert!";
    $saveBtn.classList.add("success");

    // Inhalt aus Storage re-rendern (defensive Normalisierung)
    chrome.storage.sync.get(["specialDomains"], (data) => {
      $textarea.value = (data.specialDomains || []).join(", ");

      setTimeout(() => {
        $saveBtn.textContent = originalText;
        $saveBtn.classList.remove("success");
        $saveBtn.disabled = false;
      }, 1500);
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

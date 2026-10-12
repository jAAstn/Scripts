# Changelog

## v4.56 (Robustness-Patch)

### Bugfixes
- **Extension Context Invalidated (Race Condition):** `load_prefs()` prüft `browser?.storage?.sync` vor dem Zugriff – fängt den Fall ab, in dem die Extension-Context-Invalidierung zwischen `is_extension_context_valid()` und `browser.storage.sync.get()` (native Boundary) auftritt. `add_ms()`.retryled bei ungültigem Context bis zu 5× (300 ms Delay) statt sofort aufzugeben. Catch-Block retryt bedingungslos (bis 50×), statt nur bei `is_extension_context_valid() === true` – verhindert, dass transient Invalidierung den Scroll-Balken dauerhaft verhindert.
- **Extension Context Invalidated:** Bei Extension-Reload oder -Update während eine Content-Script läuft, bleiben `removeListener`-Aufrufe in `add_ms()` und `remove_ms()` von einem `try`-Catch umgeben. Ein neuer `is_extension_context_valid()`-Check bricht die Initialisierung ab, wenn `browser.storage.sync` nicht erreichbar ist – verhindert 50 sinnlose Retry-Versuche.
- **Visibility-Recheck (#5):** Stale scroll bars after tab switches – `add_or_remove_ms()` führt nach `add_ms()` einen `check_dimensions(true)` aus, um Dimensionsänderungen zu erfassen, die während des Tab-Wechsels im Hintergrund geladen wurden.
- **Top-Frame Rechecks (#6):** `schedule_dimension_rechecks()` bricht in iFrames sofort ab – spart auf Werbe-Seiten mit dutzenden Iframes 6× Timeout pro Frame.
- **remove_ms-Asymmetrie (#7):** Primärer DOM-Entfernungspfad nutzt jetzt `document.scrollingElement` statt `document.documentElement`, passt damit zum Erzeugungspfad in `add_ms()` (Fallback: `document.documentElement`).

### Housekeeping
- **`.gitattributes` (#8):** `* text=auto eol=lf` normalisiert Zeilenenden – zukünftige Diffs sind frei von CRLF-Rauschen.
- **Version:** 4.55 → 4.56

---

## v4.55

*(Previous release – no changelog was maintained at this point.)*

# Changelog – Rule34Video Ultimate Optimizer

Alle signifikanten Änderungen an `Rule34Video - Ultimate Optimizer.js`.
Dateiname und `@version` in der Kopfzeile sind immer identisch.
Die Entwicklungslinie v4.25–v4.28 ist unter **v4.3** zusammengefasst.

---

## v4.5.3 (2026-12-15)

Optionale Review-Punkte 10–13 umgesetzt; die eigenen CSS-Regeln gewinnen jetzt gegen die Seiten-CSS.

### Behoben

- **Eigenes CSS gegen die Seiten-CSS abgesichert:** Das per `GM_addStyle` injizierte `<style>` wird nach dem Parsen ans Ende von `<head>` verschoben (also hinter `style.min.css`/`custom.css`); dadurch gewinnen gleich spezifische Regeln, und wichtige Layout-Regeln nutzen zusätzlich `!important` bzw. spezifischere Selektoren. Höher spezifische Seiten-Regeln (z. B. Footer-Spots, Channel-Header) bleiben erhalten. Die Seiten-CSS hatte zuletzt u. a. `.container`, `.aside.order`/`.filter`, `.spot_under`, `.popup.second`, `.rd .fs-pager`/`.fs-bar`, `.thumbs`, `.rd .popup.popup-view .video_container` und die Download-Buttons überschrieben (verschobenes Layout); außerdem ist die `body.page-my`-Sidebar-Regel jetzt vollständig auf `body.page-my` begrenzt. Der Original-Download-Button des Sheets (`[data-sheet="download"]`) bleibt jetzt trotz `.rd .video_tools.vp .vp-btn`-Regeln ausgeblendet; die gerenderten `.r34-dl-btn`-Buttons behalten Größe, Abstand und Hover-Farben.
- **Doppel-Tap-Sperre eingegrenzt:** Der `touchstart`-Listener wird nur noch auf Touch-Geräten registriert und greift nur im Player (`.kt-player`, `.fp-player`, `#kt_player`); Links, Buttons, Formularfelder und `.fp-controls` bleiben unberührt.
- **Login-Polling entschärft:** Statt `setInterval` alle 100 ms (50 Versuche) reagiert ein `MutationObserver` auf nachgeladene Login-Formulare; Start nach 200 ms, Abbruch sofort nach Login/Submit bzw. nach 8 s, zusätzlicher Logout-Link-Check. Der Start-Log (`console.log`) pro Seitenaufruf entfällt.
- **CSRF-Cache zurücksetzen:** `getPlaylistCsrfToken()` cached einen Fehler oder leeren Token nicht mehr dauerhaft. Bei HTTP-Fehler/ungültiger Antwort wird der Cache geleert, sodass der nächste Favoriten-Request den Token erneut anfordert.

### Geändert

- **Autopager-Totcode geklärt:** `initAutoPager()` wird in `init()` wieder aufgerufen (startet weiterhin nur bei `CONFIG.autopager.enabled === true`); verwaiste Kommentare zu nicht mehr existierenden Init-Funktionen entfernt.

---

## v4.5.2 (2026-12-15)

Performance-Überarbeitung: weniger DOM-Scans und weniger unnötige Arbeit pro Seitenänderung.

### Geändert

- **Kein doppeltes jQuery mehr:** Das ungenutzte `@require` für jQuery entfernt; das Skript greift weiterhin nur über `win.jQuery` auf die jQuery der Seite zu.
- **Zentraler Observer gebündelt:** Der MutationObserver startet nicht mehr pro Frame für jede DOM-Änderung. Nur noch relevante Elemente/Container (`.thumbs`, `.item.thumb`, `.vp-actions`, `.vp-sheet`, `.fp-volume`, `.fancybox-wrap`, `.rd-pop-auto`, `.video_tools`, `.fp-skip-indicator`) lösen einen Durchlauf aus; mehrere Änderungen werden nach ca. 150 ms in einem Durchlauf verarbeitet. Eigene Injektionen und reine Player-UI-Änderungen (z. B. `.fp-ui`) lösen nichts aus.
- **AJAX-Cleanup gebündelt:** `ajaxComplete` nutzt denselben gebündelten Durchlauf statt eigener 300-ms-Timer pro AJAX-Aufruf und überspringt Aufrufe bei ausgeblendetem Tab (`document.hidden`).
- **`cleanDOM()` eingegrenzt:** Sucht `header`-Elemente nur noch als direkte Kinder (`:scope > div > header`) in `.thumbs` und läuft nur noch, wenn sich in `.thumbs` etwas geändert hat (bzw. nach AJAX-Antworten).
- **`applyContentFilters()` verschlankt:** Führt nur die aktiven Filterprüfungen aus und schreibt `style.display` nur bei tatsächlicher Änderung. `isFutaCard` nutzt nur noch `.futa`.
- **Volume-0%-Klick:** Prüft zuerst, ob der Klick auf `.fp-mute` oder `.fp-volumeslider` war, bevor Player und Video gesucht werden.
- **`killSkipControls()` aufgeräumt:** Wirkungslose `.off('.skipControls')`-Aufrufe entfernt; `.fp-skip-indicator` wird nur noch entfernt, wenn vorhanden, und unabhängig von jQuery.
- **Download-Sheet:** Selector auf `.vp-sheet[data-sheet="download"] a` vereinfacht; `renderDownloadBar()` steigt früher aus, wenn Sheet-Buttons schon gerendert sind.
- **CSS früher injiziert:** Alle Styles werden per `GM_addStyle` top-level (`document-start`) in einem Aufruf gesetzt statt erst in `init()`; die Body-Klassen bleiben in `init()`. Autopager-CSS wird nur noch bei `CONFIG.autopager.enabled` eingefügt.

---

## v4.5.1 (2026-12-15)

Download-Buttons favorisieren das Video jetzt automatisch; Referenzstand der Seiten-JS aktualisiert.

### Hinzugefügt

- **Auto-Favorit beim Download:** Ein Klick auf einen gerenderten Download-Button (`.r34-dl-btn`) fügt das Video vor dem Download automatisch den Favoriten hinzu (`add_to_favourites`, `fav_type 0`, gleiches POST-/CSRF-Format wie die Seite). Bereits favorisierte Videos werden nicht erneut gesendet, ohne Login wird der Auto-Favorit übersprungen. Der Klick wird über einen frühen window-Capture-Listener abgefangen, damit er vor dem IDM-Handler ankommt, der den Klick mit `stopImmediatePropagation` beendet und den Download startet. Nach Erfolg schaltet die Favoriten-UI (`#add_fav_0`/`#delete_fav_0`) wie auf der Seite um. Abschaltbar über `CONFIG.download.favoriteOnDownload` (Standard: `true`).

### Geändert

- **Seiten-JS abgeglichen (`.Alle '.js' von rule34video.com`):** Stand gegen die Live-Seite geprüft. Start-, Video-, Kategorie-, Login-, Mitglieder- und Listen-Seiten laden jetzt die aufgeteilten Bundles `main.deps.min.js`, `kvs.min.js` und `footer-kvs.min.js` sowie `player/kt_player.js` (12.0.11); die Tag-Seite zusätzlich `tags_wiki.min.js` und `tagwiki_suggest.min.js`. Diese sechs Dateien wurden neu in den Ordner aufgenommen. Die bisherigen Dateien (`custom.min.js`, `assets.min.js`, `foryou.min.js`, `kt_seek.js`, `jquery.autocomplete.min.js`, `search-custom.min.js`, `main.min.js`, `member.min.js`, `footer-main.min.js`, `foryou_watch.min.js`) sind inhaltlich unverändert und bleiben erhalten.
- **Favoriten-Request zentralisiert:** `sendFavoriteChange()` extrahiert den POST-/CSRF-Request aus dem Popup-Favoriten-Fix, damit Popup-Toggle und Auto-Favorit denselben Code nutzen.

---

## v4.5 (2026-11-02)

Favoriten-Toggle funktioniert wieder im Fancybox-Popup (z.B. von `/for-you/` aus).

### Behoben

- **Favoriten-Buttons im Popup:** Klick auf Favourite/Unfavourite schloss bisher das Fancybox und hängte nur `#add_to_fav` bzw. `#delete` an die URL, ohne zu speichern. Grund: Die Seite bindet ihren Handler (`main.min.js`: `$(".btn-favourites li a").click(...)`) nur beim Seitenaufbau bzw. nur auf Playlist-Seiten (`custom.min.js`: `.rd-plp-vp .vp-fav a.button_fav`) — der per AJAX geladene Popup-Inhalt hat keinen Handler und folgt dem Anker. Neues Modul übernimmt den Klick nur, wenn die Seite ihn nicht selbst verarbeitet (`e.defaultPrevented`), verhindert die Anker-Navigation und schickt die Änderung selbst.
- **CSRF-Format:** Der Request läuft im gleichen Format wie der seit dem Seiten-Update gültige Weg (POST mit `csrf_token` im Body plus `X-Playlist-CSRF`-Header vom `/playlist_security.php`-Token), da reine GET-Aufrufe abgelehnt werden. Die UI (`#add_fav_*` / `#delete_fav_*`) wird nach Erfolg wie auf der Seite umgeschaltet.

---

## v4.4 (2026-10-27)

Download-Button-Modul auf „R34 Download Buttons + Volume Number“ v1.5 umgestellt — mit beibehaltener 1080p/720p-Beschränkung und Favourite-Platzierung.

### Hinzugefügt

- **Volume-Number:** Volume-Icon im Flowplayer wird durch eine Prozentzahl ersetzt (live via MutationObserver auf `.fp-volumelevel`), Klick bei 0% auf die Zahl oder linke Slider-Kante stellt 100% wieder her. `querySelectorAll` bedient Haupt- und Popup-Player. Abschaltbar über `CONFIG.player.volumeNumber`.
- **Sheet-Quellen-Tracking:** `{src: 'sheet'|'flash'}` — Buttons werden nur neu gebaut, wenn sie fehlen oder wenn die Sheet-Daten (mit MB-Größen) die Flashvars-Buttons ersetzen; ein `load`-Listener zieht spät eintreffende Daten nach.

### Geändert

- **Download-Buttons-Modul:** Integriert die neuere „R34 Download Buttons + Volume Number“ v1.5 statt der alten v1.4-Logik. Qualität-Filter von Blacklist (2160p/480p/360p) zu Whitelist `^(1080p|720p)$` geschärft; Flashvars-Fallback nur noch ab `readyState 'complete'` und hart auf url3/url2 (1080p/720p). Platzierung unverändert: `.vp-actions` direkt nach Favourite mit kompakten v1.4-Styles — kein separates `#r34-quick-dl-bar`. Wrapper `maybeRenderDownloadButtons()` entfallen (idempotes `renderDownloadBar()`).

---

## v4.3 (2026-10-27)

Konsolidierte Version der Optimierungen aus v4.25–v4.28: Performance, Popup-Verbesserungen, Key-Nav-Fix, Pfeil-Seek und 1080p+-URL-Filter.

### Hinzugefügt

- **Popup-Autoplay-Guard:** Der Autoplay-Schalter im Fancybox-Popup (`.rd-pop-auto`, `role="switch"`) wird erzwungen auf AUS gesetzt und Klicks darauf abgefangen, solange das Popup offen ist. Umschaltbar über `CONFIG.popup.forceAutoplayOff`.
- **Tastatur-Hinweis ausgeblendet:** Das tote „← → or J K" Banner (`.rd-pop-tip`) im Popup wird per CSS versteckt, da die Keys blockiert sind (`CONFIG.popup.hideKeyHint`). Esc zum Schließen funktioniert weiter.
- **Pfeil-Seek im Popup:** ← und → seeken weiterhin **±5 Sekunden** im Popup-Player (`CONFIG.popup.arrowSeekStep`), nur die Video-Navigation der Seite wird blockiert. J und K bleiben komplett tot.
- **Auto-HD-URL-Filter:** Listing-Seiten (Startseite, `/latest-updates/`, Tags, Kategorien, Models, Channels, Playlists, Suche) werden automatisch mit `?is_hd=2` (Full HD 1080p+, serverseitiger Quality-Filter) aufgerufen. `URLSearchParams` setzt `?`/`&` automatisch korrekt, vorhandene `is_hd`-Werte (z.B. 4K) werden respektiert, Endlosschleife-Schutz über `sessionStorage`. Abschaltbar über `CONFIG.filters.autoHdParam`.

### Behoben

- **Key-Nav-Block repariert:** ←/J/→/K luden im Popup weiterhin Previous/Next-Video. Der Block war zu spät registriert (document-end, Binding in `init()`, `document`-Capture) und verlor gegen den window-Capture-Handler der Seite. Jetzt: `@run-at document-start`, Binding top-level auf **window**-Capture (erster Knoten im Propagation-Pfad), toleranterer Offen-Check (Vorhandensein des `.fancybox-wrap` zählt).
- **Sandbox-Kompatibilität:** `flashvars` wird über `win` (unsafeWindow) gelesen statt `window` — im Tampermonkey-Sandbox-Kontext war `window.flashvars` nicht zuverlässig sichtbar (betroffen: Download-Buttons-Flashvars-Fallback).
- **Auto-Login Early-Exit:** Bei eingeloggtem Status (Logout-Link, `#logout`, `#rd-hd-acct`) wird nicht mehr 5 Sekunden sinnlos gepollt.

### Geändert

- **Performance:** Der zweite document-weite MutationObserver (Download-Buttons) ist entfernt. Der zentrale Observer läuft jetzt rAF-entzerrt (mehrere Mutationen → ein einziger Durchlauf) und ignoriert eigene injizierte Nodes (`.r34-dl-btn`, `.r34-autopager-status`, `.r34-spinner`).
- **Ad-Cleanup generalisiert:** `cleanDOM()` entfernt Werbe-Karten (Karten mit `header`-Element) jetzt in allen `.thumbs`-Containern, nicht mehr nur in `custom_list_videos_most_recent_videos_items`.

---

## v4.2 (2026-10-27)

### Behoben

- **Auto-Login-Endlosschleife:** `#login` ist kein Popup-Button mehr, sondern `<a href="/login/" data-fancybox="ajax">`. Der blinde Klick lud die Seite in circa ein-Sekunden-Intervallen neu. Neue Logik: vorhandenes Login-Formular direkt ausfüllen und absenden, Header-Link nur außerhalb `/login/` und nur einmal klicken.
- **Defekter Submit-Selector:** Das KVS-Login-Formular hat keinen `action`-URL mehr (AJAX-POST) und nutzt `<button type="submit">` statt `input[type=submit]` — der alte Selector fand nie einen Button, es wurde nie abgeschickt. Jetzt: Submit-Button über `closest('form')` mit Fallbacks `requestSubmit()`/`submit()`.

---

## v4.1 (2026-10-27)

### Hinzugefügt

- **Fancybox-Key-Nav-Block:** ← oder J (Previous video) und → oder K (Next video) werden im offenen Video-Popup blockiert (`preventDefault` + `stopImmediatePropagation`, Capture-Phase). Nur aktiv solange das Popup offen ist; Eingabefelder und Modifier-Kombinationen (z.B. Strg+J) werden nie angefasst.

---

## v4.0 (2026-10-11)

Erste vereinte Version aus „Rule34Video - Ultimate Optimizer" v3.8 + „R34 Download Buttons" v1.4.

### Hinzugefügt

- **Download-Buttons:** Direkt-Download-Buttons (1080p/720p, größte Qualität zuerst) in `.vp-actions` direkt nach dem Favoriten-Button, Klasse `vp-btn r34-dl-btn`. 2160p/480p/360p ausgefiltert (beide Pfade: `.vp-sheet`-Links und `flashvars`-Fallback), Duplikatschutz über eigenen MutationObserver.
- Übernommen aus v3.8: Auto-Login, Ads-Remover, HD-/Futa-Filter, Autopager (Infinite Scroll, standardmäßig deaktiviert), Skip-Control-Fix, integriertes CSS (Stylus-Ersatz mit Body-Klassen), Fullscreen-Scroll-Fix, Event-Interception (Doppelklick/Doubletap gesperrt), IDM-Download-Integration, Fancybox-Rechtsklick-Schließen.

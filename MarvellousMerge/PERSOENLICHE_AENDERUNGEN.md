# Persönliche Änderungen – The Marvellous Suspender

> **Zweck dieser Datei:** Dokumentiert alle eigenen Anpassungen, die über den
> offiziellen Upstream (<https://github.com/gioxx/MarvellousSuspender>) hinausgehen.
> Sie ist die Referenz, wenn auf eine neuere Upstream-Version gemerged wird.
>
> **Konvention:** Neue Einträge werden im Abschnitt „Changelog" **oben** ergänzt
> (neueste Version zuerst). Jede persönliche Änderung wird zusätzlich im
> „Katalog" mit Dateien und exakten Stellen gepflegt, damit man beim nächsten
> Merge sofort sieht, was wo eingebaut wurde.

---

## Aktueller Stand

| | |
|---|---|
| Persönlicher Stand (alt) | `9.0.1 Persönliche Verändert/` (Basis: Upstream-Tag `v9.0.1`) |
| Persönlicher Stand (alt) | `9.0.3 Persönliche Verändert/` (Upstream 9.0.3 + alle persönlichen Änderungen) |
| **Aktueller persönlicher Stand** | Branch `9.0.4-persoenlich` im Extension-Repo, Worktree `_build_940/`; Arbeitskopie `9.0.4 Persönliche Verändert/` (Inhalt == `build/zip/tms-9.0.4.zip`) |
| Upstream-Basis | `origin/master` bei Merge-Commit `b34ab99` — kompletter Stand **nach 9.0.3** (26 Commits seit `d230714`), inkl. des eigenen Fix-Branches `fix/tab-reinit-focus-burst`, den Upstream als #473 gesquasht und weitergeführt hat |
| Merge-Strategie | Upstream-Stand als **Basis**, persönliche Änderungen darauf **neu anwenden** — seit 9.0.4 per `git merge origin/master` plus Wiederherstellen der eigenen Hunks |
| Upstream-Referenz | Tags `v9.0.1`, `v9.0.2`, `v9.0.3`; `origin/master` für den Stand nach 9.0.3 |
| Branch im Scripts-Repo | `9.0.4-persoenlich` (enthält zusätzlich einen Snapshot von `_build_940/`) |

**Wichtig:** Der Ordner `9.0.1 Persönliche Verändert/` ist **kein** reines
9.0.1 mehr – er enthält Reste eines fehlgeschlagenen 9.0.2/9.0.3-Merge-Versuchs
(z. B. `js/gsChangelog.js`, `img/legacy/`, `optional_host_permissions`). Beim
Bestimmen „was gehört mir?" immer gegen den sauberen Tag `v9.0.1` diffen.

---

## Changelog der persönlichen Änderungen

### 9.0.4 (persönlich) — 2026-09-11
- Upstream-`master` nach 9.0.3 vollständig gemerged (`b34ab99`, 26 Commits seit
  `d230714`): #473 (Tab-Reinit/OOM — enthält den Squash des eigenen
  `fix/tab-reinit-focus-burst`), #133/#438 (Tabs je Gruppe bzw. alle nicht
  gruppierten Tabs), #481 (kein Auto-Suspend in App-Fenstern), #474
  (Favicon-Repair-Backstop), Frozen-Tab-Handling, Debug-Log-Umstellung auf
  IndexedDB, Drive-Backup-Retry bei transientem Fehler.
- **Wichtig für künftige Merges:** Upstream hat die eigene Fix-Branch-Arbeit
  übernommen und weiterentwickelt. Bei `tgs.js`, `gsUtils.js` und `gsTabQueue.js`
  gilt daher der Upstream-Stand; die persönlichen Hunks wurden darauf neu
  eingesetzt (nicht die alten eigenen Versionen übernommen).
- Drive-Anmeldung bewusst wieder als **Implicit-Flow** (`response_type=token`,
  `launchWebAuthFlow`) wie in 9.0.3 — Upstreams PKCE-Proxy (#476) ist *nicht*
  übernommen, Upstreams übrige `gsBackup.js`-Änderungen schon.
- `checkOauthSecrets` / `string-replace:oauthSecret` sind entfallen; Upstream hat
  das Client-Secret server-seitig verlagert, sodass der Guard keinen Zweck mehr hat.
- `src/CHANGELOG_USER.md` um einen 9.0.4-Abschnitt ergänzt, damit das
  „What's new“-Modal die persönlichen Funktionen zeigt.
- Arbeitskopie `9.0.4 Persönliche Verändert/` aus dem gemergten Stand neu gebaut
  (Inhalt byte-identisch mit dem ZIP); alle persönlichen Änderungen im Bundle
  nachgewiesen (Custom Times, Popup-Zeitanzeige, Favicon-Durchreichung,
  History-Cleanup, ZeroRAM-Migration, eigene Icons, `Alt+Q/A/S/D`).

### 9.0.3 (persönlich) — 2026-08-19
- Alle Änderungen aus 9.0.1 (persönlich) in Upstream-9.0.3 gemerged.
- Arbeitskopie: `9.0.3 Persönliche Verändert/` (Original-`9.0.3/` bleibt unangetastet).
- Übernommen: Custom Auto-Suspend Times, Popup-Zeitanzeige, Favicon-Durchreichung,
  History-Cleanup, ZeroRAM-Migration, eigene Icons (3 PNGs), Shortcuts `Alt+Q/A/S/D`.
- i18n: die 8 neuen Strings nur in `en` gepflegt.
- Grunt-Build verifiziert (2026-08-19): `build/zip/tms-9.0.3.zip` +
  `build/crx/tms-9.0.3.crx` in der Arbeitskopie; alle 7 persönlichen Änderungen
  sind im Bundle nachgewiesen. Offene Diff-Liste vs. 9.0.1: siehe unten.
- ESLint-Fix (2026-08-19): leere `catch (e) {}`-Blöcke in
  `getCustomSuspendMinutesForUrl` (`js/tgs.js`) durch Kommentar-Catches ersetzt
  (Verhalten identisch). Danach: 0 Lint-Errors gegenüber Upstream-Master.
- Merge-Skript `tools/merge-personal.cjs` erstellt (2026-08-19): überträgt alle
  7 persönlichen Änderungen automatisch auf eine frische Upstream-`src/`;
  Ausgabe ist byte-identisch mit der manuell gemergten Arbeitskopie.
- Verifikation „nichts verloren": Alle Abweichungen der alten 9.0.1-Dateien
  gegen `v9.0.1` stammen aus dem fehlgeschlagenen 9.0.2/9.0.3-Merge-Versuch
  (Kontamination), keine persönlichen Änderungen gingen verloren.

### 9.0.1 (persönlich)
- **Custom Auto-Suspend Times** mit Regex/Wildcard (`PATTERN : MINUTES`)
- **Popup-Anzeige:** „Will suspend after X min/h (custom)" unter dem Tab-Status
- **Favicon-Durchreichung:** `data:`-Favicons überleben das Suspend
- **History-Cleanup:** Suspended-Platzhalter-URLs werden aus dem Verlauf entfernt
- **ZeroRAM-Migration:** Tabs von ZeroRAM Suspender können übernommen werden
- **Eigene Icons:** `16x16`, `16x16_grey`, `32x32_grey`
- **Tastenkürzel:** `Alt+Q`, `Alt+A`, `Alt+S`, `Alt+D`

---

## Katalog der persönlichen Änderungen

### 1. Custom Auto-Suspend Times (Regex/Wildcard)

**Beschreibung:** Pro-URL-Override des globalen Suspend-Timeouts. Eine Textliste
mit einer Regel pro Zeile im Format `PATTERN : MINUTES` (Komma als Dezimaltrenner
erlaubt, `#`/`//` sind Kommentarzeilen). `0` = dieser Tab wird nie suspendiert.
Match-Reihenfolge = Zeilenreihenfolge (erster Treffer gewinnt).

Match-Typen (in dieser Reihenfolge geprüft):
1. Regex: `/pattern/` (z. B. `/^https?:\/\/rule34\.xxx/`)
2. Wildcard: `*` wird zu `.*` (z. B. `https://*id=*`)
3. Substring/Domain: `rule34.xxx` (überall in der URL)

**Dateien & exakte Stellen:**

- `js/gsStorage.js`
  - Key `CUSTOM_SUSPEND_TIMES : 'gsCustomSuspendTimes'` in der KEYS-Liste
  - Default `defaults[gsStorage.CUSTOM_SUSPEND_TIMES] = ''` in `getSettingsDefaults()`
- `js/tgs.js` (Block „── Custom Auto-Suspend Times ──")
  - `parseCustomSuspendTimes(raw)` – Zeilen parsen, Kommentare ignorieren
  - `getCustomSuspendTimes()` – liest den Storage-Key
  - `getCustomSuspendMinutesForUrl(rules, url)` – Pattern-Match (Regex → Wildcard → Substring)
  - `getSuspendTimeInfoForUrl(url)` → `{ minutes, isCustom }` oder `null`
  - `getSuspendTimeMsForUrl(url)` → Millisekunden
  - `hasCustomSuspendTimeForUrl(url)` – true, wenn positive Custom-Regel matcht
  - `resetAutoSuspendTimerForTab(tab)`: nutzt `getSuspendTimeMsForUrl(...)` statt globaler `SUSPEND_TIME`
  - `calculateTabStatus(tab, ...)`: „never suspend"-Check jetzt `getOption(SUSPEND_TIME) === '0' && !(await hasCustomSuspendTimeForUrl(tab.url))`
- `js/gsTabSuspendManager.js`
  - Global-Timeout-Check: `if (getOption(SUSPEND_TIME) === '0' && !(await tgs.hasCustomSuspendTimeForUrl(tab.url)))` → Tab mit eigenem Timeout bleibt suspendierbar
- `js/gsUtils.js`
  - Settings-Change-Handler: `changedSettingKeys.includes(gsStorage.CUSTOM_SUSPEND_TIMES)` löst `resetAutoSuspendTimerForTab` aus
- `options.html`
  - `<label id="customSuspendTimesLbl">` + Tooltip + `<textarea id="customSuspendTimes" class="option" rows="5" cols="50">`
  - Position: direkt unter der „Always suspend"-Liste
- `js/options.js`
  - `elementPrefMap.customSuspendTimes = gsStorage.CUSTOM_SUSPEND_TIMES`
  - **Bewusst NICHT** in der `cleanupWhitelist`-Liste beim Speichern → Reihenfolge/Priorität bleibt erhalten
- `js/popup.js`
  - `getSuspendTimeDetail()` – baut die Zeile „Will suspend after …" für den aktiven Tab
  - In `setStatus()`: `statusDetail += await getSuspendTimeDetail();`
- `css/popup.css`
  - `.statusTimeDetail` (kleinere, abgesetzte Statuszeile)
- `_locales/en/messages.json` (8 neue Keys)
  - `html_options_always_suspend_custom_times_title`
  - `html_options_always_suspend_custom_times_tooltip_line1a`
  - `html_options_always_suspend_custom_times_tooltip_line1b`
  - `html_options_always_suspend_custom_times_tooltip_line2a`
  - `html_options_always_suspend_custom_times_tooltip_line2b`
  - `js_popup_suspend_time_minutes` („Will suspend after $mins$ min")
  - `js_popup_suspend_time_hours` („Will suspend after $hours$ h")
  - `js_popup_suspend_time_custom` („ (custom)")

---

### 2. Popup-Anzeige „Wann wird der Tab suspended?"

Gehört funktional zu Änderung 1, ist aber separat zu pflegen, weil sie eigene
UI/CSS/i18n-Strings betrifft.

**Beschreibung:** Im Popup wird unter dem normalen Status des aktiven Tabs eine
zweite Zeile angezeigt: `Will suspend after X min` bzw. `… X h` und bei einer
treffenden Custom-Regel zusätzlich `(custom)`. Für suspended/interne Tabs bleibt
die Zeile leer. (Die Whitelist-Statusanzeige selbst war bereits in 9.0.1
vorhanden – kein eigener Umbau.)

**Dateien:** siehe `js/popup.js`, `css/popup.css`, `_locales/en/messages.json` unter Punkt 1.

---

### 3. Favicon-Durchreichung (data:-URL) – „mirrors ZeroRAM"

**Beschreibung:** Ein zur Laufzeit per Script injiziertes `data:`-Favicon geht
sonst beim Suspend verloren. Das Favicon wird jetzt über einen `favicon=…`-
Parameter in der Suspended-URL mitgeführt (nur `data:`-URLs und nur < 16 KB,
damit die URL nicht unbegrenzt wächst; normale `http(s)`-Favicons werden weiter
von `gsFavicon` neu aufgelöst).

**Dateien & exakte Stellen:**

- `js/gsUtils.js`
  - Signatur: `generateSuspendedUrl(url, title, scrollPos, favIconUrl)`
  - Anhängen von `&favicon=${encodeURIComponent(favIconUrl)}` nur wenn `favIconUrl.startsWith('data:') && favIconUrl.length < 16384`
- Aufrufstellen (4. Argument `favIconUrl` ergänzt):
  - `js/gsTabSuspendManager.js` (3 Stellen)
  - `js/gsTabDiscardManager.js` (1 Stelle)
  - `js/gsSession.js` (1 Stelle)
- `js/suspended.js`
  - In `initTab()`: `favicon`-Hash-Variable auslesen (`gsUtils.getHashVariable('favicon', suspendedUrl)`), daraus via `gsFavicon.buildFaviconMeta()` das `faviconMeta` bauen; Fallback auf `gsFavicon.getFaviconMeta(tab)`

---

### 4. History-Cleanup für Suspended-Platzhalter – „mirrors ZeroRAM"

**Beschreibung:** `chrome.tabs.update` auf die `chrome-extension://…/suspended.html`
-URL erzeugt einen Verlaufseintrag pro suspendiertem Tab und flutet so die
History. Die Platzhalter-URL wird sofort nach dem Suspend gelöscht und beim
`status === 'complete'` erneut (Retry, falls der Eintrag noch nicht existierte).

**Dateien & exakte Stellen:**

- `js/tgs.js`
  - `removeTabHistoryForSuspendedTab(suspendedUrl)` → `chrome.history.deleteUrl({ url })`
  - Retry-Aufruf in `handleSuspendedTabStateChanged()` bei `status === 'complete'`
- `js/gsTabSuspendManager.js`
  - Aufruf direkt nach dem `chrome.tabs.update` auf die Suspended-URL

---

### 5. ZeroRAM-Migration

**Beschreibung:** Die History-Seite kann Tabs übernehmen, die von einer anderen
Suspend-Extension angelegt wurden. ZeroRAM wird als bekannte Extension ergänzt
und dessen abweichendes URL-Format (Query-String statt Hash) wird beim Migrieren
korrekt konvertiert.

**Dateien & exakte Stellen:**

- `js/history.js`
  - Eintrag in `knownExtensions`: `'pciejkjdekpfadcjaincgoamekjljcfc' : 'ZeroRAM Suspender'`
- `js/historyUtils.js`
  - In `migrateTabs(from_id)`: erkennt `url.searchParams.has('uri')` (ZeroRAM-Format)
  - Liest `uri`/`ttl`/`favicon` aus dem Query-String und baut via
    `gsUtils.generateSuspendedUrl(originalUrl, title, '0', favicon || undefined)`
    eine korrekte TMS-Suspended-URL

---

### 6. Eigene Icons

**Beschreibung:** Geändert wurden drei PNGs des **Default**-Icon-Sets (nicht die
`img/legacy/`-Varianten aus 9.0.2/9.0.3):

- `img/ic_suspendy_16x16.png` (Haupt-Action-Icon)
- `img/ic_suspendy_16x16_grey.png` (Icon „pausiert/discarded/suspended")
- `img/ic_suspendy_32x32_grey.png` (Icon „pausiert/discarded/suspended")

**Hinweise:**
- GIMP-Quellen (`.xcf`) liegen in `9.0.1 Persönliche Verändert/img/`; der
  Upstream-Build schließt `*.xcf` ohnehin aus (`Gruntfile.js`).
- `OLD2img/` ist ein Backup älterer Icon-Stände, wird nicht gebaut.
- Beim Merge nur diese drei Dateien über `9.0.3/img/` kopieren; `img/legacy/`
  und alle übrigen Icons sind Upstream-Stand.

---

### 7. Tastenkürzel

**Beschreibung:** Eigene Standard-Shortcuts im Manifest.

- `1-suspend-tab` → `Alt+Q` (Upstream: `Ctrl+Shift+S`)
- `2-toggle-temp-whitelist-tab` → `Alt+A`
- `3b-force-suspend-active-window` → `Alt+S`
- `5-suspend-all-windows` → `Alt+D`

**Datei:** `manifest.json` → `commands` → `suggested_key`.

**Hinweis:** `suggested_key` sind nur Vorschläge; der Nutzer kann sie in
`chrome://extensions/shortcuts` überschreiben. Mögliche Kollisionen mit
Browser/OS-Shortcuts beachten (bewusst so gewünscht).

---

## Merge-Leitfaden (Stolperfallen)

1. **Basis immer die neueste Upstream-Version**, nicht den alten persönlichen
   Ordner weiterbauen. Der 9.0.1-Ordner ist durch den halben 9.0.2/9.0.3-Merge
   „kontaminiert".
2. **Dateien, die der Upstream seit 9.0.1 ebenfalls angefasst hat** (hier beim
   9.0.3-Merge besonders aufpassen):
   - `js/suspended.js` (Upstream: `initTab`-Retry, `showContents()`-Reihenfolge,
     Dark-Mode-Mascot) → Favicon-Block (Punkt 3) in die **neue** Struktur inkl.
     `quickInit`-Early-Return einfügen
   - `js/gsTabSuspendManager.js` (Upstream: Job-Timeout/`MAX_REQUEUES`-Fix) →
     Favicon-Argument + History-Cleanup-Aufruf (Punkte 3+4) ergänzen
   - `js/tgs.js` (Upstream: `initTab`-Retry) → Custom-Times-Block + Cleanup-
     Funktion (Punkte 1+4) ergänzen
   - `js/gsUtils.js` (Upstream: Favicon-Log-Redaction, Always-Suspend-Liste) →
     Custom-Times-Re-Arm (Punkt 1) + `generateSuspendedUrl`-Signatur (Punkt 3)
   - `js/options.js`, `options.html`, `_locales/*/messages.json` (Upstream:
     Always-Suspend-Liste, Changelog-Modal, Tooltip-Umbau) → Custom-Times-UI
     (Punkt 1) ergänzen
3. **i18n:** Die 8 neuen Keys existieren aktuell nur in `en`. Beim Merge in eine
   Version mit 18 Locales entweder überall ergänzen oder bewusst nur `en`
   pflegen (dann fehlender Text in anderen Sprachen – `chrome.i18n.getMessage`
   liefert dort leeren String).
4. **Icons:** Nur die 3 Default-PNGs überschreiben; `img/legacy/` nicht anfassen.
5. **Nach jedem Merge:** `manifest.json`-Version des persönlichen Standes prüfen
   und den Changelog oben in dieser Datei fortschreiben.

---

## Merge-Skript (tools/merge-personal.cjs)

Automatisiert den Merge der persönlichen Änderungen auf eine **neue**
Upstream-Version — kein manuelles Durchklicken mehr.

**Nutzung:**

```
node tools/merge-personal.cjs <upstream> <out-dir> [--check] [--assets <dir>]
```

- `<upstream>`: frisch geklontes Upstream-Repo (oder direkt dessen `src/`)
- `<out-dir>`: neuer persönlicher Ordner (muss leer sein oder fehlen)
- `--check`: nur prüfen, ob alle Anker gefunden werden (trocken, schreibt nichts)
- `--assets`: Quelle für die Icons (Default: `9.0.1 Persönliche Verändert`)

Exit 0 = alles anwendbar; Exit 1 = Konflikte (der Bericht nennt die exakte
Ankerzeile, die nicht mehr passt → dort manuell nachziehen).

**Was das Skript tut:** Kopiert die Upstream-`src/` nach `<out-dir>` und wendet
die 7 persönlichen Änderungen als Anker-Edits an (Zeilen exakt matchen;
Zeilenenden CRLF bleiben erhalten; BOM in `messages.json` bleibt erhalten;
`src/CHANGELOG.md`-Symlink wird aufgelöst). Danach JSON-Validierung von
`manifest.json` und `messages.json`.

**Künftige Änderung eintragen (wichtig):**

1. In `FILES` einen Eintrag `{ path, change, edits: [...] }` ergänzen.
2. Edit-Typen: `insertBefore`/`insertAfter` (Ankerzeile, davor/danach einfügen),
   `replaceBlock` (exakte Zeilenfolge ersetzen), `replaceLine` (Einzelzeile).
   Anker müssen **eindeutig** sein — bei 0 oder mehreren Treffern meldet das
   Skript einen Konflikt.
3. Große Blöcke mit Backticks/Backslashes in `tools/blocks/<name>.txt` legen
   und per `block: blockFileTrim('<name>.txt')` referenzieren.
4. Icons in `ASSETS` eintragen.
5. Testen: `node tools/merge-personal.cjs <upstream> /tmp/test --check` und das
   Ergebnis per `diff -rq` gegen den aktuellen persönlichen Stand prüfen.
6. Changelog oben in dieser Datei fortschreiben.

**Verifikation (2026-08-19):** Skript-Ausgabe ist byte-identisch mit
`9.0.3 Persönliche Verändert/` (bis auf `build/`). Negativtest bestanden: eine
künstlich geänderte Upstream-Zeile wird als Konflikt gemeldet (Exit 1).

---

## Build (Grunt)

Der Grunt-Build liegt **nicht** im persönlichen Ordner, sondern im
Upstream-Repo. Ablauf für einen sauberen Build des persönlichen Standes:

1. Upstream klonen: `git clone https://github.com/gioxx/MarvellousSuspender.git`
2. Persönliche Dateien über `src/` kopieren – seit 9.0.4 gibt es keinen
   `CHANGELOG.md`-Symlink mehr: die Nutzer-Changelog ist `src/CHANGELOG_USER.md`
   und wird normal mitkopiert
3. `npm install`
4. `npm run generate-key` (erzeugt `key.pem`, wird für die .crx-Signatur gebraucht)
5. `npm run build` → `build/zip/tms-<version>.zip` + `build/crx/tms-<version>.crx`
6. Ausgabe endet mit `Done.` (Exit 0) = Erfolg. Der Build ersetzt dabei
   `debugInfo`/`debugError` in `js/gsUtils.js` auf `false` (Produktions-Build).

Was der Build intern macht (`Gruntfile.js`): `src/**` nach `build/tms-temp/`
kopieren → Debug-Flags ausschalten → ZIP + signiertes CRX bauen → Temp löschen.
`*.xcf`, `tests.html` und `js/tests/` werden automatisch ausgeschlossen.

Beim nächsten Merge also: Upstream neu klonen (oder `_build_upstream/`
wiederverwenden), Schritt 2 wiederholen, bauen, Artefakte nach
`9.0.4 Persönliche Verändert/build/` kopieren. Sauberer als das Kopieren der
persönlichen Dateien ist seit 9.0.4 der Weg über Git: im Worktree `_build_940/`
`git merge origin/master` ausführen (bzw. den Branch `9.0.4-persoenlich`
weiterführen) und die eigenen Hunks konfliktweise wieder einsetzen.

**Achtung `key.pem` und CRX-Extension-ID:** `key.pem` ist gitignoriert und wurde
in der Vergangenheit mehrfach neu erzeugt. Wird der Schlüssel zwischen zwei
Builds ersetzt, bekommt die `.crx` eine **andere Extension-ID** und wird damit als
*separate* Extension installiert — die registrierte OAuth-Redirect-URI
(`https://<id>.chromiumapp.org/`) passt dann nicht mehr und Drive-Backup bricht.
Für stabile Builds den Schlüssel sichern und wiederverwenden. Das `key`-Feld in
`src/manifest.json` pinnt nur „Load unpacked“ auf die Store-ID
`noogafoofpebimajpfpamcfhoaifemoa`; für CRX-Installationen zählt der
Signaturschlüssel.

---

## Offene Unterschiede: 9.0.1 (persönlich) → 9.0.3 (persönlich, gemerged)

**Stand 2026-08-19** – Differenz `diff -rq` zwischen den beiden Ordnern,
ausgewertet gegen Upstream-`v9.0.1`/`v9.0.2`/`master`:

**Nur in der alten 9.0.1 (bewusst NICHT übernommen):**
- `OLD2img/` – Backup älterer Icon-Stände
- `img/*.xcf` (4 GIMP-Quellen: `ic_suspendy_128x128`, `ic_suspendy_32x32`,
  `ic_suspendy_32x32_grey`, `ic_suspendy_48x48`) – Arbeitsdateien, baut der
  Upstream ohnehin nicht

**Nur in der gemergten 9.0.3 (neue Upstream-Dateien):**
- `_locales/{ar,cs,de,es,fr,fr-FR,id,it,ja,pt_BR,pt_PT,ru,si-LK,sk,tr,zh_CN,zh_TW}/`
- `js/gsMascot.js`

**Geändert – rein Upstream-Evolution (9.0.2/9.0.3), kein persönlicher Inhalt
verloren (alte Dateien waren nur „halber Merge"):**
- `CHANGELOG.md`, `about.html`, `backup.html`, `broken.html`, `debug.html`,
  `health.html`, `history.html`, `news.html`, `permissions.html`, `recovery.html`,
  `restoring-window.html`, `shortcuts.html`, `update.html`, `updated.html`
- `css/style.css`, `css/suspended.css`
- `js/background.js`, `js/gsBackup.js`, `js/gsFavicon.js`, `js/gsTabQueue.js`,
  `js/updated.js`

**Geändert – Upstream + persönliche Änderungen (die 18 gemergten Dateien):**
- `js/gsStorage.js`, `js/tgs.js`, `js/gsTabSuspendManager.js`,
  `js/gsTabDiscardManager.js`, `js/gsSession.js`, `js/gsUtils.js`,
  `js/suspended.js`, `js/history.js`, `js/historyUtils.js`, `js/options.js`,
  `js/popup.js`, `css/popup.css`, `options.html`, `_locales/en/messages.json`,
  `manifest.json`, `img/ic_suspendy_16x16.png`,
  `img/ic_suspendy_16x16_grey.png`, `img/ic_suspendy_32x32_grey.png`

**Identisch in beiden (kein Unterschied):** `js/gsChangelog.js`, `img/legacy/`
(beides Upstream-Dateien, die dein alter Ordner schon aus dem Merge-Versuch hatte).

---

## Nicht übernehmen (bereits im Upstream enthalten)

Diese Änderungen stammen vom Entwickler (9.0.2/9.0.3) und sind **nicht**
persönlich – bei Unsicherheit beim nächsten Merge nicht erneut einbauen:

- Always-Suspend-Liste + Test/Force-Buttons
- „What's new"-Changelog-Modal (`gsChangelog.js`)
- Umbenennung „Whitelist" → „Allowlist"
- Backup-Cooldown (Popup + Seite) und Drive-OAuth-Fallback
- Debug-Seite-Redesign + Favicon-Cache-Löschen
- Favicon-Log-Redaction (`_shortHash`/`_redactDataUrls`)
- „Claim by default"-Umbenennung/Tooltip
- `optional_host_permissions: ["file:///*"]`
- Legacy-Mascot-Artwork (`img/legacy/`, `gsMascot.js`)
- Tab-Queue-Timeout/`MAX_REQUEUES`-Fix, Brave-Startup-Fallback

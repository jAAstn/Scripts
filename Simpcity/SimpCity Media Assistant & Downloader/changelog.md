# Changelog – SimpCity Media Assistant & Downloader (jAstn-Fork)

Fork von **19.2.84** (Stand des Original-Autors) mit eigenen Anpassungen.
Ziel dieses Forks: nur behalten, was tatsächlich benutzt wird.

Konvention: neueste Version oben. Je Version die Abschnitte **Entfernt**, **Hinzugefügt**, **Geändert**, **Aufgeräumt**. Wenn etwas absichtlich stehen bleibt, steht es unter **Bewusst behalten** – damit es später niemand „vergisst" und neu baut.

---

## 19.2.84.10 – Blob-Downloads für die Ordner-Extension (2026-12-03)

### Geändert

- Blob-Downloads tragen den echten Bild-Host jetzt als `@@host@@`-Marker im Dateinamen. Die Ordner-Extension (Intelligenter Download Manager) erkennt daran den Host, sortiert die Datei wie bei einem normalen Download und entfernt den Marker wieder.
- `saveMediaBlob` bekommt dafür die Quell-URL; beide Call-Sites übergeben `details.originalUrl`.
- Version: `@version` und `SCRIPT_VERSION` auf **19.2.84.10**.

### Warum

- Chrome erlaubt beim Download über `GM_download` / `chrome.downloads` keinen `Referer`-Header (`Referer` gehört zu den Header-Namen, die XMLHttpRequest verbietet). Das CDN `simp6.cuckcapital.cr` beantwortet Downloads ohne Referer mit `403` und `application/json` – daher die `.json`-Dateien.
- Der XHR-Weg mit Referer funktioniert, liefert aber eine Blob-URL. Blob-URLs haben keinen Hostnamen (`new URL(blobUrl).hostname` ist leer), deshalb greift die Domain-Regel der Extension ohne den Marker nicht, und Chrome vergibt ohne expliziten Namen einen zufälligen Dateinamen.

---

## 19.2.84.2 – Aufräum-Runde (2026-11-20)

Vier Entfernungs-Runden in einem Release: nicht genutzte Panels, Buttons, Layouts und die dazugehörige Logik sind raus.

### Entfernt

**Ganze Abschnitte**

| Abschnitt | Zeilen | Inhalt |
|---|---:|---|
| `AUTO SCROLL` | 102 | Auto-Scroll-Timer, Speed/Direction, `startAutoScroll`/`stopAutoScroll`, `autoBox` |
| `SITE NAVIGATION` | 113 | `findSiteButton`, `clickNextPage`, `clickPreviousPage`, `clickDateSort`, `clickReactionSort` |
| `MOST RECENT POST` | 103 | Sprung zum neuesten Post inkl. `MOST_RECENT_ACTION_KEY`-Resume |
| `IMAGE CONTROLS` | 87 | Hide All / Expanded All, `setAllImagesExpanded`, `removeExpandedImage`, `applyExpandedImage` |
| `CHANGELOG` (ehem. 11) | – | In-Overlay-Changelog inkl. `CHANGELOG_ENTRIES` |
| `SCRIPT CODE` / Source Viewer (ehem. 12) | 304 | Quelltext-Viewer, `createScriptExtraPage`, Buttons „Changelog"/„Script Code" |
| `SLIDESHOW` (ehem. 24) | 58 | Slideshow-Intervall, Start/Stop, Gallery-DOM-Zeile |

**Panel/Buttons**

- **Mobile**-Button in der Kopfzeile (`mobileButton` + Handler + Text-Zuweisungen).
- **Most Recent Post** (Button, `runMostRecentPost`, Resume-Block im Init).
- **Hide All Images / Expanded All Images** (Buttons, `hideAllButton`, `expandAllButton`, `updateExpandButton`, `attachGallery`-Zweig).
- **Hide More Controls** und der gesamte Block darunter: `moreButton`, `extraControls`, Previous/Next Page, Sort By Reaction, Sort By Date, Up, Down, ±Speed, Default-Speed.
- **Auto Scroll 5.0**-Anzeige inkl. der 8 Aufrufstellen (`openGallery`, `closeGallery`, Preload-Ende, Thread-Button, Reset).
- Gallery-interne Slideshow-UI (`sc-slideshow-row`, 3× `stopGallerySlideshow()`).

### Geändert

- Panel-Buttonliste neu: `Scroll To Top`, `Scroll To Bottom`, `Gallery View`, `Load all Original Media`, `Download Menu`, Footer (`Script Info` / `Refresh Images`), `Refresh Images (mobil)`.
- Feature-Text im Script-Info-Overlay:
  - „Thread Image Controls" und „Auto Scroll" entfernt,
  - „Quick Navigation" nur noch „Scroll to the top or bottom of the page.",
  - „Expand More Controls …" gestrichen,
  - „Persistent Settings": `additional-control visibility` und `auto-scroll settings` entfernt.
- Version: `@version` und `SCRIPT_VERSION` auf **19.3.2**.

### Aufgeräumt

**CSS** (Haupt-Stylesheet + angehängte Gallery-Strings)

- More Controls / Auto Scroll: `.sc-extra`, `.sc-extra>*`, `.sc-auto-main`, `.sc-auto-label`, `.sc-box`, `.sc-btn-group`, `.sc-btn.small`, `.sc-panel.sc-mobile .sc-default-btn`.
- Hide/Expand: `img.sc-expanded-image`, `.sc-btn.sc-expand-hidden`.
- Slideshow: `#sc-zoom-tools .sc-slideshow-row` (Basis + Mobile), Slideshow-Grid-Statement, drei Concat-Zeilen, Mobile-@media-Regeln; `:not(.sc-slideshow-row)` → `#sc-zoom-tools>*`.
- Ehemalige Overlays: `.sc-changelog-*` (15 Regeln), `.sc-script-extra-*` (12), `.sc-script-code-*` (5), `.sc-script-info-page-button`, zugehörige Font-Scale-Regeln, Kommentarzeile und @media-Tokens.

**Code**

- Konstanten `DS=5` (Default-Speed) und `SI=16` (Scroll-Intervall) – nirgends mehr gelesen.
- `mobileLabel()`: 14 tote Mappings (Most Recent, Hide/Expanded All, More Controls, Auto Scroll, Prev/Next, Sort, Up/Down, ±Speed). Übrig: `T`, `B`, `G`, `OM`, `D` + Fallback auf den Anfangsbuchstaben.
- Toter Selektor `:scope > .sc-auto-label` in `getMainButtonLabelNode()`.

**Bewusst behalten**

- Storage-Keys `autoScrollEnabled`, `autoScrollSpeed`, `autoScrollDirection` in den beiden Reset-Key-Listen – damit Altbestände beim „Reset" weiter gelöscht werden. Ebenso `moreControlsOpen` und `scma_panel_defaults_v1` (nur noch als Key-Strings, das zugehörige Subsystem ist entfernt).
- Storage-Key `mobileMode` in den beiden Reset-Key-Listen – nur noch, damit alte Werte beim Reset verschwinden; der Modus selbst existiert nicht mehr.
- `.sc-default-btn` (Basis + Hover) – wird weiter vom „Attach"-Button des Download-Menüs benutzt.

### Mobile Mode komplett entfernt (Runde 4)

Der Modus war ohne Mobile-Button nicht mehr erreichbar – nur noch über einen alten `mobileMode`-Wert im Speicher. Alles davon ist raus:

**Funktionen**

- Sektion `MOBILE MODE` (101 Zeilen): `fitMobilePanel()`, `applyMobileMode()`.
- Label-Kürzung: `mobileLabel()`, `applyMobileLabels()`, `restoreLabels()`, `originalLabels`, `getMainButtonLabelNode()`.
- `mobileShowButton` (der „S"-Button) inkl. Erzeugung, Listener und allen `display`-Zuweisungen.
- `refreshImagesMobileButton` samt Label/Count/`updateRefreshImagesMobileCount()`; der Desktop-`Refresh Images`-Button bleibt.

**Zustand & Zweige**

- `let mobileMode`, `mobileMode` in `DEFAULT_PANEL_SETTINGS`, `normalizePanelDefaults`, `getCurrentPanelDefaults`-Payload und `writePanelDefaults`-Snapshot, Guard in `getCurrentPanelDefaults`.
- Zweige in: Initialisierung, `hideMainPanel`/`showMainPanel`, Download-Menü (öffnen/anhängen/schließen), Script Info, Gallery öffnen/schließen, `resize` (25 Zeilen), `ResizeObserver`, `pageshow`/`popstate`, `savePanel`, `updatePanelScale`, `fitDesktopPanel`, `restoreSavedPanel`, `canDragPanel`.

**CSS**

- 23 Regeln mit `.sc-mobile` (`.sc-panel.sc-mobile`, `.sc-mobile-show`, Mobile-Download-Ansicht, Footer/Script-Info/Preload-Ausblendungen), 3 Regeln `sc-refresh-images-mobile-*`.

**Aus dem Review zusätzlich**

- `.sc-script-info-note` (einzige verbliebene Regel ohne Nutzung; das Overlay nutzt `sc-script-info-warning`).
- Hidden-Mode-Kette um `#sc-zoom-tools` (3 Regelzeilen) – der Container ist im „UI versteckt"-Modus immer leer.
- `.sc-gallery-ui-hide-target`: 1 Regel + 5 Klassen-Zuweisungen (Filter-Zeile, Open Original, Go To Post, File View, Download) – ohne die Hidden-Mode-Regel wirkungslos.

### Kleine Reste (Runde 5)

**Vier tote Funktionen** (97 Zeilen, keine Aufrufstelle):

- `isDownloadAttachedToPanel` (4), `getImageTarget` (4), `downloadOneImage` (78), `currentMediaDetails` (11).

**„Default"-Button und Panel-Defaults** (83 Zeilen):

- `defaultPanelButton` (Kopf, 8 Zeilen) – wurde nie an das Panel gehängt.
- `setDefaultPanelButton` + Klick-Handler (31 Zeilen).
- Subsystem `PANEL_DEFAULTS_KEY` … `writePanelDefaults` (43 Zeilen): `readPanelDefaults`, `getCurrentPanelDefaults`, `normalizePanelDefaults`, `writePanelDefaults`, `DEFAULT_PANEL_SETTINGS`.
- CSS `.sc-panel-default-button`, State `restoringPanelDefaults` + Guard in `restoreSavedPanel`.

Begründung: `readPanelDefaults` wurde ausschließlich vom Default-Button gelesen. Mit dem Button wäre das ganze Subsystem unerreichbar geworden, deshalb ist beides zusammen raus. „Set Default" entfällt damit; Panel-Größe und Schriftgrößen werden weiterhin automatisch in `localStorage` gespeichert.

### CSS-Konsolidierung (Runde 5)

- **11 doppelte Selektoren** zu je einer Regel zusammengeführt, **12 Regelzeilen** entfernt: `.sc-default-btn`, `#sc-script-info-overlay`, `.sc-script-info-topbar`, `.sc-script-info-title`, `.sc-script-info-actions`, `.sc-dl-failure-actions`, `.sc-dl-failure-actions button`, `.sc-dl-failure-actions button:hover`, `.sc-gallery-file-preview`, `.sc-gallery-file-preview img`, `.sc-gallery-file-number`.
- Merge = Konkatenation der Bodies in Quellreihenfolge, damit „last wins" innerhalb der Regel erhalten bleibt.
- **10 exakt identische Deklarationen** in den zusammengeführten Regeln entfernt; Fallback-Paare wie `height:100vh;height:100dvh` bleiben unangetastet.
- Beweis: Prüfskript verglich pro Selektor die Deklarationsliste vor/nach dem Merge – 207 Selektoren, 0 Abweichungen; CSS-Klammerbilanz 0.
- Drei Gruppen wurden trotz konservativem Konflikt-Check manuell freigegeben (höhere Spezifität bzw. andere Zielelemente): `.sc-script-info-title`, `.sc-dl-failure-actions button`, `.sc-gallery-file-preview img`.
- Bewusst **nicht** zusammengeführt: Regeln in `@media`-Blöcken (responsive Overrides) und spätere `style.textContent +=`-Overrides (z. B. `padding-bottom:0!important`). Diese sehen im Selektor-Audit wie Duplikate aus, sind aber absichtliche Überschreibungen.

### Zahlen

| | 19.3.1 | 19.3.2 | Δ |
|---|---:|---:|---:|
| Zeilen | 8.409 | 6.897 | −1.512 |
| Bytes | 480.020 | 289.706 | −190.314 |
| KB | 468,8 | 282,9 | −185,9 |

---

## 19.3.1

### Geändert

- Per-Post-Laden von Original-Medien läuft parallel: mehrere Post-Buttons können gleichzeitig laden, jeder Button meldet am Ende `Loaded x/y`, der Panel-Status summiert nur die ausgewählten Posts statt thread-weiter Zahlen.
- Post-scoped Runs planen keine thread-weiten Retries mehr; ein thread-weiter Lauf stoppt aktive Post-Runs.

---

## 19.3.0

### Geändert

- Original-Medien werden selektiv geladen: kein automatisches Thread-Preload beim Öffnen mehr. Jeder Post bekommt einen **Load Original Media**-Button, der nur die Bilder dieses Posts auflöst.
- **Load all Original Media** bleibt als Fallback direkt unter „Gallery View" für die ganze Seite.
- Der Preload-Status zeigt, ob der aktive Lauf einen einzelnen Post oder den ganzen Thread abdeckt.

---

## 19.2.84 – Upstream-Basis (Fork-Start)

### Hinzugefügt (Fork-Anpassungen)

- `@namespace jAstn`, eigener `@author`/`@tag`, Icon.
- `@exclude` für `turbo.cr` / `turbo.co` (eigene Domains), `@connect *`.
- Eigene Versionszählung ab 19.2.84 (19.3.x).

Alles Übrige in 19.2.84 stammt vom Original-Autor.

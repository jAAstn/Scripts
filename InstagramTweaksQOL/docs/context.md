# Kontext & Historie

## Warum modularisieren?

Das Script war bis v2.0 eine einzelne Datei (569 Zeilen, 12 klar abgegrenzte IIFE-Sektionen) – funktionierte, aber mit wachsenden Problemen:

1. **Unlesbarer Block:** Die „FULL-SIZE MEDIA SCROLL WALL“ war ein minifizierter Einzeiler (~9.300 Zeichen) ohne Struktur. Feature-Änderungen oder Bugfixes dort waren Quälerei.
2. **Toter Code:** Der IMG-Download-Block war zu ~60 % auskommentiert (HttpError, httpRequest, queryFilename, isImageTallEnough …). Der Header deklarierte `@grant GM.download`/`GM.xmlHttpRequest`, obwohl nichts mehr heruntergeladen wurde.
3. **Feature-Isolation:** Bei jedem neuen Feature musste die gesamte Datei gescrollt und die richtige Stelle gefunden werden. Bei Modulen findet man sie über den Namen.
4. **Repo-Konsistenz:** Alle anderen Userscript-Projekte im Repo (Rule34 Combined, Favorites Enhancer, Image Board Enhancer) laufen bereits auf `src/`-Module + esbuild + Version-Bump + Changelog-Konvention. Das Instagram-Script war der Ausreißer.

## Entscheidungen

- **Modul-Grenzen = alte Sektionen:** Die 12 IIFE-Blöcke wurden 1:1 zu Modulen – minimale Logikänderung, maximale Nachvollziehbarkeit im Diff.
- **Scroll-Wall nur entminifizieren, nicht umschreiben:** Der Block ersetzt `document.body`, killt XHR und pollt alle 50 ms. Diese Eigenheiten bewusst erhalten, damit sich das Verhalten im Browser nicht ändert; sie sind im Modul-Kopf von `src/scroll-wall.js` dokumentiert.
- **Toten Download-Code entfernen statt behalten:** Er war vollständig auskommentiert, d. h. seit längerem inaktiv. `like-next.js` (Like + Weiter) ist das aktive Feature. Falls der Download irgendwann zurückkommt, gehört er in ein eigenes Modul (und braucht dann wieder `@grant GM.download`/`@connect`).
- **Beschreibung angepasst:** „1-Linksklick IMG Download“ war seit Entfernen des Download-Codes falsch → jetzt „Like + Weiter“.
- **Versions-Neustart bei 2.0:** Der Umbau ist ein Major-Change (Artefakt ist jetzt gebaut, nicht handgeschrieben). Die alte v1 liegt in Git (`d337f0b`).

## Timeline

| Version | Stand |
|---|---|
| v1 („[4.9 Basis]“) | Einzeldatei mit 12 Sektionen; Download-Code auskommentiert; Scroll-Wall minifiziert |
| v2.0 | Modularer Umbau auf `src/` + esbuild; toter Code entfernt; Scroll-Wall lesbar; Smoke-Test; Doku |
| v2.0 | React-Kompatibilitäts-Fix: Memory Saver & Overlay-Removal entfernen/verschieben keine React-Knoten mehr („Something went wrong“ beim Profil-Scrollen behoben) |

## Bugfix FIX 1 v2.0 – „Something went wrong“ beim Scrollen

Beim Runterscrollen auf einem Profil und Zurückscrollen crashte die Seite (React: `removeChild`-Fehler aus `CometPlaceholder.react`). Ursache: `rebalanceGrid()` (Memory Saver) hat React-verwaltete Grid-Zellen entfernt und zwischen Reihen verschoben (5 Spalten erzwingen), `cleanupPosts()` hat Feed-Artikel entfernt, `overlay-removal.js` Overlay-Divs. Alle drei sind jetzt auf „ausblenden statt entfernen“ umgestellt – Details in `docs/architecture.md` („React-Kompatibilitäts-Prinzip“). Der Fehler existierte bereits in v1 (Logik 1:1 in v2.0 übernommen), er ist kein Umbau-Regression.

## Nutzung

Rein privater Gebrauch. Es gibt keine Tests gegen echte Instagram-DOM-Strukturen (Klassen ändern sich ständig) – der `tools/smoke-test.js` prüft nur, dass das Bundle fehlerfrei startet und die Kern-Listener registriert. Bei Selektoren-Änderungen (Instagram-Redesign) die `selectors.js`-Sammlung prüfen.

# Rauchtest für Tampermonkey

Der Parity-Test läuft in einem Nachbau (linkedom), nicht im Browser. Diese Liste
prüft das, was dort nicht vorkommt: echte Seite, echte Downloads, echte Klicks.
Einmal vor dem Ausliefern, nach jeder neuen Originalversion und nach größeren
Änderungen. 56 Prüfungen in 11 Gruppen.

**Vorbereitung**

- `Steamy34.js` in Tampermonkey als neues Skript einfügen (oder die Datei
  aktualisieren) und speichern.
- Bei rule34.xxx angemeldet sein (für Favoriten, Sammlungen, eigene Downloads).
- Browser-Konsole offen (F12 → Konsole), „Preserve log“ an.
- Ein Post mit Bild und – wenn vorhanden – einer mit Video bereithalten.
- Pro Zeile: Aktion ausführen, Ergebnis mit der Spalte „Erwartet“ vergleichen,
  Häkchen setzen. Abweichung notieren (Seite, Aktion, Konsolentext).

## 1. Installation und Start

| # | Aktion | Erwartet | ok |
| --- | --- | --- | --- |
| 1 | Skript speichern, dann rule34 öffnen | Kopf zeigt `@version 3.27.3-beta`, keine Fehlermeldung beim Speichern | ☐ |
| 2 | Konsole ansehen | `[steamy34] Beta 3.27.3 loaded (steamycorner - https://linktr.ee/steamycorner).` | ☐ |
| 3 | Zahnrad in der oberen Leiste anklicken | Fenster „steamy34 Settings“ mit Version, Reitern und Schaltern | ☐ |
| 4 | Farbschema umschalten, Seite neu laden | Seite färbt sofort um, Auswahl bleibt nach dem Laden | ☐ |

## 2. Posts-Liste

| # | Aktion | Erwartet | ok |
| --- | --- | --- | --- |
| 5 | Beliebiges Tag öffnen | Raster statt Standard-Liste: gleiche Höhe, Breite nach Seitenverhältnis, keine Lücken | ☐ |
| 6 | Maus über ein Thumb | Buttons (♥, ⬇, 👁, Sammlung) erscheinen, verschwinden wieder | ☐ |
| 7 | Nach unten scrollen | Nächste Seite lädt automatisch, keine doppelten Posts | ☐ |
| 8 | ♥ auf einem Thumb anklicken | Herz gefüllt, Seite lädt nicht neu | ☐ |
| 9 | ⬇ auf einem Thumb anklicken | Datei speichert mit Tag-Namen (Brackets-Stil), Thumb zeigt Fortschritt, danach ✓ | ☐ |
| 10 | Rechtsklick auf einen Tag in der Sidebar (Handy: halten) | Menü mit Suchen, Hinzufügen, Ausschließen, Folgen, Favorit, Blockieren, Ausblenden, Verwalten | ☐ |
| 11 | Suchfeld: Filter-Chip setzen, suchen | Chip bleibt sichtbar, Ergebnisse passen zum Filter | ☐ |
| 12 | Seite neu laden | Filter-Chips, Suche und Einstellungen sind noch da | ☐ |

## 3. Fenster aus der Seitenleiste

| # | Aktion | Erwartet | ok |
| --- | --- | --- | --- |
| 13 | „Following“ anklicken (oder `G`) | Fenster mit Künstlern, „N new“ je Eintrag, „Open as a search“ | ☐ |
| 14 | „Saved searches“ öffnen | Gespeicherte Suche mit Zahl der neuen Posts, öffnet je Einstellung `savedSearchOpen`; im Fenster „NEW“ an neuen Posts | ☐ |
| 15 | „Blacklist“ öffnen, Regel hinzufügen | Fenster listet Regeln; ein passender Post verschwindet oder wird geblurrt | ☐ |
| 16 | „Downloads“ öffnen | Verlauf mit geladenen Posts, Zähler in der Seitenleiste passt | ☐ |
| 17 | Settings → Privacy & data → „Copy sync code“, dann auf zweitem Gerät „Paste sync code“ | Code landet in der Zwischenablage; Einlesen ergänzt Einstellungen, entfernt nichts | ☐ |

## 4. Einzelner Post

| # | Aktion | Erwartet | ok |
| --- | --- | --- | --- |
| 18 | Post öffnen | Bild ist eingepasst, Klick zeigt volle Größe, Download-Button sichtbar | ☐ |
| 19 | `B` drücken | Download startet, Dateiname aus den Tags, Button zeigt Fortschritt | ☐ |
| 20 | Denselben Post nochmal herunterladen | Rückfrage „schon geladen?“ (Einstellung `confirmRedownload`) | ☐ |
| 21 | „✎ Add a private note“ anklicken, ins Bild klicken, Text tippen | Notiz bleibt nach dem Laden, `N` blendet sie aus und ein | ☐ |
| 22 | Sammlungs-Knopf neben dem Download-Button | Menü mit Sammlungen, Post landet darin (Symbol leuchtet) | ☐ |
| 23 | Look-alike-Knopf | Fenster mit ähnlichen Posts oder klare Meldung (ohne API-Key) | ☐ |
| 24 | Video-Post öffnen | Eigene Videoleiste, Autoplay je Einstellung, Ton-Schalter | ☐ |

## 5. Popup-Fenster

| # | Aktion | Erwartet | ok |
| --- | --- | --- | --- |
| 25 | Ein Thumb anklicken | Overlay öffnet mit Bild, Post-Nummer und Buttons | ☐ |
| 26 | Pfeiltasten und Mausrad | Blättert vor und zurück, überspringt ausgeblendete Thumbs | ☐ |
| 27 | `F` im Popup | Favorisiert, ♥ gefüllt | ☐ |
| 28 | `Esc` | Overlay schließt, Seite bleibt an derselben Stelle | ☐ |
| 29 | `T` | Theater-Modus an und aus | ☐ |

## 6. Favoriten

| # | Aktion | Erwartet | ok |
| --- | --- | --- | --- |
| 30 | Eigene Favoriten öffnen | Leiste „Your favourites“ (bzw. „Favourites & Collections“), „Remove“-Links der Seite sind versteckt | ☐ |
| 31 | ♥ auf der eigenen Favoriten-Seite anklicken | Post verschwindet aus der Liste, keine Rückfrage der Seite | ☐ |
| 32 | Auswahl starten („Select…“ oder `Q`), einen Post wählen | Leiste zeigt „♥ Unfavourite“ und die Zahl der Auswahl | ☐ |
| 33 | Fremde Favoriten öffnen | Leiste mit „Select…“; kein „Unfavourite“, Entfernen ist nicht möglich | ☐ |

## 7. Tags- und Pool-Seite

| # | Aktion | Erwartet | ok |
| --- | --- | --- | --- |
| 34 | `index.php?page=tags&s=list` | Typ als Chip, Balken hinter der Post-Zahl, Glocke / ⊘ / ✎ je Zeile | ☐ |
| 35 | Tab oben (z. B. Artist) anklicken | Nur diese Art bleibt sichtbar | ☐ |
| 36 | `index.php?page=pool&s=list` | Karten mit Cover, Filterfeld, Anzahl „n pools on this page“ | ☐ |
| 37 | Filterfeld tippen | Liste filtert sofort, Anzahl passt | ☐ |

## 8. Handy-Layout

| # | Aktion | Erwartet | ok |
| --- | --- | --- | --- |
| 38 | Fenster schmal ziehen (unter 760 px) oder Handy | Handy-Layout, Menü-Knopf statt Leiste, nichts überlappt | ☐ |
| 39 | Thumb lange drücken | Kontextmenü von steamy34 statt Browser-Menü | ☐ |

## 9. Nach einem Update

| # | Aktion | Erwartet | ok |
| --- | --- | --- | --- |
| 40 | Neue Skriptversion speichern, Seite laden | Toast „steamy34 updated to …“ mit „What's new“, Fenster zeigt den Changelog | ☐ |
| 41 | Einstellungen, Markierungen, Downloads prüfen | Alles aus der alten Version ist noch da | ☐ |

## 10. Extras dieser Fassung (nicht im Original)

Ein Schalter für alles: Settings → Extras → „steamy34 extras“.

| # | Aktion | Erwartet | ok |
| --- | --- | --- | --- |
| 42 | Eigener Download-Ordner gewählt, Downloads-Fenster → „Check the folder“ | Zusammenfassung (Dateien, Größe, gemerkte Posts) und drei Listen: fehlend, unbekannt, exakte Doppel; nichts wird gelöscht | ☐ |
| 43 | Bei „unbekannt“ auf „Mark N posts as downloaded“ | Die Posts erscheinen im Downloads-Fenster, „Undo“ in der Meldung nimmt die Marken zurück | ☐ |
| 44 | Post auf Watch later, Popup öffnen | Bei „Viewed / Downloaded“ erscheint „✓ Done“; Klick meldet „N still open“ mit „Next open“, nochmal Klick holt den Post auf die offene Liste zurück | ☐ |
| 45 | Collections öffnen | Die Karte „Watch later“ zeigt „… · N open“, solange Posts erledigt sind | ☐ |
| 46 | Settings → Privacy & data | Zeile „Last backup: …“ mit Datum; „✎ Your notes“ öffnet die Notizen-Liste, Suche filtert, „Delete“ mit Undo | ☐ |
| 47 | Settings → Extras → „steamy34 extras“ aus, Seite neu laden | Bibliothek-Check, Notizen-Knopf, „✓ Done“, „New for you“, Dossier-Eintrag, Bibliothek-Suche und die Doppel-Frage sind weg; wieder an → alles zurück | ☐ |
| 48 | Tampermonkey → steamy34 → Storage: `steamy34_lastbackup` und `steamy34_backup_nag` löschen, mit Notizen oder Sammlungen neu laden | Nach etwa 10 s eine ruhige Meldung „You have no backup yet…“ mit „Back up now“; Klick lädt eine Backup-Datei, die Meldung kommt nicht wieder | ☐ |

## 11. Extras: New for you, Dossier, Bibliothek, Doppel-Schutz

| # | Aktion | Erwartet | ok |
| --- | --- | --- | --- |
| 49 | Einen Künstler mit neuen Posts folgen, Seite laden | Following-Leiste zeigt „✨ New for you“ mit der Zahl; Klick öffnet das Fenster, oben die Prüfzeit | ☐ |
| 50 | Im Fenster einen Künstler wählen | Zeile mit „N new“, „Posts“ öffnet die Suche, „Dossier“ das Dossier; gespeicherte Suchen und die Watch-later-Zeile stehen darunter | ☐ |
| 51 | „Refresh counts“ anklicken | Meldung, dass die Zählung läuft; nach dem Schließen und Öffnen sind die Zahlen frisch | ☐ |
| 52 | Rechtsklick auf einen Tag → „Open the dossier“ | Fenster mit Typ, Follow-Status, Zahlen (Downloads, Favoriten, Sammlungen, Watch later, Notizen) und den neuesten Bildern; Menü schließt sich | ☐ |
| 53 | Im Dossier „Follow“ / „Unfollow“ | Knopf und Status wechseln sofort, die Following-Leiste passt nach dem nächsten Aufbau | ☐ |
| 54 | Downloads-Fenster → „Search your library“, nach Tag, Sammlung oder einem Notizwort suchen | Treffer mit Post-Nummer, Chips der Fundstellen (Downloads, Favoriten, Sammlungsname, Notes), Tags und Notiztext; Zähler stimmt | ☐ |
| 55 | Denselben Inhalt unter zwei Post-Nummern laden (Repost), zweiten Download starten | Rückfrage „You already have this file“ mit Link auf den ersten Post; „Cancel“ speichert nichts, „Download anyway“ speichert | ☐ |
| 56 | Datei über 64 MB laden | Keine Rückfrage (wird nicht gehasht), Download läuft normal; Einstellung „Doppel-Schutz“ aus → auch kleine Dateien ohne Rückfrage | ☐ |

## Wenn etwas klemmt

- Konsolenzeilen mit `[steamy34]` notieren – sie nennen den Bereich
  (`[steamy34] Tags page: …`).
- Bei den Extras: zuerst Settings → Extras prüfen (an?) und ob der eigene
  Download-Ordner gewählt ist; er wird für den Bibliothek-Check gebraucht.
- Rote Fehler mit Datei und Zeile kopieren; die Zeile passt zur Einzeldatei
  `Steamy34.js`, nicht zu einem Modul.
- Kurz beschreiben: Seite (URL ohne `id`), Aktion, erwartet, gesehen.
- Wiederholbar? Seite neu laden und nochmal probieren. Nur dann ist es ein
  echter Fehler und kein Zufall durch langsames Laden.

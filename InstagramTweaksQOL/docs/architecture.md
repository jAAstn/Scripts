# Architektur – Instagram Tweaks QOL+

## Modul-Graph

```
src/init.js  (Entry – Import-Reihenfolge = Ausführungsreihenfolge)
│
├─ src/reel-blocker.js ▸    (NEW v2.1: Datenschicht – injiziert Page-World-fetch-Patch,
│                            entfernt Reels aus Profil-Grid-Antworten VOR React)
├─ src/reel-skip.js ──────► src/selectors.js   (navPost, Reel-Skip-Timer)
├─ src/navigation.js ─────► src/selectors.js    (Tastatur, Mausrad, Rechtsklick-Schließen)
│                          └─ src/reel-skip.js  (nutzt navPost)
├─ src/rightclick-save.js  (CSS-Werbe-Blendung + Kontextmenü unterbinden)
├─ src/original-res.js     (srcset-Entfernung, eigener MutationObserver)
├─ src/media-fill.js       (Post-Bilder auf max. Viewport-/Originalgröße, hebt Instagrams 470-px-Inline-Limit auf)
├─ src/overlay-removal.js  (leere Overlay-Divs ausblenden, eigener MutationObserver)
├─ src/like-next.js        (1-Klick Like + Weiter)
├─ src/memory-saver.js     (Videos pausieren, alte Artikel ausblenden – nur Ausblenden)
├─ src/double-tap.js       (Double-Tap-Like aus)
└─ src/scroll-wall.js      (Vollbild-Scroll-Wand, eigenständiger Block)
```

`reel-blocker.js` wird **als erstes** importiert (Datenebene wird installiert, bevor DOM-Module laufen). Die Hinweise „▸ NEW“-Kennzeichnung sind dokumentarisch – `init.js` importiert `reel-blocker.js` vor `reel-skip.js`.

`src/version.js` liefert die Versionsnummer für `build.js` (eine Quelle für `@version`).

## Ausführungsreihenfolge & Seiteneffekte

Alle Module registrieren ihre Effekte direkt beim Import (Event-Listener, MutationObserver, CSS). Die Reihenfolge in `init.js`: `reel-blocker.js` **zuerst** (Datenebene muss installiert sein, bevor DOM-Module greifen), dann Navigation/Eingabe, dann Bild-/Feed-Verbesserungen, Scroll-Wall zuletzt – Lehne an die alte Einzeldatei-Struktur an. Die Reihenfolge der beiden `contextmenu`-Listener ist relevant für die Dokumentation, nicht fürs Verhalten (beide rufen nur `preventDefault` auf).

## React-Kompatibilitäts-Prinzip (seit FIX 1 v2.0)

Instagram baut die Seite mit React (Comet). React hält eine interne Abbildung seiner Fiber-Knoten auf die echten DOM-Knoten. **Wer solche Knoten hinter Reacts Rücken entfernt oder verschiebt, crasht React beim nächsten Reconciliation** mit `Failed to execute 'removeChild' on 'Node': The node to be removed is not a child of this node` – Instagram zeigt dann „Something went wrong“ (v2.0-Verhalten von `rebalanceGrid`, Ursache des v2.1-Fixes).

Deshalb gilt für alle Module:
- **React-verwaltete Knoten nie per `remove()` entfernen oder per `appendChild()` verschieben.**
- Ausblenden per `display:none`/`visibility:hidden` ist sicher: Flex-/Grid-Layout ignoriert `display:none`-Items (kein sichtbarer Platz), der Knoten bleibt React erhalten.
- Attribut-/Style-Änderungen (z. B. `srcset` entfernen in `original-res.js`) sind unkritisch.

Betroffen umgestellt: `memory-saver.js` (Reel-Zellen ausblenden statt entfernen/verschieben, alte Artikel ausblenden statt `remove()`, `stripHeaderBlocks` gestrichen – das CSS blendet Stories-/Reels-Strips schon aus) und `overlay-removal.js` (Overlay-Divs ausblenden statt entfernen).

**Wie Reels aus dem Profil-Grid verschwinden (seit v2.1):** Die ehrliche Erkenntnis aus v2.0 war, dass der 5-Spalten-Zwang auf DOM-/CSS-Ebene mit React kollisionsfrei **nicht** lösbar ist:
- **Zellen verschieben** (v1 `rebalanceGrid`) crasht React (`removeChild`-Fehler).
- **Ausblenden per `display:none`** hinterlässt Löcher, weil die Zeilen feste Kapazität haben und nichts nachrückt.
- **`display:contents`-Experiment** (Reihen auflösen + Container-Wrap) machte je nach Layout das Grid leer oder stapelte Beiträge.

Deshalb setzt v2.1 auf **Dateninterception** (statt DOM-/CSS-Manipulation) – siehe eigenes Kapitel unten: Reels werden aus der Profil-Grid-Antwort entfernt, **bevor React sie rendert**. `memory-saver.js` enthält keinen Grid-Umbau mehr. Grundregel bleibt: **Styles ja, Knoten-Umbau nie** – idealerweise gar kein DOM-Eingriff (datengetrieben).

## Dateninterception statt DOM-Mutation (seit v2.1)

**Problem:** Reels im Profil-Grid lassen sich im DOM nicht kollisionsfrei entfernen (s. o.). Die robuste Lösung ist, sie **auf der Datenschicht** zu blocken, bevor React sie überhaupt rendert.

**Umsetzung (`src/reel-blocker.js`):**

1. Ein in sich geschlossenes Page-World-IIFE (`INTERCEPTOR`) wird per dynamischem `<script>`-Tag **in den Seiten-Hauptkontext injiziert**. Dort läuft es als normales Seitenskript, nicht in Tampermonkeys Sandbox.
2. Das IIFE patcht `window.fetch` im Seiten-Hauptkontext – **genau dort, wo React sie aufruft**. Ein Patch in der Sandbox würde React nicht treffen.
3. Bei jeder `fetch`-Antwort prüft der Patch: Ist es ein Profil-Grid-Payload? Dann werden die Reels entfernt und die Antwort neu aufgebaut. **Der `fetch`-Aufrufer bekommt nie ein Reel** → React rendert keine Reel-Zelle.
4. **Timing für die erste Screenful:** `@run-at document-start` im Header → der Patch sitzt, bevor React seinen ersten Profil-Grid-Fetch auslöst.

**Erkannte Profil-Grid-Shapes (nur Profil-Grid, bewusst eng):**

| Form | Pfad | Reel-Erkennung |
|---|---|---|
| **GraphQL** | `data.user.edge_owner_to_timeline_media.edges[].node` | `node.__typename === 'GraphReel'` |
| **REST** | `/api/v1/feed/user/{id}/` `items[]` | `item.is_reel_media === true` bzw. `item.product_type === 'clips'` |

Diese zwei Formen liefern bei Instagram Web die Profil-Grid-Daten (Quelle: `scroll-wall.js` nutzt dieselben Endpunkte). Für die REST-`items[]`-Form wird zusätzlich die URL geprüft (nur Profil-Feed) – die `items[]`-Form existiert auch in Home-/Tagged-Feeds, die **nicht** angefasst werden. Der GraphQL-`edge_owner_to_timeline_media`-Shape ist eindeutig dem Profil-Grid zugeordnet, daher reicht dort die Formerkennung ohne URL-Guard.

**Defensiv-Design (wirft nie):** Nicht-JSON, lesbare Fehler, unbekannte Form → Antwort unverändert. `page_info`/`next_max_id`/`more_available` werden erhalten, damit die Pagination weiterläuft; nach dem Entfernen von Reels wird `page_info.has_next_page` angepasst, falls nichts übrig bliebe.

**Konsequenzen für andere Module:** `original-res.js` und `overlay-removal.js` beobachten jetzt `document.documentElement` statt `document.body` – nötig für `@run-at document-start` (body ist beim Laden noch `null`). `memory-saver.js` tut nur noch Memory-Saver (Videos pausieren, Artikel ausblenden, Stories-/Reels-Strip per CSS ausblenden) – kein Grid-Umbau mehr.

**Grenze (ehrlich):** Auf Chrome MV3 könnte die Page-World-Injektion theoretisch einen allerersten synchronen Grid-Fetch verpassen – dann enthält nur die erste Screenful noch Reels; sämtliche Scroll-Pagination ist sauber gefiltert. Der Patch wirft nie, selbst wenn Instagram sein Payload ändert.

## Duplicate-Guard

Das Bundle ist in eine IIFE gewickelt (Banner/Footer aus `build.js`). Beim Start prüft es `window.__igTweaksQOLActive` und bricht ab, falls bereits eine Instanz läuft. Das verhindert Doppel-Ausführung bei doppelter Installation.

## Scroll-Wall-Besonderheiten

Der Block aus der alten Einzeldatei wurde **nur entminifiziert, nicht umgeschrieben**. Bewusst erhaltenswerte (und teils seltsame) Eigenheiten:

- **`XMLHttpRequest.prototype.send` wird beim Wand-Aufbau deaktiviert** (leere Funktion) – alle XHR-Seitenabfragen sterben, sobald die Wand einmal gebaut wurde.
- **`document.body` wird durch einen neuen `<body>` ersetzt** – die Scroll-Wand übernimmt den kompletten Viewport.
- **50-ms-Polling** in `injectLoadAllButton`: Der „Load Images“-Button wird gesucht, bis ein passender Container gefunden ist. Das Polling läuft auch nach erfolgreichem Einfügen weiter (Original-Verhalten, da der Retry an `target` gekoppelt ist).
- **`devide_id`** (Tippfehler) im Timeline-API-Parameter wurde absichtlich beibehalten.
- **queryId-Weg ist faktisch tot:** `startFeed` sucht die GraphQL-queryId in Instagrams gebündelten Scripts, aber `fetchFeed` nutzt nur die REST-Endpunkte (`/api/v1/feed/...`). Da der initiale `fetchFeed()`-Aufruf synchron vor allen Promise-Callbacks läuft und `canFetch` auf `false` setzt, greifen die queryId-Zweige praktisch nie – nur wenn der Profil-Fetch früh `return`t (kein `userId`), könnten sie später greifen. Struktur bewusst so belassen.
- **Trusted Types:** `createPolicy('default', { createHTML })` wird registriert, damit die `innerHTML`-Zuweisungen unter Trusted Types laufen.
- Die beiden Button-Markup-Strings (`TAB_MARKUP`, `POST_MARKUP`) und der `igBigContainer`-HTML-Aufbau sind **wertgleich** zum Original (per Vergleich gegen die Git-Version verifiziert).

## Einstieg für neue Features

1. Passendes Modul finden (Tabelle im `README.md`) oder neues Modul in `src/` anlegen und in `init.js` importieren.
2. Selektoren, die mehrere Module brauchen, in `src/selectors.js` exportieren.
3. `npm run lint && npm run build -- --no-bump && npm run test:smoke`.
4. Für den Changelog: Version in `src/version.js` manuell anheben und Eintrag in `CHANGELOG.md` (oben) ergänzen.

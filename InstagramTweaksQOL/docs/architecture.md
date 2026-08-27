# Architektur – Instagram Tweaks QOL+

## Modul-Graph

```
src/init.js  (Entry – Import-Reihenfolge = Ausführungsreihenfolge)
│
├─ src/reel-skip.js ──────► src/selectors.js   (navPost, Reel-Skip-Timer)
├─ src/navigation.js ─────► src/selectors.js    (Tastatur, Mausrad, Rechtsklick-Schließen)
│                          └─ src/reel-skip.js  (nutzt navPost)
├─ src/rightclick-save.js  (CSS-Werbe-Blendung + Kontextmenü unterbinden)
├─ src/original-res.js     (srcset-Entfernung, eigener MutationObserver)
├─ src/overlay-removal.js  (leere Overlay-Divs ausblenden, eigener MutationObserver)
├─ src/like-next.js        (1-Klick Like + Weiter)
├─ src/memory-saver.js     (Videos pausieren, Feed-/Grid-Cleanup – nur Ausblenden, kein Entfernen)
├─ src/double-tap.js       (Double-Tap-Like aus)
└─ src/scroll-wall.js      (Vollbild-Scroll-Wand, eigenständiger Block)
```

`src/version.js` liefert die Versionsnummer für `build.js` (eine Quelle für `@version`).

## Ausführungsreihenfolge & Seiteneffekte

Alle Module registrieren ihre Effekte direkt beim Import (Event-Listener, MutationObserver, CSS). Die Reihenfolge in `init.js` entspricht der alten Einzeldatei: Navigation zuerst, Bild-/Feed-Verbesserungen, Scroll-Wall zuletzt. Die Reihenfolge der beiden `contextmenu`-Listener ist relevant für die Dokumentation, nicht fürs Verhalten (beide rufen nur `preventDefault` auf).

## React-Kompatibilitäts-Prinzip (seit FIX 1 v2.0)

Instagram baut die Seite mit React (Comet). React hält eine interne Abbildung seiner Fiber-Knoten auf die echten DOM-Knoten. **Wer solche Knoten hinter Reacts Rücken entfernt oder verschiebt, crasht React beim nächsten Reconciliation** mit `Failed to execute 'removeChild' on 'Node': The node to be removed is not a child of this node` – Instagram zeigt dann „Something went wrong“ (v2.0-Verhalten von `rebalanceGrid`, Ursache des v2.1-Fixes).

Deshalb gilt für alle Module:
- **React-verwaltete Knoten nie per `remove()` entfernen oder per `appendChild()` verschieben.**
- Ausblenden per `display:none`/`visibility:hidden` ist sicher: Flex-/Grid-Layout ignoriert `display:none`-Items (kein sichtbarer Platz), der Knoten bleibt React erhalten.
- Attribut-/Style-Änderungen (z. B. `srcset` entfernen in `original-res.js`) sind unkritisch.

Betroffen umgestellt in v2.1: `memory-saver.js` (Reel-Zellen ausblenden statt entfernen/verschieben, alte Artikel ausblenden statt `remove()`, `stripHeaderBlocks` gestrichen – das CSS blendet Stories-/Reels-Strips schon aus) und `overlay-removal.js` (Overlay-Divs ausblenden statt entfernen).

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

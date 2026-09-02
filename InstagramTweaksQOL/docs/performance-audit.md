# Performance-Audit – Instagram Tweaks QOL+

Bestandsaufnahme der DOM-Beobachtung und potenzieller Hot-Spots. Instagram baut den Feed kontinuierlich um (Infinite Scroll), daher sind MutationObserver unvermeidlich – die Frage ist nur, wie teuer jeder Callback ist.

## Observer & Listener im Überblick

| Wo | Beobachtet | Optionen | Kosten |
|---|---|---|---|
| `reel-blocker.js` | – (Page-World-`fetch`-Patch) | kein Observer | **vernachlässigbar** – patcht nur `window.fetch` im Seiten-Hauptkontext; pro Profil-Grid-Antwort ein `JSON.parse`/`stringify` des Antwort-Bodys, kein DOM-Scan, keine Layout-Arbeit, kein rAF-Loop. |
| `original-res.js` | `document.documentElement` | `childList` + `subtree` + `attributes` mit `attributeFilter: ['srcset']` | **günstig** – nur `srcset`-Attribut-Änderungen lösen aus; Scan ist `querySelectorAll('img[srcset]')` über den ganzen DOM, aber nur bei tatsächlicher Attributänderung. (@run-at document-start: `documentElement` statt `body`, da body beim Laden noch null sein kann.) |
| `overlay-removal.js` | `document.documentElement` | `childList` + `subtree` | **mittel** – feuert bei JEDER Knotenänderung; Scan ist `querySelectorAll` über den gesamten DOM. Da Instagram ständig Knoten austauscht, läuft das häufig. Die Selektor-Kette (`div.x1ey2m1c…`) ist aber eng gefasst. (@run-at document-start: `documentElement` statt `body`.) |
| `memory-saver.js` | `document.body` | `childList` + `subtree` | **mittel, aber debounced** – der Callback ist `requestAnimationFrame`-gedrosselt (`scheduleScrub`), maximal 1× pro Frame. Seit v2.1 ohne Grid-Umbau (reines Memory-Saver + Strip-CSS). |
| `double-tap.js` | – | Event-Listener (`dblclick`, Capture) | vernachlässigbar. |
| `navigation.js` | – | Event-Listener (keydown, wheel, contextmenu) | vernachlässigbar. |
| `rightclick-save.js` | – | Event-Listener (contextmenu) + 1× CSS | vernachlässigbar. |
| `like-next.js` | – | Event-Listener (click) | nur bei Klick auf `<img>` in `<article>`. |
| `scroll-wall.js` | – | 50-ms-Polling (`injectLoadAllButton`) + `resize`-Listener | **Achtung:** Das Polling läuft dauerhaft (auch nach erfolgreichem Einfügen) – 20 `querySelector`-Aufrufe/Sekunde, günstig, aber unnötig. Siehe Roadmap (Scroll-Wall-Sanierung). |

## Hot-Spots im Memory-Saver (rAF-Loop)

Seit v2.1 ist der teure Grid-Umbau (`rebalanceGrid`/`enforceFiveColumns`, `display:contents`-Versuche, `stripHeaderBlocks`) **komplett entfernt** – das Reel-Blocking übernimmt `reel-blocker.js` auf der Datenschicht und kostet keinen einzigen DOM-Scan. Was vom `scheduleScrub`-Loop pro Frame übrig bleibt:

1. **`hideVideos(document)`** – `querySelectorAll('video')` über den ganzen DOM. Günstig, weil `<video>` selten ist. Pausiert Videos und setzt `visibility:hidden` auf Artikel.
2. **`cleanupPosts()`** – `querySelectorAll('article:not([data-script-cleaned])')` + `getBoundingClientRect()` pro Artikel (nur wenn ≥ 70 Artikel). `getBoundingClientRect` erzwingt Layout – bei < 70 Artikeln gibt es den frühen `return`, also praktisch nur auf langen Feeds relevant.

## Empfehlungen (nur falls nötig)

- **`overlay-removal.js` mit dem Memory-Saver-Loop koppeln:** Zwei Observer auf `childList+subtree` doppeln die Arbeit (einer auf `documentElement`, einer auf `document.body`). Denkbar: ein gemeinsamer Observer, der beide Scans im selben rAF-Batch ausführt. **Nicht in v2.1 gemacht** – Logik-Änderung, kein reines Umbenennen.
- **Scroll-Wall-Polling beenden:** Nach erfolgreichem Einfügen des Buttons könnte das Polling stoppen (derzeit läuft es ewig). Siehe Roadmap.

## Fazit

Für ein privates Script ist der Performance-Fußabdruck akzeptabel: Die teuren Scans sind auf Profil-/Feed-Seiten konzentriert, rAF-debounced und die Selektor-Strings sind eng. Der einzige Dauerläufer ist das 50-ms-Polling der Scroll-Wall – günstig, aber der einfachste Kandidat für eine künftige Bereinigung.

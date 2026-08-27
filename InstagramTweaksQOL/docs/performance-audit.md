# Performance-Audit – Instagram Tweaks QOL+

Bestandsaufnahme der DOM-Beobachtung und potenzieller Hot-Spots. Instagram baut den Feed kontinuierlich um (Infinite Scroll), daher sind MutationObserver unvermeidlich – die Frage ist nur, wie teuer jeder Callback ist.

## Observer & Listener im Überblick

| Wo | Beobachtet | Optionen | Kosten |
|---|---|---|---|
| `original-res.js` | `document.body` | `childList` + `subtree` + `attributes` mit `attributeFilter: ['srcset']` | **günstig** – nur `srcset`-Attribut-Änderungen lösen aus; Scan ist `querySelectorAll('img[srcset]')` über den ganzen DOM, aber nur bei tatsächlicher Attributänderung. |
| `overlay-removal.js` | `document.body` | `childList` + `subtree` | **mittel** – feuert bei JEDER Knotenänderung; Scan ist `querySelectorAll` über den gesamten DOM. Da Instagram ständig Knoten austauscht, läuft das häufig. Die Selektor-Kette (`div.x1ey2m1c…`) ist aber eng gefasst. |
| `memory-saver.js` | `document.body` | `childList` + `subtree` | **mittel, aber debounced** – der Callback ist `requestAnimationFrame`-gedrosselt (`scheduleScrub`), maximal 1× pro Frame. Enthält die teuersten Scans (s. u.). |
| `double-tap.js` | – | Event-Listener (`dblclick`, Capture) | vernachlässigbar. |
| `navigation.js` | – | Event-Listener (keydown, wheel, contextmenu) | vernachlässigbar. |
| `rightclick-save.js` | – | Event-Listener (contextmenu) + 1× CSS | vernachlässigbar. |
| `like-next.js` | – | Event-Listener (click) | nur bei Klick auf `<img>` in `<article>`. |
| `scroll-wall.js` | – | 50-ms-Polling (`injectLoadAllButton`) + `resize`-Listener | **Achtung:** Das Polling läuft dauerhaft (auch nach erfolgreichem Einfügen) – 20 `querySelector`-Aufrufe/Sekunde, günstig, aber unnötig. Siehe Roadmap (Scroll-Wall-Sanierung). |

## Hot-Spots im Memory-Saver (rAF-Loop)

Der `scheduleScrub`-Loop pro Frame:

1. **`hideVideos(document)`** – `querySelectorAll('video')` über den ganzen DOM. Günstig, weil `<video>` selten ist. Pausiert Videos und setzt `visibility:hidden` auf Artikel.
2. **`rebalanceGrid()`** – **teuerster Einzel-Scan:** `querySelectorAll('main div._ac7v')` (Profil-Grid), danach pro Zeile `querySelectorAll` + DOM-Verschiebungen (`appendChild` zwischen Zeilen). Läuft nur auf Profil-Seiten mit Grid – dort aber bei JEDER Mutation, auch wenn nichts Relevantes passiert ist. Verbesserungsidee: nur ausführen, wenn sich im `main`-Bereich etwas geändert hat, oder die Zellen-Verschiebung nur bei tatsächlicher Reel-Entfernung triggern.
3. **`stripHeaderBlocks(document)`** – `querySelectorAll` nach Stories/Reels-Headern; billig.
4. **`cleanupPosts()`** – `querySelectorAll('article:not([data-script-cleaned])')` + `getBoundingClientRect()` pro Artikel (nur wenn ≥ 70 Artikel). `getBoundingClientRect` erzwingt Layout – bei < 70 Artikeln gibt es den frühen `return`, also praktisch nur auf langen Feeds relevant.

## Empfehlungen (nur falls nötig)

- **Reihenfolge im rAF-Loop drehen:** `stripHeaderBlocks` und `cleanupPosts` sind billiger als `rebalanceGrid`. Wenn `rebalanceGrid` früh `return`t (kein Profil-Grid), spart man nichts – die Reihenfolge ist also eher kosmetisch.
- **`overlay-removal.js` mit dem Memory-Saver-Loop koppeln:** Zwei Observer auf `childList+subtree` des Body doppeln die Arbeit. Denkbar: ein gemeinsamer Observer, der beide Scans im selben rAF-Batch ausführt. **Nicht in v2.0 gemacht** – Logik-Änderung, kein reines Umbenennen.
- **Scroll-Wall-Polling beenden:** Nach erfolgreichem Einfügen des Buttons könnte das Polling stoppen (derzeit läuft es ewig). Siehe Roadmap.

## Fazit

Für ein privates Script ist der Performance-Fußabdruck akzeptabel: Die teuren Scans sind auf Profil-/Feed-Seiten konzentriert, rAF-debounced und die Selektor-Strings sind eng. Der einzige Dauerläufer ist das 50-ms-Polling der Scroll-Wall – günstig, aber der einfachste Kandidat für eine künftige Bereinigung.

# Disable Middle & Extra Mouse Buttons

Chromium-Extension (MV3). Blockiert:

- **Button 1 (Mittelklick)** – Autoscroll. Auf Links wird der Link im Tab
  *neben* dem aktuellen geöffnet (wie es der Browser sonst tun würde), damit
  der aktuelle Tab nicht navigiert.
- **Button 3 & 4 (Zurück/Vor, X1/X2)** – Browser-History.

Dateien: [manifest.json](manifest.json), [content.js](content.js),
[background.js](background.js), [disable-contextmenu-r34.js](disable-contextmenu-r34.js).

## Wie Chromium das entscheidet (und warum iframes das kaputt machen)

Die Navigation liegt **nicht** bei der Seite, sondern im Browser-Prozess:

```
RenderWidgetHostImpl::OnMouseEventAck()   // nur wenn ack != kConsumed
  → WebContentsImpl::HandleMouseEvent()    // nur bei kMouseUp
    → NavigationController::GoBack()/GoForward()
```

Zwei Konsequenzen, die den iframe-Fall erklären:

1. Entscheidend ist das **mouseup**, nicht das mousedown/pointerdown. Ein
   Handler, der nur `mousedown` blockt, lässt die Navigation zu.
2. Der Ack kommt aus dem Frame, in dem das Event landet. Der Druck auf ein
   cross-origin-iframe (YouTube, Video-Player) landet in **diesem** Frame –
   ein Handler im Top-Frame sieht davon nichts.

Deshalb injiziert `content.js` in **alle** Frames auf `window`/capture und
blockt `pointerdown`, `pointerup`, `mousedown`, `mouseup`, `auxclick`, `click`
und `dblclick`.

Dabei wird **ausschliesslich `preventDefault()`** gesetzt, die Propagation läuft
weiter. Der Browser braucht nur den „konsumiert"-Ack für History und Autoscroll –
die Seite soll die Seitentasten weiterhin bekommen (rule34 Combined Scripts
nutzt X1 zum Favorisieren, das Tag-Overlay den Mittelklick).

## v3.7 – Seitentasten bleiben für die Seite nutzbar

In v3.6 stand zusätzlich `stopImmediatePropagation()`. Das hat auch die
**Seiten-Scripts** abgeschnitten: der X1-Favorisieren-Handler der Combined
Scripts (und der Mittelklick im Tag-Overlay) liefen nie wieder an, die Seitentasten
waren für die Seite komplett tot. Weggelassen – für den Browser ist `preventDefault()`
allein maßgeblich.

## v3.6 – iframe-Fix (Ausgangsstand des Problems)

Bisher ist es unter Chromium 155 (Brave 1.98 Nightly) passiert, dass Button 3/4
über einem Video-iframe trotzdem zurück/vor navigiert haben, unter Chromium 142
nicht. Zwei Änderungen:

- **`match_about_blank` + `match_origin_as_fallback`**: Ohne die Flags bekam der
  Content-Script in `about:blank`-/`blob:`-/`srcdoc`-Frames **gar nichts**
  injiziert – und dort laufen bei vielen Playern genau die Videos. Dann konnte
  nichts konsumiert werden, also hat der Browser navigiert.
- **Sicherheitsnetz im Background**: Jeder blockierte 3/4-Druck wird gemeldet und
  Frame 0 informiert. Taucht danach trotzdem eine History-Navigation auf
  (`popstate` bei SPA-Seiten, `pageshow`/`navigation.type === 'back_forward'`
  bei bfcache bzw. neuem Dokument), nimmt der Top-Frame sie mit
  `history.forward()`/`history.back()` zurück. Das greift genau dann, wenn
  Chromium den Ack eines Child-Frames nicht mehr für die Tab-Navigation wertet –
  was sich zwischen 142 und 155 geändert haben muss, weil Browser- und
  Blink-Seite des Codepfades identisch sind.

Der Tippfehler `e.stoppropagation` in `disable-contextmenu-r34.js` ist
mitgefixt (Blockade des Kontextmenüs auf oppai.stream lief vorher nur über
`preventDefault`, die Propagation lief weiter).

### Nachteile des Sicherheitsnetzes

Kommt es wirklich zur Navigation, gibt es ein kurzes Zappeln (Seite ist schon
gewechselt und geht sofort wieder zurück). Bei SPA-Seiten (gleiches Dokument)
ist das unsichtbar, weil nur die History-Index wandert. Das Fenster ist 1,5 s
breit und greift ausschließlich, wenn derselbe Script den Druck zuvor selbst
blockiert hat – ein echter Browser-Back per Tastatur wird nicht zurückgenommen.
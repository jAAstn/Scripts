# Performance-Audit — kritische Stellen in diesem Stand (9.0.4-persoenlich)

Dieser Build enthält gezielte Performance/Korrektheits-Fixes aus dem
Upstream (insbesondere `fix/tab-reinit-focus-burst`) sowie die persönlichen
Änderungen. Die wichtigsten Hotspots und wie sie abgesichert sind:

## 1. Tab-Reinit „Fokus-Burst“ → OOM-Schutz

**Problem:** Viele suspendierte Tabs, die fast gleichzeitig `status === 'complete'`
feuern (z. B. Fenster nach Idle wieder fokussiert), riefen jeweils unbegrenzt
`initialiseSuspendedTab()` auf. Jeder Aufruf machte Storage-Reads, ein
`chrome.tabs.sendMessage('initTab')` mit Retries und eine Queue-Enqueue —
gemessen als „Out of Memory“-Crash bei 15–20+ Tabs innerhalb ~130 ms.

**Maßnahmen (Auswahl):**
- **Rate-Limiting:** max. ~5 `initTab`-Sends pro Intervall (statt unbegrenzt).
- **Echte Parallelitäts-Grenze:** ein Job hält seinen Slot, bis die reale
  Arbeit fertig ist (nicht nach fester Zeit → kein unbeschränkter In-Flight).
- **Shared Cancellation Token** (`_initSuspendedTabTokenByTabId`): bei
  `onRemoved`, Reinit-/Navigation und `discarded` wird die Arbeit sofort
  abgebrochen (auch mitten in `sendInitTabMessageWithRetry()`), statt bis zu
  ~6 s Retry-Budget zu warten und einen Slot zu blockieren.
- **Frische Überprüfung** kurz vor dem tatsächlichen Send: der Tab muss noch
  suspendiert, dieselbe URL und nicht `discarded` sein (sonst kein Send,
  kein anschließender `queueTabCheck`).

## 2. Favicon-Puffergröße (renderer-Gemeinsam)

**Problem:** `buildFaviconMeta()` arbeitete auf nativer Auflösung (z. B.
512×512) → viele Uint8ClampedArray + PNG-Encodings. Alles in einem
gemeinsamen Renderer-Prozess (alle `suspended.html` = gleiche Origin) trieb
den V8-Memory-Allocator gegen ~4 GB.

**Fix:** Canvas auf max. 128 px Begrenzung plus `FAVICON_META_VERSION`,
damit bereits gecachte übergroße Favicons als ungültig gelten und neu
(klein) gebaut werden (Selbstheilung bestehender Profile).

## 3. Log-Buffer & Debug-Seite

- **Log-Merge:** `_appendSorted()` überspringt den Voll-Sort des Buffers, wenn
  neue Einträge bereits chronologisch passen (häufiger Fall).
- **`onUpdated`-Listener:** macht nur noch bei betroffenen Keys
  (`status`/`discarded`/`audible`/`pinned`) etwas; reine `frozen`-Ereignisse
  kosten nichts mehr.
- **Debug-Seite:** `fetchTabInfo()` vermeidet überlappende Läufe (ein
  Follow-up, nicht ein Run pro Focus-Event), begrenzt Parallelität und patcht
  Ergebnisse live.
- **`mapWithConcurrency()` / Semaphore:** verhindert, dass beim Bericht-Erzeugen
  hunderte Nachrichten gleichzeitig an den Service-Worker gehen.

## 4. Persönliche Ergänzungen — Betrachtungspunkte

- **Custom Auto-Suspend Times:** `getSuspendTimeMsForUrl` liest die Storage-
  Liste + do einen Regex/Wildcard/Substring-Match pro Tab. Bei sehr großen
  Listen (`parseCustomSuspendTimes` wächst linear) lohnt ein Blick auf das
  Matching (erster Treffer gewinnt; Reihenfolge = Zeilenreihenfolge).
- **History-Cleanup:** ein `chrome.history.deleteUrl` pro suspendiertem Tab —
  bewusst sofort nach dem Update, um Verlauf zu sparen, aber bei sehr großen
  Stapeln sind viele parallele Calls möglich.
- **Favicon-Passthrough:** begrenzt auf `data:` · < 16 KB, damit
  `generateSuspendedUrl` nicht unbegrenzt wächst.

## Empfohlene Checks vor einem Release

1. `node --check js/*.js` / ESLint (0 Fehler gegen Upstream-Master).
2. JSON-Validierung `manifest.json` + `_locales/en/messages.json`.
3. Fokus-Burst-Szenario: viele suspendierte Tabs, Fenster-Fokus-Wechsel, kein
   Crash und Log-Dualität scharf.
4. Drive-Backup einmal mit echtem Secret (PKCE-Fluss) testen.
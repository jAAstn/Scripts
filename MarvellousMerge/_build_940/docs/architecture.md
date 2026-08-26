# Architecture — The Marvellous Suspender (Stand 9.0.4-persoenlich)

Kurzüberblick über die Kernstruktur dieses Builds. Basis ist der Upstream
`gioxx/MarvellousSuspender` (Manifest V3, MV3-Service-Worker). Dieser Stand
fügt dem offiziellen Code die persönlichen Änderungen hinzu (siehe CHANGELOG).

## Grobe Modul-Karte (src/js)

| Modul | Rolle |
|---|---|
| `background.js` | MV3-Service-Worker; Tab-Event-Dispatching, Alarme, Startup-Checks, interne Nachrichten-Routing |
| `tgs.js` | Kern-Logik: Suspend/Unsuspend, Custom Auto-Suspend Times, Suspended-URL-Erzeugung, History-Cleanup |
| `gsStorage.js` | Einstellungs-Keys + Defaults (u. a. `CUSTOM_SUSPEND_TIMES`) |
| `gsUtils.js` | Helfer: `generateSuspendedUrl`, Favicon-Passthrough, Log-Buffer, i18n |
| `gsTabSuspendManager.js` / `gsTabDiscardManager.js` | Suspend-Queue bzw. Discard-Manager; Effektiv-Timeout-Logik |
| `gsSession.js` / `gsBackup.js` | Session-Speicherung / Drive-Backup (OAuth/PKCE) |
| `gsTabCheckManager.js` / `gsTabQueue.js` | Responsiveness-Checks und begrenzte parallele Ausführung |
| `gsFavicon.js` | Favicon-Fingerprint/Cache (größenbegrenzt) |
| `suspended.js` / `contentscript.js` | Suspended-Page bzw. Inhaltsskript; `'initTab'`-Pfad |
| `options.js` / `popup.js` / `history.js` + `.html` | UI-Seiten |

## Ablauf beim Suspendieren

1. `gsTabSuspendManager` meldet einen Tab zum Suspend an (Queue, begrenzt).
2. `tgs.js` ermittelt die effektive Zeit: **Custom-Auto-Suspend-Regel** (falls
   eine positive Regulierung Matcht) gewinnt gegen Global- und Battery-Timeout.
   Eine `0`-Regel = nie suspendieren.
3. `gsUtils.generateSuspendedUrl(...)` baut die `#ttl/…&uri=…[&favicon=…]`-URL
   (Favicon nur für `data:`-URLs < 16 KB).
4. Nach dem `chrome.tabs.update` entfernt `tgs.removeTabHistoryForSuspendedTab()`
   den Platzhalter aus der Historie.

## Unsuspend / Reinit (Fix-Burst)

Der Fix-Branch `fix/tab-reinit-focus-burst` bereinigt die „Tab-Reinit“-Logik:
`suspended.js` läuft bei jedem `status === 'complete'` eine
`initialiseSuspendedTab()`. Diese Arbeit ist über ein Token (`_initSuspendedTabTokenByTabId`)
und einen Rate-Limiter begrenzt, damit ein Fokus-Burst (viele Tabs fast
gleichzeitig „complete“) das Extension nicht mit OOM crashen lässt. Details zu
den iteriert gefundenen Lücken stehen im CHANGELOG unter [9.0.3] → Fixed.

## Persönliche vs. Upstream-Dateien

Eine aktuelle Liste der dateien, die persönlich verändert wurden, steht im
`CHANGELOG.md`-Abschnitt `[9.0.4] (persönlich)`. Der Merge erfolgt über das
Skript `tools/merge-personal.cjs` (Anker-Edits) wiederholbar auf eine frische
Upstream-`src/`-Verzweigung.
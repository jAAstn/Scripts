# Context — Warum dieser Stand existiert

Diese Verzweigung ist Teil des privaten Merge-Projekts „MarvellousMerge“, das
die offizielle Open-Source-Extension *The Marvellous Suspender* (TMS) auf den
aktuellen Stand bringt und dabei eigene, persönliche Verbesserungen dauerhaft
erhält.

## Ausgangslage

- Upstream: <https://github.com/gioxx/MarvellousSuspender>, Version 9.0.3 als
  „Unreleased“-Stand auf `master`.
- Eigene Änderungen (seit 9.0.1) dürfen bei jedem Upstream-Update nicht
  verloren gehen und sollen auf die jeweils neueste Version gemergt werden.
- Gleichzeitig soll die aktuellste Upstream-Entwicklung (inkl. des
  Bugfix-Branches `fix/tab-reinit-focus-burst`) einfließen.

## Zweck der Commits

- **master + fix-Burst:** nimmt alle Verbesserungen aus
  `fix/tab-reinit-focus-burst` (Reinit-/Fokus-Burst-OOM-Fixes) auf den
  aktuellen `master`-Stand auf. Das war ein sauberer Fast-Forward, weil `master`
  bereits ein Vorfahr des Fix-Branches war.
- **Persönliche 9.0.4:** übernimmt die 7 persönlichen Änderungen (Custom
  Auto-Suspend Times, Popup-Zeitanzeige, Favicon-Durchreichung,
  History-Cleanup, ZeroRAM-Migration, eigene Icons, Alt+Q/A/S/D) auf diesen
  Stand und hebt die Version auf 9.0.4.

## Wichtige Randbedingungen

- **Build braucht ein Gitignored Geheimnis:** `npm run build` bricht ohne
  `src/js/gsOauthSecrets.local.js` ab (echter Drive-OAuth-Client-Secret). Ohne
  sie wäre der PKCE-Fallback für Brave/Vivaldi im Paket defekt. „Load unpacked“
  direkt aus `src/` benötigt sie nicht.
- **CRX-Identität:** Die signierte CRX (`key.pem`) hat die feste
  Extension-ID `ohmdliigpdefnkpcbgjmkhciiepliaab`. ZIP / Load unpacked leiten
  ihre ID aus dem Inhalt ab (`noogafoofpebimajpfpamcfhoaifemoa`) und ändern
  sich bei jeder Dateiänderung.
- **Deutschsprachige Dokumentation:** Die persönliche Doku ist bewusst deutsch;
  der Upstream-Code as Kommentars und CHANGELOG englisch. Beide Welten sind in
  diesem Ordner nebeneinander dokumentiert.
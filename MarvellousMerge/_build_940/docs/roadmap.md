# Roadmap — nächste Schritte für 9.0.4-persoenlich

Ein realistischer Ausblick, wo es nach diesem Stand hingehen kann. Es ist
bewusst eine Ideenliste, kein festes Versprechen — einzelne Punkte können je
nach Bedarf priorisiert oder verworfen werden.

## Kurzfristig (Verifizierung von 9.0.4)

- [ ] **Funktionaler Smoke-Test der gebauten Artefakte** (`build/zip/tms-9.0.4.zip`
      und `build/crx/tms-9.0.4.crx`): Custom-Auto-Suspend-Regeln, Battery-Timeout,
      Favicon-Passthrough, History-Cleanup und Shortcuts aktiv prüfen.
- [ ] **Drive-Backup via PKCE** mit dem echten Secret einmal durchklicken
      (Browser ohne `getAuthToken`, z. B. Brave/Vivaldi) und prüfen, dass der
      `refresh_token` eine zweite, interaktionsfreie Sicherung ermöglicht.
- [ ] **Verzweigungs-Commit sauber halten:** `.gitignore`-Änderungen (Hinzufügen
      `/.vscode`, Entfernen `/docs`) sind aktuell nurlokal; entscheiden, ob
      `docs/` mit in die Verzweigung aufgenommen werden soll.

## Mittelfristig (polieren / vertiefen)

- [ ] **i18n für Custom-Times + Popup-Zeile:** Derzeit nur `en` gepflegt.
      Entweder die 8 Keys über Crowdin in alle 18 Sprachen bringen oder
      bewusst nur `en` dulden (dann in `docs/` und README vermerken).
- [ ] **Merge-Skript & Doku festigen:** Anker-Edits in `tools/merge-personal.cjs`
      nach jedem neuen Upstream-Bump einmal gegen `--check` laufen lassen und
      bei Feature-Abweichungen (wie der Battery-Option) dokumentieren.
- [ ] **Semantik „Custom vs. Battery":** aktuell gewinnt eine positive
      Custom-Regel vollständig gegen den Battery-Override. Optional einen
      Beobachter-Kommentar/Unit-Test dafür einbauen, damit die Priorität bewusst
      bleibt.

## Längerfristig (mutige Ideen)

- [ ] **Option „Drive-OAuth-Secret aus einer Datei laden“** für alle, die bauen
      wollen, ohne das Secret ins Repo zu packen (z. B. Umgebungsvariable im
      Build statt `gsOauthSecrets.local.js`). Achtung: verändert die Maintainer-
      Build-Anforderung des Upstream und bedarf Zustimmung.
- [ ] **Persönlich anpassbare Suspend-Queue-Priorität** (z. B. Tab-Gruppen
      oder Domain-Gewichtung) über die bestehende `PATTERN : MINUTES`-Logik
      hinaus.
- [ ] **Automatischer Prüf-Build in CI** (Lint + `node --check` + das
      `merge-personal.cjs --check`) für jede Änderung, damit der nächste Merge
      schneller validiert ist.

## Nicht-Ziele

- Keine Rückführung der persönlichen Änderungen in den Chrome Web Store (die
  offizielle Store-ID gehört zum Upstream-Projekt). Verteilung dieser
  Verzweigung erfolgt als lokale CRX bzw. „Load unpacked“.
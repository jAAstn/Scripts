# Roadmap / Ideen

Offene Punkte und mögliche nächste Schritte – nach Priorität/Wahrscheinlichkeit sortiert.

## Kurzfristig

- **Reel-Blocker live verifizieren:** `reel-blocker.js` (v2.1, Daten-Interception) wurde gegen die bekannten GraphQL-/REST-Shapes gebaut, aber nicht live gegen einen echten Instagram-Payload getestet. Empfehlung: auf einem Profil prüfen, ob Reels im Grid entfallen und die Fotos lückenlos auffüllen; nur falls nötig, die Marker/Endpunkte in `INTERCEPTOR` nachziehen. (MV3-Timing: erste Screenful könnte vereinzelt noch ein Reel enthalten – gewollt dokumentierte Grenze.)
- **Scroll-Wall sanieren (optional):** Der Block funktioniert, ist aber architektonisch riskant (`document.body`-Ersatz, XHR-Kill, 50-ms-Polling). Eine echte Überarbeitung würde die Wand in einen Overlay-Container umbauen, ohne `body` zu ersetzen – **Verhaltensänderung, bewusst NICHT in v2.0 enthalten** (in v2.1 unverändert).
- **Selektoren-Konsistenz:** `selectors.js` exportiert `likePost()`, das aktuell nirgends genutzt wird (like-next.js sucht direkt). Entweder like-next.js auf den Export umstellen oder den Export entfernen.
- **Doppel-`nextImg()`-Abfragen:** In navigation.js (Tastatur/Mausrad) wird `nextImg()` in Bedingung UND Körper aufgerufen – funktioniert, könnte aber in eine lokale Variable. Rein kosmetisch.

## Mittelfristig

- **Feature-Toggles:** Da das Script privat ist, reicht vermutlich eine einfache Config-Konstante (z. B. in `src/config.js`), um einzelne Module zu de-/aktivieren – ohne das Modul zu löschen. Momentan gibt es keine Abschaltung.
- **Upload-/Update-Pfad:** Ein kleines Tool, das das gebaute Bundle direkt per Tampermonkey-Dashboard importiert oder per GM-Script-Update-URL ausliefert (lokaler Server), würde den Install-Workflow vereinfachen.
- **Download-Feature reaktivieren (falls gewünscht):** Der alte Download-Code wurde entfernt. Ein sauberer Neubau in einem eigenen Modul `src/download.js` mit `@grant GM.download` + `@connect cdninstagram.com` wäre möglich – jetzt mit klarer Struktur statt der auskommentierten Leiche.

## Langfristig

- **Smoke-Test ausbauen:** Interaktionstests für Tastatur-/Mausrad-Logik mit einem ausführlicheren DOM-Mock (z. B. linkedom, wie im Rule34 Combined Projekt). Aufwand steht in keinem Verhältnis zum privaten Nutzen – erst machen, wenn Features öfter kaputtgehen.
- **Instagram-SPA-Navigation:** Instagram wechselt Seiten per pushState. Die meisten Module sind Event-getrieben und kommen damit klar; `original-res.js`/`overlay-removal.js`/`memory-saver.js` hängen an MutationObserver und greifen ebenfalls automatisch. Falls einzelne Features nach SPA-Wechseln nicht greifen, eine URL-Change-Erkennung (wie `handleUrlChangeImmediate` im Rule34 Combined Script) einbauen.

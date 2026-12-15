# Neue Originalversion einspielen

Wenn steamycorner eine neue Fassung veröffentlicht (z. B. 3.27.4), wird sie
nicht von Hand nachgezogen. Der Generator schneidet die neue Datei mit
denselben Namensgrenzen und schreibt das Ergebnis in einen leeren Ordner. Dann
zeigt ein Diff genau, was sich geändert hat.

## 1. Neue Datei ablegen

In `.Basis/` darf **genau eine** `.js`-Datei liegen; die Werkzeuge brechen sonst
mit einer Meldung ab. Die alte Datei also zuerst woanders hinlegen (zum Beispiel
`../Steamy34-3.27.3-alt.js`), nicht daneben liegen lassen.

```bash
mv ".Basis/Steamy34 - 3.27.3-beta.js" "../Steamy34-3.27.3-beta.js"
cp "/pfad/zu/Steamy34 - 3.27.4-beta.js" ".Basis/"
```

## 2. Analyse und Erzeugung

```bash
node tools/analyze-source.mjs                       # schreibt tools/analysis.json
rm -rf .tmp
node tools/generate-modules.mjs --out .tmp/src --report
```

Der Report nennt Ziel, Modulzahl und die Zahl der portierten Aussagen
(`Nicht portiert:` sind die Aussagen, die `src/init.js` übernimmt). Der
Generator prüft dabei, ob `tools/analysis.json` noch zu Name und Inhalt der
Datei in `.Basis` passt; sonst bricht er mit einer Meldung ab – dann Schritt 2
wiederholen. Das schließt den stillen Fall aus, dass eine neue Fassung mit
alten Grenzen geschnitten wird.

## 3. Vergleichen

```bash
diff -r --exclude=version.js src .tmp/src
```

`version.js` liegt nur in `src/` – die Datei ist handgeschrieben und wird
nicht erzeugt. Ebenso stehen die acht Extras-Module nur in `src/`; der Diff
meldet sie als `Only in src`. Alles andere ist die Änderung der neuen Version:

- **Neue Funktionen** landen automatisch im Modul, das davor beginnt. Das ist
  in Ordnung, solange sie zum Thema passen.
- **Ein neuer, eigener Abschnitt** (neues Fenster, neue Seite) gehört als
  eigener Eintrag in `tools/module-map.mjs`, sonst wächst das Nachbarmodul.
- **Ein Startname fehlt**: der Generator bricht mit `Startname fehlt im
  Original: X (file)` ab. Dann hat die neue Version die Funktion umbenannt oder
  entfernt – Eintrag in `tools/module-map.mjs` anpassen.
- **Ein Patch trifft nicht mehr**: Abbruch mit `PATCH file: 0 Treffer für …`.
  Die Fundstelle hat sich geändert; `find`/`replace` in `PATCHES`
  (`tools/module-map.mjs`) nachziehen.
- **Neue Setter nötig**: schreibt die neue Version aus einem anderen Modul in
  eine Variable, bricht der Build mit einer Meldung zu einer schreibgeschützten
  Import-Bindung ab. Dann Setter ergänzen, wie bei den bestehenden zwölf.
- **Der Userscript-Kopf hat sich geändert** (`@grant`, `@description`):
  `npm test` meldet `Abweichung: // @grant …`. Dann den Banner in `build.js`
  an die neue Zeile anpassen – nicht das Original.

## 4. Übernehmen

```bash
cp -r .tmp/src/. src/          # überschreibt Module und init.js, lässt version.js stehen
```

Danach die Versionsdatei anpassen – der Build stempelt sie in `@version`:

```js
// src/version.js
export const VERSION = '3.27.4-beta';
```

Die Anzeige im Skript kommt aus `CHANGELOG[0].v` (im portierten Code enthalten),
also nicht extra setzen.

Dateien, die der Diff als `Only in src` meldet und die kein `version.js` sind,
sind Überbleibsel entfernter Module – löschen, sonst prüft `eslint` sie weiter.
Ausnahme: die acht Extras-Module (`extras.js`, `extras-pure.js`,
`extras-ui.js`, `backup-state.js`, `inbox.js`, `dossier.js`,
`library-search.js`, `dup-guard.js`) bleiben.

## Extras-Haken nach der Übernahme

Die Extras stehen nicht im Original. Ihre Haken sind aber **PATCHES** in
`tools/module-map.mjs` (33 Einträge, auch Import und `mountExtras()` in
`init.js`). Der Generator setzt sie beim Erzeugen ein – nach
`cp -r .tmp/src/. src/` sind sie also schon da.

Die acht Extras-Module erzeugt der Generator nicht. `cp -r` überschreibt nur
und löscht nichts; sie bleiben stehen und erscheinen im Diff als `Only in src`.

Prüfen, dass die Patches `src/` exakt reproduzieren:

```bash
rm -rf .tmp/src
node tools/generate-modules.mjs --out .tmp/src
diff -r --exclude=version.js --exclude=extras.js --exclude=extras-pure.js \
  --exclude=extras-ui.js --exclude=backup-state.js --exclude=inbox.js \
  --exclude=dossier.js --exclude=library-search.js --exclude=dup-guard.js \
  src .tmp/src
```

Keine Ausgabe = die Haken sitzen. Trifft ein Patch die neue Version nicht mehr,
bricht der Generator mit `PATCH file: 0 Treffer für …` ab. Dann den Eintrag in
`PATCHES` an die neue Stelle ziehen (der Diff zeigt sie).
`node tools/extras-hooks.mjs` prüft zusätzlich 30 Stichproben; `npm test`
führt den Check aus.

## 5. Bauen und prüfen

```bash
npm run build
npm test
```

`npm test` prüft vier Dinge: alle Deklarationen der neuen Originaldatei sind im
Bundle, alle Extras-Haken sind da, der Userscript-Kopf passt (`@version` gegen
`src/version.js`, die übrigen Zeilen gegen die neue Datei), und das Bundle ist
frisch gebaut. Danach vergleicht der Parity-Test Original und Bundle auf fünf
Seitenarten (mit `extras: false`) und startet das Bundle ein zweites Mal mit
Extras (`--extras`), wobei New for you, Bibliothek-Suche und Dossier öffnen.

Zum Schluss den Rauchtest im Browser durchgehen: `docs/smoke-test.md`.
Neue Oberflächen, die dort noch fehlen, als Zeile ergänzen.

## Was der Diff nicht zeigt

Der Vergleich ist Text. Ob sich das **Verhalten** geändert hat, entscheidet der
Parity-Test; ob es im echten Browser stimmt, der Rauchtest.

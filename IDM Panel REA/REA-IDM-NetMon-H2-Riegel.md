# H2-Riegel: Panel-Zeig-Kommando im Vollbild verwerfen

Bau- und Prüfbericht zu [REA-IDM-NetMon-Fullscreen-Panel-Teil2.md](REA-IDM-NetMon-Fullscreen-Panel-Teil2.md), Option 2 (H2).
Erzeugt mit `tools/panel_gate.py` aus **`original DLLs/6.43/IDMNetMon64.dll`** (unverändert,
SHA-256 `629ae3c8…e8a9`), nicht aus dem Zwischenstand mit dem wirkungslosen Cast-Patch.

**Stand:** gebaut und byteweise geprüft; die Panel-Wirkung selbst ist **nicht** gemessen.
Drei Bauten haben das Panel vollständig unterdrückt; die ersten zwei Ursachen sind belegt
(Abschnitt 6), die dritte nur vermutet. Aktueller Bau: Stub 166 Byte, SHA-256
`ea3fb2f8…a0cc`; daneben `IDMNetMon64.nur-hook.dll` (`bbee3b64…d745`) als
Mechanik-Test: gleicher Hook, Stub springt sofort zurück, ohne jede Prüfung. Ob der Riegel greift, entscheidet
der Feldtest — und ob H2 überhaupt der Mechanismus ist, die Handle-Beobachtung aus
Teil 2 §6.

---

## 1. Was der Riegel tut

`SetPanelVisible` (`0x180037A50`) ist die einzige Stelle, an der NetMon das Panel sichtbar
machen kann: `SendMessageW(hWnd, 0x40B, …)`. Dort hängt jetzt vor dem Versand eine Prüfung
des Besitzerfensters (`+0x38`, also das Browser-Top-Level-Fenster):

| Bedingung | Folge |
|---|---|
| `rc.top <= rcMonitor.top` und `rc.left <= rcMonitor.left` | weiter prüfen |
| `rc.bottom >= rcMonitor.bottom` | weiter prüfen |
| `rc.bottom > rcWork.bottom` | **Vollbild** → `ShowWindow(hWnd, SW_HIDE)`, `+0x76 = 0`, Rückgabe 1 |
| sonst (auch: maximiertes Fenster) | Originalpfad, `0x40B` wird gesendet |

Die letzte Zeile ist der Grund für den Arbeitsbereich-Vergleich: ein maximiertes Fenster
endet genau an `rcWork.bottom`. Läuft die Taskleiste auf Auto-Hide, sind `rcWork` und
`rcMonitor` gleich; dann greift der Riegel **nicht** — bewusst, damit das Panel im
maximierten Fenster nicht verschwindet.

## 2. Änderung, byte-genau (x64)

| Stelle | vorher | nachher |
|---|---|---|
| `0x180037A75` | `4C 8D 49 40 BA` (`lea r9,[rcx+0x40]` + Opcode von `mov edx,0x40B`) | `E8 D6 1A 03 00` (`call 0x180069550`) |
| `0x180069550` | `00 × 169` (Align-Füllung) | Stub, 169 Byte, Ende `jmp 0x180037A7E` |

Der Hook sitzt **vor** `lea r9,[rcx+0x40]` und `mov edx,0x40B`; der Stub setzt beide
selbst. Die Restbytes `0B 04 00 00` bei `0x180037A7A` sind toter Code, er wird nie
ausgeführt (Rücksprung geht auf `0x180037A7E`).

Der Stub liegt am Ende von `.text` (erste 16-Byte-aligned Adresse nach `VirtualSize`,
`0x180069550`) und damit in der Align-Füllung derselben Sektion: keine neue Sektion,
keine Verschiebung, `pdata` und Imports unberührt. Genutzt werden nur bereits importierte
Funktionen — `GetWindowRect`, `MonitorFromWindow`, `GetMonitorInfoW`, `ShowWindow`.
Der Aufruf ist direkt (`call rel32`), CFG prüft nur indirekte Ziele.

Rücksprung: der Stub stellt `rcx` (Panel), `r10` (HWND), `r9` (`lParam` = `panel+0x40`)
und `edx` (`0x40B`) selbst her und springt nach `0x180037A7E`, also hinter den ersetzten
Bereich. Alle vier sind flüchtige Register und nach den API-Aufrufen des Stubs nicht mehr
verlässlich — Abschnitt 6.

## 3. Verifikation (Ausgabe von `tools/panel_gate.py`)

| Prüfung | Ergebnis |
|---|---|
| Dateigröße | 586 096 Byte, unverändert |
| Byte-Diff gegen Original | 152 Byte: 5 Hook + 169 Stub, Rest CheckSumme |
| CheckSumme | neu berechnet, gültig (`0x9C4A1`) |
| Hook | dekodiert als `call 0x180069550` |
| Stub | 169/169 Byte dekodierbar, ruft `ShowWindow` und `GetMonitorInfoW`, setzt im Zeig-Pfad `r9`, `r10` und `edx` selbst, endet mit `ret`/`jmp` |
| Rücksprungziel | `0x180037A7E` (`lea r8,[rcx+0x60]`), nachgeprüft aus den Stub-Bytes |
| `pdata` | 1450 Einträge, identisch |
| Sektionen / Imports | identisch |
| `LoadLibraryExW(…, DONT_RESOLVE_DLL_REFERENCES)` | mappt (Original und Patch dieselbe Basis) |

Exit-Code 0, Ausgabe `ALLES OK`.

## 4. Einspielen

```
1. IDM beenden (Tray-Symbol → Beenden), Browser schliessen.
2. In der IDM-Installation IDMNetMon64.dll nach IDMNetMon64.dll.orig sichern
   (falls nicht schon vorhanden).
3. patched-h2/IDMNetMon64.dll dorthin kopieren.
4. IDM + Browser starten, Video im Vollbild oeffnen, in die Mediensteuerung klicken.
```

Rückweg: `IDMNetMon64.dll.orig` zurückkopieren. Die Datei in `patched DLLs/` ist davon
unabhängig und bleibt unangetastet.

## 5. Was der Test zeigen muss

* Panel bleibt nach dem Klick in die Mediensteuerung verborgen → H2 war der Mechanismus,
  der Riegel sitzt richtig.
* Panel erscheint weiterhin → H2 ist widerlegt; dann bleibt H1 (Anlage) oder H3
  (`IsWindowFullscreen` kippt), siehe Teil 2 §5. In dem Fall die Handle-Beobachtung aus
  Teil 2 §6 machen, bevor der nächste Patch entsteht.
* Panel erscheint auch im **nicht** maximierten Fenster nicht mehr → der Riegel greift zu
  breit; dann `rcWork`-Vergleich prüfen (Taskleiste sichtbar?) und DLL zurückrollen.

## 6. Korrektur vom 4.11.2026

Der erste Bau (Stub 172 Byte, CheckSumme `0x9BBAD`) hat das Panel **gar nicht** mehr
angezeigt, auch nicht im normalen Fenster.

Ursache: der Zeig-Pfad des Stubs sprang mit dem Register `r10` zurück nach `0x180037A7E`,
wo der Originalcode `mov rcx, r10` ausführt und damit `SendMessageW` bedient. `r10` ist
nach der Win64-ABI **flüchtig**; `GetWindowRect`, `MonitorFromWindow` und
`GetMonitorInfoW` dürfen es überschreiben. Der Stub hat `r10` (das HWND) also mit einem
beliebigen Wert überschrieben, und `SendMessageW` ging an ein ungültiges Fenster — die
`0x40B`-Nachricht kam nie an, unabhängig von der Vollbild-Prüfung.

Zweiter Baufehler derselben Klasse, erst danach sichtbar: `r9` (vierter
`SendMessageW`-Parameter, Zeiger auf das Rechteck) wird vom Original **vor** der
eingebauten Stelle gesetzt (`lea r9,[rcx+0x40]` bei `0x180037A75`). Auch `r9` ist
flüchtig, die drei API-Aufrufe des Stubs haben es überschrieben, `SendMessageW` bekam
einen ungültigen `lParam`. Deshalb blieb das Panel auch nach der `r10`-Korrektur
unsichtbar.

Behoben in einem Zug, beide Punkte zusammen:

* Der Hook sitzt jetzt **vor** `lea r9`/`mov edx` (`0x180037A75`), nicht dahinter.
* Das Panel-Objekt liegt während des Stubs in `rbx` (`push rbx`/`pop rbx`), damit nach
  den API-Aufrufen kein flüchtiges Register mehr gebraucht wird.
* Der Rücksprung setzt `r9`, `r10` und `edx` selbst: `lea r9,[rbx+0x40]`,
  `mov r10,[rbx+0x30]`, `mov edx,0x40B`.

Die Verifikation prüft das explizit („Zeig-Pfad setzt r9, r10, edx“).

**Offen:** ob das Schließen von `IDMIntegrator64.exe` beim Videostart eine Folge des
fehlenden Panels war oder eine eigene Ursache hat. Mit dem behobenen Stub ist das der
erste Punkt, der im Feld zu prüfen ist.

### 6.1 Dritter Bau (unbewiesene Annahme)

Nach der `r9`-Korrektur blieb das Panel weiterhin unsichtbar. Die Vermutung: `[+0x38]`
ist im Feld nicht das Browserfenster, sondern ein monitorfüllendes Fenster — dann wäre
jede Zeig-Anforderung als Vollbild eingestuft worden. Belegt ist das **nicht**.

Geändert in Bau 3:

* Das Wurzelfenster kommt jetzt aus dem Panel-HWND selbst:
  `GetAncestor(hwnd, GA_ROOT)`, nicht aus `[+0x38]`.
* `MonitorFromWindow` bekommt das Panel-HWND (gleicher Monitor wie der Browser).
* Die `rc.left`-Prüfung ist entfallen (Platz im Cave); geprüft werden `rc.top`,
  `rc.bottom` gegen `rcMonitor` und `rc.bottom` gegen `rcWork`.
* Fehlschlag von `GetAncestor`/`GetWindowRect` führt über ein genulltes RECT zum Zeigen
  (fail open), nicht zum Verstecken.

`IDMNetMon64.nur-hook.dll` enthält denselben 5-Byte-Hook, aber im Cave nur
`jmp 0x180037A7E`. Sie muss sich **genau wie das Original** verhalten. Tut sie das nicht,
liegt der Fehler im Mechanismus (Cave/Hook), nicht in der Vollbild-Prüfung.

## 7. Grenzen

* **Nur x64.** `IDMNetMon.dll` (32-bit) ist nicht gepatcht; `panel_gate.py` bricht bei
  anderer `Machine` ab. Für den Feldtest mit Brave x64 ist das ausreichend, für 32-bit-
  Browser nicht.
* **Nicht im Feld getestet.** Geprüft ist, dass die Datei mappt und nur die genannten
  Bytes geändert sind; die Panel-Wirkung braucht einen echten Browser-Fullscreen.
* **Stub ohne `pdata`-Eintrag.** Eine SEH-Ausnahme innerhalb des Stubs wäre nicht
  unwindbar; die dort gerufenen APIs lösen keine aus (ungültige Handles liefern `FALSE`).
* **Nur 176 Byte Platz.** Mehr als 176 Byte Stub passen nicht in die Align-Füllung am
  Ende von `.text`; der Bau scheitert dann mit `Abbruch: Cave ragt aus dem Rohbereich`.
  Das ist gewollt (fail closed), macht den Bau aber unbeweglich.
* **Registerdisziplin ist Teil des Patches.** Der Stub darf kein flüchtiges Register
  (`rax`, `rcx`, `rdx`, `r8`–`r11`) über einen API-Aufruf hinweg als Träger benutzen.
  Genau daran sind die beiden ersten Bauten gescheitert (Abschnitt 6).
* **H3 bleibt offen.** Liefert die Vollbild-Erkennung von NetMon (`0x180048B20`) nach dem
  Klick „kein Vollbild", hilft dieser Riegel nicht; er prüft die Fenstergeometrie, nicht
  den Renderer.
* **Signatur.** Die gepatchte Datei ist nicht mehr gültig signiert (wie beim Patch aus
  Teil 1); die Signatur wurde nicht entfernt.
* Der `rcWork`-Vergleich ist eine Heuristik: Vollbild ohne Taskbar-Fläche (Auto-Hide) wird
  nicht erkannt. Bewusste Entscheidung, siehe Abschnitt 1.

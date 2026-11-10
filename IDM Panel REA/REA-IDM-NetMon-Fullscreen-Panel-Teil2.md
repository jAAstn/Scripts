# IDM 6.43: Download-Panel über Fullscreen-Video — Teil 2

Fortsetzung von [REA-IDM-NetMon-6.42-vs-6.43.md](REA-IDM-NetMon-6.42-vs-6.43.md).
Gegenstand: warum der Patch vom 4.11.2026 (`patched/IDMNetMon64.dll` `7c407c4d…`,
`patched/IDMNetMon.dll` `144d20f7…`) das Panel im Feld **nicht** versteckt, und welcher
Eingriff daraus folgt.

**Stand:** Der Patch aus Teil 1 ist auf dem echten Browser-Pfad ein No-op (Abschnitt 2).
Die Fenster- und Sichtbarkeitskette ist auf Byte-Ebene belegt (Abschnitt 3, 4).
Welcher der drei verbleibenden Mechanismen greift, entscheidet **eine** Beobachtung am
laufenden System (Abschnitt 5, 6). Bis dahin wird kein weiterer Patch gebaut — ein
dritter Blindversuch wäre wieder eine Adressbehauptung ohne Träger.

---

## 1. Eingangslage

* Feldbefund: Panel wird bei Vollbild zunächst korrekt versteckt, erscheint aber nach
  einem Klick in die Mediensteuerung des Players und bleibt dann über dem Vollbild, bis
  das Vollbild verlassen wird.
* WinSpy (aus dem Claude-Verlauf, `/docs`): sichtbares Panel = Fenster der Klasse
  `IDM Download Button`, Titel `IDM Download Panel`, Kind von `Chrome_WidgetWin_1`;
  Style `40000000` (ohne `WS_VISIBLE`) im versteckten, `50000000` (mit `WS_VISIBLE`)
  im sichtbaren Zustand.
* Gepatchter Stand lädt und ist byteidentisch mit dem, was der andere Agent gebaut hat
  (beide Verifikationen „ALLES OK", siehe Teil 1 §8.2) — die Wirkung fehlt trotzdem.

## 2. Rücknahme: der Cast-Riegel liegt nicht auf dem Browser-Pfad

Teil 1 §4 hat die Regression in `dynamic_cast<PluginClient*>` im Fullscreen-Tracker
verortet. Diese Verortung trägt nicht:

| Container | Füllung | wer liest ihn |
|---|---|---|
| `manager+0x11F4` | nur `PluginClient` aus `accept()` (`0x180016490`) | Tracker `0x180043670` |
| `manager+0x23E8` | `BasicClient` aus der Request-Factory `0x180016FA0` | Tracker nie |

Der Tracker iteriert ausschließlich `+0x11F4`. In diesem Container liegt per
Konstruktion kein `BasicClient`, der Cast kann dort also nicht scheitern. Der Patch
entfernt zwei `__RTDynamicCast`-Aufrufe, die im Browser-Fall immer erfolgreich sind —
er kann das Panel nicht beeinflussen. Das deckt sich exakt mit dem Feldergebnis.

Damit ist auch die Aussage „für `BasicClient` wird die Meldung jetzt zugestellt"
(Teil 1 §8.1) gegenstandslos: es gibt im Tracker keinen `BasicClient`.

**Offen bleibt**, ob der Tracker im Browser-Fall überhaupt läuft. Vorbedingung ist
`client[+0x2B8] == 1` (6.43), gesetzt nur von der Zustandsmaschine der eingehenden
Nachrichten (Zustand 0, Opcode `0x02`, Länge > 3). Das ist eine Aussage über den
Nachrichtenstrom der Browser-Extension, nicht über den Code.

## 3. Sichtbarkeit: NetMon kann das Panel nur verstecken

Belegt an `6.43/IDMNetMon64.dll` (Capstone, `pdata`-Grenzen, IAT-Xrefs):

| Vorgang | Stelle | Beleg |
|---|---|---|
| **Verstecken** | `0x180037A97` | einziger `ShowWindow`-Aufrufstelle der ganzen DLL; davor `xor edx, edx` → `SW_HIDE` |
| **Zeigen** | `0x180037A82` | `SendMessageW(hWnd, 0x40B, p+0x60, p+0x40)` — kein `ShowWindow`, kein `SetWindowPos` |

Die DLL importiert genau einen `ShowWindow`-Slot (`0x18006A3D8`) und ruft ihn an genau
einer Stelle auf. **Es existiert in NetMon kein Pfad, der `WS_VISIBLE` setzt.**

Das Fenster gehört `idmbrbtn64.dll` (Klasse wird dort registriert; `CreateIDMButton3`
wird von NetMon nur importiert). In der installierten `idmbrbtn64.dll`:

* WndProc-Dispatch `0x180004CD0` (`cmp esi, 0x40A`) bzw. `0x180005104` (`0x40B…0x410`),
  Sprungtabelle `0x180005374` (6 Relativeinträge, Basis `0x180000000`).
* `0x40B` → `0x180005245`:
  ```
  0x180005245  80 79 08 00        cmp  byte [rcx+8], 0
  0x180005249  75 1c              jne  0x180005267     ; schon sichtbar -> nichts tun
  0x18000524B  41 b1 01           mov  r9b, 1         ; 4. Argument = zeigen
  0x18000524E  c6 81 f9 06 00 00 00   mov byte [rcx+0x6F9], 0
  0x180005255  4c 8b c3           mov  r8, rbx
  0x180005258  c6 81 f7 06 00 00 00   mov byte [rcx+0x6F7], 0
  0x18000525F  49 8b d7           mov  rdx, r15
  0x180005262  e8 29 0d 00 00     call 0x180005F90
  ```
  Der `WS_VISIBLE`-Wechsel (`40000000` → `50000000`) entsteht also **im Button-Fenster**,
  nicht in NetMon.

## 4. Der Anlage-Pfad erzeugt keinen sichtbaren Zustand

`EnsurePanelWindow` (`0x180037920`, 238 Byte) ruft `CreateIDMButton3` über den
Funktionszeiger `[0x1800898F0]` auf (`0x1800379C4  call r10`) und wertet danach nur das
Fullscreen-Bit des Kommandos aus:

```
0x1800379C7  48 89 43 30        mov  [rbx+0x30], rax     ; HWND merken
0x1800379CB  48 85 C0           test rax, rax
0x1800379CE  74 17              je   0x1800379E7        ; Anlage fehlgeschlagen
0x1800379D0  F6 43 2C 80        test byte [rbx+0x2C], 0x80
0x1800379D4  75 11              jne  0x1800379E7        ; Vollbild-Bit gesetzt
0x1800379D6  48 85 C0           test rax, rax
0x1800379D9  B1 01              mov  cl, 1
0x1800379DB  88 4B 76           mov  [rbx+0x76], cl      ; sichtbar = 1
0x1800379DE  0F 95 C0           setne al
0x1800379E1  48 83 C4 50        add  rsp, 0x50
0x1800379E5  5B                 pop  rbx
0x1800379E6  C3                 ret
0x1800379E7  32 C9              xor  cl, cl
0x1800379E9  48 85 C0           test rax, rax
0x1800379EC  88 4B 76           mov  [rbx+0x76], cl      ; sichtbar = 0
0x1800379EF  0F 95 C0           setne al
0x1800379F2  48 83 C4 50        add  rsp, 0x50
0x1800379F6  5B                 pop  rbx
0x1800379F7  C3                 ret
```

Im Vollbild-Zweig (`0x1800379E7`) wird **kein `ShowWindow` gerufen**; das Objekt
behauptet `+0x76 = 0`, das Fenster bleibt, wie `CreateIDMButton3` es hinterlässt.

Daraus folgt für den Zustandsautomaten in `SetPanelVisible` (`0x180037A50`):

```c
if (force || obj->visible != zeigen) {   // +0x76
    obj->visible = zeigen;
    if (zeigen) SendMessageW(hWnd, 0x40B, …);
    else        ShowWindow(hWnd, 0);
}
```

Ist `+0x76` bereits `0` und kommt ein Versteck-Kommando (`zeigen == 0`, `force == 0`),
passiert **nichts** — der Aufruf ist ein No-op, auch wenn das Fenster real sichtbar ist.
Ein einmal im Vollbild angelegtes Panel kann damit nur durch ein späteres
Zeig-Kommando plus erneutes Versteck-Kommando wieder verschwinden.

## 5. Drei Mechanismen, eine Entscheidung

| # | Mechanismus | Was sichtbar wird | Wodurch behebbar |
|---|---|---|---|
| H1 | Klick → neuer Controller → `EnsurePanelWindow` legt im Vollbild an, Fenster ist ab Anlage sichtbar | neues HWND | Riegel im Anlage-Zweig (`ShowWindow(hwnd, SW_HIDE)` bei Bit `0x80`) |
| H2 | Klick → IDMan sendet Zeig-Kommando mit `Flags & 0x80 == 0` → `0x40B` → Button-Fenster zeigt sich | gleiches HWND | Riegel im Zeig-Pfad: bei Vollbild nicht zeigen, unabhängig vom Flag |
| H3 | `IsWindowFullscreen` (`0x180048B20`) liefert nach dem Klick `false`, weil sich das Renderer-Rechteck ändert → Tracker meldet „kein Vollbild" → IDMan zeigt an | gleiches HWND | Toleranz in der Rechteckprüfung |

H1 und H2/H3 sind an **einer** Beobachtung unterscheidbar: bleibt die Fenster-Handle
beim Aufploppen dieselbe, war es ein Zeig-Kommando (H2/H3); ist es eine neue, war es
eine Anlage (H1). H2 und H3 trennt die Frage, ob das Panel nach einigen Sekunden ohne
Mausaktivität von selbst wieder verschwindet (H3: die Erkennung kippt zurück) oder
dauerhaft stehen bleibt (H2: es kommt kein weiteres Kommando).

## 6. Messung (WinSpy++, kein Debugger)

1. Video im Vollbild, Panel ist verborgen. In WinSpy das Panel suchen (Klasse
   `IDM Download Button`, Titel `IDM Download Panel`) und **Handle** notieren.
2. In die Mediensteuerung klicken, bis das Panel aufploppt. **Handle erneut ablesen.**
3. Maus wegführen, 10 s nichts tun. Verschwindet das Panel von selbst?

Auswertung: gleiches Handle + verschwindet = H3; gleiches Handle + bleibt = H2;
neues Handle = H1.

Zusatz, falls H2: im selben Moment prüfen, ob das Panel auch erscheint, wenn das Video
**nicht** im Vollbild läuft (dann wäre das Flag in IDMan generell falsch, nicht nur im
Vollbild).

## 7. Bewertung

* **Belegt:** der Patch aus Teil 1 kann die Panel-Sichtbarkeit nicht ändern (Abschnitt 2).
  NetMon besitzt keinen Zeig-Pfad außer `0x40B` (Abschnitt 3). Der Anlage-Zweig im
  Vollbild setzt nur ein Zustandsbyte und ruft kein `ShowWindow` (Abschnitt 4).
* **Belegt:** das Sichtbarwerden findet im Button-Fenster (`idmbrbtn64.dll`) statt,
  Adressen und Dispatch oben.
* **Nicht belegt:** welcher der drei Mechanismen im Feld greift. Ohne diese Angabe ist
  jeder weitere Patch eine Adressbehauptung ohne Träger — genau der Fehler, den Teil 1
  gemacht hat.
* **Rückweg:** die aktuell installierten gepatchten DLLs sind wirkungslos, aber nicht
  schädlich; wer den Zwischenstand loswerden will, legt die `*.dll.orig` aus der
  Installation zurück (Teil 1 §8.3, Schritt 2). Der nächste Patch wird auf den
  Originaldateien aufgesetzt, nicht auf dem Zwischenstand.

## 8. Optionen

1. **H1:** in `0x1800379E7` (x64) bzw. der 32-bit-Entsprechung vor dem Rückgabeblock ein
   `ShowWindow(hwnd, SW_HIDE)` einhängen (Code-Cave + 5-Byte-`jmp`, `pdata` unberührt).
2. **H2:** in `SetPanelVisible` (`0x180037A50`) vor dem `0x40B`-Versand den Vollbild-Zustand
   des Besitzerfensters abfragen und `zeigen` verwerfen. Damit ist jedes Zeig-Kommando
   gedeckelt, unabhängig von `Flags & 0x80`.
3. **H3:** in `IsWindowFullscreen` (`0x180048B20`) die Rechteckgleichheit durch eine
   Toleranz ersetzen (z. B. `|Δ| ≤ 2 px` je Kante), statt auf Pixelgleichheit zu prüfen.
4. **Ohne Eingriff:** Panel-Kommando in IDMan unterdrücken, wenn der Browser im Vollbild
   ist — dafür müsste `IDMan.exe` analysiert werden (nicht Teil dieser Untersuchung).

## 9. Grenzen

* Rein statisch. Kein Laufzeittest, kein Debugger am laufenden Prozess; die
  Panel-Wirkung ist aus Byte-Evidenz abgeleitet, nicht beobachtet.
* `CreateIDMButton3` liegt in `idmbrbtn64.dll`; **ob** das Fenster dort sichtbar oder
  versteckt erzeugt wird, ist aus NetMon heraus nicht entscheidbar. Der Rückschluss
  „Sichtbarwerden ⇒ Zeig-Kommando" gilt nur, wenn die Anlage versteckt erfolgt — das ist
  die Aussage, die die Messung aus Abschnitt 6 prüft.
* Die 32-bit-Pfade wurden in diesem Teil nicht neu disassembiert; die Aussagen in
  Abschnitt 3 und 4 sind x64 (`6.43/IDMNetMon64.dll`).
* Die Container-Zuordnung aus Abschnitt 2 stammt aus der Ghidra-Auswertung des
  Claude-Verlaufs (`+0x11F4` / `+0x23E8`) und wurde hier nicht erneut nachgerechnet.
* Wire-Bedeutung von `0x40B`, `0x80` und `0x40` ist aus dem Code abgeleitet; `IDMan.exe`
  wurde nicht analysiert.

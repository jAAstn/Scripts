# IDM 6.42 → 6.43: „Download-Panel über Fullscreen-Video"

Statische REA von `IDMNetMon.dll` / `IDMNetMon64.dll` (Tonec Inc., IDM Network Monitor).
Ziel: erklären, warum das schwebende Download-Panel seit 6.43 über Fullscreen-Videos liegen bleibt.

**Stand:** Ursache auf Codeebene belegt (Ghidra-Pseudocode beider Versionen). Die frühere
Vermutung „Übernahme eines vorhandenen Panels entfernt" ist als *Teil* des Bildes bestätigt,
aber nicht der Auslöser. Der Auslöser ist ein neu eingefügter `dynamic_cast`-Riegel im
Fullscreen-Melder.

---

## 1. Ziel-Identität

| Datei | Größe | FileVersion | SHA-256 |
|---|---|---|---|
| `6.42/IDMNetMon.dll` | 487 280 | 6.42.64.358 | `ab97b304a40c5dee8b7e6e5916e675ce8f82ed84ffc0ef9113f1740ceafa3b56` |
| `6.42/IDMNetMon64.dll` | 568 688 | 6.42.64.358 | `c08ff1c6ffa6242f693ffe98dad40425a0770e78e774265e5038117a8fcd54a4` |
| `6.43/IDMNetMon.dll` | 505 200 | 6.43.17.373 | `b66616093b8d791c838b96dd6a015c2032f45b2b4363a8761b8006159214e0bc` |
| `6.43/IDMNetMon64.dll` | 586 096 | 6.43.17.373 | `629ae3c80dd0640011f8745af9756a19c16ba5e4921028b21f92a0cc1928e8a9` |

Beide Architekturen zeigen denselben Delta; die Code-Ebene unten ist x64, alle Aussagen wurden
gegen die 32-bit-DLL geprüft (Imports, Strings, Struktur).

## 2. Instrumentierung

* **REA-CLI 6.8.0** mit den *target-free* PE-Werkzeugen (`inspect-pe-imports`,
  `inspect-native-exports`, `inspect-pe-resources`).
* **Ghidra 12.1.4** als REA-Analyse-Provider (`GHIDRA_INSTALL_DIR`, `JAVA_HOME` → JDK 23).
  Zwei vollständige `decompile-all`-Läufe, Adress-Layout:

  | Lauf | angefordert | geschrieben | Fehlschläge | extern | Evidence |
  |---|---|---|---|---|---|
  | 6.42 | 1086 | **834** | 11 | 241 | `ev_7b9f1b09…6140bb` |
  | 6.43 | 1097 | **847** | 11 | 239 | `ev_7406872d…798168` |

  Analyse-Profil `64922283…c554`, Provider `ghidra`. Pseudocode, keine Originalquellen.
* Eigener Capstone-Disassembler für die Instruktions-/Byte-Ebene (`pdata`-Funktionsgrenzen,
  1450 `RUNTIME_FUNCTION`-Einträge je DLL) und für die RTTI-Rohdaten.

*Grenzen:* rein statisch, kein Laufzeittest; `IDMan.exe` war nicht Teil der Analyse, die
Wire-Bedeutung der Flags ist aus dem Code abgeleitet, nicht gegen den Empfänger geprüft.
PDB-Namen sind nicht vorhanden — die Klassennamen stammen aus den RTTI-Strings, die
Funktionsnamen sind Ghidra-Platzhalter.

## 3. Panel-/Fullscreen-Pipeline (Adressen x64, Basis `0x180000000`)

Der Button ist ein Fenster, das **nicht** von IDMNetMon selbst erzeugt wird: die DLL importiert
weder `RegisterClassExW` noch `CreateWindowExW`, sondern lädt `IDMBRBTN64.DLL` und holt sich
`GetVersionInfo`, `CreateIDMButton3`, `CreateDownlSelWtIDMButton`.

### 3.1 Zentrale Funktionen

| Aufgabe | 6.42 | 6.43 | Ghidra-Name 6.43 |
|---|---|---|---|
| Anforderungs-/Client-Factory | `0x180016720` | `0x180016FA0` | – |
| `BasicClient`-Konstruktor (0x410 B) | – | `0x1800384B0` | – |
| `PluginClient`-Konstruktor | – | `0x180038A10` | – |
| Timer-Loop über alle Clients | `0x1800421B0` | `0x180043C80` | – |
| **Fullscreen-Tracker (1×/s)** | `0x180041C40` | `0x180043670` | – |
| **Report an IDMan (`MSG#…`, Bit 0x80)** | `0x1800405A0` | `0x180041C30` | – |
| Report-Writer | `0x180039620` | `0x18003A940` | – |
| Item-Suche nach Media-ID | `0x180041D60` | `0x1800437E0` | – |
| Item-Vektor `push_back` (0x28 B) | `0x180042DE0` | `0x180044A50` | – |
| Detail-Report pro Client | `0x180040EF0` | `0x1800425A0` | – |
| `IsWindowFullscreen` | `0x180046CD0` | `0x180048B20` | – |
| Client-Suche nach HWND | – | `0x180043950` | – |
| `__RTDynamicCast`-Thunk | `0x1800015F8` | `0x1800015F8` | – |
| Panel-Sichtbarkeit anwenden | `0x180036BA0` | `0x180037A50` | – |
| Kommando `%u:%u:%d:%d:%g:%u` → Panel | `0x180036F50` | `0x180037E60` | `FUN_180037e60` |

### 3.2 Panel-Objekt (0xC0 Byte) und Sichtbarkeit

Konstruktor `0x180036490` ≡ `0x1800372B0` (identisch): `+0x28` Media-ID, `+0x2C` Flags,
`+0x30` **HWND**, `+0x38` Owner, `+0x75` „Button darf erzeugt werden", `+0x76` **sichtbar**,
`+0x78` zerstört.

| Aufgabe | 6.42 | 6.43 | Gleich? |
|---|---|---|---|
| Fenster erzeugen (`CreateIDMButton3`) | `0x180036A70` | `0x180037920` | ja (238 B) |
| `ShowWindow(SW_HIDE)` / `SendMessageW(0x40B)` | `0x180036BA0` | `0x180037A50` | ja (84 B) |
| Positionieren | `0x180036C00` | `0x180037AB0` | ja |

### 3.3 Der Kommando-Handler ist unverändert

`0x180036F50` ≡ `0x180037E60` (432 B, Ghidra-Pseudocode deckungsgleich):

```c
ctrl = lookup(registry, mediaId);
if (ctrl) {                                   // Controller existiert schon
    SetPanelVisible(ctrl, show = !(flags >> 7 & 1), force = bit10);
    return 2;
}
if (!arg4 || !enabled()) return 0;
ctrl = malloc(0xC0); ctor(ctrl, id, flags | 4, …);
insert(registry, ctrl);
Position(ctrl);
if (ctrl->canCreate && !EnsurePanelWindow(ctrl)) destroy(ctrl);
return 0;                                     // Fullscreen-Bit wird verworfen
```

Die Fullscreen-Auswertung (`flags >> 7`) liegt **nur** auf dem Zweig „Controller existiert".
Das ist in beiden Versionen so — also *nicht* die Regression, aber der Verstärker: wird ein
Controller neu angelegt, entsteht das Fenster sichtbar, egal ob das Video fullscreen ist.

---

## 4. Kernbeweis: der neue `dynamic_cast`-Riegel im Fullscreen-Melder

Das ist die eigentliche Ursache. Der Tracker ist bis auf eine Stelle identisch; genau dort
steht in 6.43 ein RTTI-Cast, den 6.42 nicht hat.

*Die beiden folgenden Blöcke sind sinngemäße Nachdichtungen des Ghidra-Pseudocode (Namen
vereinfacht, Reihenfolge und Aufrufe exakt); die wörtliche Ausgabe liegt unter
`out/pseudo642/functions/0x180041c40.c` und `out/pseudo643/functions/0x180043670.c`.*

### 4.1 6.42 — Meldung ohne Riegel

```c
void FUN_180041c40(longlong client)                      // 0x180041C40
{
  if (*(char *)(client + 0x3F0) != 1) return;            // Client aktiv?
  for (item = client->items; item < client->items + client->count; item += 0x28) {
    if (item->hasHwnd && IsWindowFullscreen(&fs, item->hwnd, cfg)
        && fs != item->fullscreen /*+0x11*/) {
        item->fullscreen = fs;                 // Zustand ZUERST fortschreiben
        FUN_1800405a0(client, item->mediaId, 0, 0);   // dann melden – ohne Cast
    }
  }
}
```

### 4.2 6.43 — dieselbe Funktion, mit Cast davor

```c
void FUN_180043670(longlong *client)                     // 0x180043670
{
  if ((char)client[0x57] != 1) return;
  for (item = client[0x1F]; item < client[0x1F] + client[0x20] * 0x28; item += 0x28) {
    if (item->hasHwnd && IsWindowFullscreen(&fs, item->hwnd, cfg)
        && fs != item->fullscreen /*+0x11*/) {
        item->fullscreen = fs;                 // Zustand ZUERST fortschreiben
        if (__RTDynamicCast(client, 0, typeid(BasicClient), typeid(PluginClient), 0)) {
            FUN_180041c30(__RTDynamicCast(client, …), item->mediaId, 0, 0);
        }                                       // sonst: Meldung stillschweigend verworfen
    }
  }
}
```

Der Cast wird **zweimal** ausgewertet — das Muster eines von Hand doppelt geschriebenen
`if (dynamic_cast<X*>(p)) f(dynamic_cast<X*>(p), …)`.

### 4.3 Die drei Belege, byte-genau

**(a) Es ist ein echter RTTI-Cast, kein statischer Cast.**
`FUN_1800015F8` liest den *Complete Object Locator* unter `*(vftable - 8)`, ruft
`RtlPcToFileHeader`, führt den `bad_cast`-Pfad und ist damit die MSVC-Implementierung von
`__RTDynamicCast`. Dasselbe Thunk wird in beiden DLLs benutzt; die Zahl der direkten
`call`/`jmp`-Aufrufstellen steigt von **39 (6.42) auf 69 (6.43)**.

**(b) Die Typdeskriptoren sind `BasicClient` und `PluginClient`.**
Rohbild 6.43, MSVC legt den Namen inline hinter die zwei Deskriptor-Zeiger:

```
0x1800881F0  08 dd 06 80 01 00 00 00 | 00…00 | ".?AVBasicClient@@"     ← Argument S
0x180088218  08 dd 06 80 01 00 00 00 | 00…00 | ".?AVPluginClient@@"    ← Argument T
```

`0x1800881F0` und `0x180088218` sind exakt die beiden Konstanten im Aufruf, `S` = Quelle,
`T` = Ziel. Gelesen wird also `dynamic_cast<PluginClient*>(client)`.

**(c) `PluginClient` erbt von `BasicClient` — und die Item-Liste gehört `BasicClient`.**
`0x180038A10` (`PluginClient`-Ctor) ruft zuerst `0x1800384B0` (`BasicClient`-Ctor) und
überschreibt danach nur `*param_1 = PluginClient::vftable`. Der `BasicClient`-Ctor initialisiert
den Vektor, den der Tracker durchläuft:

```c
param_1[0x1F] = param_1 + 0x22;          // +0xF8 = Zeiger auf Inline-Puffer (+0x110)
*(u32 *)(param_1 + 0x20) = 0;            // +0x100 = Anzahl
*param_1 = BasicClient::vftable;
```

Also: **jeder** Client — auch ein reiner `BasicClient` — besitzt die Liste der Media-Items mit
HWND und Fullscreen-Byte. Und die Factory `0x180016FA0` legt genau dann einen reinen
`BasicClient` an (`malloc(0x410)` + `0x1800384B0`), wenn im Client-Register
(`manager+0x23E8`) kein Eintrag für die Prozess-ID existiert.

### 4.4 Warum der Riegel sachlich falsch ist

`FUN_180041C30` (Report) greift auf **kein einziges Feld** des Clients zu: `param_1` kommt im
gesamten Rumpf nur zweimal vor, als Argument von `FUN_1800437E0` (Item-Suche) und
`FUN_18003A940` (Writer) — null Indizierungen, null Offset-Zugriffe. Der einzige Offset im
Rumpf ist `+0x11`, und der gehört zum *Item*. Für 6.42 gilt dasselbe.
Die Meldung funktioniert auf einem `BasicClient` also einwandfrei; der Cast verlangt etwas,
was der Aufruf gar nicht braucht.

### 4.5 Warum der Verlust dauerhaft ist

Der Item-Zustand `+0x11` wird **vor** der Meldung geschrieben. Beim nächsten Tick ist
`fs != item->fullscreen` falsch → es wird nicht erneut gemeldet. Ein einziger fehlgeschlagener
Cast schluckt diesen Fullscreen-Wechsel endgültig; auch der nächste Wechsel wird verschluckt.
IDMan erfährt damit nie `fullscreen = true`.

### 4.6 Was der Report überhaupt überträgt

```c
local_c8 = -(u32)(item->fullscreen != 0) & 0x80     // Bit 7 = Fullscreen
         | (u32)param_4 << 0xD                       // Bit 13
         | (u32)param_3 << 0xC;                      // Bit 12
FUN_18003A940(client, &msg);                         // "MSG#%u#%u#%u#%u" + key:value;
```

Das Fullscreen-Bit der Meldung ist also unmittelbar das Item-Byte, das der Tracker pflegt.
Fällt die Meldung weg, bleibt IDMans Bild „nicht fullscreen" — und IDMan schickt nie das
Rückkommando `%u:%u:%d:%d:%g:%u` mit `Flags & 0x40`, aus dem der Handler in 3.3
`SetPanelVisible(0)` macht.

### 4.7 Zweiter, gleichartiger Riegel im selben Timer-Tick

| | 6.42 (`0x1800421B0`) | 6.43 (`0x180043C80`) |
|---|---|---|
| Detail-Report pro Client | `FUN_180040EF0(client)` — **ohne** Cast | `if (cast) FUN_1800425A0(cast)` — **mit** Cast |
| Fullscreen-Tracker | `FUN_180041C40(client)` — roher Zeiger | `FUN_180043670(client)` — roher Zeiger |

Hier ist der Cast *berechtigt*: `FUN_1800425A0` liest `client + 0x410`, ein Feld, das es nur im
abgeleiteten `PluginClient` gibt (`BasicClient` ist 0x410 Byte groß). Der Refactor hat also
korrekt erkannt „diese Funktion braucht einen `PluginClient`" — und den Riegel dann
fälschlich auch auf den Tracker-Pfad gelegt, dessen Callee layout-agnostisch ist.

---

## 5. Zweitbefund: Übernahme eines vorhandenen Panels entfernt

Unabhängig vom Cast hat 6.43 die Fähigkeit verloren, ein **bereits laufendes** Panel-Fenster
zu finden und zu übernehmen. Das erklärt, warum überhaupt neu angelegte Controller entstehen
(und damit der Pfad aus 3.3 greift, der das Fullscreen-Bit verwirft).

* Imports: `USER32!FindWindowW` und `msvcrt!_itow` **entfernt**, nichts hinzugefügt.
* Entfernte Wide-Strings: `IDM_Download_Panel_controller2_class`, `IDM_BROWSER_INTEGRATION`,
  `YTWaitReqs`.
* Entfernte Funktionen: `0x180046550` (94 B, bis zu 25×
  `FindWindowW(L"IDM_Download_Panel_controller2_class", _itow(pid))` über die
  Elternprozess-Kette) und der Kommandozeilen-Scan `0x180046E70` (`IDM_BROWSER_INTEGRATION=`
  + `wcsnicmp(…, L"on", 2)`).
* `WM_COPYDATA` (`0x4A`, `dwData = 0x466`) an das gefundene Panel: `0x18001CAD0` (220 B) fällt
  weg; die Konstante `0x466` existiert nur noch in 6.42, `SendMessageW`-Aufrufstellen 5 → 4.
* Die Factory schrumpft 1120 → 823 Byte: bei unbekanntem Prozess wird direkt ein
  `BasicClient` erzeugt, statt das vorhandene Panel zu adoptieren.

---

## 6. Bewertung

**Ursache (belegt):** 6.43 stellt die Fullscreen-Meldung an IDMan unter
`dynamic_cast<PluginClient*>(client)`. Für Clients, die als reiner `BasicClient` angelegt
werden — und das ist laut Factory `0x180016FA0` der Normalfall für Prozesse ohne
Registrierung — schlägt der Cast fehl. Der Item-Zustand ist zu diesem Zeitpunkt bereits
fortgeschrieben, die Meldung wird nie nachgeholt. IDMan erhält kein `fullscreen`, sendet kein
Versteck-Kommando, und das Panel bleibt über dem Video.

**Verstärker (belegt):** Weil 6.43 zusätzlich die Panel-Übernahme verloren hat, entstehen
neue Controller, deren Anlage-Pfad in `0x180037E60` das Fullscreen-Bit verwirft und das
Fenster über `EnsurePanelWindow` sichtbar macht.

**Nicht bewiesen:**
* Ob im konkreten Browser-Fall tatsächlich ein `BasicClient` und nicht ein `PluginClient`
  vorliegt — das entscheidet der Laufzeitpfad (welche Registrierung der Browser-Prozess
  bekommt). Die statische Analyse zeigt, dass der Pfad existiert und der Riegel ihn bricht.
* Die Wire-Bedeutung von `0x80` (Meldung) vs. `0x40` (Rückkommando) ist aus dem Code
  abgeleitet; `IDMan.exe` wurde nicht analysiert.

**Widerlegt:** Die frühere Annahme, der Tracker selbst sei umgebaut worden. Rumpf,
`IsWindowFullscreen`, die Item-Schleife und der Report sind unverändert — geändert ist
ausschließlich der Riegel davor (plus die doppelte Cast-Auswertung).

---

## 7. Optionen

1. **Sofort:** DLL-Paar aus 6.42 neben die 6.43-Installation legen (NetMon ist versionsgekoppelt
   — testen, ob IDMan 6.43 den älteren NetMon akzeptiert) oder auf 6.42 zurückgehen.
2. **Lokal patchen:** in `0x180043670` den Cast-Riegel überspringen und `FUN_180041C30`
   direkt mit dem rohen Client aufrufen (der Callee braucht keine `PluginClient`-Felder, 4.4).
   In der Praxis: den Testzweig immer als „wahr" ausführen lassen und das Cast-Ergebnis durch
   `param_1` ersetzen. Code-Cave + Umleitung, Signatur wird ungültig.
3. **Meldung an Tonec:** der Cast-Riegel in `FUN_180043670` (und die doppelte Auswertung) ist
   eine präzise Regressionsbeschreibung; ergänzend die entfernten Bausteine aus Abschnitt 5.

## 8. Patch: `patched/IDMNetMon64.dll` und `patched/IDMNetMon.dll`

Setzt die Meldung im Tracker in beiden Architekturen wieder frei, ohne ein Byte zu
verschieben. Erzeugt mit `tools/idm_patch.py` (findet die Stelle strukturell, nicht über
feste Adressen), geprüft mit `tools/verify_patch.py`.
Für künftige IDM-Updates: [PATCHEN.md](PATCHEN.md).

### 8.1 Änderung

An beiden Cast-Stellen wird der 5-Byte-`call __RTDynamicCast` durch
`mov eax/rax, <Client-Register>` plus NOPs ersetzt.

| x64 | vorher | nachher |
|---|---|---|
| `0x180043710` | `E8 E3 DE FB FF` (`call 0x1800015F8`) | `48 89 F0 90 90` (`mov rax, rsi`) |
| `0x180043732` | `E8 C1 DE FB FF` (`call 0x1800015F8`) | `48 89 F0 90 90` (`mov rax, rsi`) |

| x86 | vorher | nachher |
|---|---|---|
| `0x1003C845` | `E8 A5 22 02 00` (`call 0x1005EAEF`) | `89 D8 90 90 90` (`mov eax, ebx`) |
| `0x1003C860` | `E8 8A 22 02 00` (`call 0x1005EAEF`) | `89 D8 90 90 90` (`mov eax, ebx`) |

Das jeweilige Register hält an beiden Stellen den Client (x64: `mov rsi, rcx` im Prolog,
`mov rcx, rsi` vor jedem Cast; x86: `mov ebx, ecx` im Prolog, `push ebx` vor jedem Cast),
und der Cast gäbe für einen `PluginClient` genau diesen Zeiger zurück — `BasicClient`
liegt bei Offset 0. Für `PluginClient`-Instanzen ist das Verhalten also **identisch**,
für `BasicClient` wird die Meldung jetzt zugestellt statt verworfen.

Die Dateigröße bleibt gleich, es wird nichts verschoben, keine Relocation berührt (in den
Patch-Fenstern liegen keine Reloc-Einträge), die übrig bleibenden Argument-Setups
(`lea r8/r9` bzw. die `push`-Folge) sind wirkungslos. Die PE-CheckSumme wird neu berechnet.

Beide Spuren sind unabhängig bestätigt: das Werkzeug findet x86-Tracker `0x1003C7D0`
(Item-Liste `+0xA4/+0xA8`, Schrittweite `0x24`, Fullscreen-Byte `+0xD`) über denselben
strukturellen Weg wie `0x180043670` und liefert für x64 **byte-identisch** denselben Patch
wie die Handarbeit (`7c407c4d…`).

### 8.2 Verifikation

| Prüfung | x64 | x86 |
|---|---|---|
| Dateigröße | 586 096 Byte, unverändert | 505 200 Byte, unverändert |
| Byte-Diff | 12 Byte: 2×5 Patch + 2 CheckSumme | 13 Byte: 2×5 Patch + 3 CheckSumme |
| abweichende Instruktionen | nur die 2 Cast-Stellen; 116 749 übrige byte-identisch an gleicher Adresse | nur die 2 Cast-Stellen; 126 031 übrige byte-identisch |
| `__RTDynamicCast`-Aufrufe | 69 → 67, entfernt genau `0x180043710`/`0x180043732` | 64 → 62, entfernt genau `0x1003C845`/`0x1003C860` |
| übrige Aufrufstellen | byte-identisch (u. a. der Loop-Riegel `0x180043C31`/`0x180043C53`) | byte-identisch |
| Sektionen / Imports / `pdata` | identisch, 1450 `pdata`-Einträge | identisch |
| CheckSumme | gültig (`0x92424`) | gültig (`0x83A20`) |
| `LoadLibraryEx` + `GetProcAddress("ControlMonitoring")` | lädt (x64-Host), Export identisch aufgelöst | lädt (32-bit-Host), Export identisch aufgelöst |

### 8.3 Anwendung

```
1. IDM beenden (Tray-Symbol → Beenden), Browser schliessen.
2. In der IDM-Installation IDMNetMon.dll und IDMNetMon64.dll nach *.dll.orig sichern.
3. Beide Dateien aus patched/ dorthin kopieren.
4. IDM + Browser starten, Video im Vollbild oeffnen.
```

Nach einem IDM-Update denselben Ablauf mit den neuen DLLs:
`python tools/patch_idm.py <ordner-mit-den-neuen-dlls>` → siehe [PATCHEN.md](PATCHEN.md).

### 8.4 Vorbehalte

* **Signatur:** das Original ist gültig signiert (Tonec Inc.); die gepatchte Datei meldet
  `HashMismatch`. Lädt Windows trotzdem, aber falls IDM seine DLLs selbst prüft, kann der
  Patch abgelehnt werden. Die Signatur wurde bewusst nicht entfernt (das würde mehr ändern).
* **Nicht im Feld getestet:** die Wirkung auf das Panel ist aus dem Code abgeleitet; geprüft
  ist nur, dass die Datei lädt und die Aufrufstellen isoliert sind.
* **Beide Architekturen** sind gepatcht; die 32-bit-DLL braucht den Eingriff an ihrer eigenen
  Adresse (`0x1003C845`/`0x1003C860`, Client in `ebx`).
* Der Patch behebt den Cast-Riegel. Der Zweitbefund aus Abschnitt 5 (fehlende
  Panel-Übernahme) bleibt bestehen — neu angelegte Controller verwerfen das Fullscreen-Bit
  weiterhin, werden aber jetzt korrekt gemeldet und damit versteckt.

---

## 9. Reproduzierbarkeit

```bash
# Ghidra als REA-Provider
curl -L -o ghidra.zip <ghidra_12.1.4_PUBLIC_release>.zip && unzip -q ghidra.zip -d .tools/
export GHIDRA_INSTALL_DIR="$(pwd)/.tools/ghidra_12.1.4_PUBLIC"
export JAVA_HOME="C:/Program Files/Java/jdk-23"        # javapath-Shim wird nicht akzeptiert
export PATH="$JAVA_HOME/bin:$PATH"

npx -y rea-agents@6.8.0 decompile-all 6.42/IDMNetMon64.dll --output-directory out/pseudo642 --layout address
npx -y rea-agents@6.8.0 decompile-all 6.43/IDMNetMon64.dll --output-directory out/pseudo643 --layout address
```

Das Zielverzeichnis darf **nicht** existieren. Für den Patch (Abschnitt 8):

```bash
python tools/idm_patch.py  6.43/IDMNetMon64.dll patched/IDMNetMon64.dll   # patchen
python tools/verify_patch.py 6.43/IDMNetMon64.dll patched/IDMNetMon64.dll  # pruefen
python tools/patch_idm.py  6.43                                            # beides, beide DLLs
```

Hilfsskripte im Workspace:

| Datei | Zweck |
|---|---|
| `tools/idm_patch.py` | findet den Riegel strukturell und patcht (x86 + x64) |
| `tools/verify_patch.py` | prüft einen Patch gegen das Original |
| `tools/patch_idm.py` | Orchestrator für einen ganzen DLL-Ordner |
| `tools/pe.py` | PE-Grundlagen: Strings, IAT, `pdata` |
| `tools/img.py` | Capstone-Dekodierung pro Funktion, IAT-Xrefs |
| `tools/x86scan.py` | linearer x86-Sweep (die 32-bit-DLL hat kein `.pdata`) |
| `tools/fmap.py` | Funktions-Mapping 6.42↔6.43 über adressunabhängige Signaturen |
| `tools/xdump.py` | annotierte Disassembly-Ausgabe |
| `tools/env.sh` | Ghidra-Provider-Umgebung |

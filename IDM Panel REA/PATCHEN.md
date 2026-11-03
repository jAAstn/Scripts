# IDMNetMon nach einem IDM-Update selbst patchen

Der Patch entfernt den `dynamic_cast<PluginClient*>`-Riegel im Fullscreen-Tracker,
damit das Download-Panel über Fullscreen-Videos wieder verschwindet.
Hintergrund und Belege: [REA-IDM-NetMon-6.42-vs-6.43.md](REA-IDM-NetMon-6.42-vs-6.43.md), Abschnitt 8.

Das Werkzeug findet die Stelle **strukturell**, nicht über feste Adressen — es
funktioniert also auch, wenn Tonec die DLL neu baut und alle Adressen verschiebt.

## Einmalig

```bash
python -m pip install pefile capstone
```

## Nach jedem IDM-Update

Die neuen DLLs aus der Installation in einen Ordner kopieren (oder direkt auf den
Installationsordner zeigen) und:

```bash
python tools/patch_idm.py "C:/Pfad/zu/den/neuen/dlls"
```

Ergebnis liegt in `../patched` neben dem Quellordner (oder als zweites Argument
angeben). Ausgabe pro Datei:

```
=== IDMNetMon64.dll
    x64  base=0x180000000  sha256=629ae3c80dd06400
    IsWindowFullscreen @ 0x180048bf8, Tracker-Aufruf @ 0x1800436e2
    Cast-Stellen im Tracker: 0x180043710, 0x180043732
    0x180043710  call 0x1800015f8 -> mov rax, rsi   ...  e8e3defbff -> 4889f09090
    CheckSumme 0x98e1f -> 0x92424
  ALLES OK
```

Einzeln geht auch:

```bash
python tools/idm_patch.py  IDMNetMon64.dll  out/IDMNetMon64.dll     # patchen
python tools/idm_patch.py  IDMNetMon64.dll  --report               # nur zeigen
python tools/verify_patch.py IDMNetMon.dll  out/IDMNetMon.dll      # pruefen
```

## Einspielen

1. IDM beenden (Tray-Symbol → Beenden), Browser schließen.
2. In der IDM-Installation `IDMNetMon.dll` und `IDMNetMon64.dll` nach `*.dll.orig` sichern.
3. Die gepatchten Dateien aus `patched/` dorthin kopieren.
4. IDM + Browser starten, Video im Vollbild testen.

Rückweg: die `.orig`-Dateien zurückkopieren. Ein Deinstallieren ist nicht nötig.

## Wie es funktioniert

1. **RTTI-Deskriptoren** von `BasicClient`/`PluginClient` über die Mangling-Strings
   `.?AVBasicClient@@` / `.?AVPluginClient@@` finden (Name liegt inline hinter den
   Deskriptor-Zeigern, 2 Zeiger je Bitness).
2. **IsWindowFullscreen** = die Funktion, die `MonitorFromWindow` *und*
   `EnumChildWindows` importiert aufruft.
3. **Tracker** = der einzige Aufrufer dieser Funktion.
4. In dessen Nähe die `__RTDynamicCast`-Aufrufe, die beide Deskriptoren übergeben.
5. Jeder dieser 5-Byte-`call` wird durch `mov eax/rax, <Client-Register>` + `NOP`s
   ersetzt — gleiche Länge, also kein Versatz, `pdata`/Relocations unberührt.
   Das Client-Register wird aus dem Aufruf selbst abgeleitet (x64: letzte Zuweisung
   an `rcx`, x86: letzter `push reg`), nicht geraten.

## Wann es abbricht

Das Werkzeug schreibt **nichts**, wenn es das Muster nicht eindeutig findet, und nennt
den Grund — z. B. `RTTI-Strings nicht gefunden` (kein Riegel vorhanden, etwa 6.42),
`keine PluginClient-Casts im Fenster` (evtl. schon gepatcht) oder
`IsWindowFullscreen hat N Aufrufer`. Dann bitte die Meldung ernst nehmen und nicht
mit einer anderen Adresse nachhelfen — lieber neu analysieren lassen.

## Grenzen

* Die gepatchten DLLs sind **nicht mehr signiert** (`HashMismatch` bei Tonec Inc.).
  Windows lädt sie trotzdem; falls IDM seine Dateien selbst prüft, kann der Patch
  abgelehnt werden. Die Signatur wurde bewusst nicht entfernt.
* Geprüft ist, dass die Datei lädt und nur die zwei Stellen geändert sind — die
  Panel-Wirkung selbst braucht einen echten Browser-Fullscreen.
* Der Patch behebt nur den Cast-Riegel. Der zweite Befund (fehlende Übernahme eines
  bereits laufenden Panels, Abschnitt 5 des Berichts) bleibt bestehen.

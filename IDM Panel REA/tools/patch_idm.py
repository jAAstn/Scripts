#!/usr/bin/env python3
"""Patchet die IDMNetMon-DLLs eines Ordners und verifiziert das Ergebnis.

    python tools/patch_idm.py <quellordner> [zielordner]

Standard-Ziel ist `<quellordner>/../patched`. Beide Architekturen werden
erkannt (IDMNetMon.dll / IDMNetMon64.dll); fehlt eine, wird sie uebersprungen.

Die eigentliche Arbeit macht tools/idm_patch.py (findet die Stelle strukturell),
die Pruefung tools/verify_patch.py. Dieses Skript ruft beide nur auf und fasst
das Ergebnis zusammen. Exit-Code 0 = alle gefundenen DLLs gepatcht und geprueft.
"""
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
NAMES = ['IDMNetMon.dll', 'IDMNetMon64.dll']


def run(cmd):
    p = subprocess.run([sys.executable] + cmd, capture_output=True, text=True)
    return p.returncode, (p.stdout or '') + (p.stderr or '')


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        return 2
    src_dir = os.path.abspath(sys.argv[1])
    dst_dir = os.path.abspath(sys.argv[2]) if len(sys.argv) > 2 \
        else os.path.join(os.path.dirname(src_dir), 'patched')

    if not os.path.isdir(src_dir):
        print('Quellordner fehlt: %s' % src_dir)
        return 2
    os.makedirs(dst_dir, exist_ok=True)

    # Windows ist case-insensitiv: ueber das Verzeichnis-Listing gehen, damit
    # jede Datei genau einmal und unter ihrem echten Namen auftaucht.
    wanted = {n.lower() for n in NAMES}
    found = []
    for entry in sorted(os.listdir(src_dir)):
        p = os.path.join(src_dir, entry)
        if entry.lower() in wanted and os.path.isfile(p):
            found.append(p)
    if not found:
        print('Keine IDMNetMon*.dll in %s' % src_dir)
        return 2

    print('Quelle: %s' % src_dir)
    print('Ziel  : %s' % dst_dir)
    results = []
    for src in found:
        name = os.path.basename(src)
        dst = os.path.join(dst_dir, name)
        print('\n=== %s' % name)
        rc, out = run([os.path.join(HERE, 'idm_patch.py'), src, dst])
        for line in out.rstrip().splitlines():
            print('  ' + line)
        if rc != 0:
            hint = ('  Hinweis: Abbruch kann "bereits gepatcht" bedeuten oder ein '
                    'geaendertes Code-Muster. Bitte die Ausgabe oben pruefen.'
                    if rc == 2 else '')
            if hint:
                print(hint)
            results.append((name, 'NICHT gepatcht', ''))
            continue
        vrc, vout = run([os.path.join(HERE, 'verify_patch.py'), src, dst])
        verdict = 'gepatcht + verifiziert' if vrc == 0 else 'GEPATCHT, PRUEFUNG FEHLGESCHLAGEN'
        for line in vout.rstrip().splitlines():
            if '[FAIL' in line or 'ALLES OK' in line or 'FEHLGESCHLAGEN' in line:
                print('  ' + line)
        results.append((name, verdict, dst))

    print('\n%-18s %-30s %s' % ('Datei', 'Status', 'Ausgabe'))
    print('-' * 78)
    for name, status, dst in results:
        print('%-18s %-30s %s' % (name, status, os.path.basename(dst) if dst else '-'))
    bad = [r for r in results if not r[1].startswith('gepatcht')]
    print('\n%d/%d in Ordnung.' % (len(results) - len(bad), len(results)))
    return 0 if not bad else 1


if __name__ == '__main__':
    raise SystemExit(main())

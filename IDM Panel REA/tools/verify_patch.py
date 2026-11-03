#!/usr/bin/env python3
"""Verifiziert einen IDMNetMon-Patch: python tools/verify_patch.py <orig> <patched>

Leitet die Patch-Stellen aus dem Byte-Diff ab (keine festen Adressen) und prueft:
  1. Groesse, Byte-Diff, keine Aenderung ausserhalb der Patch-Fenster + CheckSumme.
  2. Jedes Fenster dekodiert als `mov eax/rax, <reg>` + NOPs.
  3. Instruktionen ausserhalb der Fenster unveraendert und an gleicher Adresse.
  4. __RTDynamicCast-Aufrufe: genau die gepatchten fehlen, alle uebrigen byte-identisch.
  5. PE-Integritaet (CheckSumme, Sektionen, Imports, pdata, Exporte).
"""
import hashlib
import struct
import sys

sys.path.insert(0, 'tools')
import capstone  # noqa: E402
import pe as P  # noqa: E402

ok = True


def check(label, cond, detail=''):
    global ok
    ok = ok and bool(cond)
    print('  [%s] %s%s' % ('OK ' if cond else 'FAIL', label,
                           ('  ' + detail) if detail else ''))


def runs(vals):
    out, cur = [], []
    for v in vals:
        if cur and v == cur[-1] + 1:
            cur.append(v)
        else:
            if cur:
                out.append(cur)
            cur = [v]
    if cur:
        out.append(cur)
    return out


def sections(pe):
    return P.sections(pe)


def main():
    if len(sys.argv) != 3:
        print(__doc__)
        return 2
    src, dst = sys.argv[1], sys.argv[2]
    a = open(src, 'rb').read()
    b = open(dst, 'rb').read()
    pa, pb = P.load(src), P.load(dst)
    base = P.base(pa)
    bits = 64 if pa.FILE_HEADER.Machine == 0x8664 else 32
    text = [s for s in sections(pa) if s['name'] == '.text'][0]
    t_lo, t_hi = text['raw'], text['raw'] + text['rawsize']
    t_va = base + text['va']

    print('%s\n  sha256 %s' % (src, hashlib.sha256(a).hexdigest()[:16]))
    print('%s\n  sha256 %s  (%s)' % (dst, hashlib.sha256(b).hexdigest()[:16],
                                     'x64' if bits == 64 else 'x86'))

    # ---- 1. Byte-Diff ----------------------------------------------------
    print('\n1) Byte-Diff')
    check('Dateigroesse unveraendert', len(a) == len(b), '%d Bytes' % len(a))
    diff = [i for i in range(min(len(a), len(b))) if a[i] != b[i]]
    rs = runs(diff)
    lfanew = struct.unpack('<I', a[0x3C:0x40])[0]
    cs_off = lfanew + 4 + 20 + 64
    text_runs = [r for r in rs if t_lo <= r[0] and r[-1] < t_hi]
    other = [r for r in rs if r not in text_runs]
    print('     %d Bytes in %d Laeufen' % (len(diff), len(rs)))
    for r in rs:
        print('       file %#x..%#x (%d B): %s -> %s'
              % (r[0], r[-1], len(r), a[r[0]:r[-1] + 1].hex(), b[r[0]:r[-1] + 1].hex()))
    check('ausserhalb von .text nur die CheckSumme',
          all(r[0] >= cs_off and r[-1] < cs_off + 4 for r in other),
          '%d Laeufe' % len(other))

    # ---- 2. Fenster dekodieren ------------------------------------------
    print('\n2) Patch-Fenster')
    md = capstone.Cs(capstone.CS_ARCH_X86,
                     capstone.CS_MODE_64 if bits == 64 else capstone.CS_MODE_32)
    md.detail = True
    main = 'rax' if bits == 64 else 'eax'
    sites = []          # (va, call_target, fenster_start, fenster_len)
    good = True
    for r in text_runs:
        va = t_va + (r[0] - t_lo)
        orig = a[r[0]:r[-1] + 1]
        new = b[r[0]:r[-1] + 1]
        if len(orig) != 5 or orig[0] != 0xE8:
            print('     %#x: kein 5-Byte-call (%s)' % (va, orig.hex()))
            good = False
            continue
        target = base + (va - base) + 5 + struct.unpack('<i', orig[1:])[0]
        ins = list(md.disasm(new, va))
        txt = ' | '.join('%s %s' % (i.mnemonic, i.op_str) for i in ins)
        ok_mov = ins and ins[0].mnemonic == 'mov' and ins[0].op_str.startswith(main + ', ')
        ok_pad = all(i.mnemonic == 'nop' for i in ins[1:])
        print('     %#x  call -> %#x   ersetzt durch: %s' % (va, target, txt))
        if not (ok_mov and ok_pad):
            good = False
        sites.append((va, target, va, 5))
    check('jedes Fenster ist mov %s,reg + NOPs' % main, good, '%d Fenster' % len(sites))

    # ---- 3. Instruktionen ausserhalb ------------------------------------
    print('\n3) Instruktionen ausserhalb der Fenster')
    lo_va, hi_va = t_va, t_va + text['vsize']
    win = {v for v, _t, _s, n in sites for v in range(_s, _s + n)}
    md.skipdata = True
    md.skipdata_setup = ('db', None, None)
    A = list(md.disasm(a[t_lo:t_lo + text['rawsize']], lo_va))
    B = list(md.disasm(b[t_lo:t_lo + text['rawsize']], lo_va))
    da = {i.address: i for i in A}
    db = {i.address: i for i in B}
    mism = [x for x, i in da.items()
            if not any(x == w for w in win) and (x not in db or db[x].bytes != i.bytes)]
    check('alle uebrigen Instruktionen byte-identisch an gleicher Adresse',
          not mism, '%d Instruktionen geprueft' % (len(da) - len(win)))
    check('keine Instruktion verloren/verschoben', len(da) <= len(db),
          '%d -> %d' % (len(da), len(db)))

    # ---- 4. Cast-Aufrufstellen ------------------------------------------
    print('\n4) Cast-Aufrufstellen')
    def calls(pe_obj, raw, tgt):
        m = capstone.Cs(capstone.CS_ARCH_X86,
                        capstone.CS_MODE_64 if bits == 64 else capstone.CS_MODE_32)
        m.detail = True
        m.skipdata = True
        m.skipdata_setup = ('db', None, None)
        out = []
        for i in m.disasm(raw[t_lo:t_lo + text['rawsize']], lo_va):
            if i.mnemonic == 'call' and len(i.operands) == 1 \
                    and i.operands[0].type == capstone.x86.X86_OP_IMM \
                    and i.operands[0].imm == tgt:
                out.append(i.address)
        return out

    allok = True
    for tgt in sorted({t for _v, t, _s, _n in sites}):
        ca, cb = calls(pa, a, tgt), calls(pb, b, tgt)
        patched = [v for v, t, _s, _n in sites if t == tgt]
        print('     Ziel %#x: %d -> %d Aufrufe' % (tgt, len(ca), len(cb)))
        removed = [x for x in ca if x not in cb]
        if sorted(removed) != sorted(patched) or len(ca) - len(cb) != len(patched):
            allok = False
        changed = []
        for x in cb:
            off = t_lo + (x - lo_va)
            if a[off:off + 5] != b[off:off + 5]:
                changed.append(x)
        if changed:
            allok = False
            print('       unerwartet geaendert: %s' % [hex(x) for x in changed])
        print('       entfernt: %s   uebrige unveraendert: %s'
              % ([hex(x) for x in removed], not changed))
    check('genau die gepatchten Aufrufe entfernt, alle uebrigen unveraendert', allok)

    # ---- 5. PE-Integritaet ----------------------------------------------
    print('\n5) PE-Integritaet')
    check('CheckSumme gueltig', pb.OPTIONAL_HEADER.CheckSum == pb.generate_checksum(),
          '%#x' % pb.OPTIONAL_HEADER.CheckSum)
    check('gleiche Sektionen', [s.Name for s in pa.sections] == [s.Name for s in pb.sections])
    check('gleiche Import-Tabelle', P.iat_map(pa) == P.iat_map(pb))
    check('gleiche pdata-Funktionen',
          P.pdata_functions(pa) == P.pdata_functions(pb),
          '%d Eintraege' % len(P.pdata_functions(pa)))
    check('Export-Tabelle unveraendert',
          (getattr(pa, 'DIRECTORY_ENTRY_EXPORT', None) is None)
          == (getattr(pb, 'DIRECTORY_ENTRY_EXPORT', None) is None))

    print('\n%s' % ('ALLES OK' if ok else 'MINDESTENS EIN CHECK FEHLGESCHLAGEN'))
    return 0 if ok else 1


if __name__ == '__main__':
    raise SystemExit(main())

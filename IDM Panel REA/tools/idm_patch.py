#!/usr/bin/env python3
"""IDMNetMon (x86/x64) patchen: dynamic_cast-Riegel im Fullscreen-Tracker entfernen.

Findet die Stelle strukturell, nicht ueber feste Adressen - damit es auch nach
einem IDM-Update funktioniert:

  1. RTTI-Deskriptoren von BasicClient/PluginClient ueber die Mangling-Strings.
  2. IsWindowFullscreen = die Funktion, die MonitorFromWindow UND EnumChildWindows ruft.
  3. Tracker = der (einzige) Aufrufer von IsWindowFullscreen.
  4. In dessen Naehe: die __RTDynamicCast-Aufrufe, die beide Deskriptoren uebergeben.
  5. Ersetzt jeden dieser 5-Byte-`call` durch `mov eax/rax, <Client>` + NOPs.

Passt nur, wenn das Muster eindeutig gefunden wird; sonst bricht es ab, ohne
die Datei zu schreiben.

    python tools/idm_patch.py <IDMNetMon64.dll> <ausgabe.dll> [--report]
"""
import argparse
import hashlib
import os
import struct
import sys

sys.path.insert(0, 'tools')
import capstone  # noqa: E402
import pe as P  # noqa: E402

RTTI_BASIC = '.?AVBasicClient@@'
RTTI_PLUGIN = '.?AVPluginClient@@'

NAMES = {
    32: {'eax': 0, 'ecx': 1, 'edx': 2, 'ebx': 3, 'esp': 4, 'ebp': 5, 'esi': 6, 'edi': 7},
    64: {'rax': 0, 'rcx': 1, 'rdx': 2, 'rbx': 3, 'rsp': 4, 'rbp': 5, 'rsi': 6, 'rdi': 7},
}


class Bin:
    def __init__(self, path):
        self.path = path
        self.raw = bytearray(open(path, 'rb').read())
        self.pe = P.load(path)
        self.base = P.base(self.pe)
        self.bits = 64 if self.pe.FILE_HEADER.Machine == 0x8664 else 32
        self.psize = self.bits // 8
        self.text = [s for s in pe_sections(self.pe) if s['name'] == '.text'][0]
        self.text_va = self.base + self.text['va']
        self.text_end = self.text_va + self.text['vsize']
        self.md = capstone.Cs(capstone.CS_ARCH_X86,
                              capstone.CS_MODE_64 if self.bits == 64 else capstone.CS_MODE_32)
        self.md.detail = True
        self.md.skipdata = True
        self.md.skipdata_setup = ('db', None, None)
        self.iat = {}
        for name, lst in P.iat_map(self.pe).items():
            for slot, _dll, _n in lst:
                self.iat[slot] = name
        self._ins = None

    def insns(self):
        if self._ins is None:
            self._ins = list(self.md.disasm(self.raw[self.text['raw']:
                                                     self.text['raw'] + self.text['rawsize']],
                                            self.text_va))
        return self._ins

    # --- Adress-Helfer ---------------------------------------------------
    def to_rva(self, va):
        return va - self.base

    def file_off(self, va):
        return self.text['raw'] + (va - self.text_va)

    def in_text(self, va):
        return self.text_va <= va < self.text_end

    # --- Suche -----------------------------------------------------------
    def string_va(self, s):
        pat = s.encode()
        for sec in pe_sections(self.pe):
            data = self.pe.get_data(sec['va'], sec['rawsize'])
            i = data.find(pat)
            if i != -1:
                return self.base + sec['va'] + i
        return None

    def refs_to(self, va):
        """Instruktionen, die die absolute Adresse `va` benutzen."""
        out = []
        for i in self.insns():
            if i.id == 0 or i.mnemonic == '.byte':
                continue          # skipdata-Padding hat keine Operanden
            for op in i.operands:
                if op.type == capstone.x86.X86_OP_IMM and op.imm == va:
                    out.append(i)
                    break
                if op.type == capstone.x86.X86_OP_MEM \
                        and op.mem.base == 0 and op.mem.index == 0 and op.mem.disp == va:
                    out.append(i)
                    break
                if op.type == capstone.x86.X86_OP_MEM \
                        and op.mem.base == capstone.x86.X86_REG_RIP \
                        and i.address + i.size + op.mem.disp == va:
                    out.append(i)
                    break
        return out

    def calls_to(self, target):
        return [i for i in self.insns()
                if i.mnemonic == 'call' and len(i.operands) == 1
                and i.operands[0].type == capstone.x86.X86_OP_IMM
                and i.operands[0].imm == target]

    def call_import(self, insn):
        """Name des Imports, falls insn ein `call [slot]` ist."""
        if insn.mnemonic != 'call' or len(insn.operands) != 1:
            return None
        op = insn.operands[0]
        if op.type != capstone.x86.X86_OP_MEM:
            return None
        if op.mem.base == capstone.x86.X86_REG_RIP:
            slot = insn.address + insn.size + op.mem.disp
        elif op.mem.base == 0 and op.mem.index == 0:
            slot = op.mem.disp
        else:
            return None
        return self.iat.get(slot)

    def calls_import(self, name):
        return [i for i in self.insns() if self.call_import(i) == name]


def pe_sections(pe):
    return P.sections(pe)


def mov_eax_reg(bits, regcode):
    """mov eax/rax, <reg>  (89 /r)"""
    modrm = 0xC0 | ((regcode & 7) << 3) | 0
    if bits == 64:
        return bytes([0x48, 0x89, modrm])
    return bytes([0x89, modrm])


def find_tracker(b):
    """Liefert (tracker_callsite, info) oder (None, grund)."""
    mfw = b.calls_import('MonitorFromWindow')
    ecw = b.calls_import('EnumChildWindows')
    if not mfw or not ecw:
        return None, 'MonitorFromWindow/EnumChildWindows nicht gefunden'
    # IsWindowFullscreen = Funktion, in der beide vorkommen
    def enclosing(call_insn):
        lo = call_insn.address - 0x400
        cand = [i for i in b.insns()
                if lo <= i.address <= call_insn.address
                and (i.mnemonic == 'ret' or i.mnemonic == '.byte')]
        return cand[-1].address if cand else b.text_va
    cands = {}
    for c in ecw:
        lo = enclosing(c)
        if any(lo < m.address < c.address for m in mfw):
            cands[c.address] = lo
    if len(cands) != 1:
        return None, 'IsWindowFullscreen nicht eindeutig (%d Kandidaten)' % len(cands)
    ec_addr, lo = next(iter(cands.items()))
    # Funktions-Start: der naechste call-Ziel-Kandidat <= lo+? -> ueber Aufrufer
    callers = [i for i in b.insns()
               if i.mnemonic == 'call' and len(i.operands) == 1
               and i.operands[0].type == capstone.x86.X86_OP_IMM
               and lo <= i.operands[0].imm <= ec_addr]
    # nur Aufrufe, die auf den Funktionsanfang zeigen (haeufigster Zielwert im Fenster)
    if not callers:
        return None, 'kein Aufrufer von IsWindowFullscreen'
    targets = {}
    for c in callers:
        targets.setdefault(c.operands[0].imm, []).append(c.address)
    # Funktionsanfang = kleinstes Ziel, das <= lo ... praktisch: das Ziel mit den meisten Aufrufen
    fn_start = max(targets.items(), key=lambda kv: len(kv[1]))[0]
    sites = sorted(targets[fn_start])
    if len(sites) != 1:
        return None, 'IsWindowFullscreen hat %d Aufrufer (erwartet 1)' % len(sites)
    return sites[0], dict(fn_start=fn_start, ec=ec_addr, caller=sites[0])


def find_casts(b, tracker_call, window=0x300):
    """__RTDynamicCast-Aufrufe in der Naehe des Tracker-Aufrufs."""
    basic = b.string_va(RTTI_BASIC)
    plugin = b.string_va(RTTI_PLUGIN)
    if not basic or not plugin:
        return None, 'RTTI-Strings nicht gefunden'
    desc_b = basic - 2 * b.psize
    desc_p = plugin - 2 * b.psize

    refs_p = b.refs_to(desc_p)
    if not refs_p:
        return None, 'keine Referenz auf den PluginClient-Deskriptor'
    refs_b = {q.address for q in b.refs_to(desc_b)}
    lo, hi = tracker_call - window, tracker_call + window
    # Kandidaten: Referenz auf desc_p im Fenster, danach ein call, davor eine Referenz auf desc_b
    ins = b.insns()
    by_addr = {i.address: n for n, i in enumerate(ins)}
    out = []
    for r in refs_p:
        if not (lo <= r.address <= hi):
            continue
        n = by_addr[r.address]
        # Argumentfolge ist in beiden Architekturen: T (Plugin) vor S (Basic),
        # danach VfDelta und der Client, dann der call.
        near = ins[max(0, n - 4):n + 8]
        if not any(x.address in refs_b for x in near if x.address != r.address):
            continue
        fwd = ins[n + 1:n + 9]
        call = next((x for x in fwd if x.mnemonic == 'call'
                     and len(x.operands) == 1
                     and x.operands[0].type == capstone.x86.X86_OP_IMM), None)
        if call is None:
            continue
        out.append((r, call))
    if not out:
        return None, 'keine PluginClient-Casts im Fenster'
    return out, dict(desc_b=desc_b, desc_p=desc_p, basic=basic, plugin=plugin)


def client_reg(b, cast_ref, call):
    """Register, das den Client-Zeiger haelt (letzte Zuweisung an Arg1 bzw. letzter push)."""
    ins = b.insns()
    idx = next(n for n, i in enumerate(ins) if i.address == call.address)
    names = NAMES[b.bits]
    for n in range(idx - 1, max(0, idx - 12), -1):
        i = ins[n]
        if b.bits == 64:
            if i.mnemonic == 'mov' and len(i.operands) == 2 \
                    and i.operands[0].type == capstone.x86.X86_OP_REG \
                    and b.md.reg_name(i.operands[0].reg) == 'rcx' \
                    and i.operands[1].type == capstone.x86.X86_OP_REG:
                return b.md.reg_name(i.operands[1].reg), i.address
        else:
            if i.mnemonic == 'push' and len(i.operands) == 1 \
                    and i.operands[0].type == capstone.x86.X86_OP_REG:
                nm = b.md.reg_name(i.operands[0].reg)
                if nm in names:
                    return nm, i.address
            if i.mnemonic == 'mov' and len(i.operands) == 2 \
                    and i.operands[0].type == capstone.x86.X86_OP_REG \
                    and b.md.reg_name(i.operands[0].reg) == 'ecx' \
                    and i.operands[1].type == capstone.x86.X86_OP_REG:
                return b.md.reg_name(i.operands[1].reg), i.address
    return None, None


def checksum(data, off):
    d = bytearray(data)
    d[off:off + 4] = b'\0\0\0\0'
    if len(d) % 2:
        d += b'\0'
    s = 0
    for i in range(0, len(d), 2):
        s += d[i] | (d[i + 1] << 8)
        s = (s & 0xFFFF) + (s >> 16)
    s = (s & 0xFFFF) + (s >> 16)
    return (s + len(data)) & 0xFFFFFFFF


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('src')
    ap.add_argument('dst', nargs='?')
    ap.add_argument('--report', action='store_true', help='nur analysieren, nichts schreiben')
    a = ap.parse_args()

    b = Bin(a.src)
    print('%s' % a.src)
    print('  %s  base=%#x  sha256=%s'
          % ('x64' if b.bits == 64 else 'x86', b.base,
             hashlib.sha256(b.raw).hexdigest()[:16]))

    tracker, info = find_tracker(b)
    if tracker is None:
        print('  ABBRUCH: %s' % info)
        return 2
    print('  IsWindowFullscreen @ %#x, Tracker-Aufruf @ %#x' % (info['ec'], tracker))

    casts, cinfo = find_casts(b, tracker)
    if casts is None:
        print('  ABBRUCH: %s' % cinfo)
        return 2
    print('  Deskriptoren: BasicClient %#x, PluginClient %#x' % (cinfo['desc_b'], cinfo['desc_p']))
    print('  Cast-Stellen im Tracker:', ', '.join('%#x' % c.address for _r, c in casts))
    if len(casts) != 2:
        print('  WARNUNG: %d Cast-Stellen gefunden (bisher immer 2)' % len(casts))

    plans = []
    for ref, call in casts:
        reg, reg_src = client_reg(b, ref, call)
        if reg is None or reg not in NAMES[b.bits]:
            print('  ABBRUCH: Client-Register bei %#x nicht bestimmbar' % call.address)
            return 2
        new = mov_eax_reg(b.bits, NAMES[b.bits][reg])
        new += b'\x90' * (call.size - len(new))
        if len(new) != call.size:
            print('  ABBRUCH: Ersatz passt nicht in %d Byte bei %#x'
                  % (call.size, call.address))
            return 2
        off = b.file_off(call.address)
        old = bytes(b.raw[off:off + call.size])
        print('  %#010x  %-16s -> %-16s  (Client in %s, gesetzt @ %#x)  %s -> %s'
              % (call.address, '%s %s' % (call.mnemonic, call.op_str),
                 'mov %s, %s' % ('rax' if b.bits == 64 else 'eax', reg),
                 reg, reg_src, old.hex(), new.hex()))
        plans.append((call.address, old, new))

    if a.report:
        print('  --report: nichts geschrieben')
        return 0
    if not a.dst:
        print('  ABBRUCH: Zielpfad fehlt')
        return 2
    if os.path.abspath(a.dst) == os.path.abspath(a.src):
        print('  ABBRUCH: Ziel darf nicht die Quelle sein')
        return 2

    for va, old, new in plans:
        off = b.file_off(va)
        b.raw[off:off + len(new)] = new
    lfanew = struct.unpack('<I', b.raw[0x3C:0x40])[0]
    cs = lfanew + 4 + 20 + 64
    old_cs = struct.unpack('<I', b.raw[cs:cs + 4])[0]
    new_cs = checksum(b.raw, cs)
    b.raw[cs:cs + 4] = struct.pack('<I', new_cs)
    open(a.dst, 'wb').write(b.raw)
    print('  CheckSumme %#x -> %#x' % (old_cs, new_cs))
    print('  geschrieben: %s  sha256=%s'
          % (a.dst, hashlib.sha256(b.raw).hexdigest()[:16]))
    return 0


if __name__ == '__main__':
    raise SystemExit(main())

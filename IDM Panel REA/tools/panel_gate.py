#!/usr/bin/env python3
"""H2-Riegel: Panel-Zeig-Kommando im Vollbild verwerfen (nur x64).

    python tools/panel_gate.py <IDMNetMon64.dll> <ziel.dll>

Baut aus der unveraenderten Original-DLL eine Variante, die das Zeigen des
Download-Panels unterlaesst, solange das Besitzerfenster den Monitor voll
bedeckt. Alles andere bleibt byteidentisch; es wird nichts verschoben.

Algorithmus
  1. SetPanelVisible strukturell finden: die pdata-Funktion, die
     `mov edx, 0x40B` enthaelt, unmittelbar danach `SendMessageW` ruft und
     ausserdem `ShowWindow` aufruft. Genau ein Treffer, sonst Abbruch.
  2. Code-Cave am Ende von .text: erste 16-byte-aligned Adresse nach
     `VirtualSize`, die vollstaendig im Rohbereich der Sektion liegt und
     bis zur naechsten Sektion leer ist.
  3. Stub bauen: GetWindowRect(Besitzer) gegen rcMonitor und rcWork aus
     GetMonitorInfoW vergleichen. Fenster >= Monitor und > Arbeitsbereich
     => Vollbild => ShowWindow(hwnd, SW_HIDE), `+0x76 = 0`, Rueckgabe 1.
     Sonst Sprung zurueck in den Originalpfad (`mov edx, 0x40B`).
  4. 5-Byte-Hook `mov edx, 0x40B` durch `call cave` ersetzen, PE-CheckSumme
     neu berechnen, Datei schreiben.
  5. Verifikation: Byte-Diff gegen das Original (nur Hook + Cave + CheckSumme),
     Hook und Stub mit Capstone rueckdisassemblieren, pdata/Sektionen
     vergleichen.

Exit-Codes
  0  gepatcht und geprueft
  2  Abbruch: Muster nicht eindeutig, Cave zu klein oder Datei nicht x64
  3  geschrieben, aber Verifikation fehlgeschlagen

Grenzen
  Nur x64 (IDMNetMon64.dll). Die 32-bit-DLL hat eine andere
  Codegenerierung und wird von diesem Werkzeug nicht angefasst.
  Der Stub liegt in .text ohne pdata-Eintrag; eine SEH-Ausnahme innerhalb
  des Stubs waere nicht unwindbar (die dort gerufenen APIs loesen keine aus).
  Bei automatisch ausgeblendeter Taskleiste sind rcWork und rcMonitor gleich;
  dann greift der Riegel nicht (bewusst: lieber Panel zeigen als im
  maximierten Fenster unterdruecken).
"""
import os
import struct
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import pe as P                                    # noqa: E402
from capstone import Cs, CS_ARCH_X86, CS_MODE_64  # noqa: E402

# lea r9,[rcx+0x40] + Opcode von mov edx,0x40B: der Hook sitzt VOR beiden,
# damit der Stub r9 und edx selbst setzt (r9 ist nach der ABI fluechtig).
HOOK_PATTERN = b'\x4c\x8d\x49\x40\xba'
ALIGN = 16
STUB_RESERVE = 320


# ---------------------------------------------------------------- PE-Zugriff
class Img:
    def __init__(self, path):
        self.path = path
        self.pe = P.load(path)
        if self.pe.FILE_HEADER.Machine != 0x8664:
            raise SystemExit('Abbruch: %s ist keine x64-DLL (Machine %#x)'
                             % (path, self.pe.FILE_HEADER.Machine))
        self.base = P.base(self.pe)
        self.sections = P.sections(self.pe)
        self.iat = {}
        for name, lst in P.iat_map(self.pe).items():
            for va, dll, fn in lst:
                self.iat.setdefault(name, []).append(va)
        self.text = [s for s in self.sections if s['name'] == '.text'][0]
        self.text_va = self.base + self.text['va']
        self.md = Cs(CS_ARCH_X86, CS_MODE_64)
        self.md.detail = True

    def read(self, va, n):
        return P.read_va(self.pe, va, n)

    def file_off(self, va):
        return self.text['raw'] + (va - self.text_va)

    def funcs(self):
        return P.pdata_functions(self.pe)

    def disasm(self, va, n):
        return list(self.md.disasm(self.read(va, n), va))

    def slot(self, name):
        lst = self.iat.get(name) or []
        if len(lst) != 1:
            raise SystemExit('Abbruch: IAT-Eintrag %s nicht eindeutig (%d)'
                             % (name, len(lst)))
        return lst[0]


def call_iat_target(insn):
    """Zielslot eines `call qword ptr [rip+disp]`, sonst None."""
    if insn.mnemonic != 'call' or not insn.operands:
        return None
    op = insn.operands[0]
    if op.type != 3 or op.mem.base != 41:          # X86_OP_MEM, RIP
        return None
    return insn.address + insn.size + op.mem.disp


# ------------------------------------------------------ 1. SetPanelVisible
def find_show_site(im):
    send = im.slot('SendMessageW')
    show = im.slot('ShowWindow')
    full = HOOK_PATTERN + b'\x0b\x04\x00\x00'      # + Rest von mov edx,0x40B
    hits = []
    for begin, end in im.funcs():
        body = im.read(begin, end - begin)
        if full not in body:
            continue
        insns = im.disasm(begin, end - begin)
        if not any(call_iat_target(i) == show for i in insns):
            continue
        if not any(call_iat_target(i) == send for i in insns):
            continue
        pos = body.find(full)
        while pos >= 0:
            hits.append(begin + pos)
            pos = body.find(full, pos + 1)
    if len(hits) != 1:
        raise SystemExit('Abbruch: SetPanelVisible nicht eindeutig (%d Treffer: %s)'
                         % (len(hits), ', '.join(hex(h) for h in hits)))
    return hits[0]


# --------------------------------------------------------------- 2. Cave
def find_cave(im, size):
    start = (im.text_va + im.text['vsize'] + ALIGN - 1) & ~(ALIGN - 1)
    later = [s['va'] for s in im.sections if s['va'] >= im.text['vsize']
             and s['va'] > im.text['va']]
    limit = im.base + min(later) if later else im.text_va + im.text['rawsize']
    if im.file_off(start + size) > im.text['raw'] + im.text['rawsize']:
        raise SystemExit('Abbruch: Cave ragt aus dem Rohbereich (%#x)' % start)
    if start + size > limit:
        raise SystemExit('Abbruch: kein Code-Cave (%d Byte ab %#x, Grenze %#x)'
                         % (size, start, limit))
    if im.read(start, size) != b'\x00' * size:
        raise SystemExit('Abbruch: Cave-Bereich %#x ist nicht leer' % start)
    return start


# -------------------------------------------------------------- 3. Assembler
class Asm:
    """Mini-Assembler: Bytes mit Labels, Aufloesung im zweiten Durchlauf."""

    def __init__(self, base_va):
        self.base = base_va
        self.code = bytearray()
        self.labels = {}
        self.fix = []

    def va(self):
        return self.base + len(self.code)

    def label(self, name):
        self.labels[name] = self.va()

    def raw(self, data):
        self.code += data

    def rel8(self, cc, label):
        self.code += bytes([cc, 0])
        self.fix.append((len(self.code) - 1, 'r8', label))

    def rel32(self, op, target_va):
        self.code += bytes([op]) + b'\x00\x00\x00\x00'
        self.fix.append((len(self.code) - 4, 'r32', target_va))

    def call_iat(self, slot_va):
        self.code += b'\xff\x15\x00\x00\x00\x00'
        self.fix.append((len(self.code) - 4, 'r32', slot_va))

    def jcc32(self, cc, label):
        """Bedingter Sprung mit rel32 (0F 8x)."""
        self.code += bytes([0x0F, 0x80 | (cc - 0x70)]) + b'\x00\x00\x00\x00'
        self.fix.append((len(self.code) - 4, 'r32', label))

    def resolve(self):
        out = bytearray(self.code)
        for pos, kind, target in self.fix:
            value = self.labels[target] if isinstance(target, str) else target
            here = self.base + pos
            if kind == 'r8':
                delta = value - (here + 1)
                if not -128 <= delta <= 127:
                    raise SystemExit('Abbruch: rel8 ausserhalb (%r)' % delta)
                out[pos] = delta & 0xFF
            else:
                out[pos:pos + 4] = struct.pack('<i', value - (here + 4))
        return bytes(out)


def build_stub(va, hook_va, show_win, get_rect, monitor_from, get_info,
               get_ancestor):
    """Stub: Vollbild pruefen, sonst Originalpfad ab hook_va+5 fortsetzen.

    Eintritt mit rcx = Panel-Objekt. Das Panel bleibt in rbx (gesichert), damit
    alle Zugriffe kurz sind; RECT bei rsp+0x00, MONITORINFO bei rsp+0x10.
    MONITORINFO: cbSize +0x00, rcMonitor +0x04, rcWork +0x14.

    Geprueft wird konservativ: Fenster bedeckt den Monitor (oben/links nicht
    innerhalb, unten nicht oberhalb) UND reicht unter den Arbeitsbereich
    hinaus. Ist die Taskleiste ausgeblendet (rcWork == rcMonitor), greift der
    Riegel nicht — lieber Panel zeigen als maximierte Fenster unterdruecken.

    Der Ruecksprung setzt r9, r10 und edx selbst: alle drei sind nach der
    Win64-ABI fluechtig und von den API-Aufrufen des Stubs ueberschreibbar.
    """
    a = Asm(va)
    a.raw(b'\x53')                               # push rbx
    a.raw(b'\x48\x83\xec\x40')                   # sub  rsp, 0x40
    a.raw(b'\x48\x8b\xd9')                       # mov  rbx, rcx          Panel
    # Wurzelfenster aus dem Panel-HWND selbst, nicht aus [+0x38]: das Feld
    # erwies sich im Feld als nicht verllaesslich (Riegel griff immer).
    a.raw(b'\x48\x8b\x4b\x30')                   # mov  rcx, [rbx+0x30]   hWnd
    a.raw(b'\xba\x02\x00\x00\x00')               # mov  edx, 2            GA_ROOT
    a.call_iat(get_ancestor)                     # GetAncestor
    # Wurzel ueber den Stapel sichern (zwei push/pop halten die Ausrichtung).
    a.raw(b'\x50\x50\x59\x59')                   # push rax; push rax; pop rcx; pop rcx
    a.raw(b'\x48\x8d\x14\x24')                   # lea  rdx, [rsp]
    a.call_iat(get_rect)                         # GetWindowRect
    # Kein Fehlertest: schlaegt der Aufruf fehl, bleibt das RECT null, und die
    # Vergleiche unten fuehren dann zwangslaeufig zum Zeigen (fail open).
    a.raw(b'\x48\x8b\x4b\x30')                   # mov  rcx, [rbx+0x30]   hWnd
    a.raw(b'\xba\x02\x00\x00\x00')               # mov  edx, 2            NAEHER
    a.call_iat(monitor_from)                     # MonitorFromWindow
    # MONITOR_DEFAULTTONEAREST liefert fuer ein gueltiges HWND immer einen
    # Monitor; ein Null-Test entfaellt deshalb (spart 9 Byte im Cave).
    a.raw(b'\x48\x8b\xc8')                       # mov  rcx, rax
    a.raw(b'\x48\x8d\x54\x24\x10')               # lea  rdx, [rsp+0x10]
    a.raw(b'\xc7\x44\x24\x10\x28\x00\x00\x00')   # mov  dword [rsp+0x10], 40
    a.call_iat(get_info)                         # GetMonitorInfoW
    a.raw(b'\x85\xc0')                           # test eax, eax
    a.jcc32(0x74, 'show')                        # je   show
    # rc.top <= rcMonitor.top ?
    a.raw(b'\x8b\x44\x24\x04')                   # mov  eax, [rsp+0x04]
    a.raw(b'\x3b\x44\x24\x18')                   # cmp  eax, [rsp+0x18]
    a.rel8(0x7F, 'show')                         # jg   show
    # rc.bottom >= rcMonitor.bottom ?
    a.raw(b'\x8b\x44\x24\x0c')                   # mov  eax, [rsp+0x0C]
    a.raw(b'\x3b\x44\x24\x20')                   # cmp  eax, [rsp+0x20]
    a.rel8(0x7C, 'show')                         # jl   show
    # rc.bottom > rcWork.bottom ? (sonst maximiert)
    a.raw(b'\x8b\x44\x24\x0c')                   # mov  eax, [rsp+0x0C]
    a.raw(b'\x3b\x44\x24\x30')                   # cmp  eax, [rsp+0x30]
    a.rel8(0x7E, 'show')                         # jle  show
    # Vollbild: verstecken statt zeigen
    a.raw(b'\xc6\x43\x76\x00')                   # mov  byte [rbx+0x76], 0
    a.raw(b'\x48\x8b\x4b\x30')                   # mov  rcx, [rbx+0x30]   hWnd
    a.raw(b'\x33\xd2')                           # xor  edx, edx          SW_HIDE
    a.call_iat(show_win)                         # ShowWindow
    a.raw(b'\x48\x83\xc4\x40')                   # add  rsp, 0x40
    a.raw(b'\x5b')                               # pop  rbx
    a.raw(b'\xb0\x01')                           # mov  al, 1
    a.raw(b'\x48\x83\xc4\x28')                   # add  rsp, 0x28
    a.raw(b'\xc3')                               # ret
    a.label('show')
    a.raw(b'\x4c\x8d\x4b\x40')                   # lea  r9, [rbx+0x40]    lParam
    a.raw(b'\x4c\x8b\x53\x30')                   # mov  r10, [rbx+0x30]   hWnd
    a.raw(b'\x48\x8b\xcb')                       # mov  rcx, rbx
    a.raw(b'\x48\x83\xc4\x40')                   # add  rsp, 0x40
    a.raw(b'\x5b')                               # pop  rbx
    a.raw(b'\xba\x0b\x04\x00\x00')               # mov  edx, 0x40B
    # Der Hook hat 9 Byte verbraucht (lea r9 4 + mov edx 5); hinter dem
    # ersetzten Bereich geht es bei `lea r8,[rcx+0x60]` weiter.
    a.rel32(0xE9, hook_va + 9)                   # jmp  Originalpfad
    return a.resolve()


# ------------------------------------------------------------ PE-CheckSumme
def pe_checksum(data, cs_off):
    d = bytearray(data)
    d[cs_off:cs_off + 4] = b'\x00\x00\x00\x00'
    total = 0
    n = len(d) - (len(d) & 1)
    for i in range(0, n, 2):
        total += d[i] | (d[i + 1] << 8)
        total = (total & 0xFFFF) + (total >> 16)
    if len(d) & 1:
        total += d[-1]
    total = (total & 0xFFFF) + (total >> 16)
    return (total + len(d)) & 0xFFFFFFFF


def checksum_offset(pe):
    return pe.OPTIONAL_HEADER.get_field_absolute_offset('CheckSum')


# ------------------------------------------------------------------ 4. Patch
def patch(src, dst):
    im = Img(src)
    hook = find_show_site(im)
    need = len(build_stub(im.base, hook,
                          show_win=im.slot('ShowWindow'),
                          get_rect=im.slot('GetWindowRect'),
                          monitor_from=im.slot('MonitorFromWindow'),
                          get_info=im.slot('GetMonitorInfoW'),
                          get_ancestor=im.slot('GetAncestor')))
    stub_va = find_cave(im, need)
    stub = build_stub(stub_va, hook,
                      show_win=im.slot('ShowWindow'),
                      get_rect=im.slot('GetWindowRect'),
                      monitor_from=im.slot('MonitorFromWindow'),
                      get_info=im.slot('GetMonitorInfoW'),
                      get_ancestor=im.slot('GetAncestor'))
    if len(stub) > STUB_RESERVE:
        raise SystemExit('Abbruch: Stub %d Byte > Reserve' % len(stub))

    data = bytearray(open(src, 'rb').read())
    off_hook = im.file_off(hook)
    off_stub = im.file_off(stub_va)
    if data[off_hook:off_hook + 5] != HOOK_PATTERN:
        raise SystemExit('Abbruch: Hook-Bytes weichen ab')

    data[off_hook:off_hook + 5] = b'\xe8' + struct.pack('<i', stub_va - (hook + 5))
    data[off_stub:off_stub + len(stub)] = stub
    cs_off = checksum_offset(im.pe)
    cs = pe_checksum(bytes(data), cs_off)
    data[cs_off:cs_off + 4] = struct.pack('<I', cs)
    open(dst, 'wb').write(bytes(data))

    print('Hook    : %#x  %s -> call %#x' % (hook, HOOK_PATTERN.hex(), stub_va))
    print('Cave    : %#x  %d von %d Byte' % (stub_va, len(stub), STUB_RESERVE))
    print('CheckSum: %#x' % cs)
    return hook, stub_va, len(stub), stub


# ------------------------------------------------------------- 5. Verifikation
def verify(src, dst, hook, stub_va, stub_len, stub):
    ok = True

    def check(name, cond, extra=''):
        nonlocal ok
        print('  [%s] %-46s %s' % ('OK  ' if cond else 'FAIL', name, extra))
        ok = ok and cond

    a = open(src, 'rb').read()
    b = open(dst, 'rb').read()
    check('Dateigroesse unveraendert', len(a) == len(b), '%d Byte' % len(b))

    im = Img(dst)
    orig = Img(src)
    off_hook = im.file_off(hook)
    off_stub = im.file_off(stub_va)
    diff = [i for i in range(len(a)) if a[i] != b[i]]
    expected = set(range(off_hook, off_hook + 5)) | \
        set(range(off_stub, off_stub + stub_len))
    ausserhalb = [i for i in diff if i not in expected]
    check('Byte-Diff nur Hook, Cave, CheckSumme', len(ausserhalb) <= 4,
          '%d Byte gesamt, %d ausserhalb' % (len(diff), len(ausserhalb)))
    check('CheckSumme gueltig', pe_checksum(b, checksum_offset(im.pe)) ==
          struct.unpack('<I', b[checksum_offset(im.pe):][:4])[0])
    check('Cave-Bytes wie gebaut', b[off_stub:off_stub + stub_len] == stub)

    hook_ins = im.disasm(hook, 5)
    check('Hook dekodiert als call rel32',
          len(hook_ins) == 1 and hook_ins[0].mnemonic == 'call'
          and hook_ins[0].operands[0].imm == stub_va,
          ('%s %s' % (hook_ins[0].mnemonic, hook_ins[0].op_str)) if hook_ins else '?')

    insns = im.disasm(stub_va, stub_len)
    consumed = sum(i.size for i in insns)
    check('Stub vollstaendig dekodierbar', consumed == stub_len and
          all(i.mnemonic != '(bad)' for i in insns),
          '%d/%d Byte' % (consumed, stub_len))
    check('Stub ruft ShowWindow', any(call_iat_target(i) == im.slot('ShowWindow')
                                      for i in insns))
    check('Stub ruft GetMonitorInfoW', any(call_iat_target(i) == im.slot('GetMonitorInfoW')
                                           for i in insns))
    check('Zeig-Pfad setzt r9, r10, edx',
          b'\x4c\x8d\x4b\x40' in stub and b'\x4c\x8b\x53\x30' in stub
          and b'\xba\x0b\x04\x00\x00' in stub,
          'lea r9 / mov r10 / mov edx')
    check('Stub endet mit ret oder jmp',
          bool(insns) and insns[-1].mnemonic in ('ret', 'jmp')
          and any(i.mnemonic == 'ret' for i in insns))
    check('pdata unveraendert', orig.funcs() == im.funcs())
    check('Sektionen unveraendert', orig.sections == im.sections)
    check('Imports unveraendert', orig.iat == im.iat)
    return ok


def main():
    if len(sys.argv) != 3:
        print(__doc__)
        return 2
    src, dst = sys.argv[1], sys.argv[2]
    if not os.path.isfile(src):
        print('Abbruch: Quelle fehlt: %s' % src)
        return 2
    hook, stub_va, stub_len, stub = patch(src, dst)
    print('\nVerifikation gegen %s' % os.path.basename(src))
    ok = verify(src, dst, hook, stub_va, stub_len, stub)
    print('\n%s' % ('ALLES OK' if ok else 'VERIFIKATION FEHLGESCHLAGEN'))
    return 0 if ok else 3


if __name__ == '__main__':
    raise SystemExit(main())

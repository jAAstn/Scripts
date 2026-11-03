import sys, struct
sys.path.insert(0, 'tools')
import pe as P
from capstone import Cs, CS_ARCH_X86, CS_MODE_64, CS_MODE_32

class Img:
    def __init__(self, path):
        self.path = path
        self.pe = P.load(path)
        self.base = P.base(self.pe)
        self.bits = 64 if self.pe.FILE_HEADER.Machine == 0x8664 else 32
        self.md = Cs(CS_ARCH_X86, CS_MODE_64 if self.bits == 64 else CS_MODE_32)
        self.md.detail = True
        self.sections = P.sections(self.pe)
        self.iat = P.iat_map(self.pe)
        self.slot2name = {}
        for nm, lst in self.iat.items():
            for va, dll, f in lst:
                self.slot2name[va] = f
        self.text = [s for s in self.sections if s['name'] == '.text'][0]
        self.text_va = self.base + self.text['va']
        self.text_data = self.pe.get_data(self.text['va'], self.text['rawsize'])
        self.funcs = sorted(P.pdata_functions(self.pe)) if self.bits == 64 else []
        self._insns = None

    def insns(self):
        if self._insns is not None:
            return self._insns
        out = []
        if self.funcs:
            for b, e in self.funcs:
                off = b - self.text_va
                if off < 0 or off >= len(self.text_data):
                    continue
                chunk = self.text_data[off:off + (e - b)]
                out.extend(self.md.disasm(chunk, b))
        else:
            out = list(self.md.disasm(self.text_data, self.text_va))
        out.sort(key=lambda i: i.address)
        self._insns = out
        return out

    def func_at(self, va):
        lo, hi = 0, len(self.funcs) - 1
        best = None
        for b, e in self.funcs:
            if b <= va < e:
                return (b, e)
        return None

    def func_insns(self, start, end):
        return [i for i in self.insns() if start <= i.address < end]

    def xrefs_to(self, target):
        """rip-relative lea/mov references to an absolute VA (x64)"""
        out = []
        for i in self.insns():
            for op in i.operands:
                if op.type == 3 and op.mem.base == 41:  # X86_OP_MEM, RIP
                    if i.address + i.size + op.mem.disp == target:
                        out.append(i)
                elif op.type == 2 and op.imm == target:
                    out.append(i)
        return out

    def call_sites_to_iat(self, slot):
        out = []
        for i in self.insns():
            if i.mnemonic.startswith('call') or i.mnemonic.startswith('jmp'):
                if i.operands and i.operands[0].type == 3:
                    m = i.operands[0].mem
                    if m.base == 41 and i.address + i.size + m.disp == slot:
                        out.append(i)
        return out

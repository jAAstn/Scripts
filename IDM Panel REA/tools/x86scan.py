"""Lineare 32-bit-Dekodierung von .text mit skipdata (x86 hat kein .pdata)."""
import sys

sys.path.insert(0, 'tools')
import capstone  # noqa: E402
import pe as P  # noqa: E402


class Scan32:
    def __init__(self, path):
        self.pe = P.load(path)
        self.base = P.base(self.pe)
        self.text = [s for s in P.sections(self.pe) if s['name'] == '.text'][0]
        self.va = self.base + self.text['va']
        self.data = self.pe.get_data(self.text['va'], self.text['rawsize'])
        self.md = capstone.Cs(capstone.CS_ARCH_X86, capstone.CS_MODE_32)
        self.md.detail = True
        self.md.skipdata = True
        self.md.skipdata_setup = ('db', None, None)
        self.iat = {slot: f for f, lst in P.iat_map(self.pe).items()
                    for slot, _dll, _n in lst}
        self._ins = None

    def insns(self):
        if self._ins is None:
            self._ins = list(self.md.disasm(self.data, self.va))
        return self._ins

    def calls_to(self, target):
        return [i for i in self.insns()
                if i.mnemonic == 'call' and len(i.operands) == 1
                and i.operands[0].type == capstone.x86.X86_OP_IMM
                and i.operands[0].imm == target]

    def calls_to_import(self, name):
        out = []
        for i in self.insns():
            if i.mnemonic == 'call' and len(i.operands) == 1:
                op = i.operands[0]
                if op.type == capstone.x86.X86_OP_MEM and op.mem.base == 0 \
                        and op.mem.index == 0:
                    if self.iat.get(op.mem.disp) == name:
                        out.append(i)
        return out

    def push_imm(self, value):
        out = []
        for i in self.insns():
            if i.mnemonic == 'push' and len(i.operands) == 1:
                op = i.operands[0]
                if op.type == capstone.x86.X86_OP_IMM and (op.imm & 0xFFFFFFFF) == value:
                    out.append(i)
        return out

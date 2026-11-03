import sys
sys.path.insert(0, 'tools')
import img, pe as P


def str_at(imap, va):
    """resolve an absolute VA to a printable string if it looks like one"""
    try:
        data = P.read_va(imap.pe, va, 200)
    except Exception:
        return None
    if len(data) >= 2 and data[1:2] == b'\x00':
        out = bytearray()
        i = 0
        while i + 1 < len(data) and data[i] and data[i + 1] == 0:
            out.append(data[i]); i += 2
        if len(out) >= 3:
            return '"%s"' % out.decode('latin1')
    out = bytearray()
    for b in data:
        if 0x20 <= b < 0x7f:
            out.append(b)
        else:
            break
    if len(out) >= 3:
        return '"%s"' % out.decode('latin1')
    return None


def dump(im, start, end, note=True):
    print('#### %s  %08x-%08x (%d bytes)' % (im.path, start, end, end - start))
    for i in im.func_insns(start, end):
        extra = ''
        for op in i.operands:
            if op.type == 3 and op.mem.base == 41:
                t = i.address + i.size + op.mem.disp
                if t in im.slot2name:
                    extra = ' ; ' + im.slot2name[t]
                elif note and t >= im.text_va + im.text['va'] and t < im.text_va + im.text['va'] + im.text['vsize']:
                    extra = ' ; fn %08x' % t
                elif note:
                    s = str_at(im, t)
                    if s:
                        extra = ' ; ' + s
            if op.type == 2 and note:
                if 0x180000000 <= op.imm < 0x180000000 + 0x200000:
                    s = str_at(im, op.imm)
                    if s:
                        extra = ' ; ' + s
        print('  %08x  %-9s %-46s%s' % (i.address, i.mnemonic, i.op_str, extra))

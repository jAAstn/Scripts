import sys
sys.path.insert(0, 'tools')
import img, hashlib


def fn_sig(im, start, end):
    """address-independent signature: mnemonic + operand shape sequence"""
    toks = []
    for i in im.func_insns(start, end):
        parts = [i.mnemonic]
        for op in i.operands:
            parts.append('%d/%d/%d' % (op.type, getattr(op, 'size', 0), 1 if op.type == 3 and op.mem.base == 41 else 0))
        toks.append(' '.join(parts))
    return hashlib.sha1('\n'.join(toks).encode()).hexdigest()


def inventory(path):
    im = img.Img(path)
    out = []
    for b, e in im.funcs:
        out.append(dict(start=b, end=e, size=e - b, sig=fn_sig(im, b, e)))
    return im, out

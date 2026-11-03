import sys, difflib
sys.path.insert(0, 'tools')
import fndiff


def mapping(path_a='6.42/IDMNetMon64.dll', path_b='6.43/IDMNetMon64.dll'):
    ia, A = fndiff.inventory(path_a)
    ib, B = fndiff.inventory(path_b)
    sa = [f['sig'] for f in A]
    sb = [f['sig'] for f in B]
    sm = difflib.SequenceMatcher(a=sa, b=sb, autojunk=False)
    m = {}
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == 'equal':
            for k in range(i2 - i1):
                m[A[i1 + k]['start']] = B[j1 + k]['start']
        elif tag == 'replace':
            for k in range(min(i2 - i1, j2 - j1)):
                m[A[i1 + k]['start']] = B[j1 + k]['start']
    return ia, ib, m, (A, B, sm)


if __name__ == '__main__':
    ia, ib, m, _ = mapping()
    for va in [int(x, 16) for x in sys.argv[1:]]:
        f = ia.func_at(va)
        print('%08x -> %s' % (f[0], hex(m.get(f[0], 0))))

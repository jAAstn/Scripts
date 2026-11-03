import pefile, struct, re, json, os

def load(path):
    pe = pefile.PE(path, fast_load=True)
    pe.parse_data_directories(directories=[
        pefile.DIRECTORY_ENTRY['IMAGE_DIRECTORY_ENTRY_IMPORT'],
        pefile.DIRECTORY_ENTRY['IMAGE_DIRECTORY_ENTRY_DELAY_IMPORT'],
        pefile.DIRECTORY_ENTRY['IMAGE_DIRECTORY_ENTRY_EXPORT'],
        pefile.DIRECTORY_ENTRY['IMAGE_DIRECTORY_ENTRY_RESOURCE'],
    ])
    return pe

def sections(pe):
    out = []
    for s in pe.sections:
        name = s.Name.rstrip(b'\0').decode('latin1')
        out.append(dict(name=name, va=s.VirtualAddress, vsize=s.Misc_VirtualSize,
                        raw=s.PointerToRawData, rawsize=s.SizeOfRawData,
                        chars=s.Characteristics))
    return out

def base(pe):
    return pe.OPTIONAL_HEADER.ImageBase

def iat_map(pe):
    """name -> list of (slot_va, dll, func) for normal + delay imports"""
    m = {}
    for entry in getattr(pe, 'DIRECTORY_ENTRY_IMPORT', []):
        dll = entry.dll.decode('latin1')
        for imp in entry.imports:
            nm = imp.name.decode('latin1') if imp.name else '#%d' % imp.ordinal
            m.setdefault(nm, []).append((imp.address, dll, nm))
    for entry in getattr(pe, 'DIRECTORY_ENTRY_DELAY_IMPORT', []):
        dll = entry.dll.decode('latin1')
        for imp in entry.imports:
            nm = imp.name.decode('latin1') if imp.name else '#%d' % imp.ordinal
            m.setdefault(nm, []).append((imp.address, dll, nm))
    return m

def read_va(pe, va, n):
    rva = va - base(pe)
    return pe.get_data(rva, n)

def strings(pe, minlen=5):
    """yield (va, kind, text) for ascii and utf16le strings in all sections"""
    res = []
    for s in pe.sections:
        data = s.get_data()
        va = base(pe) + s.VirtualAddress
        # ascii
        for m in re.finditer(rb'[\x20-\x7e]{%d,}' % minlen, data):
            res.append((va + m.start(), 'a', m.group().decode('latin1')))
        # utf16
        for m in re.finditer((rb'(?:[\x20-\x7e]\x00){%d,}' % minlen), data):
            res.append((va + m.start(), 'w', m.group().decode('utf-16le')))
    return res

def find_bytes_all(pe, pattern):
    hits = []
    for s in pe.sections:
        data = s.get_data()
        va = base(pe) + s.VirtualAddress
        start = 0
        while True:
            i = data.find(pattern, start)
            if i < 0:
                break
            hits.append(va + i)
            start = i + 1
    return hits

def pdata_functions(pe):
    """x64 function boundaries from .pdata RUNTIME_FUNCTION entries"""
    funcs = []
    for s in pe.sections:
        if s.Name.rstrip(b'\0') == b'.pdata':
            data = s.get_data()
            for i in range(0, len(data) - 12 + 1, 12):
                begin, end, unwind = struct.unpack('<III', data[i:i + 12])
                funcs.append((base(pe) + begin, base(pe) + end))
    return funcs

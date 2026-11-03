// rea decompile_all
// name: FUN_180007ea0
// address: 0x180007ea0
// body: available
// range: 0x180007ea0-0x180007fe3 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


int FUN_180007ea0(ulonglong *param_1)

{
  wchar_t *_Str;
  size_t sVar1;
  wchar_t *_Str_00;
  uint uVar2;
  ulonglong uVar3;
  wchar_t *_Dst;
  int iVar4;
  
  iVar4 = 0;
  if ((int)param_1[1] == 0) {
    return 0;
  }
  _Str_00 = (wchar_t *)*param_1;
  _Str = wcspbrk(_Str_00,L" \t");
  _Dst = _Str_00;
  if (_Str != (wchar_t *)0x0) {
    do {
      sVar1 = wcsspn(_Str,L" \t");
      uVar2 = (uint)sVar1;
      if (((wchar_t *)*param_1 < _Str) && (_Str[sVar1 & 0xffffffff] != L'\0')) {
        *_Str = L'|';
        _Str = _Str + 1;
        uVar2 = uVar2 - 1;
      }
      if (uVar2 != 0) {
        uVar3 = (longlong)_Str - (longlong)_Str_00 >> 1;
        if (_Dst != _Str_00) {
          memmove(_Dst,_Str_00,(ulonglong)(uint)((int)uVar3 * 2));
        }
        iVar4 = iVar4 + 1;
        _Dst = _Dst + (uVar3 & 0xffffffff);
        _Str = _Str + uVar2;
        _Str_00 = _Str;
      }
      _Str = wcspbrk(_Str,L" \t");
    } while (_Str != (wchar_t *)0x0);
    if (_Dst != _Str_00) {
      memmove(_Dst,_Str_00,
              (ulonglong)
              (uint)((int)((longlong)
                           ((((ulonglong)(uint)param_1[1] * 2 + 2) - (longlong)_Str_00) + *param_1)
                          >> 1) * 2));
      *(int *)(param_1 + 1) = (int)param_1[1] - (int)((longlong)_Str_00 - (longlong)_Dst >> 1);
    }
  }
  return iVar4;
}


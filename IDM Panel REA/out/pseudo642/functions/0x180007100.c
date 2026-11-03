// rea decompile_all
// name: FUN_180007100
// address: 0x180007100
// body: available
// range: 0x180007100-0x180007224 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


int FUN_180007100(ulonglong *param_1)

{
  char *_Str;
  size_t sVar1;
  char *_Str_00;
  char *_Src;
  uint uVar2;
  ulonglong _Size;
  int iVar3;
  
  iVar3 = 0;
  if ((int)param_1[1] == 0) {
    return 0;
  }
  _Str_00 = (char *)*param_1;
  _Str = strpbrk(_Str_00," \t\r\n\f");
  _Src = _Str_00;
  if (_Str != (char *)0x0) {
    do {
      sVar1 = strspn(_Str," \t\r\n\f");
      uVar2 = (uint)sVar1;
      if (((char *)*param_1 < _Str) && (_Str[sVar1 & 0xffffffff] != '\0')) {
        *_Str = ' ';
        _Str = _Str + 1;
        uVar2 = uVar2 - 1;
      }
      if (uVar2 != 0) {
        _Size = (ulonglong)(uint)((int)_Str - (int)_Src);
        if (_Str_00 != _Src) {
          memmove(_Str_00,_Src,_Size);
        }
        _Str_00 = _Str_00 + _Size;
        _Str = _Str + uVar2;
        iVar3 = iVar3 + 1;
        _Src = _Str;
      }
      _Str = strpbrk(_Str," \t\r\n\f");
    } while (_Str != (char *)0x0);
    if (_Str_00 != _Src) {
      memmove(_Str_00,_Src,(ulonglong)(uint)((int)*param_1 + 1 + ((int)param_1[1] - (int)_Src)));
      *(int *)(param_1 + 1) = (int)param_1[1] + ((int)_Str_00 - (int)_Src);
    }
  }
  return iVar3;
}


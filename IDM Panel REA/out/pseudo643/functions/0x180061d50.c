// rea decompile_all
// name: FUN_180061d50
// address: 0x180061d50
// body: available
// range: 0x180061d50-0x180061e71 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_180061d50(longlong *param_1,int param_2)

{
  byte *pbVar1;
  byte *_Str2;
  byte *pbVar2;
  int iVar3;
  char *_Str1;
  ulonglong uVar4;
  int iVar5;
  undefined **ppuVar6;
  
  _Str2 = (byte *)*param_1;
  pbVar2 = (byte *)param_1[1];
  pbVar1 = _Str2;
  _Str1 = PTR_DAT_180087570;
  while ((PTR_DAT_180087570 = _Str1, pbVar1 < pbVar2 &&
         (((pbVar2 <= pbVar1 + 1 || ((char)*pbVar1 != param_2)) || (pbVar1[1] != 0x5d))))) {
    pbVar1 = pbVar1 + 1;
    *param_1 = (longlong)pbVar1;
    _Str1 = PTR_DAT_180087570;
  }
  if (pbVar1 < pbVar2) {
    iVar5 = (int)pbVar1 - (int)_Str2;
    ppuVar6 = &PTR_DAT_180087570;
    if (_Str1 != (char *)0x0) {
      do {
        iVar3 = strncmp(_Str1,(char *)_Str2,(longlong)iVar5);
        if ((iVar3 == 0) && ((*ppuVar6)[iVar5] == '\0')) {
          return (ulonglong)*(byte *)(ppuVar6 + 1);
        }
        _Str1 = ppuVar6[2];
        ppuVar6 = ppuVar6 + 2;
      } while (_Str1 != (char *)0x0);
    }
    if (iVar5 == 1) {
      uVar4 = (ulonglong)*_Str2;
    }
    else {
      if ((int)param_1[2] == 0) {
        *(undefined4 *)(param_1 + 2) = 3;
      }
      *param_1 = (longlong)&DAT_1800892a8;
      param_1[1] = (longlong)&DAT_1800892a8;
      uVar4 = 0x180089200;
    }
    return uVar4;
  }
  if ((int)param_1[2] == 0) {
    *(undefined4 *)(param_1 + 2) = 7;
  }
  *param_1 = (longlong)&DAT_1800892a8;
  param_1[1] = (longlong)&DAT_1800892a8;
  return 0x180089200;
}


// rea decompile_all
// name: FUN_180008f40
// address: 0x180008f40
// body: available
// range: 0x180008f40-0x18000901c inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_180008f40(ushort param_1,wchar_t *param_2)

{
  undefined *_Memory;
  char cVar1;
  ulonglong in_RAX;
  ushort *_Memory_00;
  undefined7 extraout_var;
  ulonglong extraout_RAX;
  ulonglong uVar2;
  ulonglong extraout_RAX_00;
  ushort *puVar3;
  
  if (param_1 == *(ushort *)PTR_DAT_180087f30) {
    return CONCAT71((int7)(in_RAX >> 8),1);
  }
  if ((param_1 == 0) || (param_2 == (wchar_t *)0x0)) {
LAB_180008fdd:
    uVar2 = in_RAX & 0xffffffffffffff00;
  }
  else {
    _Memory_00 = *(ushort **)(PTR_DAT_180087f30 + 8);
    if ((_Memory_00 == (ushort *)0x0) ||
       ((param_1 != *_Memory_00 &&
        (in_RAX = (ulonglong)(param_1 & 0x3ff), (param_1 & 0x3ff) != *_Memory_00)))) {
      puVar3 = (ushort *)PTR_DAT_180087f30;
      if (_Memory_00 != (ushort *)0x0) {
        puVar3 = _Memory_00;
      }
      _Memory_00 = FUN_1800087a0((longlong)puVar3);
      cVar1 = FUN_1800088e0(_Memory_00,param_1,param_2);
      in_RAX = CONCAT71(extraout_var,cVar1);
      if (cVar1 == '\0') {
        if (_Memory_00 != (ushort *)0x0) {
          FUN_180008890((longlong)_Memory_00);
          free(_Memory_00);
          in_RAX = extraout_RAX;
        }
        goto LAB_180008fdd;
      }
    }
    _Memory = PTR_DAT_180087f30;
    if (PTR_DAT_180087f30[2] != '\0') {
      FUN_180008890((longlong)PTR_DAT_180087f30);
      free(_Memory);
      in_RAX = extraout_RAX_00;
    }
    uVar2 = CONCAT71((int7)(in_RAX >> 8),1);
    PTR_DAT_180087f30 = (undefined *)_Memory_00;
  }
  return uVar2;
}


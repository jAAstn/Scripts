// rea decompile_all
// name: FUN_180023bf0
// address: 0x180023bf0
// body: available
// range: 0x180023bf0-0x180023ca1 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_180023bf0(longlong param_1,undefined8 *param_2,byte param_3)

{
  undefined8 *puVar1;
  uint uVar2;
  void *_Src;
  void *_Dst;
  uint uVar3;
  undefined2 *in_RAX;
  
  if ((*(int *)(param_2 + 1) == 0) ||
     ((param_3 <= *(byte *)(param_1 + 0x51) && (*(int *)(param_1 + 0xd8) != 0))))
  goto LAB_180023c9b;
  puVar1 = (undefined8 *)(param_1 + 0xd0);
  *(byte *)(param_1 + 0x51) = param_3;
  _Src = (void *)*param_2;
  uVar2 = *(uint *)(param_2 + 1);
  if ((int)uVar2 < 1) {
LAB_180023c6c:
    in_RAX = (undefined2 *)*puVar1;
    *(undefined4 *)(param_1 + 0xd8) = 0;
    *in_RAX = 0;
  }
  else {
    uVar3 = uVar2 * 2 + 2;
    if (*(uint *)(param_1 + 0xdc) < uVar3) {
      uVar3 = FUN_180007a20(puVar1,uVar3);
      if (uVar3 == 0) goto LAB_180023c6c;
    }
    _Dst = (void *)*puVar1;
    *(uint *)(param_1 + 0xd8) = uVar2;
    *(undefined2 *)((longlong)_Dst + (ulonglong)uVar2 * 2) = 0;
    in_RAX = memcpy(_Dst,_Src,(ulonglong)(uVar2 * 2));
  }
  if (*(int *)(param_1 + 0xd8) != 0) {
    return CONCAT71((int7)((ulonglong)in_RAX >> 8),1);
  }
LAB_180023c9b:
  return (ulonglong)in_RAX & 0xffffffffffffff00;
}


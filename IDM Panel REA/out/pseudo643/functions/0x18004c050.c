// rea decompile_all
// name: FUN_18004c050
// address: 0x18004c050
// body: available
// range: 0x18004c050-0x18004c0f5 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


/* WARNING: Globals starting with '_' overlap smaller symbols at the same address */

longlong * FUN_18004c050(undefined8 param_1,longlong *param_2,undefined8 *param_3)

{
  undefined1 uVar1;
  undefined8 *puVar2;
  void *_Src;
  undefined8 uVar3;
  uint uVar4;
  void *_Dst;
  
  uVar1 = *(undefined1 *)(param_3 + 2);
  *param_2 = (longlong)&DAT_180089844;
  *(undefined1 *)(param_2 + 2) = uVar1;
  param_2[1] = 0;
  *(undefined1 *)((longlong)param_2 + 0x11) = 0;
  if ((*(int *)(param_3 + 1) + 0x17U != 0) &&
     (uVar4 = FUN_180006060(param_2,*(int *)(param_3 + 1) + 0x17U), uVar4 == 0)) {
    return param_2;
  }
  uVar1 = *(undefined1 *)(param_3 + 2);
  puVar2 = (undefined8 *)*param_2;
  *(undefined4 *)(param_2 + 1) = 0x16;
  *(undefined1 *)(param_2 + 2) = uVar1;
  *(undefined1 *)((longlong)puVar2 + 0x16) = 0;
  uVar3 = uRam000000018008aee0;
  *puVar2 = _DAT_18008aed8;
  puVar2[1] = uVar3;
  *(undefined4 *)(puVar2 + 2) = DAT_18008aee8;
  *(undefined2 *)((longlong)puVar2 + 0x14) = DAT_18008aeec;
  uVar4 = *(uint *)(param_3 + 1);
  _Src = (void *)*param_3;
  _Dst = (void *)(*param_2 + (ulonglong)*(uint *)(param_2 + 1));
  *(uint *)(param_2 + 1) = *(uint *)(param_2 + 1) + uVar4;
  *(undefined1 *)((longlong)_Dst + (ulonglong)uVar4) = 0;
  memcpy(_Dst,_Src,(ulonglong)uVar4);
  return param_2;
}


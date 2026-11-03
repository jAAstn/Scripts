// rea decompile_all
// name: FUN_180036490
// address: 0x180036490
// body: available
// range: 0x180036490-0x180036543 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 *
FUN_180036490(undefined8 *param_1,undefined4 param_2,undefined4 param_3,undefined8 param_4,
             LONG *param_5)

{
  LPRECT lpRect;
  LONG LVar1;
  LONG LVar2;
  LONG LVar3;
  LONG LVar4;
  
  param_1[3] = 0;
  param_1[2] = 0;
  param_1[1] = 0;
  *param_1 = PanelController::vftable;
  *(undefined1 *)(param_1 + 4) = 0;
  *(undefined4 *)((longlong)param_1 + 0x24) = 0;
  param_1[6] = 0;
  *(undefined4 *)(param_1 + 5) = param_2;
  lpRect = (LPRECT)(param_1 + 8);
  param_1[7] = param_4;
  *(undefined4 *)((longlong)param_1 + 0x2c) = param_3;
  LVar1 = *param_5;
  LVar2 = param_5[1];
  LVar3 = param_5[2];
  LVar4 = param_5[3];
  *(undefined4 *)(param_1 + 0xe) = 0;
  *(undefined1 *)((longlong)param_1 + 0x76) = 0;
  lpRect->left = LVar1;
  *(LONG *)((longlong)param_1 + 0x44) = LVar2;
  *(LONG *)(param_1 + 9) = LVar3;
  *(LONG *)((longlong)param_1 + 0x4c) = LVar4;
  param_1[0xb] = 0;
  param_1[10] = 0;
  param_1[0xd] = 0;
  param_1[0xc] = 0;
  *(undefined4 *)(param_1 + 0xf) = 0;
  *(undefined4 *)(param_1 + 0x11) = 0;
  param_1[0x10] = (longlong)param_1 + 0x94;
  *(byte *)((longlong)param_1 + 0x75) = (byte)(*(uint *)((longlong)param_1 + 0x2c) >> 4) & 1;
  *(undefined4 *)(param_1 + 0x12) = 10;
  *(byte *)((longlong)param_1 + 0x74) = (byte)(*(uint *)((longlong)param_1 + 0x2c) >> 8) & 1;
  if ((*(int *)(param_1 + 9) <= lpRect->left) ||
     (*(int *)((longlong)param_1 + 0x4c) <= *(int *)((longlong)param_1 + 0x44))) {
    GetClientRect((HWND)param_1[7],lpRect);
  }
  return param_1;
}


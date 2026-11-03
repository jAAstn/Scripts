// rea decompile_all
// name: FUN_180037420
// address: 0x180037420
// body: available
// range: 0x180037420-0x1800376ac inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


longlong * FUN_180037420(longlong *param_1,longlong param_2,longlong param_3)

{
  longlong *plVar1;
  int *piVar2;
  int iVar3;
  undefined8 *puVar4;
  
  param_1[3] = param_2;
  plVar1 = param_1 + 0x2f;
  param_1[2] = 0;
  param_1[1] = 0;
  *param_1 = 0;
  param_1[0xc] = 0;
  param_1[0xe] = 0;
  param_1[0xd] = 0;
  *(undefined8 *)((longlong)param_1 + 0x4c) = 1;
  *(undefined1 *)(param_1 + 7) = 0;
  param_1[8] = 0;
  *(undefined2 *)(param_1 + 9) = 0;
  *(undefined4 *)((longlong)param_1 + 0x54) = 0;
  param_1[0xf] = 0;
  param_1[0x11] = 0;
  param_1[0x10] = 0;
  param_1[0x18] = (longlong)&DAT_1800847c4;
  param_1[0x19] = 0;
  param_1[0x12] = 0;
  param_1[0x13] = 0;
  param_1[0x14] = -1;
  *(undefined2 *)(param_1 + 0x15) = 0;
  param_1[0x16] = 0;
  *(undefined2 *)(param_1 + 0x1a) = 0;
  param_1[0x1c] = 0;
  param_1[0x1e] = 0;
  param_1[0x1d] = 0;
  param_1[0x1f] = (longlong)&DAT_1800847c4;
  param_1[0x20] = 0;
  *(undefined2 *)(param_1 + 0x21) = 0;
  param_1[0x22] = (longlong)&DAT_1800847c4;
  param_1[0x23] = 0;
  *(undefined2 *)(param_1 + 0x24) = 0;
  *(undefined4 *)(param_1 + 0x31) = 0;
  param_1[0x30] = (longlong)plVar1;
  *plVar1 = (longlong)plVar1;
  param_1[0x32] = (longlong)param_1;
  param_1[0x33] = 0;
  param_1[0x34] = 0;
  *(undefined4 *)(param_1 + 0x35) = 0;
  *(undefined1 *)((longlong)param_1 + 0x1ac) = 0;
  *(undefined4 *)(param_1 + 0x36) = 0;
  param_1[0x37] = (longlong)&DAT_1800847c4;
  param_1[0x38] = 0;
  param_1[0x25] = -1;
  *(undefined2 *)(param_1 + 0x39) = 0;
  param_1[0x3a] = (longlong)&DAT_1800847c4;
  param_1[0x3b] = 0;
  *(undefined2 *)(param_1 + 0x3c) = 0;
  param_1[0x3d] = (longlong)&DAT_1800847c4;
  param_1[0x3e] = 0;
  *(undefined2 *)(param_1 + 0x3f) = 0;
  param_1[0x40] = (longlong)&DAT_1800847c4;
  param_1[0x41] = 0;
  *(undefined2 *)(param_1 + 0x42) = 0;
  param_1[0x43] = (longlong)&DAT_1800847c4;
  param_1[0x44] = 0;
  *(undefined2 *)(param_1 + 0x45) = 0;
  param_1[0x46] = (longlong)(param_1 + 0x49);
  plVar1 = param_1 + 0x7b;
  *(undefined4 *)(param_1 + 0x7d) = 0;
  param_1[0x7c] = (longlong)plVar1;
  *plVar1 = (longlong)plVar1;
  *(undefined4 *)(param_1 + 0x47) = 0;
  *(undefined4 *)(param_1 + 0x48) = 10;
  *(undefined2 *)(param_1 + 0x7e) = 0;
  *(undefined4 *)((longlong)param_1 + 0x3f4) = 0;
  *(undefined2 *)(param_1 + 0x81) = 0x1ff;
  param_1[0x7f] = (longlong)&DAT_1800847c4;
  param_1[0x80] = 0;
  param_1[0x82] = (longlong)&DAT_1800847c4;
  param_1[0x83] = 0;
  *(undefined2 *)(param_1 + 0x84) = 0x1ff;
  param_1[0x85] = (longlong)&DAT_1800847c4;
  param_1[0x86] = 0;
  *(undefined2 *)(param_1 + 0x87) = 0;
  param_1[0x88] = (longlong)&DAT_1800847c4;
  param_1[0x89] = 0;
  *(undefined2 *)(param_1 + 0x8a) = 0;
  param_1[0x8b] = (longlong)&DAT_1800847c4;
  param_1[0x8c] = 0;
  *(undefined2 *)(param_1 + 0x8d) = 0xff;
  param_1[0x8e] = (longlong)&DAT_1800847c4;
  param_1[0x8f] = 0;
  *(undefined2 *)(param_1 + 0x90) = 0x100;
  *(undefined2 *)(param_1 + 0x91) = 0;
  param_1[4] = 0;
  param_1[5] = 0;
  *(undefined4 *)(param_1 + 6) = 0;
  LOCK();
  piVar2 = (int *)(param_1[3] + 0x2e78);
  iVar3 = *piVar2;
  *piVar2 = *piVar2 + 1;
  UNLOCK();
  *(int *)((longlong)param_1 + 0x34) = iVar3 + 1;
  puVar4 = *(undefined8 **)(param_3 + 8);
  param_1[1] = (longlong)puVar4;
  *param_1 = param_3;
  *puVar4 = param_1;
  *(longlong **)(param_3 + 8) = param_1;
  param_1[2] = param_3;
  *(int *)(param_3 + 0x10) = *(int *)(param_3 + 0x10) + 1;
  return param_1;
}


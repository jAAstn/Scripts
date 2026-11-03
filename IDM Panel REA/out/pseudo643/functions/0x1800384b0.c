// rea decompile_all
// name: FUN_1800384b0
// address: 0x1800384b0
// body: available
// range: 0x1800384b0-0x18003873f inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 * FUN_1800384b0(undefined8 *param_1,undefined8 param_2,longlong param_3,int param_4)

{
  longlong *plVar1;
  int *piVar2;
  int iVar3;
  undefined8 *puVar4;
  
  plVar1 = param_1 + 1;
  param_1[3] = 0;
  param_1[2] = 0;
  *plVar1 = 0;
  param_1[4] = param_2;
  param_1[0xb] = param_1;
  *(undefined4 *)(param_1 + 10) = 0;
  param_1[0xc] = 0;
  param_1[0xd] = 0;
  *(undefined4 *)(param_1 + 0xe) = 0;
  *(undefined1 *)((longlong)param_1 + 0x74) = 0;
  *(undefined4 *)(param_1 + 0xf) = 0;
  *param_1 = BasicClient::vftable;
  puVar4 = param_1 + 8;
  param_1[9] = puVar4;
  *puVar4 = puVar4;
  param_1[0x10] = &DAT_180089844;
  param_1[0x11] = 0;
  *(undefined2 *)(param_1 + 0x12) = 0;
  param_1[0x13] = &DAT_180089844;
  param_1[0x14] = 0;
  *(undefined2 *)(param_1 + 0x15) = 0;
  param_1[0x16] = &DAT_180089844;
  param_1[0x17] = 0;
  *(undefined2 *)(param_1 + 0x18) = 0;
  param_1[0x19] = &DAT_180089844;
  param_1[0x1a] = 0;
  *(undefined2 *)(param_1 + 0x1b) = 0;
  param_1[0x1c] = &DAT_180089844;
  param_1[0x1d] = 0;
  *(undefined2 *)(param_1 + 0x1e) = 0;
  param_1[0x1f] = param_1 + 0x22;
  puVar4 = param_1 + 0x54;
  *(undefined4 *)(param_1 + 0x56) = 0;
  param_1[0x55] = puVar4;
  *puVar4 = puVar4;
  *(undefined4 *)(param_1 + 0x20) = 0;
  *(undefined4 *)(param_1 + 0x21) = 10;
  param_1[0x58] = &DAT_180089844;
  param_1[0x59] = 0;
  *(undefined1 *)((longlong)param_1 + 0x2b9) = 0;
  *(int *)((longlong)param_1 + 700) = param_4;
  *(undefined2 *)(param_1 + 0x5a) = 0x1ff;
  param_1[0x5b] = &DAT_180089844;
  param_1[0x5c] = 0;
  *(undefined2 *)(param_1 + 0x5d) = 0x1ff;
  param_1[0x5e] = &DAT_180089844;
  param_1[0x5f] = 0;
  *(undefined2 *)(param_1 + 0x60) = 0;
  param_1[0x61] = &DAT_180089844;
  param_1[0x62] = 0;
  *(undefined2 *)(param_1 + 99) = 0;
  param_1[100] = &DAT_180089844;
  param_1[0x65] = 0;
  *(undefined2 *)(param_1 + 0x66) = 0xff;
  param_1[0x67] = &DAT_180089844;
  param_1[0x68] = 0;
  *(undefined2 *)(param_1 + 0x69) = 0x100;
  *(undefined2 *)(param_1 + 0x6a) = 0;
  *(undefined4 *)((longlong)param_1 + 0x354) = 0;
  *(undefined1 *)(param_1 + 0x6c) = 0;
  *(undefined2 *)(param_1 + 0x6f) = 0;
  param_1[0x6d] = &DAT_180089844;
  param_1[0x6e] = 0;
  param_1[0x70] = &DAT_180089844;
  param_1[0x71] = 0;
  *(undefined2 *)(param_1 + 0x72) = 0;
  param_1[0x73] = &DAT_180089844;
  param_1[0x74] = 0;
  *(undefined2 *)(param_1 + 0x75) = 0;
  param_1[0x76] = &DAT_180089844;
  param_1[0x77] = 0;
  *(undefined2 *)(param_1 + 0x78) = 0;
  param_1[0x79] = &DAT_180089844;
  param_1[0x7a] = 0;
  *(undefined2 *)(param_1 + 0x7b) = 0;
  param_1[0x7c] = &DAT_180089844;
  param_1[0x7d] = 0;
  *(undefined2 *)(param_1 + 0x7e) = 0;
  param_1[0x7f] = &DAT_180089844;
  param_1[0x80] = 0;
  *(undefined2 *)(param_1 + 0x81) = 0;
  param_1[5] = 0;
  param_1[6] = 0;
  *(undefined4 *)(param_1 + 7) = 0;
  LOCK();
  piVar2 = (int *)(param_1[4] + 0x2e28);
  iVar3 = *piVar2;
  *piVar2 = *piVar2 + 1;
  UNLOCK();
  *(int *)((longlong)param_1 + 0x3c) = iVar3 + 1;
  *(byte *)(param_1 + 0x57) = -(param_4 != 0) & 4;
  puVar4 = *(undefined8 **)(param_3 + 8);
  param_1[2] = puVar4;
  *plVar1 = param_3;
  *puVar4 = plVar1;
  *(longlong **)(param_3 + 8) = plVar1;
  param_1[3] = param_3;
  *(int *)(param_3 + 0x10) = *(int *)(param_3 + 0x10) + 1;
  return param_1;
}


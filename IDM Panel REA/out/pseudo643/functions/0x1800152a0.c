// rea decompile_all
// name: FUN_1800152a0
// address: 0x1800152a0
// body: available
// range: 0x1800152a0-0x1800154c5 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 * FUN_1800152a0(undefined8 *param_1,undefined1 *param_2,longlong param_3,char param_4)

{
  *(undefined4 *)(param_1 + 0x3f) = 1;
  param_1[1] = &DAT_180076f3c;
  *(undefined4 *)(param_1 + 0x42) = 0;
  param_1[0x41] = &DAT_180076654;
  param_1[0x40] = BasicRequest::vftable;
  *(undefined8 *)((longlong)param_1 + 0x224) = 0;
  param_1[0x43] = 0;
  *(undefined4 *)(param_1 + 0x44) = 0;
  param_1[0x46] = &DAT_180089844;
  param_1[0x47] = 0;
  *(undefined4 *)((longlong)param_1 + 0x22c) = 0;
  *(undefined2 *)(param_1 + 0x48) = 0x1ff;
  param_1[0x4d] = &DAT_180089844;
  param_1[0x4e] = 0;
  *(undefined2 *)(param_1 + 0x49) = 0;
  *(undefined1 *)((longlong)param_1 + 0x24a) = 0;
  param_1[0x4a] = param_3;
  *(undefined4 *)(param_1 + 0x4b) = 0;
  param_1[0x4c] = 0;
  *(undefined2 *)(param_1 + 0x4f) = 0;
  param_1[0x50] = &DAT_180089844;
  param_1[0x51] = 0;
  *(undefined2 *)(param_1 + 0x52) = 0;
  param_1[0x53] = &DAT_180089844;
  param_1[0x54] = 0;
  *(undefined2 *)(param_1 + 0x55) = 0x100;
  param_1[0x56] = &DAT_180089844;
  param_1[0x57] = 0;
  *(undefined2 *)(param_1 + 0x58) = 0xff;
  *(undefined1 *)(param_1 + 0x59) = 0;
  *(undefined4 *)((longlong)param_1 + 0x2cc) = 0;
  param_1[0x5a] = 0;
  param_1[0x5b] = 0;
  param_1[0x5c] = 0;
  param_1[0x5d] = 0;
  FUN_180024740(param_1,param_2,param_3,param_4);
  *param_1 = RTMPRequest::vftable;
  *(undefined ***)((longlong)*(int *)(param_1[1] + 8) + 8 + (longlong)param_1) =
       RTMPRequest::vftable;
  param_1[0x24] = 0;
  *(undefined2 *)(param_1 + 0x25) = 0;
  param_1[0x23] = &DAT_180089844;
  param_1[0x27] = 0;
  *(undefined2 *)(param_1 + 0x28) = 0;
  param_1[0x26] = &DAT_180089844;
  param_1[0x2a] = 0;
  *(undefined2 *)(param_1 + 0x2b) = 0;
  param_1[0x29] = &DAT_180089844;
  param_1[0x2d] = 0;
  *(undefined2 *)(param_1 + 0x2e) = 0;
  param_1[0x2c] = &DAT_180089844;
  param_1[0x30] = 0;
  *(undefined2 *)(param_1 + 0x31) = 0;
  param_1[0x2f] = &DAT_180089844;
  param_1[0x33] = 0;
  *(undefined2 *)(param_1 + 0x34) = 0;
  param_1[0x32] = &DAT_180089844;
  param_1[0x36] = 0;
  param_1[0x35] = &DAT_180089844;
  *(undefined2 *)(param_1 + 0x37) = 0xff;
  param_1[0x3c] = 0;
  param_1[0x3e] = 0;
  param_1[0x3d] = 0;
  param_1[0x38] = 0;
  param_1[0x39] = 0;
  param_1[0x3a] = 0;
  *(undefined4 *)(param_1 + 0x3b) = 0;
  return param_1;
}


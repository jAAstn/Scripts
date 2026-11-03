// rea decompile_all
// name: FUN_180014d90
// address: 0x180014d90
// body: available
// range: 0x180014d90-0x180014ed7 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


longlong * FUN_180014d90(longlong *param_1,undefined1 param_2)

{
  *(undefined ***)((longlong)*(int *)(*param_1 + 8) + (longlong)param_1) = BasicHTTPRequest::vftable
  ;
  *(undefined1 *)(param_1 + 1) = param_2;
  *(undefined1 *)((longlong)param_1 + 9) = 0;
  param_1[2] = (longlong)&DAT_180089844;
  param_1[3] = 0;
  *(undefined2 *)(param_1 + 4) = 0;
  param_1[5] = (longlong)&DAT_180089844;
  param_1[6] = 0;
  *(undefined2 *)(param_1 + 7) = 0;
  param_1[8] = (longlong)&DAT_180089844;
  param_1[9] = 0;
  *(undefined2 *)(param_1 + 10) = 0;
  param_1[0xb] = (longlong)&DAT_180089844;
  param_1[0xc] = 0;
  *(undefined2 *)(param_1 + 0xd) = 0;
  param_1[0xe] = (longlong)&DAT_180089844;
  param_1[0xf] = 0;
  *(undefined2 *)(param_1 + 0x10) = 0;
  param_1[0x11] = (longlong)&DAT_180089844;
  param_1[0x12] = 0;
  *(undefined2 *)(param_1 + 0x13) = 0;
  param_1[0x14] = (longlong)&DAT_180089844;
  param_1[0x15] = 0;
  *(undefined2 *)(param_1 + 0x16) = 0x100;
  param_1[0x17] = (longlong)&DAT_180089844;
  param_1[0x18] = 0;
  *(undefined2 *)(param_1 + 0x19) = 0x100;
  param_1[0x1a] = (longlong)&DAT_180089844;
  param_1[0x1b] = 0;
  *(undefined2 *)(param_1 + 0x1c) = 0x100;
  param_1[0x1d] = (longlong)&DAT_180089844;
  param_1[0x1e] = 0;
  *(undefined2 *)(param_1 + 0x1f) = 0x100;
  param_1[0x20] = (longlong)&DAT_180089844;
  param_1[0x21] = 0;
  *(undefined2 *)(param_1 + 0x22) = 0x100;
  param_1[0x23] = (longlong)&DAT_180089844;
  param_1[0x24] = 0;
  *(undefined2 *)(param_1 + 0x25) = 0;
  param_1[0x26] = (longlong)&DAT_180089844;
  param_1[0x27] = 0;
  *(undefined2 *)(param_1 + 0x28) = 0;
  param_1[0x29] = (longlong)&DAT_180089844;
  param_1[0x2a] = 0;
  *(undefined2 *)(param_1 + 0x2b) = 0;
  param_1[0x2c] = 0;
  param_1[0x2e] = 0;
  param_1[0x2d] = 0;
  param_1[0x30] = 0;
  return param_1;
}


// rea decompile_all
// name: FUN_180038a10
// address: 0x180038a10
// body: available
// range: 0x180038a10-0x180038b0c inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 * FUN_180038a10(undefined8 *param_1,undefined8 param_2,longlong param_3)

{
  FUN_1800384b0(param_1,param_2,param_3,0);
  *(undefined1 *)(param_1 + 0x82) = 0;
  param_1[0x83] = 0;
  *(undefined2 *)(param_1 + 0x84) = 0;
  *param_1 = PluginClient::vftable;
  param_1[0x86] = 0;
  param_1[0x88] = 0;
  param_1[0x87] = 0;
  *(undefined8 *)((longlong)param_1 + 0x424) = 1;
  param_1[0x89] = 0;
  param_1[0x8b] = 0;
  param_1[0x8a] = 0;
  param_1[0x92] = &DAT_180089844;
  param_1[0x8c] = 0;
  param_1[0x8d] = 0;
  param_1[0x8e] = 0xffffffffffffffff;
  *(undefined2 *)(param_1 + 0x8f) = 0;
  param_1[0x90] = 0;
  *(undefined2 *)(param_1 + 0x94) = 0;
  param_1[0x93] = 0;
  param_1[0x96] = 0;
  param_1[0x98] = 0;
  param_1[0x97] = 0;
  param_1[0x99] = &DAT_180089844;
  param_1[0x9a] = 0;
  *(undefined2 *)(param_1 + 0x9b) = 0;
  param_1[0x9c] = &DAT_180089844;
  param_1[0x9d] = 0;
  *(undefined2 *)(param_1 + 0x9e) = 0;
  param_1[0x9f] = 0xffffffffffffffff;
  return param_1;
}


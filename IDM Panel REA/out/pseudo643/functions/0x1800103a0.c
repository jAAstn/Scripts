// rea decompile_all
// name: FUN_1800103a0
// address: 0x1800103a0
// body: available
// range: 0x1800103a0-0x1800104af inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 * FUN_1800103a0(undefined8 *param_1,longlong param_2,undefined1 param_3,int param_4)

{
  longlong lVar1;
  
  if (param_4 != 0) {
    *(undefined4 *)(param_1 + 0xd) = 1;
    param_1[3] = &DAT_180076698;
    param_1[0xf] = &DAT_180076654;
    param_1[0x2c] = &DAT_180076648;
    FUN_180010530(param_1 + 0xe,(longlong)*(int *)(*(longlong *)(param_2 + 8) + 8) + 8 + param_2);
    FUN_180010880(param_1 + 0x2c,(longlong)*(int *)(*(longlong *)(param_2 + 8) + 0xc) + 8 + param_2)
    ;
  }
  param_1[2] = 0;
  param_1[1] = 0;
  *param_1 = 0;
  *(undefined ***)((longlong)*(int *)(param_1[3] + 8) + 0x18 + (longlong)param_1) =
       HistoryLink::vftable;
  lVar1 = DAT_1800898c0;
  param_1[7] = 0;
  param_1[9] = 0;
  param_1[8] = 0;
  param_1[4] = (longlong *)(lVar1 + 0x1130);
  *(undefined4 *)(param_1 + 5) = 0;
  *(undefined1 *)((longlong)param_1 + 0x2c) = param_3;
  *(undefined4 *)((longlong)param_1 + 0x2d) = 0;
  *(undefined2 *)((longlong)param_1 + 0x31) = 0;
  *(undefined1 *)((longlong)param_1 + 0x33) = 0;
  *(undefined4 *)(param_1 + 10) = 0xffffffff;
  param_1[0xb] = 0;
  param_1[0xc] = 0;
  FUN_18004aef0((longlong *)(lVar1 + 0x1130),param_1);
  return param_1;
}


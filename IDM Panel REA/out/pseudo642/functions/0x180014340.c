// rea decompile_all
// name: FUN_180014340
// address: 0x180014340
// body: available
// range: 0x180014340-0x1800143e8 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Ghidra Listing reports a terminal call at 0x1800143e4 to 0x18000fe10 FUN_18000fe10 (external=false, thunk=false, hasNoReturn=false); fallthrough is excluded by Ghidra's flow model. The reason for the terminal flow is not established by this observation.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180014340(undefined8 *param_1)

{
  int *piVar1;
  longlong lVar2;
  longlong *plVar3;
  longlong lVar4;
  
  *param_1 = NetworkRequest::vftable;
  *(undefined ***)((longlong)*(int *)(param_1[1] + 8) + 8 + (longlong)param_1) =
       NetworkRequest::vftable;
  lVar2 = param_1[0x13];
  if (lVar2 != 0) {
    plVar3 = (longlong *)param_1[0x12];
    lVar4 = param_1[0x11];
    *plVar3 = lVar4;
    *(longlong **)(lVar4 + 8) = plVar3;
    param_1[0x13] = 0;
    piVar1 = (int *)(lVar2 + 0x10);
    *piVar1 = *piVar1 + -1;
  }
  if ((undefined2 *)param_1[0x20] != &DAT_1800847c4) {
    free((undefined2 *)param_1[0x20]);
  }
  if ((undefined2 *)param_1[0x1d] != &DAT_1800847c4) {
    free((undefined2 *)param_1[0x1d]);
  }
  if ((undefined2 *)param_1[0x1a] != &DAT_1800847c4) {
    free((undefined2 *)param_1[0x1a]);
  }
  FUN_18000fe10(param_1);
  return;
}


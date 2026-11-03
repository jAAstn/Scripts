// rea decompile_all
// name: FUN_180044ee0
// address: 0x180044ee0
// body: available
// range: 0x180044ee0-0x180044f77 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Ghidra Listing reports a terminal call at 0x180044f73 to 0x180044fc0 FUN_180044fc0 (external=false, thunk=false, hasNoReturn=false); fallthrough is excluded by Ghidra's flow model. The reason for the terminal flow is not established by this observation.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180044ee0(longlong *param_1,longlong *param_2,undefined1 param_3)

{
  int *piVar1;
  longlong lVar2;
  char cVar3;
  longlong *plVar4;
  longlong *plVar5;
  
  cVar3 = (**(code **)(*param_2 + 0x90))(param_2,param_3);
  if ((cVar3 != -1) && (param_2[0x13] != 0)) {
    plVar5 = (longlong *)param_2[0x12];
    lVar2 = param_2[0x11];
    *plVar5 = lVar2;
    *(longlong **)(lVar2 + 8) = plVar5;
    param_2[0x13] = 0;
    *(int *)(param_1 + 2) = (int)param_1[2] + -1;
    plVar5 = (longlong *)((longlong)*(int *)(param_2[1] + 8) + 0x10 + (longlong)param_2);
    piVar1 = (int *)((longlong)*(int *)(*plVar5 + 4) + (longlong)plVar5);
    *piVar1 = *piVar1 + -1;
    if (*piVar1 == 0) {
      plVar4 = plVar5 + -1;
      if (plVar5 == (longlong *)0x0) {
        plVar4 = (longlong *)0x0;
      }
      if (plVar4 != (longlong *)0x0) {
        (**(code **)*plVar4)(plVar4,1);
      }
    }
  }
  FUN_180044fc0(param_1);
  return;
}


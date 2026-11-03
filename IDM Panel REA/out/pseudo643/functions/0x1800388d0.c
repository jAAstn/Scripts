// rea decompile_all
// name: FUN_1800388d0
// address: 0x1800388d0
// body: available
// range: 0x1800388d0-0x180038a07 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Ghidra Listing reports a terminal call at 0x180038a03 to 0x180038010 FUN_180038010 (external=false, thunk=false, hasNoReturn=false); fallthrough is excluded by Ghidra's flow model. The reason for the terminal flow is not established by this observation.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_1800388d0(undefined8 *param_1)

{
  int *piVar1;
  longlong lVar2;
  longlong *plVar3;
  longlong lVar4;
  undefined8 *_Memory;
  int iVar5;
  bool bVar6;
  
  *param_1 = BasicClient::vftable;
  lVar2 = param_1[3];
  if (lVar2 != 0) {
    plVar3 = (longlong *)param_1[2];
    lVar4 = param_1[1];
    *plVar3 = lVar4;
    *(longlong **)(lVar4 + 8) = plVar3;
    param_1[3] = 0;
    piVar1 = (int *)(lVar2 + 0x10);
    *piVar1 = *piVar1 + -1;
  }
  lVar2 = param_1[4];
  FUN_180044c90((longlong *)(lVar2 + 0x2e58),*(int *)((longlong)param_1 + 700));
  FUN_18004bc00((longlong *)(lVar2 + 0x1130),(longlong)param_1);
  FUN_180038840((longlong)(param_1 + 0x6c));
  if ((undefined8 *)param_1[0x67] != &DAT_180089844) {
    free((undefined8 *)param_1[0x67]);
  }
  if ((undefined8 *)param_1[100] != &DAT_180089844) {
    free((void *)((longlong)param_1[100] + -4));
  }
  if ((undefined8 *)param_1[0x61] != &DAT_180089844) {
    free((undefined8 *)param_1[0x61]);
  }
  if ((undefined8 *)param_1[0x5e] != &DAT_180089844) {
    free((undefined8 *)param_1[0x5e]);
  }
  if ((undefined8 *)param_1[0x5b] != &DAT_180089844) {
    free((void *)((longlong)param_1[0x5b] + -4));
  }
  if ((undefined8 *)param_1[0x58] != &DAT_180089844) {
    free((void *)((longlong)param_1[0x58] + -4));
  }
  iVar5 = *(int *)(param_1 + 0x20);
  do {
    bVar6 = iVar5 != 0;
    iVar5 = iVar5 + -1;
  } while (bVar6);
  *(undefined4 *)(param_1 + 0x20) = 0xffffffff;
  _Memory = (undefined8 *)param_1[0x1f];
  if ((_Memory != param_1 + 0x22) && (_Memory != (undefined8 *)0x0)) {
    free(_Memory);
  }
  FUN_1800387a0(param_1 + 0xc);
  FUN_180038010(param_1 + 8);
  return;
}


// rea decompile_all
// name: FUN_180037750
// address: 0x180037750
// body: available
// range: 0x180037750-0x1800378ff inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180037750(longlong *param_1)

{
  int *piVar1;
  longlong lVar2;
  longlong *plVar3;
  longlong lVar4;
  int iVar5;
  bool bVar6;
  
  FUN_180041950((longlong)param_1);
  FUN_180038260((longlong)param_1,'\x01');
  FUN_180037dc0((longlong)param_1);
  lVar2 = param_1[2];
  if (lVar2 != 0) {
    plVar3 = (longlong *)param_1[1];
    lVar4 = *param_1;
    *plVar3 = lVar4;
    *(longlong **)(lVar4 + 8) = plVar3;
    param_1[2] = 0;
    piVar1 = (int *)(lVar2 + 0x10);
    *piVar1 = *piVar1 + -1;
  }
  lVar2 = param_1[3];
  iVar5 = *(int *)((longlong)param_1 + 0x3f4);
  FUN_180042fc0((longlong *)(lVar2 + 0x2ec8),iVar5);
  FUN_18004a120((longlong *)(lVar2 + 0x1138),iVar5);
  if ((undefined2 *)param_1[0x8e] != &DAT_1800847c4) {
    free((undefined2 *)param_1[0x8e]);
  }
  if ((undefined2 *)param_1[0x8b] != &DAT_1800847c4) {
    free((undefined2 *)param_1[0x8b] + -2);
  }
  if ((undefined2 *)param_1[0x88] != &DAT_1800847c4) {
    free((undefined2 *)param_1[0x88]);
  }
  if ((undefined2 *)param_1[0x85] != &DAT_1800847c4) {
    free((undefined2 *)param_1[0x85]);
  }
  if ((undefined2 *)param_1[0x82] != &DAT_1800847c4) {
    free((undefined2 *)param_1[0x82] + -2);
  }
  if ((undefined2 *)param_1[0x7f] != &DAT_1800847c4) {
    free((undefined2 *)param_1[0x7f] + -2);
  }
  iVar5 = (int)param_1[0x47];
  do {
    bVar6 = iVar5 != 0;
    iVar5 = iVar5 + -1;
  } while (bVar6);
  *(undefined4 *)(param_1 + 0x47) = 0xffffffff;
  plVar3 = (longlong *)param_1[0x46];
  if ((plVar3 != param_1 + 0x49) && (plVar3 != (longlong *)0x0)) {
    free(plVar3);
  }
  FUN_1800376b0(param_1 + 0x33);
  FUN_180037100(param_1 + 0x2f);
  if ((undefined2 *)param_1[0x22] != &DAT_1800847c4) {
    free((undefined2 *)param_1[0x22]);
  }
  if ((undefined2 *)param_1[0x1f] != &DAT_1800847c4) {
    free((undefined2 *)param_1[0x1f]);
  }
  if ((void *)param_1[0x1c] != (void *)0x0) {
    free((void *)param_1[0x1c]);
  }
  if ((undefined2 *)param_1[0x18] != &DAT_1800847c4) {
    free((undefined2 *)param_1[0x18]);
  }
  if ((void *)param_1[0xf] != (void *)0x0) {
    free((void *)param_1[0xf]);
  }
  if ((void *)param_1[0xc] != (void *)0x0) {
    free((void *)param_1[0xc]);
  }
  return;
}


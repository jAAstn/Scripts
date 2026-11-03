// rea decompile_all
// name: FUN_180015c70
// address: 0x180015c70
// body: available
// range: 0x180015c70-0x180015fbe inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Ghidra Listing reports a terminal call at 0x180015fba to 0x18004bc70 FUN_18004bc70 (external=false, thunk=false, hasNoReturn=false); fallthrough is excluded by Ghidra's flow model. The reason for the terminal flow is not established by this observation.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180015c70(longlong param_1)

{
  undefined8 *puVar1;
  void *pvVar2;
  int iVar3;
  longlong lVar4;
  longlong lVar5;
  bool bVar6;
  
  if (*(longlong *)(param_1 + 0x2168) != 0) {
    FUN_1800160e0((undefined2 *)param_1);
  }
  if (DAT_1800898c0 == param_1) {
    DAT_1800898c0 = 0;
  }
  FUN_1800180a0((longlong *)(param_1 + 0x2e58));
  FUN_180017f70((longlong *)(param_1 + 0x2410));
  iVar3 = *(int *)(param_1 + 0x2238);
  do {
    bVar6 = iVar3 != 0;
    iVar3 = iVar3 + -1;
  } while (bVar6);
  *(undefined4 *)(param_1 + 0x2238) = 0xffffffff;
  pvVar2 = *(void **)(param_1 + 0x2230);
  if ((pvVar2 != (void *)(param_1 + 0x2248)) && (pvVar2 != (void *)0x0)) {
    free(pvVar2);
  }
  iVar3 = *(int *)(param_1 + 0x2188);
  do {
    bVar6 = iVar3 != 0;
    iVar3 = iVar3 + -1;
  } while (bVar6);
  *(undefined4 *)(param_1 + 0x2188) = 0xffffffff;
  pvVar2 = *(void **)(param_1 + 0x2180);
  if ((pvVar2 != (void *)(param_1 + 0x2198)) && (pvVar2 != (void *)0x0)) {
    free(pvVar2);
  }
  if (*(void **)(param_1 + 0x2148) != (void *)0x0) {
    free(*(void **)(param_1 + 0x2148));
  }
  if (*(longlong **)(param_1 + 0x20d8) != (longlong *)0x0) {
    (**(code **)(**(longlong **)(param_1 + 0x20d8) + 0x10))();
  }
  if (*(longlong **)(param_1 + 0x20d0) != (longlong *)0x0) {
    (**(code **)(**(longlong **)(param_1 + 0x20d0) + 0x10))();
  }
  if (*(longlong **)(param_1 + 0x20c8) != (longlong *)0x0) {
    (**(code **)(**(longlong **)(param_1 + 0x20c8) + 0x10))();
  }
  if (*(undefined8 **)(param_1 + 0x20b0) != &DAT_180089844) {
    free(*(undefined8 **)(param_1 + 0x20b0));
  }
  FUN_180018010((longlong *)(param_1 + 0x2098));
  lVar5 = 100;
  lVar4 = param_1 + 0x2090;
  do {
    puVar1 = (undefined8 *)(lVar4 + -0x20);
    lVar4 = lVar4 + -0x20;
    lVar5 = lVar5 + -1;
    if ((undefined8 *)*puVar1 != &DAT_180089844) {
      free((undefined8 *)*puVar1);
    }
  } while (lVar5 != 0);
  if (*(undefined8 **)(param_1 + 0x13d8) != &DAT_180089844) {
    free((void *)((longlong)*(undefined8 **)(param_1 + 0x13d8) + -4));
  }
  if (*(undefined8 **)(param_1 + 0x13c0) != &DAT_180089844) {
    free((void *)((longlong)*(undefined8 **)(param_1 + 0x13c0) + -4));
  }
  if (*(undefined8 **)(param_1 + 0x13a8) != &DAT_180089844) {
    free((void *)((longlong)*(undefined8 **)(param_1 + 0x13a8) + -4));
  }
  if (*(undefined8 **)(param_1 + 0x1390) != &DAT_180089844) {
    free((void *)((longlong)*(undefined8 **)(param_1 + 0x1390) + -4));
  }
  if (*(undefined8 **)(param_1 + 0x1378) != &DAT_180089844) {
    free((void *)((longlong)*(undefined8 **)(param_1 + 0x1378) + -4));
  }
  if (*(undefined8 **)(param_1 + 0x1360) != &DAT_180089844) {
    free((void *)((longlong)*(undefined8 **)(param_1 + 0x1360) + -4));
  }
  if (*(undefined8 **)(param_1 + 0x1348) != &DAT_180089844) {
    free((void *)((longlong)*(undefined8 **)(param_1 + 0x1348) + -4));
  }
  if (*(undefined8 **)(param_1 + 0x1330) != &DAT_180089844) {
    free((void *)((longlong)*(undefined8 **)(param_1 + 0x1330) + -4));
  }
  if (*(undefined8 **)(param_1 + 0x1318) != &DAT_180089844) {
    free((void *)((longlong)*(undefined8 **)(param_1 + 0x1318) + -4));
  }
  if (*(undefined8 **)(param_1 + 0x1300) != &DAT_180089844) {
    free(*(undefined8 **)(param_1 + 0x1300));
  }
  if (*(undefined8 **)(param_1 + 0x12e8) != &DAT_180089844) {
    free(*(undefined8 **)(param_1 + 0x12e8));
  }
  if (*(undefined8 **)(param_1 + 0x12d0) != &DAT_180089844) {
    free(*(undefined8 **)(param_1 + 0x12d0));
  }
  if (*(undefined8 **)(param_1 + 0x12b8) != &DAT_180089844) {
    free(*(undefined8 **)(param_1 + 0x12b8));
  }
  if (*(undefined8 **)(param_1 + 0x12a0) != &DAT_180089844) {
    free(*(undefined8 **)(param_1 + 0x12a0));
  }
  if (*(undefined8 **)(param_1 + 0x1288) != &DAT_180089844) {
    free(*(undefined8 **)(param_1 + 0x1288));
  }
  if (*(undefined8 **)(param_1 + 0x1270) != &DAT_180089844) {
    free(*(undefined8 **)(param_1 + 0x1270));
  }
  if (*(undefined8 **)(param_1 + 0x1258) != &DAT_180089844) {
    free(*(undefined8 **)(param_1 + 0x1258));
  }
  if (*(undefined8 **)(param_1 + 0x1240) != &DAT_180089844) {
    free(*(undefined8 **)(param_1 + 0x1240));
  }
  if (*(undefined8 **)(param_1 + 0x1228) != &DAT_180089844) {
    free(*(undefined8 **)(param_1 + 0x1228));
  }
  if (*(undefined8 **)(param_1 + 0x1210) != &DAT_180089844) {
    free(*(undefined8 **)(param_1 + 0x1210));
  }
  if (*(undefined8 **)(param_1 + 0x11f8) != &DAT_180089844) {
    free(*(undefined8 **)(param_1 + 0x11f8));
  }
  if (*(undefined8 **)(param_1 + 0x11e0) != &DAT_180089844) {
    free(*(undefined8 **)(param_1 + 0x11e0));
  }
  if (*(undefined8 **)(param_1 + 0x11c8) != &DAT_180089844) {
    free(*(undefined8 **)(param_1 + 0x11c8));
  }
  if (*(undefined8 **)(param_1 + 0x11a0) != &DAT_180089844) {
    free(*(undefined8 **)(param_1 + 0x11a0));
  }
  FUN_18004bc70((longlong *)(param_1 + 0x1130));
  return;
}


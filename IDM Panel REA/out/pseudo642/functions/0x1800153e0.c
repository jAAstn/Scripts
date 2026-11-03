// rea decompile_all
// name: FUN_1800153e0
// address: 0x1800153e0
// body: available
// range: 0x1800153e0-0x18001572c inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Ghidra Listing reports a terminal call at 0x180015728 to 0x18004a190 FUN_18004a190 (external=false, thunk=false, hasNoReturn=false); fallthrough is excluded by Ghidra's flow model. The reason for the terminal flow is not established by this observation.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_1800153e0(longlong param_1)

{
  void *pvVar1;
  undefined2 *_Memory;
  int iVar2;
  undefined8 *puVar3;
  longlong lVar4;
  bool bVar5;
  
  if (*(longlong *)(param_1 + 0x21b8) != 0) {
    FUN_180015850((void *)param_1);
  }
  if (DAT_180084840 == param_1) {
    DAT_180084840 = 0;
  }
  FUN_180017940((longlong *)(param_1 + 0x2ec8));
  if (*(undefined2 **)(param_1 + 0x2ea0) != &DAT_1800847c4) {
    free(*(undefined2 **)(param_1 + 0x2ea0) + -2);
  }
  FUN_1800179d0((longlong *)(param_1 + 0x2460));
  iVar2 = *(int *)(param_1 + 0x2288);
  do {
    bVar5 = iVar2 != 0;
    iVar2 = iVar2 + -1;
  } while (bVar5);
  *(undefined4 *)(param_1 + 0x2288) = 0xffffffff;
  pvVar1 = *(void **)(param_1 + 0x2280);
  if ((pvVar1 != (void *)(param_1 + 0x2298)) && (pvVar1 != (void *)0x0)) {
    free(pvVar1);
  }
  iVar2 = *(int *)(param_1 + 0x21d8);
  do {
    bVar5 = iVar2 != 0;
    iVar2 = iVar2 + -1;
  } while (bVar5);
  *(undefined4 *)(param_1 + 0x21d8) = 0xffffffff;
  pvVar1 = *(void **)(param_1 + 0x21d0);
  if ((pvVar1 != (void *)(param_1 + 0x21e8)) && (pvVar1 != (void *)0x0)) {
    free(pvVar1);
  }
  if (*(void **)(param_1 + 0x2198) != (void *)0x0) {
    free(*(void **)(param_1 + 0x2198));
  }
  FUN_180015370(param_1 + 0x20d8);
  if (*(longlong **)(param_1 + 0x20c8) != (longlong *)0x0) {
    (**(code **)(**(longlong **)(param_1 + 0x20c8) + 0x10))();
  }
  if (*(longlong **)(param_1 + 0x20c0) != (longlong *)0x0) {
    (**(code **)(**(longlong **)(param_1 + 0x20c0) + 0x10))();
  }
  if (*(longlong **)(param_1 + 0x20b8) != (longlong *)0x0) {
    (**(code **)(**(longlong **)(param_1 + 0x20b8) + 0x10))();
  }
  if (*(undefined2 **)(param_1 + 0x20a0) != &DAT_1800847c4) {
    free(*(undefined2 **)(param_1 + 0x20a0));
  }
  FUN_1800178b0((longlong *)(param_1 + 0x2088));
  lVar4 = 100;
  puVar3 = (undefined8 *)(param_1 + 0x2060);
  do {
    _Memory = (undefined2 *)*puVar3;
    puVar3 = puVar3 + -4;
    lVar4 = lVar4 + -1;
    if (_Memory != &DAT_1800847c4) {
      free(_Memory);
    }
  } while (lVar4 != 0);
  if (*(undefined2 **)(param_1 + 0x13c8) != &DAT_1800847c4) {
    free(*(undefined2 **)(param_1 + 0x13c8) + -2);
  }
  if (*(undefined2 **)(param_1 + 0x13b0) != &DAT_1800847c4) {
    free(*(undefined2 **)(param_1 + 0x13b0) + -2);
  }
  if (*(undefined2 **)(param_1 + 0x1398) != &DAT_1800847c4) {
    free(*(undefined2 **)(param_1 + 0x1398) + -2);
  }
  if (*(undefined2 **)(param_1 + 0x1380) != &DAT_1800847c4) {
    free(*(undefined2 **)(param_1 + 0x1380) + -2);
  }
  if (*(undefined2 **)(param_1 + 0x1368) != &DAT_1800847c4) {
    free(*(undefined2 **)(param_1 + 0x1368) + -2);
  }
  if (*(undefined2 **)(param_1 + 0x1350) != &DAT_1800847c4) {
    free(*(undefined2 **)(param_1 + 0x1350) + -2);
  }
  if (*(undefined2 **)(param_1 + 0x1338) != &DAT_1800847c4) {
    free(*(undefined2 **)(param_1 + 0x1338) + -2);
  }
  if (*(undefined2 **)(param_1 + 0x1320) != &DAT_1800847c4) {
    free(*(undefined2 **)(param_1 + 0x1320) + -2);
  }
  if (*(undefined2 **)(param_1 + 0x1308) != &DAT_1800847c4) {
    free(*(undefined2 **)(param_1 + 0x1308) + -2);
  }
  if (*(undefined2 **)(param_1 + 0x12f0) != &DAT_1800847c4) {
    free(*(undefined2 **)(param_1 + 0x12f0));
  }
  if (*(undefined2 **)(param_1 + 0x12d8) != &DAT_1800847c4) {
    free(*(undefined2 **)(param_1 + 0x12d8));
  }
  if (*(undefined2 **)(param_1 + 0x12c0) != &DAT_1800847c4) {
    free(*(undefined2 **)(param_1 + 0x12c0));
  }
  if (*(undefined2 **)(param_1 + 0x12a8) != &DAT_1800847c4) {
    free(*(undefined2 **)(param_1 + 0x12a8));
  }
  if (*(undefined2 **)(param_1 + 0x1290) != &DAT_1800847c4) {
    free(*(undefined2 **)(param_1 + 0x1290));
  }
  if (*(undefined2 **)(param_1 + 0x1278) != &DAT_1800847c4) {
    free(*(undefined2 **)(param_1 + 0x1278));
  }
  if (*(undefined2 **)(param_1 + 0x1260) != &DAT_1800847c4) {
    free(*(undefined2 **)(param_1 + 0x1260));
  }
  if (*(undefined2 **)(param_1 + 0x1248) != &DAT_1800847c4) {
    free(*(undefined2 **)(param_1 + 0x1248));
  }
  if (*(undefined2 **)(param_1 + 0x1230) != &DAT_1800847c4) {
    free(*(undefined2 **)(param_1 + 0x1230));
  }
  if (*(undefined2 **)(param_1 + 0x1218) != &DAT_1800847c4) {
    free(*(undefined2 **)(param_1 + 0x1218));
  }
  if (*(undefined2 **)(param_1 + 0x1200) != &DAT_1800847c4) {
    free(*(undefined2 **)(param_1 + 0x1200));
  }
  if (*(undefined2 **)(param_1 + 0x11e8) != &DAT_1800847c4) {
    free(*(undefined2 **)(param_1 + 0x11e8));
  }
  if (*(undefined2 **)(param_1 + 0x11d0) != &DAT_1800847c4) {
    free(*(undefined2 **)(param_1 + 0x11d0));
  }
  if (*(undefined2 **)(param_1 + 0x11b8) != &DAT_1800847c4) {
    free(*(undefined2 **)(param_1 + 0x11b8));
  }
  FUN_18004a190((longlong *)(param_1 + 0x1138));
  return;
}


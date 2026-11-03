// rea decompile_all
// name: FUN_180010530
// address: 0x180010530
// body: available
// range: 0x180010530-0x180010871 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 * FUN_180010530(undefined8 *param_1,longlong param_2)

{
  int *piVar1;
  uint uVar2;
  void *pvVar3;
  longlong lVar4;
  void *pvVar5;
  void *pvVar6;
  
  *param_1 = BasicRequest::vftable;
  *(undefined4 *)(param_1 + 2) = *(undefined4 *)(param_2 + 0x10);
  param_1[3] = *(undefined8 *)(param_2 + 0x18);
  *(undefined4 *)(param_1 + 3) = *(undefined4 *)(param_2 + 0x18);
  *(undefined4 *)(param_1 + 4) = *(undefined4 *)(param_2 + 0x20);
  *(undefined4 *)(param_1 + 4) = *(undefined4 *)(param_2 + 0x20);
  *(undefined8 *)((longlong)param_1 + 0x24) = *(undefined8 *)(param_2 + 0x24);
  *(undefined4 *)((longlong)param_1 + 0x2c) = *(undefined4 *)(param_2 + 0x2c);
  pvVar3 = *(void **)(param_2 + 0x30);
  uVar2 = *(uint *)(param_2 + 0x38);
  *(undefined2 *)(param_1 + 8) = 0x1ff;
  if ((int)uVar2 < 1) {
LAB_1800105ed:
    param_1[6] = &DAT_180089844;
    param_1[7] = 0;
  }
  else {
    *(uint *)((longlong)param_1 + 0x3c) = uVar2 * 2 + 0x20;
    pvVar5 = malloc((ulonglong)(uVar2 * 2 + 0x24));
    pvVar6 = (void *)((longlong)pvVar5 + 4);
    if (pvVar5 == (void *)0x0) {
      pvVar6 = (void *)0x0;
    }
    param_1[6] = pvVar6;
    if (pvVar6 == (void *)0x0) goto LAB_1800105ed;
    *(uint *)(param_1 + 7) = uVar2;
    *(undefined2 *)((longlong)pvVar6 + (ulonglong)uVar2 * 2) = 0;
    memcpy(pvVar6,pvVar3,(ulonglong)(uVar2 * 2));
  }
  *(undefined1 *)(param_1 + 9) = *(undefined1 *)(param_2 + 0x48);
  *(undefined1 *)((longlong)param_1 + 0x49) = *(undefined1 *)(param_2 + 0x49);
  *(undefined1 *)((longlong)param_1 + 0x4a) = *(undefined1 *)(param_2 + 0x4a);
  param_1[10] = *(undefined8 *)(param_2 + 0x50);
  *(undefined4 *)(param_1 + 0xb) = *(undefined4 *)(param_2 + 0x58);
  param_1[0xc] = *(undefined8 *)(param_2 + 0x60);
  uVar2 = *(uint *)(param_2 + 0x70);
  pvVar3 = *(void **)(param_2 + 0x68);
  *(undefined1 *)(param_1 + 0xf) = *(undefined1 *)(param_2 + 0x78);
  *(undefined1 *)((longlong)param_1 + 0x79) = 0;
  if ((int)uVar2 < 1) {
LAB_180010667:
    param_1[0xd] = &DAT_180089844;
    param_1[0xe] = 0;
  }
  else {
    *(uint *)((longlong)param_1 + 0x74) = uVar2 + 0x10;
    pvVar6 = malloc((ulonglong)(uVar2 + 0x10));
    param_1[0xd] = pvVar6;
    if (pvVar6 == (void *)0x0) goto LAB_180010667;
    *(uint *)(param_1 + 0xe) = uVar2;
    *(undefined1 *)((ulonglong)uVar2 + (longlong)pvVar6) = 0;
    memcpy(pvVar6,pvVar3,(ulonglong)uVar2);
  }
  uVar2 = *(uint *)(param_2 + 0x88);
  pvVar3 = *(void **)(param_2 + 0x80);
  *(undefined1 *)(param_1 + 0x12) = *(undefined1 *)(param_2 + 0x90);
  *(undefined1 *)((longlong)param_1 + 0x91) = 0;
  if ((int)uVar2 < 1) {
LAB_1800106d0:
    param_1[0x10] = &DAT_180089844;
    param_1[0x11] = 0;
  }
  else {
    *(uint *)((longlong)param_1 + 0x8c) = uVar2 + 0x10;
    pvVar6 = malloc((ulonglong)(uVar2 + 0x10));
    param_1[0x10] = pvVar6;
    if (pvVar6 == (void *)0x0) goto LAB_1800106d0;
    *(uint *)(param_1 + 0x11) = uVar2;
    *(undefined1 *)((ulonglong)uVar2 + (longlong)pvVar6) = 0;
    memcpy(pvVar6,pvVar3,(ulonglong)uVar2);
  }
  uVar2 = *(uint *)(param_2 + 0xa0);
  pvVar3 = *(void **)(param_2 + 0x98);
  *(undefined1 *)(param_1 + 0x15) = *(undefined1 *)(param_2 + 0xa8);
  *(undefined1 *)((longlong)param_1 + 0xa9) = 1;
  if ((int)uVar2 < 1) {
LAB_18001073f:
    param_1[0x13] = &DAT_180089844;
    param_1[0x14] = 0;
  }
  else {
    *(uint *)((longlong)param_1 + 0xa4) = uVar2 + 0x10;
    pvVar6 = malloc((ulonglong)(uVar2 + 0x10));
    param_1[0x13] = pvVar6;
    if (pvVar6 == (void *)0x0) goto LAB_18001073f;
    *(uint *)(param_1 + 0x14) = uVar2;
    *(undefined1 *)((ulonglong)uVar2 + (longlong)pvVar6) = 0;
    memcpy(pvVar6,pvVar3,(ulonglong)uVar2);
  }
  uVar2 = *(uint *)(param_2 + 0xb8);
  pvVar3 = *(void **)(param_2 + 0xb0);
  *(undefined2 *)(param_1 + 0x18) = 0xff;
  if (0 < (int)uVar2) {
    *(uint *)((longlong)param_1 + 0xbc) = uVar2 * 2 + 0x20;
    pvVar5 = malloc((ulonglong)(uVar2 * 2 + 0x24));
    pvVar6 = (void *)((longlong)pvVar5 + 4);
    if (pvVar5 == (void *)0x0) {
      pvVar6 = (void *)0x0;
    }
    param_1[0x16] = pvVar6;
    if (pvVar6 != (void *)0x0) {
      *(uint *)(param_1 + 0x17) = uVar2;
      *(undefined2 *)((longlong)pvVar6 + (ulonglong)uVar2 * 2) = 0;
      memcpy(pvVar6,pvVar3,(ulonglong)(uVar2 * 2));
      goto LAB_1800107c7;
    }
  }
  param_1[0x16] = &DAT_180089844;
  param_1[0x17] = 0;
LAB_1800107c7:
  *(undefined1 *)(param_1 + 0x19) = *(undefined1 *)(param_2 + 200);
  *(undefined4 *)((longlong)param_1 + 0xcc) = *(undefined4 *)(param_2 + 0xcc);
  lVar4 = *(longlong *)(param_2 + 0xd0);
  param_1[0x1a] = lVar4;
  if (lVar4 != 0) {
    piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar4 + 0x18) + 4) + 0x18 + lVar4);
    *piVar1 = *piVar1 + 1;
  }
  lVar4 = *(longlong *)(param_2 + 0xd8);
  param_1[0x1b] = lVar4;
  if (lVar4 != 0) {
    piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar4 + 0x18) + 4) + 0x18 + lVar4);
    *piVar1 = *piVar1 + 1;
  }
  param_1[0x1c] = *(undefined8 *)(param_2 + 0xe0);
  lVar4 = *(longlong *)(param_2 + 0xe8);
  param_1[0x1d] = lVar4;
  if (lVar4 != 0) {
    piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar4 + 8) + 4) + 8 + lVar4);
    *piVar1 = *piVar1 + 1;
  }
  return param_1;
}


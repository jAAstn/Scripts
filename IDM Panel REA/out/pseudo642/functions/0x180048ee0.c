// rea decompile_all
// name: FUN_180048ee0
// address: 0x180048ee0
// body: available
// range: 0x180048ee0-0x1800490fa inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 *
FUN_180048ee0(undefined8 *param_1,longlong param_2,undefined4 param_3,undefined8 *param_4,
             undefined1 param_5,undefined4 param_6,undefined2 param_7,longlong param_8)

{
  int *piVar1;
  uint uVar2;
  void *pvVar3;
  void *pvVar4;
  void *pvVar5;
  longlong lVar6;
  
  *(undefined4 *)(param_1 + 0x1e) = 1;
  param_1[1] = &DAT_180076040;
  param_1[4] = 0;
  *param_1 = RelatedLink::vftable;
  param_1[3] = 0;
  param_1[2] = 0;
  param_1[5] = param_2;
  if (param_2 != 0) {
    piVar1 = (int *)((longlong)*(int *)(*(longlong *)(param_2 + 0x18) + 4) + 0x18 + param_2);
    *piVar1 = *piVar1 + 1;
  }
  *(undefined4 *)((longlong)param_1 + 0x34) = param_6;
  *(undefined2 *)(param_1 + 8) = param_7;
  *(undefined1 *)(param_1 + 10) = param_5;
  *(undefined4 *)(param_1 + 6) = param_3;
  *(undefined4 *)(param_1 + 7) = 0;
  *(undefined1 *)((longlong)param_1 + 0x3c) = 0;
  *(undefined2 *)((longlong)param_1 + 0x3e) = 0xffff;
  *(undefined1 *)((longlong)param_1 + 0x42) = 0;
  *(undefined8 *)((longlong)param_1 + 0x44) = 0;
  *(undefined4 *)((longlong)param_1 + 0x4c) = 0;
  *(undefined1 *)((longlong)param_1 + 0x51) =
       *(undefined1 *)((longlong)*(int *)(*(longlong *)(param_2 + 0x18) + 8) + 0xe0 + param_2);
  uVar2 = *(uint *)(param_4 + 1);
  pvVar3 = (void *)*param_4;
  *(undefined1 *)(param_1 + 0xd) = *(undefined1 *)(param_4 + 2);
  *(undefined1 *)((longlong)param_1 + 0x69) = 0;
  if ((int)uVar2 < 1) {
LAB_180048fe0:
    param_1[0xb] = &DAT_1800847c4;
    param_1[0xc] = 0;
  }
  else {
    *(uint *)((longlong)param_1 + 100) = uVar2 + 0x10;
    pvVar4 = malloc((ulonglong)(uVar2 + 0x10));
    param_1[0xb] = pvVar4;
    if (pvVar4 == (void *)0x0) goto LAB_180048fe0;
    *(uint *)(param_1 + 0xc) = uVar2;
    *(undefined1 *)((ulonglong)uVar2 + (longlong)pvVar4) = 0;
    memcpy(pvVar4,pvVar3,(ulonglong)uVar2);
  }
  param_1[0xe] = &DAT_1800847c4;
  param_1[0xf] = 0;
  *(undefined2 *)(param_1 + 0x10) = 0;
  param_1[0x11] = &DAT_1800847c4;
  param_1[0x12] = 0;
  *(undefined2 *)(param_1 + 0x13) = 0;
  param_1[0x14] = &DAT_1800847c4;
  param_1[0x15] = 0;
  *(undefined2 *)(param_1 + 0x16) = 0x100;
  param_1[0x17] = &DAT_1800847c4;
  param_1[0x18] = 0;
  *(undefined2 *)(param_1 + 0x19) = 0xff;
  lVar6 = (longlong)*(int *)(*(longlong *)(param_2 + 0x18) + 8);
  uVar2 = *(uint *)(lVar6 + 0xd0 + param_2);
  pvVar3 = *(void **)(lVar6 + 200 + param_2);
  *(undefined2 *)(param_1 + 0x1c) = 0xff;
  if (0 < (int)uVar2) {
    *(uint *)((longlong)param_1 + 0xdc) = uVar2 * 2 + 0x20;
    pvVar5 = malloc((ulonglong)(uVar2 * 2 + 0x24));
    pvVar4 = (void *)((longlong)pvVar5 + 4);
    if (pvVar5 == (void *)0x0) {
      pvVar4 = (void *)0x0;
    }
    param_1[0x1a] = pvVar4;
    if (pvVar4 != (void *)0x0) {
      *(uint *)(param_1 + 0x1b) = uVar2;
      *(undefined2 *)((longlong)pvVar4 + (ulonglong)uVar2 * 2) = 0;
      memcpy(pvVar4,pvVar3,(ulonglong)(uVar2 * 2));
      goto LAB_1800490b4;
    }
  }
  param_1[0x1a] = &DAT_1800847c4;
  param_1[0x1b] = 0;
LAB_1800490b4:
  param_1[0x1d] = param_8;
  if (param_8 != 0) {
    piVar1 = (int *)((longlong)*(int *)(*(longlong *)(param_8 + 8) + 4) + 8 + param_8);
    *piVar1 = *piVar1 + 1;
  }
  *(int *)(param_1[5] + 0x28) = *(int *)(param_1[5] + 0x28) + 1;
  return param_1;
}


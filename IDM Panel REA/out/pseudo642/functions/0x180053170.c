// rea decompile_all
// name: FUN_180053170
// address: 0x180053170
// body: available
// range: 0x180053170-0x180053507 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


longlong *
FUN_180053170(longlong *param_1,undefined8 *param_2,undefined8 *param_3,undefined8 *param_4)

{
  void *pvVar1;
  BYTE *pBVar2;
  void *pvVar3;
  int iVar4;
  uint uVar5;
  uint uVar6;
  ulonglong uVar7;
  ulonglong uVar8;
  byte *pbVar9;
  longlong lVar10;
  _FILETIME local_res8;
  undefined8 local_88;
  undefined8 uStack_80;
  undefined4 local_78;
  BYTE local_70 [24];
  undefined2 *local_58;
  uint local_50;
  uint local_4c;
  undefined2 local_48;
  
  GetSystemTimeAsFileTime(&local_res8);
  local_4c = 0;
  local_50 = 0;
  local_58 = &DAT_1800847c4;
  iVar4 = *(int *)(param_4 + 1) + 0x14 + *(int *)(param_3 + 1) + *(int *)(param_2 + 1);
  local_48 = 0;
  uVar7 = 0;
  if ((0 < iVar4) && (uVar5 = iVar4 + 1, uVar7 = 0, uVar5 != 0)) {
    FUN_180005e30(&local_58,uVar5);
    uVar7 = (ulonglong)local_50;
  }
  *param_1 = (longlong)&DAT_1800847c4;
  param_1[1] = 0;
  *(undefined2 *)(param_1 + 2) = 0;
  FUN_180005e30(param_1,0x3d);
  uVar5 = *(uint *)(param_4 + 1);
  if (uVar5 != 0) {
    pvVar1 = (void *)*param_4;
    if (0 < (int)uVar5) {
      uVar6 = uVar5 * 3;
      if (((int)*(char *)(param_4 + 2) << 8 | (int)(char)local_48) != 0x102) {
        uVar6 = uVar5;
      }
      uVar6 = (int)uVar7 + 1 + uVar6;
      if (local_4c < uVar6) {
        uVar6 = FUN_180005e30(&local_58,uVar6);
        uVar7 = (ulonglong)local_50;
        if (uVar6 == 0) goto LAB_180053288;
      }
      pvVar3 = (void *)(uVar7 + (longlong)local_58);
      local_50 = (int)uVar7 + uVar5;
      uVar7 = (ulonglong)local_50;
      *(undefined1 *)((ulonglong)uVar5 + (longlong)pvVar3) = 0;
      memcpy(pvVar3,pvVar1,(ulonglong)uVar5);
    }
LAB_180053288:
    uVar5 = (int)uVar7 + 2;
    uVar8 = uVar7;
    if (local_4c < uVar5) {
      uVar5 = FUN_180005e30(&local_58,uVar5);
      uVar7 = (ulonglong)local_50;
      uVar8 = uVar7;
      if (uVar5 == 0) goto LAB_1800532b3;
    }
    local_50 = (int)uVar8 + 1;
    uVar7 = (ulonglong)local_50;
    *(undefined1 *)(uVar8 + (longlong)local_58) = 0x20;
    *(undefined1 *)(uVar7 + (longlong)local_58) = 0;
  }
LAB_1800532b3:
  FUN_1800049e0(param_1,"%llu",0,((longlong)local_res8 + 0xfe624e212ac18000U) / 10000);
  uVar5 = *(uint *)(param_1 + 1);
  pvVar1 = (void *)*param_1;
  if (0 < (int)uVar5) {
    uVar6 = uVar5 * 3;
    if (((int)(char)param_1[2] << 8 | (int)(char)local_48) != 0x102) {
      uVar6 = uVar5;
    }
    uVar6 = (int)uVar7 + 1 + uVar6;
    if (local_4c < uVar6) {
      uVar6 = FUN_180005e30(&local_58,uVar6);
      uVar7 = (ulonglong)local_50;
      if (uVar6 == 0) goto LAB_180053320;
    }
    pvVar3 = (void *)(uVar7 + (longlong)local_58);
    local_50 = (int)uVar7 + uVar5;
    uVar7 = (ulonglong)local_50;
    *(undefined1 *)((ulonglong)uVar5 + (longlong)pvVar3) = 0;
    memcpy(pvVar3,pvVar1,(ulonglong)uVar5);
  }
LAB_180053320:
  uVar5 = (int)uVar7 + 2;
  if (local_4c < uVar5) {
    uVar5 = FUN_180005e30(&local_58,uVar5);
    uVar8 = (ulonglong)local_50;
    uVar7 = uVar8;
    if (uVar5 != 0) goto LAB_180053338;
  }
  else {
LAB_180053338:
    local_50 = (int)uVar7 + 1;
    uVar8 = (ulonglong)local_50;
    *(undefined1 *)(uVar7 + (longlong)local_58) = 0x20;
    *(undefined1 *)(uVar8 + (longlong)local_58) = 0;
  }
  uVar5 = *(uint *)(param_2 + 1);
  pvVar1 = (void *)*param_2;
  if (0 < (int)uVar5) {
    uVar6 = uVar5 * 3;
    if (((int)*(char *)(param_2 + 2) << 8 | (int)(char)local_48) != 0x102) {
      uVar6 = uVar5;
    }
    uVar6 = uVar6 + 1 + (int)uVar8;
    if (local_4c < uVar6) {
      uVar6 = FUN_180005e30(&local_58,uVar6);
      uVar8 = (ulonglong)local_50;
      if (uVar6 == 0) goto LAB_1800533a5;
    }
    pvVar3 = (void *)(uVar8 + (longlong)local_58);
    local_50 = (int)uVar8 + uVar5;
    uVar8 = (ulonglong)local_50;
    *(undefined1 *)((ulonglong)uVar5 + (longlong)pvVar3) = 0;
    memcpy(pvVar3,pvVar1,(ulonglong)uVar5);
  }
LAB_1800533a5:
  uVar5 = (int)uVar8 + 2;
  if (local_4c < uVar5) {
    uVar5 = FUN_180005e30(&local_58,uVar5);
    uVar7 = (ulonglong)local_50;
    uVar8 = uVar7;
    if (uVar5 != 0) goto LAB_1800533bd;
  }
  else {
LAB_1800533bd:
    local_50 = (int)uVar8 + 1;
    uVar7 = (ulonglong)local_50;
    *(undefined1 *)(uVar8 + (longlong)local_58) = 0x20;
    *(undefined1 *)(uVar7 + (longlong)local_58) = 0;
  }
  uVar5 = *(uint *)(param_3 + 1);
  pvVar1 = (void *)*param_3;
  if (0 < (int)uVar5) {
    uVar6 = uVar5 * 3;
    if (((int)*(char *)(param_3 + 2) << 8 | (int)(char)local_48) != 0x102) {
      uVar6 = uVar5;
    }
    uVar6 = uVar6 + 1 + (int)uVar7;
    if (local_4c < uVar6) {
      uVar6 = FUN_180005e30(&local_58,uVar6);
      if (uVar6 == 0) goto LAB_18005342b;
      uVar7 = (ulonglong)local_50;
    }
    local_50 = (int)uVar7 + uVar5;
    *(undefined1 *)((ulonglong)uVar5 + (longlong)(uVar7 + (longlong)local_58)) = 0;
    memcpy((void *)(uVar7 + (longlong)local_58),pvVar1,(ulonglong)uVar5);
  }
LAB_18005342b:
  uVar5 = (int)param_1[1] + 2;
  if (*(uint *)((longlong)param_1 + 0xc) < uVar5) {
    uVar5 = FUN_180005e30(param_1,uVar5);
    if (uVar5 != 0) goto LAB_180053442;
  }
  else {
LAB_180053442:
    *(undefined1 *)((ulonglong)*(uint *)(param_1 + 1) + *param_1) = 0x5f;
    uVar5 = (int)param_1[1] + 1;
    *(uint *)(param_1 + 1) = uVar5;
    *(undefined1 *)((ulonglong)uVar5 + *param_1) = 0;
  }
  pBVar2 = FUN_18000c090(local_70,&local_58);
  pbVar9 = (byte *)&local_88;
  lVar10 = 0x14;
  local_78 = *(undefined4 *)(pBVar2 + 0x10);
  local_88 = *(undefined8 *)pBVar2;
  uStack_80 = *(undefined8 *)(pBVar2 + 8);
  do {
    FUN_180029ca0(param_1,"%02x",0,(ulonglong)*pbVar9);
    pbVar9 = pbVar9 + 1;
    lVar10 = lVar10 + -1;
  } while (lVar10 != 0);
  if (*(int *)(param_4 + 1) != 0) {
    uVar5 = (int)param_1[1] + 3;
    if (*(uint *)((longlong)param_1 + 0xc) < uVar5) {
      uVar5 = FUN_180005e30(param_1,uVar5);
      if (uVar5 == 0) goto LAB_1800534d7;
    }
    uVar5 = *(uint *)(param_1 + 1);
    lVar10 = *param_1;
    *(uint *)(param_1 + 1) = uVar5 + 2;
    *(undefined1 *)(lVar10 + 2 + (ulonglong)uVar5) = 0;
    *(undefined2 *)(lVar10 + (ulonglong)uVar5) = 0x755f;
  }
LAB_1800534d7:
  if (local_58 != &DAT_1800847c4) {
    free(local_58);
  }
  return param_1;
}


// rea decompile_all
// name: FUN_18002e430
// address: 0x18002e430
// body: available
// range: 0x18002e430-0x18002e92c inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_18002e430(longlong param_1,longlong *param_2)

{
  byte *pbVar1;
  uint *puVar2;
  byte bVar3;
  uint uVar4;
  undefined1 *puVar5;
  int iVar6;
  longlong *in_RAX;
  undefined4 extraout_var;
  undefined4 extraout_var_00;
  undefined4 extraout_var_01;
  void *pvVar7;
  undefined4 extraout_var_02;
  uint uVar8;
  uint uVar9;
  byte *pbVar11;
  longlong *plVar12;
  longlong lVar13;
  undefined8 *puVar14;
  ulonglong uVar15;
  byte *_Src;
  char *pcVar16;
  undefined1 local_res10;
  int local_res18;
  char *local_58;
  undefined8 local_50;
  undefined1 local_48;
  undefined1 local_47;
  ulonglong uVar10;
  
  if (*(uint *)(param_2 + 1) < 4) {
LAB_18002e491:
    if (*(uint *)(param_2 + 1) < 3) goto LAB_18002e913;
    iVar6 = strncmp((char *)*param_2,"GET",3);
    in_RAX = (longlong *)CONCAT44(extraout_var_00,iVar6);
    if (iVar6 != 0) goto LAB_18002e913;
    in_RAX = *(longlong **)(param_1 + 8);
    uVar9 = 3;
    *(undefined1 *)((longlong)*(int *)((longlong)in_RAX + 0xc) + 0x10 + param_1) = 3;
  }
  else {
    uVar9 = 4;
    iVar6 = strncmp((char *)*param_2,"POST",4);
    in_RAX = (longlong *)CONCAT44(extraout_var,iVar6);
    if (iVar6 != 0) goto LAB_18002e491;
    *(undefined1 *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) + 0x10 + param_1) = 6;
    in_RAX = *(longlong **)(param_1 + 8);
    puVar2 = (uint *)((longlong)(int)in_RAX[1] + 0xd4 + param_1);
    *puVar2 = *puVar2 | 0x200;
  }
  if ((char)param_2[2] == '\x01') {
    in_RAX = FUN_180007460(param_2,2);
  }
  lVar13 = *param_2;
  pbVar11 = (byte *)((ulonglong)uVar9 + lVar13);
  uVar8 = uVar9;
  while ((uVar8 < *(uint *)(param_2 + 1) &&
         (in_RAX = (longlong *)(ulonglong)*pbVar11,
         (*(byte *)(&DAT_18006e420 + (longlong)in_RAX) & 1) != 0))) {
    uVar8 = uVar8 + 1;
    pbVar11 = pbVar11 + 1;
  }
  uVar4 = 0xffffffff;
  if (uVar9 < uVar8) {
    uVar4 = uVar8;
  }
  uVar15 = (ulonglong)uVar4;
  if ((int)uVar4 < 1) {
LAB_18002e913:
    return (ulonglong)in_RAX & 0xffffffffffffff00;
  }
  pbVar11 = (byte *)(uVar15 + lVar13);
  uVar10 = uVar15;
  uVar9 = uVar4;
  while (uVar9 < *(uint *)(param_2 + 1)) {
    uVar9 = (uint)uVar10;
    in_RAX = (longlong *)(ulonglong)*pbVar11;
    if ((*(byte *)(&DAT_18006e420 + (longlong)in_RAX) & 1) != 0) break;
    uVar9 = uVar9 + 1;
    uVar10 = (ulonglong)uVar9;
    pbVar11 = pbVar11 + 1;
  }
  uVar8 = 0xffffffff;
  if (uVar4 < uVar9) {
    uVar8 = uVar9;
  }
  if ((int)uVar8 < 1) goto LAB_18002e913;
  uVar8 = uVar8 - uVar4;
  _Src = (byte *)(lVar13 + uVar15);
  bVar3 = *(byte *)(&DAT_18006e420 + *_Src);
  pbVar11 = _Src;
  while ((bVar3 & 0x96) != 0) {
    pbVar1 = pbVar11 + 1;
    pbVar11 = pbVar11 + 1;
    bVar3 = *(byte *)(&DAT_18006e420 + *pbVar1);
  }
  iVar6 = strncmp((char *)pbVar11,"://",3);
  in_RAX = (longlong *)CONCAT44(extraout_var_01,iVar6);
  if (iVar6 == 0) {
    if ((*(byte *)(DAT_1800898c0 + 0x1194) & 1) == 0) {
      local_48 = *(undefined1 *)(param_1 + 0xe0);
      local_58 = (char *)&DAT_180089844;
      local_50 = 0;
      local_47 = 1;
      uVar9 = *(int *)(param_1 + 0xd8) + 10;
      if ((uVar9 == 0) || (uVar9 = FUN_180006060(&local_58,uVar9), uVar9 != 0)) {
        pcVar16 = local_58;
        local_res10 = *(undefined1 *)(param_1 + 0xe0);
        builtin_strncpy(local_58,"1:http://",10);
        uVar9 = *(uint *)(param_1 + 0xd8);
        pvVar7 = *(void **)(param_1 + 0xd0);
        local_res18 = uVar9 + 9;
        (local_58 + 9)[uVar9] = '\0';
        memcpy(local_58 + 9,pvVar7,(ulonglong)uVar9);
      }
      else {
        local_res10 = local_48;
        local_res18 = (int)local_50;
        pcVar16 = local_58;
      }
      puVar14 = (undefined8 *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0x88 + param_1);
      if ((undefined8 *)*puVar14 != &DAT_180089844) {
        free((undefined8 *)*puVar14);
      }
      *(undefined1 *)(puVar14 + 2) = local_res10;
      *(int *)((longlong)puVar14 + 0xc) = local_50._4_4_;
      if (local_50._4_4_ == 0) {
        *puVar14 = &DAT_180089844;
        puVar14[1] = 0;
        if (pcVar16 != (char *)&DAT_180089844) {
          free(pcVar16);
        }
      }
      else {
        *(int *)(puVar14 + 1) = local_res18;
        *puVar14 = pcVar16;
      }
    }
    lVar13 = param_1 + *(int *)(*(longlong *)(param_1 + 8) + 8);
    *(char *)(lVar13 + 0x80) = (char)param_2[2];
    if ((0 < (int)uVar8) &&
       ((uVar8 + 1 <= *(uint *)(lVar13 + 0x7c) ||
        (uVar9 = FUN_180006060((undefined8 *)(lVar13 + 0x70),uVar8 + 1), uVar9 != 0)))) {
      pvVar7 = *(void **)(lVar13 + 0x70);
      *(uint *)(lVar13 + 0x78) = uVar8;
      *(undefined1 *)((ulonglong)uVar8 + (longlong)pvVar7) = 0;
      pvVar7 = memcpy(pvVar7,_Src,(ulonglong)uVar8);
      return CONCAT71((int7)((ulonglong)pvVar7 >> 8),1);
    }
    puVar5 = *(undefined1 **)(lVar13 + 0x70);
    *(undefined4 *)(lVar13 + 0x78) = 0;
    *puVar5 = 0;
    return CONCAT71((int7)((ulonglong)puVar5 >> 8),1);
  }
  if ((*(int *)(param_1 + 0x108) == 0) && (*(int *)(param_1 + 0xd8) == 0)) goto LAB_18002e913;
  local_47 = 1;
  local_58 = (char *)&DAT_180089844;
  lVar13 = 0x100;
  if (*(int *)(param_1 + 0x108) == 0) {
    lVar13 = 0xd0;
  }
  puVar14 = (undefined8 *)(lVar13 + param_1);
  local_50 = 0;
  local_48 = *(undefined1 *)(puVar14 + 2);
  iVar6 = 0;
  if (*(int *)(puVar14 + 1) + 8U == 0) {
LAB_18002e77d:
    pcVar16 = local_58;
    local_res10 = *(undefined1 *)(puVar14 + 2);
    builtin_strncpy(local_58,"http://",8);
    uVar9 = *(uint *)(puVar14 + 1);
    pvVar7 = (void *)*puVar14;
    local_res18 = uVar9 + 7;
    (local_58 + 7)[uVar9] = '\0';
    memcpy(local_58 + 7,pvVar7,(ulonglong)uVar9);
  }
  else {
    uVar9 = FUN_180006060(&local_58,*(int *)(puVar14 + 1) + 8U);
    iVar6 = local_50._4_4_;
    if (uVar9 != 0) goto LAB_18002e77d;
    local_res10 = local_48;
    local_res18 = (int)local_50;
    pcVar16 = local_58;
  }
  lVar13 = *(int *)(*(longlong *)(param_1 + 8) + 8) + param_1;
  if (*(undefined8 **)(lVar13 + 0x70) != &DAT_180089844) {
    free(*(undefined8 **)(lVar13 + 0x70));
  }
  *(undefined1 *)(lVar13 + 0x80) = local_res10;
  *(int *)(lVar13 + 0x7c) = iVar6;
  if (iVar6 == 0) {
    *(undefined8 **)(lVar13 + 0x70) = &DAT_180089844;
    *(undefined8 *)(lVar13 + 0x78) = 0;
    if (pcVar16 != (char *)&DAT_180089844) {
      free(pcVar16);
    }
  }
  else {
    *(int *)(lVar13 + 0x78) = local_res18;
    *(char **)(lVar13 + 0x70) = pcVar16;
  }
  plVar12 = (longlong *)(param_1 + 8);
  iVar6 = *(int *)((longlong)*(int *)(*plVar12 + 8) + 0x78 + param_1) + -3;
  if ((-1 < iVar6) &&
     (iVar6 = strncmp((char *)((longlong)iVar6 +
                              *(longlong *)((longlong)*(int *)(*plVar12 + 8) + 0x70 + param_1)),
                      ":80",3), iVar6 == 0)) {
    lVar13 = (longlong)*(int *)(*plVar12 + 8);
    uVar4 = *(uint *)(lVar13 + 0x78 + param_1);
    uVar9 = uVar4 - 3;
    if (uVar9 < uVar4) {
      *(uint *)(lVar13 + 0x78 + param_1) = uVar9;
      *(undefined1 *)((ulonglong)uVar9 + *(longlong *)(lVar13 + 0x70 + param_1)) = 0;
    }
  }
  if (*_Src != 0x2f) {
    lVar13 = *(int *)(*plVar12 + 8) + param_1;
    uVar9 = *(int *)(lVar13 + 0x78) + 2;
    if ((uVar9 <= *(uint *)(lVar13 + 0x7c)) ||
       (uVar9 = FUN_180006060((undefined8 *)(lVar13 + 0x70),uVar9), uVar9 != 0)) {
      *(undefined1 *)((ulonglong)*(uint *)(lVar13 + 0x78) + *(longlong *)(lVar13 + 0x70)) = 0x2f;
      *(int *)(lVar13 + 0x78) = *(int *)(lVar13 + 0x78) + 1;
      *(undefined1 *)((ulonglong)*(uint *)(lVar13 + 0x78) + *(longlong *)(lVar13 + 0x70)) = 0;
    }
  }
  pvVar7 = *(void **)(param_1 + 8);
  lVar13 = param_1 + *(int *)((longlong)pvVar7 + 8);
  if (0 < (int)uVar8) {
    uVar9 = *(int *)(lVar13 + 0x78) + 1 + uVar8;
    if (*(uint *)(lVar13 + 0x7c) < uVar9) {
      uVar9 = FUN_180006060((undefined8 *)(lVar13 + 0x70),uVar9);
      pvVar7 = (void *)CONCAT44(extraout_var_02,uVar9);
      if (uVar9 == 0) goto LAB_18002e90f;
    }
    pvVar7 = (void *)(*(longlong *)(lVar13 + 0x70) + (ulonglong)*(uint *)(lVar13 + 0x78));
    *(uint *)(lVar13 + 0x78) = *(uint *)(lVar13 + 0x78) + uVar8;
    *(undefined1 *)((longlong)pvVar7 + (ulonglong)uVar8) = 0;
    pvVar7 = memcpy(pvVar7,_Src,(ulonglong)uVar8);
  }
LAB_18002e90f:
  return CONCAT71((int7)((ulonglong)pvVar7 >> 8),1);
}


// rea decompile_all
// name: FUN_18002b1c0
// address: 0x18002b1c0
// body: available
// range: 0x18002b1c0-0x18002c415 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_18002b1c0(longlong *param_1)

{
  int *piVar1;
  void *pvVar2;
  void *pvVar3;
  undefined8 *puVar4;
  longlong lVar5;
  undefined1 uVar6;
  char cVar7;
  bool bVar8;
  bool bVar9;
  int iVar10;
  uint uVar11;
  int iVar12;
  longlong *plVar13;
  longlong lVar14;
  ulonglong uVar15;
  ulonglong *puVar16;
  byte *_Dst;
  undefined4 extraout_var_03;
  longlong *extraout_RAX;
  undefined7 extraout_var;
  uint *puVar17;
  undefined4 extraout_var_04;
  undefined8 extraout_RAX_00;
  undefined7 extraout_var_00;
  undefined8 *puVar18;
  undefined7 extraout_var_01;
  undefined7 extraout_var_02;
  longlong lVar19;
  uint uVar20;
  byte *_Memory;
  longlong lVar21;
  byte bVar22;
  undefined8 *puVar23;
  char local_res8;
  undefined7 uStackX_9;
  ulonglong local_res10;
  longlong local_res18;
  uint local_res20 [2];
  byte *local_78;
  undefined8 local_70;
  undefined2 local_68;
  undefined2 *local_60 [4];
  
  puVar18 = (undefined8 *)0x0;
  local_res10 = local_res10 & 0xffffffff00000000;
  if (((*(uint *)(param_1 + 0x29) < 10) ||
      (iVar10 = _strnicmp((char *)param_1[0x28],"attachment/\b",10), iVar10 != 0)) ||
     (((int)param_1[0x29] != 10 && (*(char *)(param_1[0x28] + 10) != '/')))) {
    uVar6 = 0;
  }
  else {
    uVar6 = 1;
  }
  *(undefined1 *)(param_1 + 0x24) = uVar6;
  if (((int)param_1[3] == 0) ||
     (puVar23 = puVar18, (*(uint *)((longlong)param_1 + 0xb4) & 0x2080) == 0)) {
    plVar13 = FUN_18000d720((longlong *)local_60,param_1 + 0x28,"filename",
                            *(byte **)((longlong)*(int *)(param_1[1] + 0xc) + 0xf0 +
                                      (longlong)param_1),'\x01');
    if ((undefined2 *)param_1[2] != &DAT_1800847c4) {
      free((undefined2 *)param_1[2]);
    }
    *(char *)(param_1 + 4) = (char)plVar13[2];
    iVar10 = *(int *)((longlong)plVar13 + 0xc);
    *(int *)((longlong)param_1 + 0x1c) = iVar10;
    if (iVar10 == 0) {
      param_1[2] = (longlong)&DAT_1800847c4;
      param_1[3] = 0;
    }
    else {
      param_1[2] = *plVar13;
      *(int *)(param_1 + 3) = (int)plVar13[1];
      *plVar13 = (longlong)&DAT_1800847c4;
      plVar13[1] = 0;
    }
    puVar23 = (undefined8 *)0x1;
    if ((int)param_1[3] != 0) goto LAB_18002b351;
    plVar13 = FUN_18000d720((longlong *)&local_78,
                            (undefined8 *)
                            ((longlong)param_1 + (longlong)*(int *)(param_1[1] + 0xc) + 0xc0),"name"
                            ,*(byte **)((longlong)*(int *)(param_1[1] + 0xc) + 0xf0 +
                                       (longlong)param_1),'\x01');
    if ((undefined2 *)param_1[2] != &DAT_1800847c4) {
      free((undefined2 *)param_1[2]);
    }
    *(char *)(param_1 + 4) = (char)plVar13[2];
    iVar10 = *(int *)((longlong)plVar13 + 0xc);
    *(int *)((longlong)param_1 + 0x1c) = iVar10;
    if (iVar10 == 0) {
      param_1[2] = (longlong)&DAT_1800847c4;
      param_1[3] = 0;
    }
    else {
      param_1[2] = *plVar13;
      *(int *)(param_1 + 3) = (int)plVar13[1];
      *plVar13 = (longlong)&DAT_1800847c4;
      plVar13[1] = 0;
    }
    puVar23 = (undefined8 *)0x3;
    uVar20 = 3;
    if ((int)param_1[3] != 0) goto LAB_18002b351;
    local_res8 = '\0';
LAB_18002b35b:
    puVar23 = (undefined8 *)(ulonglong)(uVar20 & 0xfffffffd);
    if (local_78 != (byte *)&DAT_1800847c4) {
      free(local_78);
    }
  }
  else {
LAB_18002b351:
    uVar20 = (uint)puVar23;
    local_res8 = '\x01';
    if (((ulonglong)puVar23 & 2) != 0) goto LAB_18002b35b;
  }
  if ((((ulonglong)puVar23 & 1) != 0) && (local_60[0] != &DAT_1800847c4)) {
    free(local_60[0]);
  }
  bVar8 = false;
  bVar9 = false;
  piVar1 = (int *)(param_1[1] + 8);
  lVar14 = *(longlong *)((longlong)*(int *)(param_1[1] + 0xc) + 0x168 + (longlong)param_1);
  if (lVar14 == 0) {
    plVar13 = (longlong *)((longlong)*piVar1 + 0x70 + (longlong)param_1);
  }
  else {
    plVar13 = (longlong *)(lVar14 + 0x80 + (longlong)*(int *)(*(longlong *)(lVar14 + 0x18) + 8));
  }
  lVar14 = (longlong)*piVar1;
  lVar14 = FUN_180049f60((longlong)(DAT_180084840 + 0x227),
                         *(int *)(lVar14 + 0x34 + (longlong)param_1),plVar13,
                         *(int *)(lVar14 + 0x60 + (longlong)param_1),0xf);
  *(longlong *)((longlong)*(int *)(param_1[1] + 8) + 0xe8 + (longlong)param_1) = lVar14;
  lVar21 = (longlong)*(int *)(param_1[1] + 8);
  lVar14 = *(longlong *)(lVar21 + 0xe8 + (longlong)param_1);
  if (lVar14 != 0) {
    lVar14 = *(longlong *)(lVar14 + 0x28);
    lVar19 = *(longlong *)(lVar21 + 0xe0 + (longlong)param_1);
    if (lVar14 != lVar19) {
      if (lVar19 != 0) {
        piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar19 + 0x18) + 4) + 0x18 + lVar19);
        *piVar1 = *piVar1 + -1;
        if (*piVar1 == 0) {
          puVar23 = (undefined8 *)
                    ((longlong)*(int *)(*(longlong *)(lVar19 + 0x18) + 8) + 0x18 + lVar19);
          (**(code **)*puVar23)(puVar23,1);
        }
      }
      *(longlong *)(lVar21 + 0xe0 + (longlong)param_1) = lVar14;
      if (lVar14 != 0) {
        piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar14 + 0x18) + 4) + 0x18 + lVar14);
        *piVar1 = *piVar1 + 1;
      }
    }
    lVar21 = (longlong)*(int *)(param_1[1] + 8);
    lVar14 = *(longlong *)(*(longlong *)(lVar21 + 0xe8 + (longlong)param_1) + 0x28);
    if (*(char *)(lVar14 + 0x2d) == '\0') {
      lVar14 = *(longlong *)((longlong)*(int *)(*(longlong *)(lVar14 + 0x18) + 8) + 0xe8 + lVar14);
    }
    lVar19 = *(longlong *)(lVar21 + 0xd8 + (longlong)param_1);
    if (lVar14 != lVar19) {
      if (lVar19 != 0) {
        piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar19 + 0x18) + 4) + 0x18 + lVar19);
        *piVar1 = *piVar1 + -1;
        if (*piVar1 == 0) {
          puVar23 = (undefined8 *)
                    ((longlong)*(int *)(*(longlong *)(lVar19 + 0x18) + 8) + 0x18 + lVar19);
          (**(code **)*puVar23)(puVar23,1);
        }
      }
      *(longlong *)(lVar21 + 0xd8 + (longlong)param_1) = lVar14;
      if (lVar14 != 0) {
        piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar14 + 0x18) + 4) + 0x18 + lVar14);
        *piVar1 = *piVar1 + 1;
      }
    }
    lVar14 = *(longlong *)((longlong)*(int *)(param_1[1] + 8) + 0xe8 + (longlong)param_1);
    uVar20 = *(uint *)(lVar14 + 0xc0);
    pvVar2 = *(void **)(lVar14 + 0xb8);
    if ((int)uVar20 < 1) {
LAB_18002b53b:
      *(undefined4 *)(param_1 + 9) = 0;
      *(undefined2 *)param_1[8] = 0;
    }
    else {
      uVar11 = uVar20 * 2 + 2;
      if ((*(uint *)((longlong)param_1 + 0x4c) < uVar11) &&
         (uVar11 = FUN_1800077f0(param_1 + 8,uVar11), uVar11 == 0)) goto LAB_18002b53b;
      pvVar3 = (void *)param_1[8];
      *(uint *)(param_1 + 9) = uVar20;
      *(undefined2 *)((longlong)pvVar3 + (ulonglong)uVar20 * 2) = 0;
      memcpy(pvVar3,pvVar2,(ulonglong)(uVar20 * 2));
    }
    lVar14 = *(longlong *)((longlong)*(int *)(param_1[1] + 8) + 0xe8 + (longlong)param_1);
    uVar20 = *(uint *)(lVar14 + 0x90);
    pvVar2 = *(void **)(lVar14 + 0x88);
    *(undefined1 *)(param_1 + 0xd) = *(undefined1 *)(lVar14 + 0x98);
    if (((int)uVar20 < 1) ||
       ((*(uint *)((longlong)param_1 + 100) < uVar20 + 1 &&
        (uVar11 = FUN_180005e30(param_1 + 0xb,uVar20 + 1), uVar11 == 0)))) {
      *(undefined4 *)(param_1 + 0xc) = 0;
      *(undefined1 *)param_1[0xb] = 0;
    }
    else {
      pvVar3 = (void *)param_1[0xb];
      *(uint *)(param_1 + 0xc) = uVar20;
      *(undefined1 *)((ulonglong)uVar20 + (longlong)pvVar3) = 0;
      memcpy(pvVar3,pvVar2,(ulonglong)uVar20);
    }
    lVar14 = (longlong)*(int *)(param_1[1] + 8);
    puVar23 = *(undefined8 **)(lVar14 + 0xf0 + (longlong)param_1);
    puVar4 = *(undefined8 **)(*(longlong *)(lVar14 + 0xe8 + (longlong)param_1) + 0xe8);
    if (puVar4 != puVar23) {
      if (puVar23 != (undefined8 *)0x0) {
        piVar1 = (int *)((longlong)*(int *)(puVar23[1] + 4) + 8 + (longlong)puVar23);
        *piVar1 = *piVar1 + -1;
        if (*piVar1 == 0) {
          (**(code **)*puVar23)(puVar23,1);
        }
      }
      *(undefined8 **)(lVar14 + 0xf0 + (longlong)param_1) = puVar4;
      if (puVar4 != (undefined8 *)0x0) {
        piVar1 = (int *)((longlong)*(int *)(puVar4[1] + 4) + 8 + (longlong)puVar4);
        *piVar1 = *piVar1 + 1;
      }
    }
    lVar14 = param_1[1];
    *(byte *)((longlong)param_1 + 0xc3) =
         *(byte *)((longlong)param_1 + 0xc3) |
         *(short *)(*(longlong *)((longlong)*(int *)(lVar14 + 8) + 0xe8 + (longlong)param_1) + 0x40)
         != 0;
    *(byte *)((longlong)param_1 + 0x7c) =
         *(byte *)((longlong)param_1 + 0x7c) |
         *(byte *)(*(longlong *)((longlong)*(int *)(lVar14 + 8) + 0xe8 + (longlong)param_1) + 0x3c);
    lVar14 = *(longlong *)((longlong)*(int *)(lVar14 + 8) + 0xe8 + (longlong)param_1);
    uVar20 = *(uint *)(lVar14 + 0xa8);
    if ((uVar20 != 0) && (local_res8 == '\0')) {
      pvVar2 = *(void **)(lVar14 + 0xa0);
      *(undefined1 *)(param_1 + 7) = *(undefined1 *)(lVar14 + 0xb0);
      if (((int)uVar20 < 1) ||
         ((*(uint *)((longlong)param_1 + 0x34) < uVar20 + 1 &&
          (uVar11 = FUN_180005e30(param_1 + 5,uVar20 + 1), uVar11 == 0)))) {
        *(undefined4 *)(param_1 + 6) = 0;
        *(undefined1 *)param_1[5] = 0;
      }
      else {
        pvVar3 = (void *)param_1[5];
        *(uint *)(param_1 + 6) = uVar20;
        *(undefined1 *)((ulonglong)uVar20 + (longlong)pvVar3) = 0;
        memcpy(pvVar3,pvVar2,(ulonglong)uVar20);
      }
    }
    lVar21 = (longlong)*(int *)(param_1[1] + 8);
    lVar14 = *(longlong *)(lVar21 + 0xe8 + (longlong)param_1);
    if (*(int *)(lVar14 + 0xd8) == 0) {
      lVar14 = *(longlong *)(lVar21 + 0xe0 + (longlong)param_1);
      lVar19 = (longlong)*(int *)(*(longlong *)(lVar14 + 0x18) + 8);
      puVar23 = (undefined8 *)(lVar14 + 200 + lVar19);
      bVar22 = *(byte *)(lVar19 + 0xe0 + lVar14);
    }
    else {
      bVar22 = *(byte *)(lVar14 + 0x51);
      puVar23 = (undefined8 *)(lVar14 + 0xd0);
    }
    FUN_180025f00((longlong)param_1 + lVar21 + 8,puVar23,bVar22);
  }
  lVar14 = (longlong)*(int *)(param_1[1] + 8);
  if (*(longlong *)(lVar14 + 0xe0 + (longlong)param_1) == 0) {
    lVar21 = FUN_1800496d0((longlong)(DAT_180084840 + 0x227),
                           *(int *)(lVar14 + 0x34 + (longlong)param_1),
                           (undefined8 *)
                           ((longlong)*(int *)(param_1[1] + 0xc) + 0x18 + (longlong)param_1),
                           *(int *)(lVar14 + 0x60 + (longlong)param_1));
    iVar10 = *(int *)(param_1[1] + 8);
    lVar14 = *(longlong *)((longlong)iVar10 + 0xe0 + (longlong)param_1);
    if (lVar21 != lVar14) {
      if (lVar14 != 0) {
        piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar14 + 0x18) + 4) + 0x18 + lVar14);
        *piVar1 = *piVar1 + -1;
        if (*piVar1 == 0) {
          puVar23 = (undefined8 *)
                    ((longlong)*(int *)(*(longlong *)(lVar14 + 0x18) + 8) + 0x18 + lVar14);
          (**(code **)*puVar23)(puVar23,1);
        }
      }
      *(longlong *)((longlong)iVar10 + 0xe0 + (longlong)param_1) = lVar21;
      if (lVar21 != 0) {
        piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar21 + 0x18) + 4) + 0x18 + lVar21);
        *piVar1 = *piVar1 + 1;
      }
    }
  }
  lVar14 = (longlong)*(int *)(param_1[1] + 8);
  if (*(longlong *)((longlong)param_1 + lVar14 + 0xd8) == 0) {
    lVar21 = (longlong)*(int *)(param_1[1] + 0xc);
    if (*(longlong *)((longlong)param_1 + lVar21 + 0x168) == 0) {
      bVar8 = false;
      bVar9 = true;
      lVar21 = FUN_180049870((longlong)(DAT_180084840 + 0x227),
                             *(int *)((longlong)param_1 + lVar14 + 0x34),
                             (undefined8 *)((longlong)param_1 + lVar21 + 0x18),
                             *(int *)(lVar14 + 0x60 + (longlong)param_1));
      if (lVar21 != 0) {
        piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar21 + 0x18) + 4) + 0x18 + lVar21);
        *piVar1 = *piVar1 + 1;
      }
      lVar14 = CONCAT71(uStackX_9,local_res8);
      lVar19 = lVar21;
    }
    else {
      lVar14 = *(longlong *)(lVar21 + 0x168 + (longlong)param_1);
      bVar8 = true;
      bVar9 = false;
      lVar14 = *(longlong *)((longlong)*(int *)(*(longlong *)(lVar14 + 0x18) + 8) + 0xe8 + lVar14);
      if (lVar14 != 0) {
        piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar14 + 0x18) + 4) + 0x18 + lVar14);
        *piVar1 = *piVar1 + 1;
      }
      lVar21 = CONCAT71(uStackX_9,local_res8);
      lVar19 = lVar14;
    }
    iVar10 = *(int *)(param_1[1] + 8);
    lVar5 = *(longlong *)((longlong)iVar10 + 0xd8 + (longlong)param_1);
    if (lVar19 != lVar5) {
      if (lVar5 != 0) {
        piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar5 + 0x18) + 4) + 0x18 + lVar5);
        *piVar1 = *piVar1 + -1;
        if (*piVar1 == 0) {
          puVar23 = (undefined8 *)
                    ((longlong)*(int *)(*(longlong *)(lVar5 + 0x18) + 8) + 0x18 + lVar5);
          (**(code **)*puVar23)(puVar23,1);
        }
      }
      *(longlong *)((longlong)iVar10 + 0xd8 + (longlong)param_1) = lVar19;
      if (lVar19 != 0) {
        piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar19 + 0x18) + 4) + 0x18 + lVar19);
        *piVar1 = *piVar1 + 1;
      }
    }
  }
  else {
    lVar14 = CONCAT71(uStackX_9,local_res8);
    lVar21 = CONCAT71(uStackX_9,local_res8);
  }
  if ((bVar9) && (lVar21 != 0)) {
    piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar21 + 0x18) + 4) + 0x18 + lVar21);
    *piVar1 = *piVar1 + -1;
    if (*piVar1 == 0) {
      puVar23 = (undefined8 *)((longlong)*(int *)(*(longlong *)(lVar21 + 0x18) + 8) + 0x18 + lVar21)
      ;
      (**(code **)*puVar23)(puVar23,1);
    }
  }
  if ((bVar8) && (lVar14 != 0)) {
    piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar14 + 0x18) + 4) + lVar14 + 0x18);
    *piVar1 = *piVar1 + -1;
    if (*piVar1 == 0) {
      if (lVar14 + 0x18 == 0) {
        lVar14 = 0;
      }
      if (lVar14 != 0) {
        puVar23 = (undefined8 *)
                  ((longlong)*(int *)(*(longlong *)(lVar14 + 0x18) + 8) + 0x18 + lVar14);
        (**(code **)*puVar23)(puVar23,1);
      }
    }
  }
  bVar9 = false;
  cVar7 = (char)param_1[0x16];
  if (cVar7 == '\x05') {
    bVar9 = FUN_18002ed40((char *)param_1);
    return CONCAT71(extraout_var_02,bVar9);
  }
  if (cVar7 == '\x06') {
    bVar9 = FUN_18002ebe0((longlong)param_1);
    return CONCAT71(extraout_var_01,bVar9);
  }
  if (cVar7 == '\a') {
    lVar14 = *(longlong *)((longlong)*(int *)(param_1[1] + 0xc) + 0x168 + (longlong)param_1);
    if (lVar14 != 0) {
      *(undefined1 *)(lVar14 + 0x30) = 1;
    }
    puVar23 = malloc(0x2c8);
    if ((puVar23 != (undefined8 *)0x0) &&
       (puVar18 = FUN_180010290(puVar23,(longlong)param_1,0,1), puVar18 != (undefined8 *)0x0)) {
      *(undefined1 *)(puVar18 + 6) = 1;
    }
    return CONCAT71((int7)((ulonglong)puVar18 >> 8),puVar18 != (undefined8 *)0x0);
  }
  lVar14 = (longlong)*(int *)(param_1[1] + 8);
  if ((*(char *)(lVar14 + 0x51 + (longlong)param_1) == '\0') &&
     ((cVar7 == '\x01' || ((cVar7 == '\x02' && ((char)param_1[0x24] == '\0')))))) {
    lVar14 = FUN_1800496d0((longlong)(DAT_180084840 + 0x227),
                           *(int *)(lVar14 + 0x34 + (longlong)param_1),
                           (undefined8 *)
                           ((longlong)*(int *)(param_1[1] + 0xc) + 0x18 + (longlong)param_1),
                           *(int *)(lVar14 + 0x60 + (longlong)param_1));
    if ((lVar14 == 0) || (*(char *)(lVar14 + 0x30) == '\0')) {
      if ((int)param_1[6] == 3) {
        iVar10 = _strnicmp((char *)param_1[5],"MP4",3);
        if (iVar10 == 0) {
          if ((char)param_1[0x16] == '\x01') {
            return CONCAT71((int7)(CONCAT44(extraout_var_03,iVar10) >> 8),6);
          }
          goto LAB_18002b9b3;
        }
      }
      goto LAB_18002bbc1;
    }
LAB_18002b9b3:
    uVar15 = FUN_18000f0d0((ulonglong *)(param_1 + 5),DAT_180084840 + 0x23d);
    if ((char)uVar15 == '\0') {
      plVar13 = DAT_180084840;
      if (*(char *)((longlong)DAT_180084840 + 0x11ab) == '\0') goto LAB_18002bbc1;
    }
    else {
      plVar13 = (longlong *)FUN_18000f0d0((ulonglong *)(param_1 + 0x20),DAT_180084840 + 0x24c);
      if ((char)plVar13 == '\0') {
        plVar13 = (longlong *)param_1[1];
        lVar14 = *(longlong *)((longlong)(int)plVar13[1] + 0xd8 + (longlong)param_1);
        _Memory = local_78;
        if (lVar14 == 0) {
LAB_18002bb4b:
          bVar8 = false;
        }
        else {
          bVar9 = true;
          lVar14 = *(int *)(*(longlong *)(lVar14 + 0x18) + 8) + lVar14;
          puVar16 = (ulonglong *)FUN_18000c540(local_res20,(longlong *)(lVar14 + 0x80),'\0');
          uVar6 = *(undefined1 *)(lVar14 + 0x90);
          local_res10 = *puVar16;
          local_res18 = *(longlong *)(lVar14 + 0x80);
          uVar15 = local_res10 >> 0x20;
          iVar10 = (int)(local_res10 >> 0x20);
          if (iVar10 < 1) {
LAB_18002bb06:
            _Memory = (byte *)&DAT_1800847c4;
            local_70 = 0;
LAB_18002bb1c:
            local_68 = CONCAT11(1,uVar6);
            local_78 = _Memory;
          }
          else {
            uVar20 = iVar10 + 0x10;
            _Dst = malloc((ulonglong)uVar20);
            if (_Dst == (byte *)0x0) goto LAB_18002bb06;
            _Dst[uVar15] = 0;
            memcpy(_Dst,(void *)((local_res10 & 0xffffffff) + local_res18),uVar15);
            local_68 = CONCAT11(1,uVar6);
            if (uVar20 != 0) {
              local_70 = CONCAT44(uVar20,iVar10);
              _Memory = _Dst;
              goto LAB_18002bb1c;
            }
            local_70 = 0;
            _Memory = (byte *)&DAT_1800847c4;
            local_78 = (byte *)&DAT_1800847c4;
            if (_Dst != (byte *)&DAT_1800847c4) {
              free(_Dst);
            }
          }
          plVar13 = (longlong *)FUN_18000f0d0((ulonglong *)&local_78,DAT_180084840 + 0x24c);
          if ((char)plVar13 == '\0') goto LAB_18002bb4b;
          bVar8 = true;
        }
        if ((bVar9) && (_Memory != (byte *)&DAT_1800847c4)) {
          free(_Memory);
          plVar13 = extraout_RAX;
        }
        if (!bVar8) {
          *(undefined1 *)(param_1 + 0x16) = 4;
          *(undefined1 *)((longlong)param_1 + 0xc1) = 1;
          puVar17 = (uint *)((longlong)*(int *)(param_1[1] + 8) + 0xd4 + (longlong)param_1);
          *puVar17 = *puVar17 & 0xffffffe7;
          puVar17 = (uint *)((longlong)*(int *)(param_1[1] + 8) + 0xd4 + (longlong)param_1);
          *puVar17 = *puVar17 | 0x104;
          goto LAB_18002bbc1;
        }
      }
    }
LAB_18002c1f1:
    uVar15 = CONCAT71((int7)((ulonglong)plVar13 >> 8),1);
  }
  else {
LAB_18002bbc1:
    bVar9 = false;
    lVar14 = param_1[0x21];
    iVar10 = (int)lVar14 + -0xb;
    if (((iVar10 < 0) ||
        (iVar12 = _strnicmp((char *)((longlong)iVar10 + param_1[0x20]),"youtube.com",0xb),
        iVar12 != 0)) ||
       ((iVar10 != 0 && (*(char *)((ulonglong)((int)lVar14 - 0xc) + param_1[0x20]) != '.')))) {
      lVar14 = param_1[0x21];
      iVar10 = (int)lVar14 + -0xf;
      if ((((-1 < iVar10) &&
           (iVar12 = _strnicmp((char *)((longlong)iVar10 + param_1[0x20]),"googlevideo.com",0xf),
           iVar12 == 0)) &&
          ((iVar10 == 0 || (*(char *)((ulonglong)((int)lVar14 - 0x10) + param_1[0x20]) == '.')))) ||
         (((((int)param_1[0x21] == 0x10 &&
            (iVar10 = _strnicmp((char *)param_1[0x20],"drive.google.com",0x10), iVar10 == 0)) ||
           (((int)param_1[0x21] == 0xf &&
            (iVar10 = _strnicmp((char *)param_1[0x20],"docs.google.com",0xf), iVar10 == 0)))) ||
          (((int)param_1[0x21] == 0x16 &&
           (iVar10 = _strnicmp((char *)param_1[0x20],"youtube.googleapis.com",0x16), iVar10 == 0))))
         )) goto LAB_18002bcdf;
      lVar14 = param_1[0x21];
      iVar10 = (int)lVar14 + -0xc;
      if ((iVar10 < 0) ||
         ((iVar12 = _strnicmp((char *)((longlong)iVar10 + param_1[0x20]),"facebook.com",0xc),
          iVar12 != 0 ||
          ((iVar10 != 0 && (*(char *)((ulonglong)((int)lVar14 - 0xd) + param_1[0x20]) != '.')))))) {
        lVar14 = param_1[0x21];
        iVar10 = (int)lVar14 + -0xd;
        if (((-1 < iVar10) &&
            ((iVar12 = _strnicmp((char *)((longlong)iVar10 + param_1[0x20]),"workplace.com",0xd),
             iVar12 == 0 &&
             ((iVar10 == 0 || (*(char *)((ulonglong)((int)lVar14 - 0xe) + param_1[0x20]) == '.')))))
            ) || ((iVar10 = (int)param_1[0x21] + -10, -1 < iVar10 &&
                  (iVar10 = _strnicmp((char *)((longlong)iVar10 + param_1[0x20]),".fbcdn.net",10),
                  iVar10 == 0)))) goto LAB_18002bdc2;
        lVar14 = param_1[0x21];
        iVar10 = (int)lVar14 + -0xd;
        if ((((-1 < iVar10) &&
             (iVar12 = _strnicmp((char *)((longlong)iVar10 + param_1[0x20]),"instagram.com",0xd),
             iVar12 == 0)) &&
            ((iVar10 == 0 || (*(char *)((ulonglong)((int)lVar14 - 0xe) + param_1[0x20]) == '.'))))
           || ((iVar10 = (int)param_1[0x21] + -0x11, -1 < iVar10 &&
               (iVar10 = _strnicmp((char *)((longlong)iVar10 + param_1[0x20]),".cdninstagram.com",
                                   0x11), iVar10 == 0)))) {
          uVar15 = FUN_180031aa0((longlong)param_1);
          cVar7 = (char)uVar15;
          goto joined_r0x00018002bf2c;
        }
        lVar14 = param_1[0x21];
        iVar10 = (int)lVar14 + -0xc;
        if ((((-1 < iVar10) &&
             (iVar12 = _strnicmp((char *)((longlong)iVar10 + param_1[0x20]),"vimeocdn.com",0xc),
             iVar12 == 0)) &&
            ((iVar10 == 0 || (*(char *)((ulonglong)((int)lVar14 - 0xd) + param_1[0x20]) == '.'))))
           || (((iVar10 = (int)param_1[0x21] + -0x14, -1 < iVar10 &&
                (iVar10 = _strnicmp((char *)((longlong)iVar10 + param_1[0x20]),
                                    "-vimeo.akamaized.net",0x14), iVar10 == 0)) ||
               ((iVar10 = (int)param_1[0x21] + -0x17, -1 < iVar10 &&
                (iVar10 = _strnicmp((char *)((longlong)iVar10 + param_1[0x20]),
                                    "-adaptive.akamaized.net",0x17), iVar10 == 0)))))) {
          uVar15 = FUN_180048b80((longlong)param_1);
          cVar7 = (char)uVar15;
          goto joined_r0x00018002bf2c;
        }
        lVar14 = param_1[0x21];
        iVar10 = (int)lVar14 + -5;
        if (((-1 < iVar10) &&
            (iVar12 = _strnicmp((char *)((longlong)iVar10 + param_1[0x20]),"ok.ru",5), iVar12 == 0))
           && ((iVar10 == 0 || (*(char *)((ulonglong)((int)lVar14 - 6) + param_1[0x20]) == '.')))) {
          cVar7 = FUN_1800101c0();
          uVar15 = CONCAT71(extraout_var,cVar7);
          goto joined_r0x00018002bf2c;
        }
        iVar10 = (int)param_1[0x21] + -0x15;
        if ((((-1 < iVar10) &&
             (iVar10 = _strnicmp((char *)((longlong)iVar10 + param_1[0x20]),"-hls-media.sndcdn.com",
                                 0x15), iVar10 == 0)) && ((int)param_1[6] == 3)) &&
           (iVar10 = _strnicmp((char *)param_1[5],"MP3",3), iVar10 == 0)) {
          puVar17 = FUN_18000c650((uint *)&local_res18,
                                  (longlong *)
                                  ((longlong)*(int *)(param_1[1] + 8) + 0x70 + (longlong)param_1));
          uVar20 = *puVar17;
          if ((-1 < (int)uVar20) &&
             (uVar20 + 7 <= *(uint *)((longlong)*(int *)(param_1[1] + 8) + 0x78 + (longlong)param_1)
             )) {
            iVar10 = strncmp((char *)((longlong)(int)uVar20 +
                                     *(longlong *)
                                      ((longlong)*(int *)(param_1[1] + 8) + 0x70 + (longlong)param_1
                                      )),"/media/",7);
            plVar13 = (longlong *)CONCAT44(extraout_var_04,iVar10);
            if (iVar10 == 0) goto LAB_18002c1f1;
          }
        }
        lVar14 = param_1[0x21];
        iVar10 = (int)lVar14 + -10;
        if (((iVar10 < 0) ||
            (iVar12 = _strnicmp((char *)((longlong)iVar10 + param_1[0x20]),"vkuser.net",10),
            iVar12 != 0)) ||
           ((iVar10 != 0 && (*(char *)((ulonglong)((int)lVar14 - 0xb) + param_1[0x20]) != '.')))) {
          lVar14 = param_1[0x21];
          iVar10 = (int)lVar14 + -8;
          if (((-1 < iVar10) &&
              (iVar12 = _strnicmp((char *)((longlong)iVar10 + param_1[0x20]),"mycdn.me",8),
              iVar12 == 0)) &&
             ((iVar10 == 0 || (*(char *)((ulonglong)((int)lVar14 - 9) + param_1[0x20]) == '.'))))
          goto LAB_18002c0ef;
        }
        else {
LAB_18002c0ef:
          local_78 = (byte *)&DAT_1800847c4;
          local_70 = 0;
          local_68 = 0;
          FUN_18000ce10(&local_78,
                        (longlong *)((longlong)*(int *)(param_1[1] + 8) + 0x70 + (longlong)param_1),
                        "bytes");
          if (((((uint)local_70 != 0) &&
               (uVar20 = FUN_18000f650(local_78,(int *)&local_res10,(uint)local_70,10), uVar20 != 0)
               ) && (uVar20 < (uint)local_70)) &&
             (*(byte *)((longlong)(ulonglong)uVar20 + (longlong)local_78) == 0x2d)) {
            if (0x100 < (uint)local_res10) {
              plVar13 = (longlong *)(ulonglong)uVar20;
              if (local_78 != (byte *)&DAT_1800847c4) {
                free(local_78);
                return CONCAT71((int7)((ulonglong)extraout_RAX_00 >> 8),1);
              }
              goto LAB_18002c1f1;
            }
            param_1[0xe] = 0;
          }
          if (local_78 != (byte *)&DAT_1800847c4) {
            free(local_78);
          }
        }
      }
      else {
LAB_18002bdc2:
        uVar15 = FUN_180022f70((longlong)param_1);
        cVar7 = (char)uVar15;
joined_r0x00018002bf2c:
        if (cVar7 != '\x06') {
          return uVar15;
        }
      }
    }
    else {
LAB_18002bcdf:
      FUN_18004c250((longlong)param_1);
    }
    lVar14 = *(longlong *)((longlong)*(int *)(param_1[1] + 8) + 0xe0 + (longlong)param_1);
    if ((lVar14 != 0) && (uVar15 = FUN_1800280a0(lVar14,(longlong)param_1), (char)uVar15 != '\x06'))
    {
      return uVar15;
    }
    lVar14 = *(longlong *)((longlong)*(int *)(param_1[1] + 8) + 0xd8 + (longlong)param_1);
    if (((lVar14 != 0) &&
        (lVar14 != *(longlong *)((longlong)*(int *)(param_1[1] + 8) + 0xe0 + (longlong)param_1))) &&
       (uVar15 = FUN_1800280a0(lVar14,(longlong)param_1), (char)uVar15 != '\x06')) {
      return uVar15;
    }
    if (*(char *)((longlong)param_1 + 0xc1) == '\0') {
      if (((*(uint *)((longlong)param_1 + 0xb4) & 0x10000) != 0) ||
         ((((local_res8 == '\0' &&
            ((*(byte *)((longlong)*(int *)(param_1[1] + 8) + 0x50 + (longlong)param_1) & 1) != 0))
           && (lVar14 = (longlong)*(int *)(param_1[1] + 0xc),
              *(int *)(lVar14 + 0xe0 + (longlong)param_1) == 0x18)) &&
          (iVar10 = _strnicmp(*(char **)(lVar14 + 0xd8 + (longlong)param_1),
                              "application/octet-stream",0x18), iVar10 == 0)))) {
        puVar17 = (uint *)((longlong)*(int *)(param_1[1] + 8) + 0xd4 + (longlong)param_1);
        *puVar17 = *puVar17 & 0xffffffeb;
        puVar17 = (uint *)((longlong)*(int *)(param_1[1] + 8) + 0xd4 + (longlong)param_1);
        *puVar17 = *puVar17 | 8;
      }
    }
    else {
      bVar8 = FUN_18001a300((longlong)DAT_180084840,(longlong)param_1);
      plVar13 = (longlong *)CONCAT71(extraout_var_00,bVar8);
      if (!bVar8) goto LAB_18002c1f1;
      if ((*(int *)((longlong)*(int *)(param_1[1] + 8) + 0xc0 + (longlong)param_1) == 0) &&
         ((int)param_1[3] == 0)) {
        bVar9 = true;
        plVar13 = FUN_18000c730(local_60,(int *)((longlong)param_1 +
                                                (longlong)*(int *)(param_1[1] + 8) + 0x70));
        if ((undefined2 *)param_1[2] != &DAT_1800847c4) {
          free((undefined2 *)param_1[2]);
        }
        *(char *)(param_1 + 4) = (char)plVar13[2];
        iVar10 = *(int *)((longlong)plVar13 + 0xc);
        *(int *)((longlong)param_1 + 0x1c) = iVar10;
        if (iVar10 == 0) {
          param_1[2] = (longlong)&DAT_1800847c4;
          param_1[3] = 0;
        }
        else {
          param_1[2] = *plVar13;
          *(int *)(param_1 + 3) = (int)plVar13[1];
          *plVar13 = (longlong)&DAT_1800847c4;
          plVar13[1] = 0;
        }
      }
      if ((bVar9) && (local_60[0] != &DAT_1800847c4)) {
        free(local_60[0]);
      }
    }
    if (((int)param_1[3] != 0) && (FUN_18000ef90(param_1 + 2), (int)param_1[6] == 0)) {
      puVar16 = (ulonglong *)FUN_18000c1c0((int *)&local_res8,param_1 + 2,-1);
      lVar14 = param_1[2];
      uVar15 = *puVar16;
      *(char *)(param_1 + 7) = (char)param_1[4];
      iVar10 = (int)(uVar15 >> 0x20);
      if ((0 < iVar10) &&
         ((iVar10 + 1U <= *(uint *)((longlong)param_1 + 0x34) ||
          (uVar20 = FUN_180005e30(param_1 + 5,iVar10 + 1U), uVar20 != 0)))) {
        pvVar2 = (void *)param_1[5];
        *(int *)(param_1 + 6) = iVar10;
        *(undefined1 *)((uVar15 >> 0x20) + (longlong)pvVar2) = 0;
        memcpy(pvVar2,(void *)(lVar14 + (uVar15 & 0xffffffff)),uVar15 >> 0x20);
        uVar15 = FUN_18001bb10(DAT_180084840,param_1);
        return uVar15;
      }
      *(undefined4 *)(param_1 + 6) = 0;
      *(undefined1 *)param_1[5] = 0;
    }
    uVar15 = FUN_18001bb10(DAT_180084840,param_1);
  }
  return uVar15;
}


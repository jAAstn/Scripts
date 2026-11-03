// rea decompile_all
// name: FUN_18002bbe0
// address: 0x18002bbe0
// body: available
// range: 0x18002bbe0-0x18002d010 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_18002bbe0(longlong *param_1)

{
  int *piVar1;
  byte bVar2;
  void *pvVar3;
  void *pvVar4;
  undefined8 *puVar5;
  longlong lVar6;
  undefined1 uVar7;
  char cVar8;
  bool bVar9;
  bool bVar10;
  int iVar11;
  uint uVar12;
  int iVar13;
  uint uVar14;
  longlong *plVar15;
  longlong lVar16;
  ulonglong uVar17;
  ulonglong *puVar18;
  byte *_Dst;
  undefined4 extraout_var_03;
  ulonglong extraout_RAX;
  undefined7 extraout_var;
  uint *puVar19;
  undefined4 extraout_var_04;
  undefined8 extraout_RAX_00;
  undefined7 extraout_var_00;
  undefined8 *puVar20;
  undefined7 extraout_var_01;
  undefined7 extraout_var_02;
  longlong lVar21;
  longlong lVar22;
  undefined8 *puVar23;
  char local_res8;
  undefined7 uStackX_9;
  uint local_res10 [2];
  uint local_res18 [2];
  undefined8 *local_88;
  undefined8 *local_80;
  longlong local_78;
  byte *local_70;
  undefined8 local_68;
  undefined2 local_60;
  undefined8 *local_58 [4];
  
  puVar20 = (undefined8 *)0x0;
  local_res10[0] = 0;
  uVar14 = *(uint *)(param_1 + 0x29);
  if (((uVar14 < 10) || (iVar11 = _strnicmp((char *)param_1[0x28],"attachment/\b",10), iVar11 != 0))
     || ((uVar14 != 10 && (*(char *)(param_1[0x28] + 10) != '/')))) {
    uVar7 = 0;
  }
  else {
    uVar7 = 1;
  }
  *(undefined1 *)(param_1 + 0x24) = uVar7;
  if (((int)param_1[3] == 0) ||
     (puVar23 = puVar20, (*(uint *)((longlong)param_1 + 0xb4) & 0x2080) == 0)) {
    plVar15 = FUN_18000d840((longlong *)&local_88,param_1 + 0x28,"filename",
                            *(byte **)((longlong)*(int *)(param_1[1] + 0xc) + 0x108 +
                                      (longlong)param_1),'\x01');
    if ((undefined8 *)param_1[2] != &DAT_180089844) {
      free((undefined8 *)param_1[2]);
    }
    *(char *)(param_1 + 4) = (char)plVar15[2];
    iVar11 = *(int *)((longlong)plVar15 + 0xc);
    *(int *)((longlong)param_1 + 0x1c) = iVar11;
    if (iVar11 == 0) {
      param_1[2] = (longlong)&DAT_180089844;
      param_1[3] = 0;
    }
    else {
      param_1[2] = *plVar15;
      *(int *)(param_1 + 3) = (int)plVar15[1];
      *plVar15 = (longlong)&DAT_180089844;
      plVar15[1] = 0;
    }
    puVar23 = (undefined8 *)0x1;
    if ((int)param_1[3] != 0) goto LAB_18002bd73;
    plVar15 = FUN_18000d840((longlong *)&local_70,
                            (undefined8 *)
                            ((longlong)param_1 + (longlong)*(int *)(param_1[1] + 0xc) + 0xd8),"name"
                            ,*(byte **)((longlong)*(int *)(param_1[1] + 0xc) + 0x108 +
                                       (longlong)param_1),'\x01');
    if ((undefined8 *)param_1[2] != &DAT_180089844) {
      free((undefined8 *)param_1[2]);
    }
    *(char *)(param_1 + 4) = (char)plVar15[2];
    iVar11 = *(int *)((longlong)plVar15 + 0xc);
    *(int *)((longlong)param_1 + 0x1c) = iVar11;
    if (iVar11 == 0) {
      param_1[2] = (longlong)&DAT_180089844;
      param_1[3] = 0;
    }
    else {
      param_1[2] = *plVar15;
      *(int *)(param_1 + 3) = (int)plVar15[1];
      *plVar15 = (longlong)&DAT_180089844;
      plVar15[1] = 0;
    }
    puVar23 = (undefined8 *)0x3;
    uVar14 = 3;
    if ((int)param_1[3] != 0) goto LAB_18002bd73;
    local_res8 = '\0';
LAB_18002bd7d:
    puVar23 = (undefined8 *)(ulonglong)(uVar14 & 0xfffffffd);
    if (local_70 != (byte *)&DAT_180089844) {
      free(local_70);
    }
  }
  else {
LAB_18002bd73:
    uVar14 = (uint)puVar23;
    local_res8 = '\x01';
    if (((ulonglong)puVar23 & 2) != 0) goto LAB_18002bd7d;
  }
  if ((((ulonglong)puVar23 & 1) != 0) && (local_88 != &DAT_180089844)) {
    free(local_88);
  }
  bVar9 = false;
  bVar10 = false;
  piVar1 = (int *)(param_1[1] + 8);
  lVar16 = *(longlong *)((longlong)*(int *)(param_1[1] + 0xc) + 0x188 + (longlong)param_1);
  if (lVar16 == 0) {
    plVar15 = (longlong *)((longlong)*piVar1 + 0x70 + (longlong)param_1);
  }
  else {
    plVar15 = (longlong *)(lVar16 + 0x80 + (longlong)*(int *)(*(longlong *)(lVar16 + 0x18) + 8));
  }
  lVar16 = (longlong)*piVar1;
  lVar16 = FUN_18004ba40(DAT_1800898c0 + 0x1130,*(int *)(lVar16 + 0x34 + (longlong)param_1),plVar15,
                         *(int *)(lVar16 + 0x60 + (longlong)param_1),0xf);
  *(longlong *)((longlong)*(int *)(param_1[1] + 8) + 0xe8 + (longlong)param_1) = lVar16;
  lVar22 = (longlong)*(int *)(param_1[1] + 8);
  lVar16 = *(longlong *)(lVar22 + 0xe8 + (longlong)param_1);
  if (lVar16 != 0) {
    lVar16 = *(longlong *)(lVar16 + 0x28);
    lVar21 = *(longlong *)(lVar22 + 0xe0 + (longlong)param_1);
    if (lVar16 != lVar21) {
      if (lVar21 != 0) {
        piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar21 + 0x18) + 4) + 0x18 + lVar21);
        *piVar1 = *piVar1 + -1;
        if (*piVar1 == 0) {
          puVar23 = (undefined8 *)
                    ((longlong)*(int *)(*(longlong *)(lVar21 + 0x18) + 8) + 0x18 + lVar21);
          (**(code **)*puVar23)(puVar23,1);
        }
      }
      *(longlong *)(lVar22 + 0xe0 + (longlong)param_1) = lVar16;
      if (lVar16 != 0) {
        piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar16 + 0x18) + 4) + 0x18 + lVar16);
        *piVar1 = *piVar1 + 1;
      }
    }
    lVar22 = (longlong)*(int *)(param_1[1] + 8);
    lVar16 = *(longlong *)(*(longlong *)(lVar22 + 0xe8 + (longlong)param_1) + 0x28);
    if (*(char *)(lVar16 + 0x2d) == '\0') {
      lVar16 = *(longlong *)((longlong)*(int *)(*(longlong *)(lVar16 + 0x18) + 8) + 0xe8 + lVar16);
    }
    lVar21 = *(longlong *)(lVar22 + 0xd8 + (longlong)param_1);
    if (lVar16 != lVar21) {
      if (lVar21 != 0) {
        piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar21 + 0x18) + 4) + 0x18 + lVar21);
        *piVar1 = *piVar1 + -1;
        if (*piVar1 == 0) {
          puVar23 = (undefined8 *)
                    ((longlong)*(int *)(*(longlong *)(lVar21 + 0x18) + 8) + 0x18 + lVar21);
          (**(code **)*puVar23)(puVar23,1);
        }
      }
      *(longlong *)(lVar22 + 0xd8 + (longlong)param_1) = lVar16;
      if (lVar16 != 0) {
        piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar16 + 0x18) + 4) + 0x18 + lVar16);
        *piVar1 = *piVar1 + 1;
      }
    }
    lVar16 = *(longlong *)((longlong)*(int *)(param_1[1] + 8) + 0xe8 + (longlong)param_1);
    uVar14 = *(uint *)(lVar16 + 0xc0);
    pvVar3 = *(void **)(lVar16 + 0xb8);
    if ((int)uVar14 < 1) {
LAB_18002bf63:
      *(undefined4 *)(param_1 + 9) = 0;
      *(undefined2 *)param_1[8] = 0;
    }
    else {
      uVar12 = uVar14 * 2 + 2;
      if ((*(uint *)((longlong)param_1 + 0x4c) < uVar12) &&
         (uVar12 = FUN_180007a20(param_1 + 8,uVar12), uVar12 == 0)) goto LAB_18002bf63;
      pvVar4 = (void *)param_1[8];
      *(uint *)(param_1 + 9) = uVar14;
      *(undefined2 *)((longlong)pvVar4 + (ulonglong)uVar14 * 2) = 0;
      memcpy(pvVar4,pvVar3,(ulonglong)(uVar14 * 2));
    }
    lVar16 = *(longlong *)((longlong)*(int *)(param_1[1] + 8) + 0xe8 + (longlong)param_1);
    uVar14 = *(uint *)(lVar16 + 0x90);
    pvVar3 = *(void **)(lVar16 + 0x88);
    *(undefined1 *)(param_1 + 0xd) = *(undefined1 *)(lVar16 + 0x98);
    if (((int)uVar14 < 1) ||
       ((*(uint *)((longlong)param_1 + 100) < uVar14 + 1 &&
        (uVar12 = FUN_180006060(param_1 + 0xb,uVar14 + 1), uVar12 == 0)))) {
      *(undefined4 *)(param_1 + 0xc) = 0;
      *(undefined1 *)param_1[0xb] = 0;
    }
    else {
      pvVar4 = (void *)param_1[0xb];
      *(uint *)(param_1 + 0xc) = uVar14;
      *(undefined1 *)((ulonglong)uVar14 + (longlong)pvVar4) = 0;
      memcpy(pvVar4,pvVar3,(ulonglong)uVar14);
    }
    lVar16 = (longlong)*(int *)(param_1[1] + 8);
    puVar23 = *(undefined8 **)(lVar16 + 0xf0 + (longlong)param_1);
    puVar5 = *(undefined8 **)(*(longlong *)(lVar16 + 0xe8 + (longlong)param_1) + 0xe8);
    if (puVar5 != puVar23) {
      if (puVar23 != (undefined8 *)0x0) {
        piVar1 = (int *)((longlong)*(int *)(puVar23[1] + 4) + 8 + (longlong)puVar23);
        *piVar1 = *piVar1 + -1;
        if (*piVar1 == 0) {
          (**(code **)*puVar23)(puVar23,1);
        }
      }
      *(undefined8 **)(lVar16 + 0xf0 + (longlong)param_1) = puVar5;
      if (puVar5 != (undefined8 *)0x0) {
        piVar1 = (int *)((longlong)*(int *)(puVar5[1] + 4) + 8 + (longlong)puVar5);
        *piVar1 = *piVar1 + 1;
      }
    }
    lVar16 = param_1[1];
    *(byte *)((longlong)param_1 + 0xc3) =
         *(byte *)((longlong)param_1 + 0xc3) |
         *(short *)(*(longlong *)((longlong)*(int *)(lVar16 + 8) + 0xe8 + (longlong)param_1) + 0x40)
         != 0;
    *(byte *)((longlong)param_1 + 0x7c) =
         *(byte *)((longlong)param_1 + 0x7c) |
         *(byte *)(*(longlong *)((longlong)*(int *)(lVar16 + 8) + 0xe8 + (longlong)param_1) + 0x3c);
    if (((*(int *)(*(longlong *)((longlong)*(int *)(lVar16 + 8) + 0xe8 + (longlong)param_1) + 0xa8)
          != 0) && (local_res8 == '\0')) &&
       (((int)param_1[6] != 4 || (iVar11 = _strnicmp((char *)param_1[5],"M3U8",4), iVar11 != 0)))) {
      lVar16 = *(longlong *)((longlong)*(int *)(param_1[1] + 8) + 0xe8 + (longlong)param_1);
      uVar14 = *(uint *)(lVar16 + 0xa8);
      pvVar3 = *(void **)(lVar16 + 0xa0);
      *(undefined1 *)(param_1 + 7) = *(undefined1 *)(lVar16 + 0xb0);
      if (((int)uVar14 < 1) ||
         ((*(uint *)((longlong)param_1 + 0x34) < uVar14 + 1 &&
          (uVar12 = FUN_180006060(param_1 + 5,uVar14 + 1), uVar12 == 0)))) {
        *(undefined4 *)(param_1 + 6) = 0;
        *(undefined1 *)param_1[5] = 0;
      }
      else {
        pvVar4 = (void *)param_1[5];
        *(uint *)(param_1 + 6) = uVar14;
        *(undefined1 *)((ulonglong)uVar14 + (longlong)pvVar4) = 0;
        memcpy(pvVar4,pvVar3,(ulonglong)uVar14);
      }
    }
    lVar22 = (longlong)*(int *)(param_1[1] + 8);
    lVar16 = *(longlong *)(lVar22 + 0xe8 + (longlong)param_1);
    if (*(int *)(lVar16 + 0xd8) == 0) {
      lVar16 = *(longlong *)(lVar22 + 0xe0 + (longlong)param_1);
      lVar21 = (longlong)*(int *)(*(longlong *)(lVar16 + 0x18) + 8);
      puVar23 = (undefined8 *)(lVar16 + 200 + lVar21);
      bVar2 = *(byte *)(lVar21 + 0xe0 + lVar16);
    }
    else {
      bVar2 = *(byte *)(lVar16 + 0x51);
      puVar23 = (undefined8 *)(lVar16 + 0xd0);
    }
    FUN_180026a40((longlong)param_1 + lVar22 + 8,puVar23,bVar2);
  }
  lVar16 = (longlong)*(int *)(param_1[1] + 8);
  if (*(longlong *)(lVar16 + 0xe0 + (longlong)param_1) == 0) {
    lVar22 = FUN_18004b1b0(DAT_1800898c0 + 0x1130,*(int *)(lVar16 + 0x34 + (longlong)param_1),
                           (undefined8 *)
                           ((longlong)*(int *)(param_1[1] + 0xc) + 0x18 + (longlong)param_1),
                           *(int *)(lVar16 + 0x60 + (longlong)param_1));
    iVar11 = *(int *)(param_1[1] + 8);
    lVar16 = *(longlong *)((longlong)iVar11 + 0xe0 + (longlong)param_1);
    if (lVar22 != lVar16) {
      if (lVar16 != 0) {
        piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar16 + 0x18) + 4) + 0x18 + lVar16);
        *piVar1 = *piVar1 + -1;
        if (*piVar1 == 0) {
          puVar23 = (undefined8 *)
                    ((longlong)*(int *)(*(longlong *)(lVar16 + 0x18) + 8) + 0x18 + lVar16);
          (**(code **)*puVar23)(puVar23,1);
        }
      }
      *(longlong *)((longlong)iVar11 + 0xe0 + (longlong)param_1) = lVar22;
      if (lVar22 != 0) {
        piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar22 + 0x18) + 4) + 0x18 + lVar22);
        *piVar1 = *piVar1 + 1;
      }
    }
  }
  lVar16 = (longlong)*(int *)(param_1[1] + 8);
  if (*(longlong *)((longlong)param_1 + lVar16 + 0xd8) == 0) {
    lVar22 = (longlong)*(int *)(param_1[1] + 0xc);
    if (*(longlong *)((longlong)param_1 + lVar22 + 0x188) == 0) {
      bVar9 = false;
      bVar10 = true;
      lVar22 = FUN_18004b350(DAT_1800898c0 + 0x1130,*(int *)((longlong)param_1 + lVar16 + 0x34),
                             (undefined8 *)((longlong)param_1 + lVar22 + 0x18),
                             *(int *)((longlong)param_1 + lVar16 + 0x60));
      if (lVar22 != 0) {
        piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar22 + 0x18) + 4) + 0x18 + lVar22);
        *piVar1 = *piVar1 + 1;
      }
      lVar16 = CONCAT71(uStackX_9,local_res8);
      lVar21 = lVar22;
    }
    else {
      lVar16 = *(longlong *)(lVar22 + 0x188 + (longlong)param_1);
      bVar9 = true;
      bVar10 = false;
      lVar16 = *(longlong *)((longlong)*(int *)(*(longlong *)(lVar16 + 0x18) + 8) + 0xe8 + lVar16);
      if (lVar16 != 0) {
        piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar16 + 0x18) + 4) + 0x18 + lVar16);
        *piVar1 = *piVar1 + 1;
      }
      lVar22 = CONCAT71(uStackX_9,local_res8);
      lVar21 = lVar16;
    }
    iVar11 = *(int *)(param_1[1] + 8);
    lVar6 = *(longlong *)((longlong)iVar11 + 0xd8 + (longlong)param_1);
    if (lVar21 != lVar6) {
      if (lVar6 != 0) {
        piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar6 + 0x18) + 4) + 0x18 + lVar6);
        *piVar1 = *piVar1 + -1;
        if (*piVar1 == 0) {
          puVar23 = (undefined8 *)
                    ((longlong)*(int *)(*(longlong *)(lVar6 + 0x18) + 8) + 0x18 + lVar6);
          (**(code **)*puVar23)(puVar23,1);
        }
      }
      *(longlong *)((longlong)iVar11 + 0xd8 + (longlong)param_1) = lVar21;
      if (lVar21 != 0) {
        piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar21 + 0x18) + 4) + 0x18 + lVar21);
        *piVar1 = *piVar1 + 1;
      }
    }
  }
  else {
    lVar16 = CONCAT71(uStackX_9,local_res8);
    lVar22 = CONCAT71(uStackX_9,local_res8);
  }
  if ((bVar10) && (lVar22 != 0)) {
    piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar22 + 0x18) + 4) + 0x18 + lVar22);
    *piVar1 = *piVar1 + -1;
    if (*piVar1 == 0) {
      puVar23 = (undefined8 *)((longlong)*(int *)(*(longlong *)(lVar22 + 0x18) + 8) + 0x18 + lVar22)
      ;
      (**(code **)*puVar23)(puVar23,1);
    }
  }
  if ((bVar9) && (lVar16 != 0)) {
    piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar16 + 0x18) + 4) + lVar16 + 0x18);
    *piVar1 = *piVar1 + -1;
    if (*piVar1 == 0) {
      if (lVar16 + 0x18 == 0) {
        lVar16 = 0;
      }
      if (lVar16 != 0) {
        puVar23 = (undefined8 *)
                  ((longlong)*(int *)(*(longlong *)(lVar16 + 0x18) + 8) + 0x18 + lVar16);
        (**(code **)*puVar23)(puVar23,1);
      }
    }
  }
  bVar10 = false;
  lVar16 = (longlong)*(int *)(param_1[1] + 0xc);
  if (((*(longlong *)(lVar16 + 0x170 + (longlong)param_1) != 0) &&
      (*(int *)(lVar16 + 200 + (longlong)param_1) != 0)) &&
     ((*(int *)(lVar16 + 200 + (longlong)param_1) != 8 ||
      (iVar11 = _strnicmp(*(char **)(lVar16 + 0xc0 + (longlong)param_1),"identity",8), iVar11 != 0))
     )) {
    lVar16 = (longlong)*(int *)(param_1[1] + 0xc);
    local_88 = (undefined8 *)0x0;
    local_78 = 0;
    local_80 = (undefined8 *)0x0;
    uVar17 = *(longlong *)(lVar16 + 0x170 + (longlong)param_1) * 2;
    if (uVar17 != 0) {
      FUN_180003340(&local_88,uVar17);
    }
    plVar15 = FUN_18005e420();
    if (plVar15 != (longlong *)0x0) {
      (**(code **)(*plVar15 + 0x10))
                (plVar15,&local_88,*(undefined8 *)(lVar16 + 0x168 + (longlong)param_1),
                 *(undefined8 *)(lVar16 + 0x170 + (longlong)param_1));
      cVar8 = (**(code **)*plVar15)(plVar15);
      if (cVar8 == '\0') {
        local_80 = puVar20;
      }
      (**(code **)(*plVar15 + 0x18))(plVar15,1);
    }
    if (local_80 != (undefined8 *)0x0) {
      iVar11 = *(int *)(param_1[1] + 0xc);
      if (local_78 == 0) {
        *(undefined8 *)((longlong)param_1 + (longlong)iVar11 + 0x170) = 0;
      }
      else {
        pvVar3 = *(void **)((longlong)param_1 + (longlong)iVar11 + 0x168);
        if (pvVar3 != (void *)0x0) {
          free(pvVar3);
        }
        *(undefined8 **)((longlong)param_1 + (longlong)iVar11 + 0x168) = local_88;
        *(longlong *)((longlong)param_1 + (longlong)iVar11 + 0x178) = local_78;
        *(undefined8 **)((longlong)param_1 + (longlong)iVar11 + 0x170) = local_80;
        local_88 = (undefined8 *)0x0;
        local_78 = 0;
        local_80 = (undefined8 *)0x0;
      }
      FUN_180006ba0((longlong *)((longlong)param_1 + (longlong)*(int *)(param_1[1] + 0xc) + 0x150),
                    *(uint *)((longlong)*(int *)(param_1[1] + 0xc) + 0x180 + (longlong)param_1),0,
                    L"ⵘ",2,0);
    }
    if (local_88 != (undefined8 *)0x0) {
      free(local_88);
    }
  }
  cVar8 = (char)param_1[0x16];
  if (cVar8 == '\x05') {
    bVar10 = FUN_18002f9d0((char *)param_1);
    return CONCAT71(extraout_var_02,bVar10);
  }
  if (cVar8 == '\x06') {
    bVar10 = FUN_18002f870((longlong)param_1);
    return CONCAT71(extraout_var_01,bVar10);
  }
  if (cVar8 == '\a') {
    lVar16 = *(longlong *)((longlong)*(int *)(param_1[1] + 0xc) + 0x188 + (longlong)param_1);
    if (lVar16 != 0) {
      *(undefined1 *)(lVar16 + 0x30) = 1;
    }
    puVar23 = malloc(0x2e8);
    if ((puVar23 != (undefined8 *)0x0) &&
       (puVar20 = FUN_1800103a0(puVar23,(longlong)param_1,0,1), puVar20 != (undefined8 *)0x0)) {
      *(undefined1 *)(puVar20 + 6) = 1;
    }
    return CONCAT71((int7)((ulonglong)puVar20 >> 8),puVar20 != (undefined8 *)0x0);
  }
  lVar16 = (longlong)*(int *)(param_1[1] + 8);
  if ((*(char *)(lVar16 + 0x51 + (longlong)param_1) == '\0') &&
     ((cVar8 == '\x01' || ((cVar8 == '\x02' && ((char)param_1[0x24] == '\0')))))) {
    lVar16 = FUN_18004b1b0(DAT_1800898c0 + 0x1130,*(int *)(lVar16 + 0x34 + (longlong)param_1),
                           (undefined8 *)
                           ((longlong)*(int *)(param_1[1] + 0xc) + 0x18 + (longlong)param_1),
                           *(int *)(lVar16 + 0x60 + (longlong)param_1));
    if ((lVar16 == 0) || (*(char *)(lVar16 + 0x30) == '\0')) {
      if ((int)param_1[6] == 3) {
        iVar11 = _strnicmp((char *)param_1[5],"MP4",3);
        if (iVar11 == 0) {
          if ((char)param_1[0x16] == '\x01') {
            return CONCAT71((int7)(CONCAT44(extraout_var_03,iVar11) >> 8),6);
          }
          goto LAB_18002c593;
        }
      }
      goto LAB_18002c760;
    }
LAB_18002c593:
    uVar17 = FUN_18000f460((ulonglong *)(param_1 + 5),(longlong *)(DAT_1800898c0 + 0x11f8));
    if ((char)uVar17 == '\0') {
      uVar17 = DAT_1800898c0;
      if (*(char *)(DAT_1800898c0 + 0x11bf) == '\0') goto LAB_18002c760;
    }
    else {
      uVar17 = FUN_18000f460((ulonglong *)(param_1 + 0x20),(longlong *)(DAT_1800898c0 + 0x1270));
      if ((char)uVar17 == '\0') {
        uVar17 = param_1[1];
        lVar16 = *(longlong *)((longlong)*(int *)(uVar17 + 8) + 0xd8 + (longlong)param_1);
        _Dst = local_70;
        if (lVar16 == 0) {
LAB_18002c6ea:
          bVar9 = false;
        }
        else {
          bVar10 = true;
          lVar16 = *(int *)(*(longlong *)(lVar16 + 0x18) + 8) + lVar16;
          puVar18 = (ulonglong *)FUN_18000c650(local_res10,(longlong *)(lVar16 + 0x80),'\0');
          lVar22 = *(longlong *)(lVar16 + 0x80);
          uVar17 = *puVar18;
          local_60 = CONCAT11(1,*(undefined1 *)(lVar16 + 0x90));
          iVar11 = (int)(uVar17 >> 0x20);
          if (iVar11 < 1) {
LAB_18002c6ad:
            local_68 = 0;
            _Dst = (byte *)&DAT_180089844;
            local_70 = (byte *)&DAT_180089844;
          }
          else {
            local_68._4_4_ = iVar11 + 0x10U;
            _Dst = malloc((ulonglong)(iVar11 + 0x10U));
            if (_Dst == (byte *)0x0) goto LAB_18002c6ad;
            local_68 = CONCAT44(local_68._4_4_,iVar11);
            _Dst[uVar17 >> 0x20] = 0;
            local_70 = _Dst;
            memcpy(_Dst,(void *)((uVar17 & 0xffffffff) + lVar22),uVar17 >> 0x20);
          }
          uVar17 = FUN_18000f460((ulonglong *)&local_70,(longlong *)(DAT_1800898c0 + 0x1270));
          if ((char)uVar17 == '\0') goto LAB_18002c6ea;
          bVar9 = true;
        }
        if ((bVar10) && (_Dst != (byte *)&DAT_180089844)) {
          free(_Dst);
          uVar17 = extraout_RAX;
        }
        if (!bVar9) {
          *(undefined1 *)(param_1 + 0x16) = 4;
          *(undefined1 *)((longlong)param_1 + 0xc1) = 1;
          puVar19 = (uint *)((longlong)*(int *)(param_1[1] + 8) + 0xd4 + (longlong)param_1);
          *puVar19 = *puVar19 & 0xffffffe7;
          puVar19 = (uint *)((longlong)*(int *)(param_1[1] + 8) + 0xd4 + (longlong)param_1);
          *puVar19 = *puVar19 | 0x104;
          goto LAB_18002c760;
        }
      }
    }
LAB_18002cde3:
    uVar17 = CONCAT71((int7)(uVar17 >> 8),1);
  }
  else {
LAB_18002c760:
    bVar10 = false;
    lVar16 = param_1[0x21];
    iVar11 = (int)lVar16 + -0xb;
    if ((((((-1 < iVar11) &&
           (iVar13 = _strnicmp((char *)((longlong)iVar11 + param_1[0x20]),"youtube.com",0xb),
           iVar13 == 0)) &&
          ((iVar11 == 0 || (*(char *)((ulonglong)((int)lVar16 - 0xc) + param_1[0x20]) == '.')))) ||
         ((iVar11 = (int)param_1[0x21] + -0x10, -1 < iVar11 &&
          (iVar11 = _strnicmp((char *)((longlong)iVar11 + param_1[0x20]),".googlevideo.com",0x10),
          iVar11 == 0)))) ||
        (((int)param_1[0x21] == 0x10 &&
         (iVar11 = _strnicmp((char *)param_1[0x20],"drive.google.com",0x10), iVar11 == 0)))) ||
       (((((int)param_1[0x21] == 0xf &&
          (iVar11 = _strnicmp((char *)param_1[0x20],"docs.google.com",0xf), iVar11 == 0)) ||
         (((int)param_1[0x21] == 0x16 &&
          (iVar11 = _strnicmp((char *)param_1[0x20],"youtube.googleapis.com",0x16), iVar11 == 0))))
        || ((((iVar11 = (int)param_1[0x21] + -0xb, -1 < iVar11 &&
              (iVar11 = _strnicmp((char *)((longlong)iVar11 + param_1[0x20]),".google.com",0xb),
              iVar11 == 0)) && (0xe < *(uint *)(param_1 + 0x21))) &&
            (iVar11 = _strnicmp((char *)param_1[0x20],"workspacevideo-",0xf), iVar11 == 0)))))) {
      uVar17 = FUN_18004e190((longlong)param_1);
      cVar8 = (char)uVar17;
      goto joined_r0x00018002cb1e;
    }
    lVar16 = param_1[0x21];
    iVar11 = (int)lVar16 + -0xc;
    if (((iVar11 < 0) ||
        (iVar13 = _strnicmp((char *)((longlong)iVar11 + param_1[0x20]),"facebook.com",0xc),
        iVar13 != 0)) ||
       ((iVar11 != 0 && (*(char *)((ulonglong)((int)lVar16 - 0xd) + param_1[0x20]) != '.')))) {
      lVar16 = param_1[0x21];
      iVar11 = (int)lVar16 + -0xd;
      if ((((-1 < iVar11) &&
           (iVar13 = _strnicmp((char *)((longlong)iVar11 + param_1[0x20]),"workplace.com",0xd),
           iVar13 == 0)) &&
          ((iVar11 == 0 || (*(char *)((ulonglong)((int)lVar16 - 0xe) + param_1[0x20]) == '.')))) ||
         ((iVar11 = (int)param_1[0x21] + -10, -1 < iVar11 &&
          (iVar11 = _strnicmp((char *)((longlong)iVar11 + param_1[0x20]),".fbcdn.net",10),
          iVar11 == 0)))) goto LAB_18002c9b4;
      lVar16 = param_1[0x21];
      iVar11 = (int)lVar16 + -0xd;
      if ((((-1 < iVar11) &&
           (iVar13 = _strnicmp((char *)((longlong)iVar11 + param_1[0x20]),"instagram.com",0xd),
           iVar13 == 0)) &&
          ((iVar11 == 0 || (*(char *)((ulonglong)((int)lVar16 - 0xe) + param_1[0x20]) == '.')))) ||
         ((iVar11 = (int)param_1[0x21] + -0x11, -1 < iVar11 &&
          (iVar11 = _strnicmp((char *)((longlong)iVar11 + param_1[0x20]),".cdninstagram.com",0x11),
          iVar11 == 0)))) {
        uVar17 = FUN_1800329a0((longlong)param_1);
        cVar8 = (char)uVar17;
        goto joined_r0x00018002cb1e;
      }
      lVar16 = param_1[0x21];
      iVar11 = (int)lVar16 + -0xc;
      if ((((-1 < iVar11) &&
           (iVar13 = _strnicmp((char *)((longlong)iVar11 + param_1[0x20]),"vimeocdn.com",0xc),
           iVar13 == 0)) &&
          ((iVar11 == 0 || (*(char *)((ulonglong)((int)lVar16 - 0xd) + param_1[0x20]) == '.')))) ||
         (((iVar11 = (int)param_1[0x21] + -0x14, -1 < iVar11 &&
           (iVar11 = _strnicmp((char *)((longlong)iVar11 + param_1[0x20]),"-vimeo.akamaized.net",
                               0x14), iVar11 == 0)) ||
          ((iVar11 = (int)param_1[0x21] + -0x17, -1 < iVar11 &&
           (iVar11 = _strnicmp((char *)((longlong)iVar11 + param_1[0x20]),"-adaptive.akamaized.net",
                               0x17), iVar11 == 0)))))) {
        uVar17 = FUN_18004a6a0((longlong)param_1);
        cVar8 = (char)uVar17;
        goto joined_r0x00018002cb1e;
      }
      lVar16 = param_1[0x21];
      iVar11 = (int)lVar16 + -5;
      if (((-1 < iVar11) &&
          (iVar13 = _strnicmp((char *)((longlong)iVar11 + param_1[0x20]),"ok.ru",5), iVar13 == 0))
         && ((iVar11 == 0 || (*(char *)((ulonglong)((int)lVar16 - 6) + param_1[0x20]) == '.')))) {
        cVar8 = FUN_1800102d0();
        uVar17 = CONCAT71(extraout_var,cVar8);
        goto joined_r0x00018002cb1e;
      }
      iVar11 = (int)param_1[0x21] + -0x15;
      if ((((-1 < iVar11) &&
           (iVar11 = _strnicmp((char *)((longlong)iVar11 + param_1[0x20]),"-hls-media.sndcdn.com",
                               0x15), iVar11 == 0)) && ((int)param_1[6] == 3)) &&
         (iVar11 = _strnicmp((char *)param_1[5],"MP3",3), iVar11 == 0)) {
        puVar19 = FUN_18000c760(local_res18,
                                (longlong *)
                                ((longlong)*(int *)(param_1[1] + 8) + 0x70 + (longlong)param_1));
        uVar14 = *puVar19;
        if ((-1 < (int)uVar14) &&
           (uVar14 + 7 <= *(uint *)((longlong)*(int *)(param_1[1] + 8) + 0x78 + (longlong)param_1)))
        {
          iVar11 = strncmp((char *)((longlong)(int)uVar14 +
                                   *(longlong *)
                                    ((longlong)*(int *)(param_1[1] + 8) + 0x70 + (longlong)param_1))
                           ,"/media/",7);
          uVar17 = CONCAT44(extraout_var_04,iVar11);
          if (iVar11 == 0) goto LAB_18002cde3;
        }
      }
      lVar16 = param_1[0x21];
      iVar11 = (int)lVar16 + -10;
      if (((iVar11 < 0) ||
          (iVar13 = _strnicmp((char *)((longlong)iVar11 + param_1[0x20]),"vkuser.net",10),
          iVar13 != 0)) ||
         ((iVar11 != 0 && (*(char *)((ulonglong)((int)lVar16 - 0xb) + param_1[0x20]) != '.')))) {
        lVar16 = param_1[0x21];
        iVar11 = (int)lVar16 + -8;
        if (((-1 < iVar11) &&
            (iVar13 = _strnicmp((char *)((longlong)iVar11 + param_1[0x20]),"mycdn.me",8),
            iVar13 == 0)) &&
           ((iVar11 == 0 || (*(char *)((ulonglong)((int)lVar16 - 9) + param_1[0x20]) == '.'))))
        goto LAB_18002cce1;
      }
      else {
LAB_18002cce1:
        local_70 = (byte *)&DAT_180089844;
        local_68 = 0;
        local_60 = 0;
        FUN_18000cf30(&local_70,
                      (longlong *)((longlong)*(int *)(param_1[1] + 8) + 0x70 + (longlong)param_1),
                      "bytes");
        if (((((uint)local_68 != 0) &&
             (uVar14 = FUN_18000f360(local_70,(int *)local_res10,(uint)local_68,10), uVar14 != 0))
            && (uVar14 < (uint)local_68)) && (local_70[uVar14] == 0x2d)) {
          if (0x100 < local_res10[0]) {
            uVar17 = (ulonglong)uVar14;
            if (local_70 != (byte *)&DAT_180089844) {
              free(local_70);
              return CONCAT71((int7)((ulonglong)extraout_RAX_00 >> 8),1);
            }
            goto LAB_18002cde3;
          }
          param_1[0xe] = 0;
        }
        if (local_70 != (byte *)&DAT_180089844) {
          free(local_70);
        }
      }
    }
    else {
LAB_18002c9b4:
      uVar17 = FUN_180023a90((longlong)param_1);
      cVar8 = (char)uVar17;
joined_r0x00018002cb1e:
      if (cVar8 != '\x06') {
        return uVar17;
      }
    }
    lVar16 = *(longlong *)((longlong)*(int *)(param_1[1] + 8) + 0xe0 + (longlong)param_1);
    if ((lVar16 != 0) && (uVar17 = FUN_180028a30(lVar16,(longlong)param_1), (char)uVar17 != '\x06'))
    {
      return uVar17;
    }
    lVar16 = *(longlong *)((longlong)*(int *)(param_1[1] + 8) + 0xd8 + (longlong)param_1);
    if (((lVar16 != 0) &&
        (lVar16 != *(longlong *)((longlong)*(int *)(param_1[1] + 8) + 0xe0 + (longlong)param_1))) &&
       (uVar17 = FUN_180028a30(lVar16,(longlong)param_1), (char)uVar17 != '\x06')) {
      return uVar17;
    }
    if (*(char *)((longlong)param_1 + 0xc1) == '\0') {
      if (((*(uint *)((longlong)param_1 + 0xb4) & 0x10000) != 0) ||
         ((((local_res8 == '\0' &&
            ((*(byte *)((longlong)*(int *)(param_1[1] + 8) + 0x50 + (longlong)param_1) & 1) != 0))
           && (lVar16 = (longlong)*(int *)(param_1[1] + 0xc),
              *(int *)(lVar16 + 0xf8 + (longlong)param_1) == 0x18)) &&
          (iVar11 = _strnicmp(*(char **)(lVar16 + 0xf0 + (longlong)param_1),
                              "application/octet-stream",0x18), iVar11 == 0)))) {
        puVar19 = (uint *)((longlong)*(int *)(param_1[1] + 8) + 0xd4 + (longlong)param_1);
        *puVar19 = *puVar19 & 0xffffffeb;
        puVar19 = (uint *)((longlong)*(int *)(param_1[1] + 8) + 0xd4 + (longlong)param_1);
        *puVar19 = *puVar19 | 8;
      }
    }
    else {
      bVar9 = FUN_18001a9f0(DAT_1800898c0,(longlong)param_1);
      uVar17 = CONCAT71(extraout_var_00,bVar9);
      if (!bVar9) goto LAB_18002cde3;
      if ((*(int *)((longlong)*(int *)(param_1[1] + 8) + 0xc0 + (longlong)param_1) == 0) &&
         ((int)param_1[3] == 0)) {
        bVar10 = true;
        plVar15 = FUN_18000c840(local_58,(int *)((longlong)param_1 +
                                                (longlong)*(int *)(param_1[1] + 8) + 0x70));
        if ((undefined8 *)param_1[2] != &DAT_180089844) {
          free((undefined8 *)param_1[2]);
        }
        *(char *)(param_1 + 4) = (char)plVar15[2];
        iVar11 = *(int *)((longlong)plVar15 + 0xc);
        *(int *)((longlong)param_1 + 0x1c) = iVar11;
        if (iVar11 == 0) {
          param_1[2] = (longlong)&DAT_180089844;
          param_1[3] = 0;
        }
        else {
          param_1[2] = *plVar15;
          *(int *)(param_1 + 3) = (int)plVar15[1];
          *plVar15 = (longlong)&DAT_180089844;
          plVar15[1] = 0;
        }
      }
      if ((bVar10) && (local_58[0] != &DAT_180089844)) {
        free(local_58[0]);
      }
    }
    if (((int)param_1[3] != 0) && (FUN_18000f0b0(param_1 + 2), (int)param_1[6] == 0)) {
      puVar18 = (ulonglong *)FUN_18000c2d0((int *)&local_res8,param_1 + 2,-1);
      lVar16 = param_1[2];
      uVar17 = *puVar18;
      *(char *)(param_1 + 7) = (char)param_1[4];
      iVar11 = (int)(uVar17 >> 0x20);
      if ((0 < iVar11) &&
         ((iVar11 + 1U <= *(uint *)((longlong)param_1 + 0x34) ||
          (uVar14 = FUN_180006060(param_1 + 5,iVar11 + 1U), uVar14 != 0)))) {
        pvVar3 = (void *)param_1[5];
        *(int *)(param_1 + 6) = iVar11;
        *(undefined1 *)((uVar17 >> 0x20) + (longlong)pvVar3) = 0;
        memcpy(pvVar3,(void *)(lVar16 + (uVar17 & 0xffffffff)),uVar17 >> 0x20);
        uVar17 = FUN_18001c200(DAT_1800898c0,param_1);
        return uVar17;
      }
      *(undefined4 *)(param_1 + 6) = 0;
      *(undefined1 *)param_1[5] = 0;
    }
    uVar17 = FUN_18001c200(DAT_1800898c0,param_1);
  }
  return uVar17;
}


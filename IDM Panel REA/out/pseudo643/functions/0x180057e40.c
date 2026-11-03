// rea decompile_all
// name: FUN_180057e40
// address: 0x180057e40
// body: available
// range: 0x180057e40-0x180058948 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


longlong *
FUN_180057e40(undefined8 *param_1,undefined8 **param_2,undefined8 *param_3,int param_4,uint param_5,
             uint param_6,char param_7,int param_8,byte param_9,char param_10,char param_11,
             int param_12,longlong param_13,undefined4 param_14)

{
  undefined4 *puVar1;
  longlong *plVar2;
  ushort uVar3;
  undefined8 *puVar4;
  void *pvVar5;
  char *pcVar6;
  byte *_Memory;
  undefined1 uVar7;
  int iVar8;
  uint uVar9;
  uint uVar10;
  ulonglong *puVar11;
  ulonglong uVar12;
  longlong *plVar13;
  longlong *plVar14;
  size_t sVar15;
  void *pvVar16;
  wchar_t *pwVar17;
  uint uVar18;
  longlong lVar19;
  ulonglong *puVar20;
  char cVar21;
  undefined4 uVar22;
  ulonglong uVar23;
  undefined8 uVar24;
  int *piVar25;
  longlong lVar26;
  char local_a8 [8];
  int *local_a0;
  longlong *local_98;
  longlong local_90;
  undefined8 *local_88;
  undefined8 local_80;
  undefined2 local_78;
  undefined8 *local_70;
  undefined8 local_68;
  undefined1 local_60;
  undefined1 local_5f;
  byte *local_58;
  undefined8 local_50;
  undefined2 local_48;
  
  if (0x370 < (int)param_5) {
    return (longlong *)0x0;
  }
  local_58 = (byte *)&DAT_180089844;
  local_50 = 0;
  local_48 = 0;
  FUN_18000cf30(&local_58,(longlong *)param_2,"live");
  _Memory = local_58;
  local_a8[0] = '\0';
  cVar21 = '\0';
  if (((uint)local_50 != 0) && (iVar8 = FUN_18000f850(local_58,local_a8,(uint)local_50), iVar8 != 0)
     ) {
    cVar21 = local_a8[0];
  }
  if (_Memory != (byte *)&DAT_180089844) {
    free(_Memory);
  }
  if (cVar21 != '\0') {
    return (longlong *)0x0;
  }
  local_90 = DAT_1800898c0;
  puVar11 = (ulonglong *)FUN_18000c650((uint *)&local_98,(longlong *)param_2,'\0');
  puVar4 = *param_2;
  local_5f = 1;
  uVar12 = *puVar11;
  local_60 = *(undefined1 *)(param_2 + 2);
  iVar8 = (int)(uVar12 >> 0x20);
  if (iVar8 < 1) {
LAB_180057f4f:
    local_70 = &DAT_180089844;
    local_68 = 0;
  }
  else {
    local_68._4_4_ = iVar8 + 0x10;
    local_70 = malloc((ulonglong)local_68._4_4_);
    if (local_70 == (undefined8 *)0x0) goto LAB_180057f4f;
    local_68 = CONCAT44(local_68._4_4_,iVar8);
    *(undefined1 *)((longlong)local_70 + (uVar12 >> 0x20)) = 0;
    memcpy(local_70,(void *)((uVar12 & 0xffffffff) + (longlong)puVar4),uVar12 >> 0x20);
  }
  uVar12 = FUN_18000f460((ulonglong *)&local_70,(longlong *)(local_90 + 0x1270));
  if ((char)uVar12 == '\0') {
    plVar13 = (longlong *)(**(code **)*param_1)(param_1);
    local_98 = (longlong *)FUN_1800015f8(plVar13,0,0x180088128,0x180088290,0);
    if (local_98 != (longlong *)0x0) {
      plVar13 = (longlong *)0x0;
      if (local_98 != (longlong *)0xfffffffffffffff8) {
        plVar13 = local_98;
      }
      plVar14 = FUN_18004b480(*(longlong *)(param_1[2] + 0x20),param_1[2],param_2,param_4,
                              (ushort)param_9,'\x01',plVar13);
      uVar22 = 1;
      if (plVar13 != (longlong *)0x0) {
        piVar25 = (int *)((longlong)*(int *)(plVar13[1] + 4) + 8 + (longlong)plVar13);
        *piVar25 = *piVar25 + -1;
        if (*piVar25 == 0) {
          (**(code **)*plVar13)(plVar13);
        }
      }
      if (plVar14 != (longlong *)0x0) {
        puVar11 = (ulonglong *)(plVar14 + 0x17);
        if (param_5 - 1 < 0x370) {
          local_a0 = *(int **)(&DAT_18008c340 + (longlong)(int)param_5 * 8);
          if ((local_a0 == (int *)0x0) || (0x1e < *(byte *)((longlong)local_a0 + 9)))
          goto LAB_180058058;
        }
        else {
          local_a0 = (int *)0x0;
LAB_180058058:
          if ((local_a0 == (int *)0x0) || (*(byte *)((longlong)local_a0 + 9) < 0x20)) {
            uVar22 = 0;
          }
          else {
            uVar22 = 2;
          }
        }
        piVar25 = local_a0;
        *(undefined4 *)((longlong)plVar14 + 0x4c) = uVar22;
        plVar13 = plVar14 + 0x11;
        pvVar16 = (void *)*param_3;
        uVar10 = *(uint *)(param_3 + 1);
        *(undefined1 *)(plVar14 + 0x13) = *(undefined1 *)(param_3 + 2);
        if (((int)uVar10 < 1) ||
           ((*(uint *)((longlong)plVar14 + 0x94) < uVar10 + 1 &&
            (uVar9 = FUN_180006060(plVar13,uVar10 + 1), uVar9 == 0)))) {
          *(undefined4 *)(plVar14 + 0x12) = 0;
          *(undefined1 *)*plVar13 = 0;
        }
        else {
          pvVar5 = (void *)*plVar13;
          *(uint *)(plVar14 + 0x12) = uVar10;
          *(undefined1 *)((ulonglong)uVar10 + (longlong)pvVar5) = 0;
          memcpy(pvVar5,pvVar16,(ulonglong)uVar10);
        }
        plVar13 = local_98;
        if (param_12 != 0) {
          *(int *)((longlong)plVar14 + 0x44) = param_12;
        }
        if ((((param_7 != '\0') && (piVar25 != (int *)0x0)) &&
            (0x1f < *(byte *)((longlong)piVar25 + 9))) && (*(ushort *)(piVar25 + 3) != 0)) {
          param_5 = (uint)*(ushort *)(piVar25 + 3);
          if (param_5 - 1 < 0x370) {
            local_a0 = *(int **)(&DAT_18008c340 + (ulonglong)param_5 * 8);
          }
          else {
            local_a0 = (int *)0x0;
          }
        }
        local_88 = &DAT_180089844;
        local_80 = 0;
        *(uint *)(local_98 + 6) = param_5;
        *(short *)((longlong)local_98 + 0x3a) = (short)param_6;
        *(char *)((longlong)local_98 + 0x35) = param_10;
        local_78 = 0;
        FUN_18000cf30(&local_88,(longlong *)param_2,"id");
        if ((undefined8 *)plVar13[0xb] != &DAT_180089844) {
          free((undefined8 *)plVar13[0xb]);
        }
        *(undefined1 *)(plVar13 + 0xd) = (undefined1)local_78;
        *(int *)((longlong)plVar13 + 100) = local_80._4_4_;
        if (local_80._4_4_ == 0) {
          plVar13[0xb] = (longlong)&DAT_180089844;
          plVar13[0xc] = 0;
          if (local_88 != &DAT_180089844) {
            free(local_88);
          }
        }
        else {
          plVar13[0xb] = (longlong)local_88;
          *(undefined4 *)(plVar13 + 0xc) = (undefined4)local_80;
        }
        if ((param_12 == 0) && (uVar10 = FUN_18000c980((longlong *)param_2,"n"), -1 < (int)uVar10))
        {
          uVar7 = 1;
        }
        else {
          uVar7 = 0;
        }
        *(undefined1 *)(plVar13 + 7) = uVar7;
        if (param_5 == 0) {
          uVar7 = 1;
        }
        else {
          uVar7 = *(undefined1 *)((longlong)param_1 + 0x2a);
        }
        *(undefined1 *)((longlong)plVar13 + 0x39) = uVar7;
        plVar13[9] = param_13;
        *(undefined4 *)(plVar13 + 10) = param_14;
        uVar10 = *(uint *)(param_1 + 0x19);
        if (uVar10 != 0) {
          pvVar16 = (void *)param_1[0x18];
          *(undefined1 *)(plVar13 + 0x10) = *(undefined1 *)(param_1 + 0x1a);
          if (((int)uVar10 < 1) ||
             ((*(uint *)((longlong)plVar13 + 0x7c) < uVar10 + 1 &&
              (uVar9 = FUN_180006060(plVar13 + 0xe,uVar10 + 1), uVar9 == 0)))) {
            *(undefined4 *)(plVar13 + 0xf) = 0;
            *(undefined1 *)plVar13[0xe] = 0;
          }
          else {
            pvVar5 = (void *)plVar13[0xe];
            *(uint *)(plVar13 + 0xf) = uVar10;
            *(undefined1 *)((ulonglong)uVar10 + (longlong)pvVar5) = 0;
            memcpy(pvVar5,pvVar16,(ulonglong)uVar10);
          }
        }
        if (*(int *)(param_1 + 4) == 0xe) {
          lVar26 = param_1[2];
          plVar2 = plVar13 + 0x11;
          lVar19 = (longlong)*(int *)(*(longlong *)(lVar26 + 0x18) + 8);
          uVar10 = *(uint *)(lVar19 + 0x88 + lVar26);
          pvVar16 = *(void **)(lVar19 + 0x80 + lVar26);
          *(undefined1 *)(plVar13 + 0x13) = *(undefined1 *)(lVar19 + 0x90 + lVar26);
          if (((int)uVar10 < 1) ||
             ((*(uint *)((longlong)plVar13 + 0x94) < uVar10 + 1 &&
              (uVar9 = FUN_180006060(plVar2,uVar10 + 1), uVar9 == 0)))) {
            *(undefined4 *)(plVar13 + 0x12) = 0;
            *(undefined1 *)*plVar2 = 0;
          }
          else {
            pvVar5 = (void *)*plVar2;
            *(uint *)(plVar13 + 0x12) = uVar10;
            *(undefined1 *)((ulonglong)uVar10 + (longlong)pvVar5) = 0;
            memcpy(pvVar5,pvVar16,(ulonglong)uVar10);
          }
        }
        if (local_a0 == (int *)0x0) {
          uVar10 = 8;
          if (param_5 != 0) {
            uVar10 = 0;
          }
          uVar9 = 4;
          if (*(char *)(local_90 + 0x11be) != '\0') {
            uVar9 = 0;
          }
          if (param_5 == 0) {
            uVar9 = uVar10;
          }
          *(uint *)(plVar14 + 8) = *(uint *)(plVar14 + 8) | uVar9;
          pwVar17 = (wchar_t *)FUN_180008730(0x520c);
          puVar20 = puVar11;
          FUN_180024100((longlong *)puVar11,pwVar17,0x32,(ulonglong)param_5);
        }
        else {
          uVar10 = *(uint *)(plVar14 + 8);
          *(uint *)(plVar14 + 8) = uVar10 | 2;
          uVar9 = 0;
          if ((*(char *)((longlong)param_1 + 0x2a) != '\0') ||
             (uVar18 = uVar9, param_4 != *(int *)((longlong)param_1 + 0x24))) {
            uVar18 = 0x80;
          }
          uVar18 = uVar10 | 2 | uVar18;
          *(uint *)(plVar14 + 8) = uVar18;
          if ('\0' < (char)plVar13[7]) {
            uVar9 = 0x40;
          }
          uVar9 = uVar9 | uVar18;
          *(uint *)(plVar14 + 8) = uVar9;
          pcVar6 = *(char **)(local_a0 + 4);
          if (pcVar6 == (char *)0x0) {
            *(uint *)(plVar14 + 8) = uVar9 | 8;
          }
          else {
            plVar2 = plVar14 + 0x14;
            sVar15 = strlen(pcVar6);
            *(undefined1 *)(plVar14 + 0x16) = 0;
            iVar8 = (int)sVar15;
            if ((iVar8 < 1) ||
               ((*(uint *)((longlong)plVar14 + 0xac) < iVar8 + 1U &&
                (uVar10 = FUN_180006060(plVar2,iVar8 + 1U), uVar10 == 0)))) {
              *(undefined4 *)(plVar14 + 0x15) = 0;
              *(undefined1 *)*plVar2 = 0;
            }
            else {
              pvVar16 = (void *)*plVar2;
              *(int *)(plVar14 + 0x15) = iVar8;
              *(undefined1 *)((longlong)pvVar16 + (sVar15 & 0xffffffff)) = 0;
              memcpy(pvVar16,pcVar6,sVar15 & 0xffffffff);
            }
          }
          if (*(uint *)((longlong)plVar14 + 0xc4) < 0xa2) {
            FUN_180007a20(puVar11,0xa2);
          }
          pvVar16 = (void *)FUN_180008730(0x51ce);
          uVar12 = 0xffffffffffffffff;
          if (pvVar16 == (void *)0x0) {
LAB_180058437:
            *(undefined4 *)(plVar14 + 0x18) = 0;
            *(undefined2 *)*puVar11 = 0;
          }
          else {
            uVar23 = 0xffffffffffffffff;
            do {
              uVar23 = uVar23 + 1;
            } while (*(short *)((longlong)pvVar16 + uVar23 * 2) != 0);
            iVar8 = (int)uVar23;
            if (iVar8 < 1) goto LAB_180058437;
            uVar10 = iVar8 * 2 + 2;
            if ((*(uint *)((longlong)plVar14 + 0xc4) < uVar10) &&
               (uVar10 = FUN_180007a20(puVar11,uVar10), uVar10 == 0)) goto LAB_180058437;
            pvVar5 = (void *)*puVar11;
            *(int *)(plVar14 + 0x18) = iVar8;
            *(undefined2 *)((longlong)pvVar5 + (uVar23 & 0xffffffff) * 2) = 0;
            memcpy(pvVar5,pvVar16,(ulonglong)(uint)(iVar8 * 2));
          }
          uVar10 = (int)plVar14[0x18] * 2 + 4;
          if ((uVar10 <= *(uint *)((longlong)plVar14 + 0xc4)) ||
             (uVar10 = FUN_180007a20(puVar11,uVar10), uVar10 != 0)) {
            uVar10 = *(uint *)(plVar14 + 0x18);
            *(uint *)(plVar14 + 0x18) = uVar10 + 1;
            *(undefined4 *)(*puVar11 + (ulonglong)uVar10 * 2) = 0x20;
          }
          piVar25 = local_a0;
          pvVar16 = *(void **)(local_a0 + 6);
          if (pvVar16 != (void *)0x0) {
            uVar23 = 0xffffffffffffffff;
            do {
              uVar23 = uVar23 + 1;
            } while (*(short *)((longlong)pvVar16 + uVar23 * 2) != 0);
            iVar8 = (int)uVar23;
            if (0 < iVar8) {
              uVar10 = iVar8 * 2 + ((int)plVar14[0x18] + 1) * 2;
              if ((uVar10 <= *(uint *)((longlong)plVar14 + 0xc4)) ||
                 (uVar10 = FUN_180007a20(puVar11,uVar10), plVar13 = local_98, uVar10 != 0)) {
                pvVar5 = (void *)(*puVar11 + (ulonglong)*(uint *)(plVar14 + 0x18) * 2);
                *(uint *)(plVar14 + 0x18) = iVar8 + *(uint *)(plVar14 + 0x18);
                *(undefined2 *)((longlong)pvVar5 + (uVar23 & 0xffffffff) * 2) = 0;
                memcpy(pvVar5,pvVar16,(ulonglong)(uint)(iVar8 * 2));
                plVar13 = local_98;
              }
            }
          }
          if (*(byte *)((longlong)piVar25 + 9) < 0x1f) {
            if (param_6 == 0) {
              uVar3 = *(ushort *)(piVar25 + 3);
              if (uVar3 != 0) {
                *(ushort *)((longlong)plVar13 + 0x3a) = uVar3;
                param_6 = (uint)uVar3;
                if (param_6 != 0) goto LAB_1800584fd;
              }
            }
            else {
LAB_1800584fd:
              if (6 < param_6 - 0x18) {
                FUN_1800125d0((longlong *)puVar11,L" %u fps",0xf,(ulonglong)param_6);
              }
            }
          }
          plVar13 = local_98;
          if (0x80 < *piVar25) {
            uVar10 = *(uint *)(plVar14 + 8);
            *(uint *)(plVar14 + 8) = uVar10 | 0x100;
            if ((0x1f < *(byte *)((longlong)piVar25 + 9)) && (*(char *)(local_90 + 0x11be) == '\0'))
            {
              *(uint *)(plVar14 + 8) = uVar10 | 0x104;
            }
            if (param_8 != 0) {
              pcVar6 = *(char **)(&DAT_1800707b8 + (longlong)param_8 * 8);
              if (pcVar6 == (char *)0x0) {
                *(undefined1 *)(local_98 + 5) = 0;
LAB_1800585c2:
                *(undefined4 *)(plVar13 + 4) = 0;
                *(undefined1 *)plVar13[3] = 0;
              }
              else {
                sVar15 = strlen(pcVar6);
                *(undefined1 *)(plVar13 + 5) = 0;
                iVar8 = (int)sVar15;
                if ((iVar8 < 1) ||
                   ((*(uint *)((longlong)plVar13 + 0x24) < iVar8 + 1U &&
                    (uVar10 = FUN_180006060(plVar13 + 3,iVar8 + 1U), uVar10 == 0))))
                goto LAB_1800585c2;
                pvVar16 = (void *)plVar13[3];
                *(int *)(plVar13 + 4) = iVar8;
                *(undefined1 *)((sVar15 & 0xffffffff) + (longlong)pvVar16) = 0;
                memcpy(pvVar16,pcVar6,sVar15 & 0xffffffff);
              }
              pcVar6 = *(char **)(&DAT_180070780 + (longlong)param_8 * 8);
              piVar25 = local_a0;
              if (pcVar6 != (char *)0x0) {
                plVar13 = plVar14 + 0x14;
                sVar15 = strlen(pcVar6);
                *(undefined1 *)(plVar14 + 0x16) = 0;
                iVar8 = (int)sVar15;
                if ((iVar8 < 1) ||
                   ((*(uint *)((longlong)plVar14 + 0xac) < iVar8 + 1U &&
                    (uVar10 = FUN_180006060(plVar13,iVar8 + 1U), uVar10 == 0)))) {
                  *(undefined4 *)(plVar14 + 0x15) = 0;
                  *(undefined1 *)*plVar13 = 0;
                  piVar25 = local_a0;
                }
                else {
                  pvVar16 = (void *)*plVar13;
                  *(int *)(plVar14 + 0x15) = iVar8;
                  *(undefined1 *)((longlong)pvVar16 + (sVar15 & 0xffffffff)) = 0;
                  memcpy(pvVar16,pcVar6,sVar15 & 0xffffffff);
                  piVar25 = local_a0;
                }
              }
            }
            plVar13 = local_98;
            if (*(char *)((longlong)piVar25 + 0xe) == '\0') {
              *(undefined1 *)((longlong)local_98 + 0x36) = 1;
              uVar10 = (int)plVar14[0x18] * 2 + 6;
              if ((uVar10 <= *(uint *)((longlong)plVar14 + 0xc4)) ||
                 (uVar10 = FUN_180007a20(puVar11,uVar10), uVar10 != 0)) {
                puVar1 = (undefined4 *)(*puVar11 + (ulonglong)*(uint *)(plVar14 + 0x18) * 2);
                *(uint *)(plVar14 + 0x18) = *(uint *)(plVar14 + 0x18) + 2;
                *(undefined2 *)(puVar1 + 1) = 0;
                *puVar1 = 0x280020;
              }
              pvVar16 = (void *)FUN_180008730((*(byte *)((longlong)local_a0 + 9) < 0x1f) + 0x520d);
              if (pvVar16 != (void *)0x0) {
                uVar23 = 0xffffffffffffffff;
                do {
                  uVar23 = uVar23 + 1;
                } while (*(short *)((longlong)pvVar16 + uVar23 * 2) != 0);
                iVar8 = (int)uVar23;
                if (0 < iVar8) {
                  uVar10 = iVar8 * 2 + ((int)plVar14[0x18] + 1) * 2;
                  if ((uVar10 <= *(uint *)((longlong)plVar14 + 0xc4)) ||
                     (uVar10 = FUN_180007a20(puVar11,uVar10), uVar10 != 0)) {
                    pvVar5 = (void *)(*puVar11 + (ulonglong)*(uint *)(plVar14 + 0x18) * 2);
                    *(uint *)(plVar14 + 0x18) = *(uint *)(plVar14 + 0x18) + iVar8;
                    *(undefined2 *)((longlong)pvVar5 + (uVar23 & 0xffffffff) * 2) = 0;
                    memcpy(pvVar5,pvVar16,(ulonglong)(uint)(iVar8 * 2));
                  }
                }
              }
              uVar10 = (int)plVar14[0x18] * 2 + 4;
              if ((uVar10 <= *(uint *)((longlong)plVar14 + 0xc4)) ||
                 (uVar10 = FUN_180007a20(puVar11,uVar10), uVar10 != 0)) {
                uVar10 = *(uint *)(plVar14 + 0x18);
                *(uint *)(plVar14 + 0x18) = uVar10 + 1;
                *(undefined4 *)(*puVar11 + (ulonglong)uVar10 * 2) = 0x29;
              }
            }
          }
          lVar26 = local_90;
          if (*(char *)((longlong)local_a0 + 0xf) != '\0') {
            uVar10 = 0x10;
            if (*(char *)(local_90 + 0x11bd) != '\0') {
              uVar10 = 0;
            }
            *(uint *)(plVar14 + 8) = *(uint *)(plVar14 + 8) | uVar10;
            *(undefined1 *)((longlong)plVar13 + 0x34) = 1;
            *(undefined1 *)((longlong)plVar14 + 0x3c) = 1;
            uVar10 = (int)plVar14[0x18] * 2 + 6;
            if ((uVar10 <= *(uint *)((longlong)plVar14 + 0xc4)) ||
               (uVar10 = FUN_180007a20(puVar11,uVar10), uVar10 != 0)) {
              puVar1 = (undefined4 *)(*puVar11 + (ulonglong)*(uint *)(plVar14 + 0x18) * 2);
              *(uint *)(plVar14 + 0x18) = *(uint *)(plVar14 + 0x18) + 2;
              *(undefined2 *)(puVar1 + 1) = 0;
              *puVar1 = 0x20002c;
            }
            pvVar16 = (void *)FUN_180008730(0x51ca);
            if (pvVar16 != (void *)0x0) {
              do {
                uVar12 = uVar12 + 1;
              } while (*(short *)((longlong)pvVar16 + uVar12 * 2) != 0);
              iVar8 = (int)uVar12;
              if (0 < iVar8) {
                uVar10 = iVar8 * 2 + ((int)plVar14[0x18] + 1) * 2;
                if ((uVar10 <= *(uint *)((longlong)plVar14 + 0xc4)) ||
                   (uVar10 = FUN_180007a20(puVar11,uVar10), lVar26 = local_90, uVar10 != 0)) {
                  pvVar5 = (void *)(*puVar11 + (ulonglong)*(uint *)(plVar14 + 0x18) * 2);
                  *(uint *)(plVar14 + 0x18) = iVar8 + *(uint *)(plVar14 + 0x18);
                  *(undefined2 *)((longlong)pvVar5 + (uVar12 & 0xffffffff) * 2) = 0;
                  memcpy(pvVar5,pvVar16,(ulonglong)(uint)(iVar8 * 2));
                  lVar26 = local_90;
                }
              }
            }
          }
          puVar20 = (ulonglong *)(plVar14 + 0x14);
          if (((int)plVar14[0x15] != 0) &&
             (uVar12 = FUN_18000f460(puVar20,(longlong *)(lVar26 + 0x11f8)), (char)uVar12 == '\0'))
          {
            *(uint *)(plVar14 + 8) = *(uint *)(plVar14 + 8) | 0x20;
          }
        }
        if ((*(byte *)(DAT_1800898c0 + 0x1194) & 4) != 0) {
          if ((param_10 != '\0') || (uVar24 = 0x23, param_11 != '\0')) {
            uVar24 = 0x24;
          }
          FUN_1800125d0((longlong *)puVar11,L" %c%u",10,uVar24);
          puVar20 = puVar11;
        }
        if (param_5 != 0) {
          FUN_1800596b0(puVar20,(longlong)plVar14,param_1 + 0x44,'\0');
        }
        if (((short)plVar14[8] == 0) && (param_12 == 0)) {
          FUN_18001cc70(DAT_1800898c0,plVar14);
        }
        goto LAB_180058911;
      }
    }
  }
  plVar14 = (longlong *)0x0;
LAB_180058911:
  if (local_70 != &DAT_180089844) {
    free(local_70);
    return plVar14;
  }
  return plVar14;
}


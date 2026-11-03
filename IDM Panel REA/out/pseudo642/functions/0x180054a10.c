// rea decompile_all
// name: FUN_180054a10
// address: 0x180054a10
// body: available
// range: 0x180054a10-0x18005549a inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


longlong *
FUN_180054a10(undefined8 *param_1,undefined2 **param_2,undefined8 *param_3,int param_4,uint param_5,
             uint param_6,char param_7,int param_8,byte param_9,char param_10,char param_11,
             int param_12,longlong param_13,undefined4 param_14)

{
  longlong *plVar1;
  undefined4 *puVar2;
  ushort uVar3;
  undefined2 *puVar4;
  void *pvVar5;
  char *pcVar6;
  byte *_Memory;
  undefined1 uVar7;
  int iVar8;
  uint uVar9;
  ulonglong *puVar10;
  undefined2 *_Dst;
  ulonglong uVar11;
  longlong *plVar12;
  longlong *plVar13;
  ulonglong uVar14;
  size_t sVar15;
  void *pvVar16;
  wchar_t *pwVar17;
  longlong lVar18;
  uint uVar19;
  char cVar20;
  undefined4 uVar21;
  undefined8 uVar22;
  longlong *plVar23;
  int *piVar24;
  longlong lVar25;
  char local_a8 [8];
  int *local_a0;
  longlong *local_98;
  longlong local_90;
  undefined2 *local_88;
  undefined8 local_80;
  undefined1 local_78;
  undefined1 local_77;
  undefined2 *local_70;
  undefined8 local_68;
  undefined2 local_60;
  byte *local_58;
  undefined8 local_50;
  undefined2 local_48;
  
  if (0x370 < (int)param_5) {
    return (longlong *)0x0;
  }
  local_58 = (byte *)&DAT_1800847c4;
  local_50 = 0;
  local_48 = 0;
  FUN_18000ce10(&local_58,(longlong *)param_2,"live");
  _Memory = local_58;
  local_a8[0] = '\0';
  cVar20 = '\0';
  if (((uint)local_50 != 0) && (iVar8 = FUN_18000f750(local_58,local_a8,(uint)local_50), iVar8 != 0)
     ) {
    cVar20 = local_a8[0];
  }
  if (_Memory != (byte *)&DAT_1800847c4) {
    free(_Memory);
  }
  if (cVar20 != '\0') {
    return (longlong *)0x0;
  }
  local_90 = DAT_180084840;
  puVar10 = (ulonglong *)FUN_18000c540((uint *)&local_98,(longlong *)param_2,'\0');
  puVar4 = *param_2;
  local_78 = *(undefined1 *)(param_2 + 2);
  uVar11 = *puVar10;
  iVar8 = (int)(uVar11 >> 0x20);
  if (iVar8 < 1) {
LAB_180054b48:
    local_77 = 1;
    local_88 = &DAT_1800847c4;
    local_80 = 0;
  }
  else {
    uVar19 = iVar8 + 0x10;
    _Dst = malloc((ulonglong)uVar19);
    if (_Dst == (undefined2 *)0x0) goto LAB_180054b48;
    *(undefined1 *)((uVar11 >> 0x20) + (longlong)_Dst) = 0;
    memcpy(_Dst,(void *)((uVar11 & 0xffffffff) + (longlong)puVar4),uVar11 >> 0x20);
    local_77 = 1;
    if (uVar19 == 0) {
      local_80 = 0;
      local_88 = &DAT_1800847c4;
      if (_Dst != &DAT_1800847c4) {
        free(_Dst);
      }
    }
    else {
      local_80 = CONCAT44(uVar19,iVar8);
      local_88 = _Dst;
    }
  }
  uVar11 = FUN_18000f0d0((ulonglong *)&local_88,(longlong *)(local_90 + 0x1260));
  if ((char)uVar11 == '\0') {
    plVar12 = (longlong *)(**(code **)*param_1)(param_1);
    local_98 = (longlong *)FUN_1800015f8(plVar12,0,0x180083128,0x180083240,0);
    if (local_98 != (longlong *)0x0) {
      plVar12 = (longlong *)0x0;
      if (local_98 != (longlong *)0xfffffffffffffff8) {
        plVar12 = local_98;
      }
      plVar13 = FUN_1800499a0(*(longlong *)(param_1[2] + 0x20),param_1[2],param_2,param_4,
                              (ushort)param_9,'\x01',plVar12);
      uVar21 = 1;
      if (plVar12 != (longlong *)0x0) {
        piVar24 = (int *)((longlong)*(int *)(plVar12[1] + 4) + 8 + (longlong)plVar12);
        *piVar24 = *piVar24 + -1;
        if (*piVar24 == 0) {
          (**(code **)*plVar12)(plVar12,1);
        }
      }
      if (plVar13 != (longlong *)0x0) {
        plVar12 = plVar13 + 0x17;
        if (param_5 - 1 < 0x370) {
          local_a0 = *(int **)(&DAT_180088530 + (longlong)(int)param_5 * 8);
          if ((local_a0 == (int *)0x0) || (0x1d < *(byte *)((longlong)local_a0 + 9)))
          goto LAB_180054c60;
        }
        else {
          local_a0 = (int *)0x0;
LAB_180054c60:
          if ((local_a0 == (int *)0x0) || (uVar21 = 2, *(byte *)((longlong)local_a0 + 9) < 0x1f)) {
            uVar21 = 0;
          }
        }
        piVar24 = local_a0;
        *(undefined4 *)((longlong)plVar13 + 0x4c) = uVar21;
        plVar23 = plVar13 + 0x11;
        uVar19 = *(uint *)(param_3 + 1);
        pvVar16 = (void *)*param_3;
        *(undefined1 *)(plVar13 + 0x13) = *(undefined1 *)(param_3 + 2);
        if (((int)uVar19 < 1) ||
           ((*(uint *)((longlong)plVar13 + 0x94) < uVar19 + 1 &&
            (uVar9 = FUN_180005e30(plVar23,uVar19 + 1), uVar9 == 0)))) {
          *(undefined4 *)(plVar13 + 0x12) = 0;
          *(undefined1 *)*plVar23 = 0;
        }
        else {
          pvVar5 = (void *)*plVar23;
          *(uint *)(plVar13 + 0x12) = uVar19;
          *(undefined1 *)((ulonglong)uVar19 + (longlong)pvVar5) = 0;
          memcpy(pvVar5,pvVar16,(ulonglong)uVar19);
        }
        plVar23 = local_98;
        if (param_12 != 0) {
          *(int *)((longlong)plVar13 + 0x44) = param_12;
        }
        if ((((param_7 == '\0') || (piVar24 == (int *)0x0)) ||
            (*(byte *)((longlong)piVar24 + 9) < 0x1f)) || (*(ushort *)(piVar24 + 3) == 0)) {
          uVar11 = (ulonglong)param_5;
        }
        else {
          param_5 = (uint)*(ushort *)(piVar24 + 3);
          uVar11 = (ulonglong)param_5;
          if (param_5 - 1 < 0x370) {
            local_a0 = *(int **)(&DAT_180088530 + uVar11 * 8);
          }
          else {
            local_a0 = (int *)0x0;
          }
        }
        local_68 = 0;
        *(short *)((longlong)local_98 + 0x3a) = (short)param_6;
        *(char *)((longlong)local_98 + 0x35) = param_10;
        local_70 = &DAT_1800847c4;
        *(int *)(local_98 + 6) = (int)uVar11;
        local_60 = 0;
        FUN_18000ce10(&local_70,(longlong *)param_2,"id");
        if ((undefined2 *)plVar23[0xb] != &DAT_1800847c4) {
          free((undefined2 *)plVar23[0xb]);
        }
        *(undefined1 *)(plVar23 + 0xd) = (undefined1)local_60;
        *(int *)((longlong)plVar23 + 100) = local_68._4_4_;
        if (local_68._4_4_ == 0) {
          plVar23[0xb] = (longlong)&DAT_1800847c4;
          plVar23[0xc] = 0;
          if (local_70 != &DAT_1800847c4) {
            free(local_70);
          }
        }
        else {
          plVar23[0xb] = (longlong)local_70;
          *(undefined4 *)(plVar23 + 0xc) = (undefined4)local_68;
        }
        if ((param_12 == 0) &&
           (uVar14 = FUN_18000c870((longlong *)param_2,"n"), (uVar14 >> 0x1f & 1) == 0)) {
          uVar7 = 1;
        }
        else {
          uVar7 = 0;
        }
        *(undefined1 *)(plVar23 + 7) = uVar7;
        plVar23[9] = param_13;
        *(undefined4 *)(plVar23 + 10) = param_14;
        if (*(int *)(param_1 + 4) == 0xe) {
          lVar25 = param_1[2];
          lVar18 = (longlong)*(int *)(*(longlong *)(lVar25 + 0x18) + 8);
          uVar19 = *(uint *)(lVar18 + 0x88 + lVar25);
          pvVar16 = *(void **)(lVar18 + 0x80 + lVar25);
          *(undefined1 *)(plVar23 + 0x10) = *(undefined1 *)(lVar18 + 0x90 + lVar25);
          if (((int)uVar19 < 1) ||
             ((*(uint *)((longlong)plVar23 + 0x7c) < uVar19 + 1 &&
              (uVar9 = FUN_180005e30(plVar23 + 0xe,uVar19 + 1), uVar9 == 0)))) {
            *(undefined4 *)(plVar23 + 0xf) = 0;
            *(undefined1 *)plVar23[0xe] = 0;
          }
          else {
            pvVar5 = (void *)plVar23[0xe];
            *(uint *)(plVar23 + 0xf) = uVar19;
            *(undefined1 *)((ulonglong)uVar19 + (longlong)pvVar5) = 0;
            memcpy(pvVar5,pvVar16,(ulonglong)uVar19);
          }
          uVar11 = (ulonglong)param_5;
        }
        if (local_a0 == (int *)0x0) {
          uVar19 = 8;
          if ((int)uVar11 != 0) {
            uVar19 = 0;
          }
          uVar9 = 4;
          if (*(char *)(local_90 + 0x11aa) != '\0') {
            uVar9 = 0;
          }
          if ((int)uVar11 == 0) {
            uVar9 = uVar19;
          }
          *(uint *)(plVar13 + 8) = *(uint *)(plVar13 + 8) | uVar9;
          pwVar17 = (wchar_t *)FUN_1800084f0(0x520c);
          FUN_180023520(plVar12,pwVar17,0x32,uVar11);
        }
        else {
          *(uint *)(plVar13 + 8) = *(uint *)(plVar13 + 8) | 0x82;
          uVar19 = 0;
          if ('\0' < (char)plVar23[7]) {
            uVar19 = 0x40;
          }
          uVar9 = *(uint *)(plVar13 + 8);
          *(uint *)(plVar13 + 8) = uVar19 | uVar9;
          pcVar6 = *(char **)(local_a0 + 4);
          if (pcVar6 == (char *)0x0) {
            *(uint *)(plVar13 + 8) = uVar19 | uVar9 | 8;
          }
          else {
            plVar1 = plVar13 + 0x14;
            sVar15 = strlen(pcVar6);
            *(undefined1 *)(plVar13 + 0x16) = 0;
            iVar8 = (int)sVar15;
            if ((iVar8 < 1) ||
               ((*(uint *)((longlong)plVar13 + 0xac) < iVar8 + 1U &&
                (uVar19 = FUN_180005e30(plVar1,iVar8 + 1U), uVar19 == 0)))) {
              *(undefined4 *)(plVar13 + 0x15) = 0;
              *(undefined1 *)*plVar1 = 0;
            }
            else {
              pvVar16 = (void *)*plVar1;
              *(int *)(plVar13 + 0x15) = iVar8;
              *(undefined1 *)((sVar15 & 0xffffffff) + (longlong)pvVar16) = 0;
              memcpy(pvVar16,pcVar6,sVar15 & 0xffffffff);
            }
          }
          if (*(uint *)((longlong)plVar13 + 0xc4) < 0xa2) {
            FUN_1800077f0(plVar12,0xa2);
          }
          pvVar16 = (void *)FUN_1800084f0(0x51ce);
          uVar11 = 0xffffffffffffffff;
          if (pvVar16 == (void *)0x0) {
LAB_180054f92:
            *(undefined4 *)(plVar13 + 0x18) = 0;
            *(undefined2 *)*plVar12 = 0;
          }
          else {
            uVar14 = 0xffffffffffffffff;
            do {
              uVar14 = uVar14 + 1;
            } while (*(short *)((longlong)pvVar16 + uVar14 * 2) != 0);
            iVar8 = (int)uVar14;
            if (iVar8 < 1) goto LAB_180054f92;
            uVar19 = iVar8 * 2 + 2;
            if ((*(uint *)((longlong)plVar13 + 0xc4) < uVar19) &&
               (uVar19 = FUN_1800077f0(plVar12,uVar19), uVar19 == 0)) goto LAB_180054f92;
            pvVar5 = (void *)*plVar12;
            *(int *)(plVar13 + 0x18) = iVar8;
            *(undefined2 *)((longlong)pvVar5 + (uVar14 & 0xffffffff) * 2) = 0;
            memcpy(pvVar5,pvVar16,(ulonglong)(uint)(iVar8 * 2));
          }
          uVar19 = (int)plVar13[0x18] * 2 + 4;
          if ((uVar19 <= *(uint *)((longlong)plVar13 + 0xc4)) ||
             (uVar19 = FUN_1800077f0(plVar12,uVar19), uVar19 != 0)) {
            uVar19 = *(uint *)(plVar13 + 0x18);
            *(uint *)(plVar13 + 0x18) = uVar19 + 1;
            *(undefined4 *)(*plVar12 + (ulonglong)uVar19 * 2) = 0x20;
          }
          piVar24 = local_a0;
          pvVar16 = *(void **)(local_a0 + 6);
          if (pvVar16 != (void *)0x0) {
            uVar14 = 0xffffffffffffffff;
            do {
              uVar14 = uVar14 + 1;
            } while (*(short *)((longlong)pvVar16 + uVar14 * 2) != 0);
            iVar8 = (int)uVar14;
            if (0 < iVar8) {
              uVar19 = iVar8 * 2 + ((int)plVar13[0x18] + 1) * 2;
              if ((uVar19 <= *(uint *)((longlong)plVar13 + 0xc4)) ||
                 (uVar19 = FUN_1800077f0(plVar12,uVar19), plVar23 = local_98, uVar19 != 0)) {
                pvVar5 = (void *)(*plVar12 + (ulonglong)*(uint *)(plVar13 + 0x18) * 2);
                *(uint *)(plVar13 + 0x18) = iVar8 + *(uint *)(plVar13 + 0x18);
                *(undefined2 *)((longlong)pvVar5 + (uVar14 & 0xffffffff) * 2) = 0;
                memcpy(pvVar5,pvVar16,(ulonglong)(uint)(iVar8 * 2));
                plVar23 = local_98;
              }
            }
          }
          if (*(byte *)((longlong)piVar24 + 9) < 0x1e) {
            if (param_6 == 0) {
              uVar3 = *(ushort *)(piVar24 + 3);
              if (uVar3 != 0) {
                *(ushort *)((longlong)plVar23 + 0x3a) = uVar3;
                param_6 = (uint)uVar3;
                if (param_6 != 0) goto LAB_18005505a;
              }
            }
            else {
LAB_18005505a:
              if (6 < param_6 - 0x18) {
                FUN_180012450(plVar12,L" %u fps",0xf,(ulonglong)param_6);
              }
            }
          }
          plVar23 = local_98;
          if (0x80 < *piVar24) {
            uVar19 = *(uint *)(plVar13 + 8);
            *(uint *)(plVar13 + 8) = uVar19 | 0x100;
            if ((0x1e < *(byte *)((longlong)piVar24 + 9)) && (*(char *)(local_90 + 0x11aa) == '\0'))
            {
              *(uint *)(plVar13 + 8) = uVar19 | 0x104;
            }
            if (param_8 != 0) {
              pcVar6 = *(char **)(&DAT_18006c7a8 + (longlong)param_8 * 8);
              if (pcVar6 == (char *)0x0) {
                *(undefined1 *)(local_98 + 5) = 0;
LAB_18005511f:
                *(undefined4 *)(plVar23 + 4) = 0;
                *(undefined1 *)plVar23[3] = 0;
              }
              else {
                sVar15 = strlen(pcVar6);
                *(undefined1 *)(plVar23 + 5) = 0;
                iVar8 = (int)sVar15;
                if ((iVar8 < 1) ||
                   ((*(uint *)((longlong)plVar23 + 0x24) < iVar8 + 1U &&
                    (uVar19 = FUN_180005e30(plVar23 + 3,iVar8 + 1U), uVar19 == 0))))
                goto LAB_18005511f;
                pvVar16 = (void *)plVar23[3];
                *(int *)(plVar23 + 4) = iVar8;
                *(undefined1 *)((sVar15 & 0xffffffff) + (longlong)pvVar16) = 0;
                memcpy(pvVar16,pcVar6,sVar15 & 0xffffffff);
              }
              pcVar6 = *(char **)(&DAT_18006c7d8 + (longlong)param_8 * 8);
              piVar24 = local_a0;
              if (pcVar6 != (char *)0x0) {
                plVar23 = plVar13 + 0x14;
                sVar15 = strlen(pcVar6);
                *(undefined1 *)(plVar13 + 0x16) = 0;
                iVar8 = (int)sVar15;
                if ((iVar8 < 1) ||
                   ((*(uint *)((longlong)plVar13 + 0xac) < iVar8 + 1U &&
                    (uVar19 = FUN_180005e30(plVar23,iVar8 + 1U), uVar19 == 0)))) {
                  *(undefined4 *)(plVar13 + 0x15) = 0;
                  *(undefined1 *)*plVar23 = 0;
                  piVar24 = local_a0;
                }
                else {
                  pvVar16 = (void *)*plVar23;
                  *(int *)(plVar13 + 0x15) = iVar8;
                  *(undefined1 *)((sVar15 & 0xffffffff) + (longlong)pvVar16) = 0;
                  memcpy(pvVar16,pcVar6,sVar15 & 0xffffffff);
                  piVar24 = local_a0;
                }
              }
            }
            plVar23 = local_98;
            if (*(char *)((longlong)piVar24 + 0xe) == '\0') {
              *(undefined1 *)((longlong)local_98 + 0x36) = 1;
              uVar19 = (int)plVar13[0x18] * 2 + 6;
              if ((uVar19 <= *(uint *)((longlong)plVar13 + 0xc4)) ||
                 (uVar19 = FUN_1800077f0(plVar12,uVar19), uVar19 != 0)) {
                puVar2 = (undefined4 *)(*plVar12 + (ulonglong)*(uint *)(plVar13 + 0x18) * 2);
                *(uint *)(plVar13 + 0x18) = *(uint *)(plVar13 + 0x18) + 2;
                *(undefined2 *)(puVar2 + 1) = 0;
                *puVar2 = 0x280020;
              }
              pvVar16 = (void *)FUN_1800084f0((*(byte *)((longlong)local_a0 + 9) < 0x1e) + 0x520d);
              if (pvVar16 != (void *)0x0) {
                uVar14 = 0xffffffffffffffff;
                do {
                  uVar14 = uVar14 + 1;
                } while (*(short *)((longlong)pvVar16 + uVar14 * 2) != 0);
                iVar8 = (int)uVar14;
                if (0 < iVar8) {
                  uVar19 = iVar8 * 2 + ((int)plVar13[0x18] + 1) * 2;
                  if ((uVar19 <= *(uint *)((longlong)plVar13 + 0xc4)) ||
                     (uVar19 = FUN_1800077f0(plVar12,uVar19), uVar19 != 0)) {
                    pvVar5 = (void *)(*plVar12 + (ulonglong)*(uint *)(plVar13 + 0x18) * 2);
                    *(uint *)(plVar13 + 0x18) = iVar8 + *(uint *)(plVar13 + 0x18);
                    *(undefined2 *)((longlong)pvVar5 + (uVar14 & 0xffffffff) * 2) = 0;
                    memcpy(pvVar5,pvVar16,(ulonglong)(uint)(iVar8 * 2));
                  }
                }
              }
              uVar19 = (int)plVar13[0x18] * 2 + 4;
              if ((uVar19 <= *(uint *)((longlong)plVar13 + 0xc4)) ||
                 (uVar19 = FUN_1800077f0(plVar12,uVar19), uVar19 != 0)) {
                uVar19 = *(uint *)(plVar13 + 0x18);
                *(uint *)(plVar13 + 0x18) = uVar19 + 1;
                *(undefined4 *)(*plVar12 + (ulonglong)uVar19 * 2) = 0x29;
              }
            }
          }
          lVar25 = local_90;
          if (*(char *)((longlong)local_a0 + 0xf) != '\0') {
            uVar19 = 0x10;
            if (*(char *)(local_90 + 0x11a9) != '\0') {
              uVar19 = 0;
            }
            *(uint *)(plVar13 + 8) = *(uint *)(plVar13 + 8) | uVar19;
            *(undefined1 *)((longlong)plVar23 + 0x34) = 1;
            *(undefined1 *)((longlong)plVar13 + 0x3c) = 1;
            uVar19 = (int)plVar13[0x18] * 2 + 6;
            if ((uVar19 <= *(uint *)((longlong)plVar13 + 0xc4)) ||
               (uVar19 = FUN_1800077f0(plVar12,uVar19), uVar19 != 0)) {
              puVar2 = (undefined4 *)(*plVar12 + (ulonglong)*(uint *)(plVar13 + 0x18) * 2);
              *(uint *)(plVar13 + 0x18) = *(uint *)(plVar13 + 0x18) + 2;
              *(undefined2 *)(puVar2 + 1) = 0;
              *puVar2 = 0x20002c;
            }
            pvVar16 = (void *)FUN_1800084f0(0x51ca);
            if (pvVar16 != (void *)0x0) {
              do {
                uVar11 = uVar11 + 1;
              } while (*(short *)((longlong)pvVar16 + uVar11 * 2) != 0);
              iVar8 = (int)uVar11;
              if (0 < iVar8) {
                uVar19 = iVar8 * 2 + ((int)plVar13[0x18] + 1) * 2;
                if ((uVar19 <= *(uint *)((longlong)plVar13 + 0xc4)) ||
                   (uVar19 = FUN_1800077f0(plVar12,uVar19), lVar25 = local_90, uVar19 != 0)) {
                  pvVar5 = (void *)(*plVar12 + (ulonglong)*(uint *)(plVar13 + 0x18) * 2);
                  *(uint *)(plVar13 + 0x18) = iVar8 + *(uint *)(plVar13 + 0x18);
                  *(undefined2 *)((longlong)pvVar5 + (uVar11 & 0xffffffff) * 2) = 0;
                  memcpy(pvVar5,pvVar16,(ulonglong)(uint)(iVar8 * 2));
                  lVar25 = local_90;
                }
              }
            }
          }
          if (((int)plVar13[0x15] != 0) &&
             (uVar11 = FUN_18000f0d0((ulonglong *)(plVar13 + 0x14),(longlong *)(lVar25 + 0x11e8)),
             (char)uVar11 == '\0')) {
            *(uint *)(plVar13 + 8) = *(uint *)(plVar13 + 8) | 0x20;
          }
        }
        if ((*(byte *)(DAT_180084840 + 0x119c) & 4) != 0) {
          if ((param_10 != '\0') || (uVar22 = 0x23, param_11 != '\0')) {
            uVar22 = 0x24;
          }
          FUN_180012450(plVar12,L" %c%u",10,uVar22);
        }
        if (((short)plVar13[8] == 0) && (param_12 == 0)) {
          FUN_18001c500(DAT_180084840,plVar13);
        }
        goto LAB_180055450;
      }
    }
  }
  plVar13 = (longlong *)0x0;
LAB_180055450:
  if (local_88 != &DAT_1800847c4) {
    free(local_88);
  }
  return plVar13;
}


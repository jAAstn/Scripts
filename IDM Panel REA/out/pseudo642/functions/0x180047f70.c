// rea decompile_all
// name: FUN_180047f70
// address: 0x180047f70
// body: available
// range: 0x180047f70-0x180048b7c inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180047f70(longlong param_1,char param_2)

{
  int *piVar1;
  undefined1 uVar2;
  undefined4 *puVar3;
  void *_Dst;
  undefined2 *puVar4;
  char cVar5;
  int iVar6;
  uint uVar7;
  ulonglong *puVar8;
  longlong *plVar9;
  LPWSTR pWVar10;
  LPWSTR pWVar11;
  ulonglong uVar12;
  longlong lVar13;
  byte *pbVar14;
  byte *pbVar15;
  bool bVar16;
  uint uVar17;
  uint uVar18;
  byte *pbVar19;
  ulonglong uVar20;
  ulonglong uVar21;
  ulonglong uVar22;
  longlong *plVar23;
  LPWSTR _Memory;
  undefined8 local_res20;
  uint local_138;
  uint local_134;
  undefined8 local_130;
  undefined2 *local_128;
  uint local_120;
  uint local_11c;
  char local_118;
  int local_110;
  undefined8 local_108;
  undefined8 local_100;
  LPWSTR local_f8;
  uint local_f0;
  byte *local_e0;
  uint local_d8;
  char local_d0;
  byte *local_c8;
  ulonglong local_c0;
  ulonglong local_b8;
  ulonglong local_b0;
  longlong local_a8;
  longlong local_a0;
  longlong local_98;
  undefined2 *local_90;
  int local_88;
  byte *local_78 [3];
  ulonglong local_60;
  LPCWSTR local_58;
  uint local_50;
  byte local_48;
  
  if (param_2 == '\0') {
    bVar16 = false;
    uVar17 = 0;
    local_98 = DAT_180084840;
    uVar7 = *(uint *)(DAT_180084840 + 0x1194);
    lVar13 = *(longlong *)(*(longlong *)(param_1 + 0x10) + 0x20);
    piVar1 = (int *)(lVar13 + 0x20);
    *piVar1 = *piVar1 + 1;
    local_110 = *(int *)(lVar13 + 0x20);
    local_138 = uVar7;
    local_a0 = FUN_1800084f0(0x51ce);
    local_a8 = -1;
    do {
      local_a8 = local_a8 + 1;
    } while (*(short *)(local_a0 + local_a8 * 2) != 0);
    lVar13 = *(longlong *)(param_1 + 0x10);
    uVar20 = *(ulonglong *)(lVar13 + 0x40);
    uVar2 = *(undefined1 *)(lVar13 + 0x33);
    pbVar19 = &DAT_1800847b0;
    if (*(byte **)(lVar13 + 0x38) != (byte *)0x0) {
      pbVar19 = *(byte **)(lVar13 + 0x38);
    }
    local_c8 = pbVar19;
    local_b0 = uVar20;
    FUN_18001f660(&local_58,(byte *)"title",pbVar19,uVar20,uVar2,0,0x7fffffff);
    if (((local_50 != 0) &&
        (lVar13 = (longlong)*(int *)(*(longlong *)(*(longlong *)(param_1 + 0x10) + 0x18) + 8) +
                  *(longlong *)(param_1 + 0x10), local_50 != 0)) &&
       ((*(byte *)(lVar13 + 0xe0) < 0xbf || (*(int *)(lVar13 + 0xd0) == 0)))) {
      *(undefined1 *)(lVar13 + 0xe0) = 0xbe;
      FUN_180007870((longlong *)(lVar13 + 200),local_58,local_50,local_48,0);
    }
    FUN_18000a620((int *)&local_res20,"video",(char *)pbVar19,uVar20,0);
    pbVar14 = local_e0;
    if (0 < local_res20._4_4_) {
      FUN_18001f660(&local_e0,(byte *)"duration",pbVar19 + ((ulonglong)local_res20 & 0xffffffff),
                    (ulonglong)local_res20 >> 0x20,0,0,0x7fffffff);
      pbVar14 = local_e0;
      local_res20 = (LPWSTR)((ulonglong)local_res20 & 0xffffffff00000000);
      uVar17 = 0;
      if ((local_d8 != 0) &&
         (iVar6 = FUN_18000f840(local_e0,(int *)&local_res20,local_d8), iVar6 != 0)) {
        uVar17 = (uint)local_res20;
      }
      bVar16 = true;
    }
    local_134 = uVar17;
    if ((bVar16) && (pbVar14 != (byte *)&DAT_1800847c4)) {
      free(pbVar14);
    }
    FUN_18004a2b0((longlong *)&local_90,uVar17,0);
    FUN_18000a620((int *)&local_130,"progressive",(char *)pbVar19,uVar20,1);
    uVar21 = local_130;
    if (0 < local_130._4_4_) {
      iVar6 = (int)local_130;
      puVar8 = (ulonglong *)
               FUN_18000a800((int *)&local_b8,pbVar19 + (local_130 & 0xffffffff),local_130 >> 0x20,0
                             ,'\0');
      *(int *)puVar8 = (int)*puVar8 + iVar6;
      uVar22 = *puVar8;
      if (0 < (int)(uVar22 >> 0x20)) {
        local_100 = uVar22 >> 0x20;
        do {
          local_c0 = uVar22 & 0xffffffff;
          uVar20 = uVar22 >> 0x20;
          pbVar14 = pbVar19 + local_c0;
          local_60 = uVar20;
          FUN_18001f660(local_78,(byte *)"profile",pbVar14,uVar20,uVar2,0,0x7fffffff);
          pbVar15 = local_78[0];
          local_res20 = (LPWSTR)((ulonglong)local_res20 & 0xffffffff00000000);
          if ((uint)local_78[1] != 0) {
            FUN_18000f840(local_78[0],(int *)&local_res20,(uint)local_78[1]);
          }
          if (pbVar15 != (byte *)&DAT_1800847c4) {
            free(pbVar15);
          }
          FUN_18001f660(&local_e0,&DAT_180073960,pbVar14,uVar20,uVar2,0,0x7fffffff);
          FUN_18001f660(&local_f8,(byte *)"quality",pbVar14,uVar20,uVar2,0,0x7fffffff);
          plVar9 = FUN_1800499a0(*(longlong *)(*(longlong *)(param_1 + 0x10) + 0x20),
                                 *(longlong *)(param_1 + 0x10),(undefined2 **)&local_e0,local_110,0,
                                 '\x01',(longlong *)0x0);
          if (plVar9 == (longlong *)0x0) {
            if (local_f8 != &DAT_1800847c4) {
              free(local_f8);
            }
            if (local_e0 != (byte *)&DAT_1800847c4) {
              free(local_e0);
            }
          }
          else {
            plVar23 = plVar9 + 0x14;
            *(undefined4 *)((longlong)plVar9 + 0x4c) = 1;
            *(undefined1 *)(plVar9 + 0x16) = 0;
            if ((*(uint *)((longlong)plVar9 + 0xac) < 4) &&
               (uVar7 = FUN_180005e30(plVar23,4), uVar7 == 0)) {
              *(undefined4 *)(plVar9 + 0x15) = 0;
              *(undefined1 *)*plVar23 = 0;
            }
            else {
              puVar4 = (undefined2 *)*plVar23;
              *(undefined4 *)(plVar9 + 0x15) = 3;
              *(undefined1 *)((longlong)puVar4 + 3) = 0;
              *puVar4 = 0x504d;
              *(undefined1 *)(puVar4 + 1) = 0x34;
            }
            iVar6 = local_88;
            puVar4 = local_90;
            pWVar10 = FUN_180007380(&local_f8);
            local_res20 = local_f8;
            if (pWVar10 != local_f8) {
              local_res20 = pWVar10;
            }
            FUN_180023520(plVar9 + 0x17,L"%s%s%s %s%s",
                          (ulonglong)((int)local_a8 + 10 + local_f0 + iVar6),puVar4);
            pWVar10 = local_f8;
            if ((local_res20 != local_f8) && (local_res20 != (LPWSTR)0x0)) {
              free(local_res20);
            }
            FUN_18001c500(local_98,plVar9);
            if (pWVar10 != &DAT_1800847c4) {
              free(pWVar10);
            }
            pbVar19 = local_c8;
            if (local_e0 != (byte *)&DAT_1800847c4) {
              free(local_e0);
              pbVar19 = local_c8;
            }
          }
          uVar7 = local_130._4_4_ + (((int)uVar21 - (int)local_60) - (int)local_c0);
          uVar17 = (int)uVar22 + (int)local_100;
          local_108 = CONCAT44(uVar7,uVar17);
          uVar21 = local_108;
          local_130 = local_108;
          puVar8 = (ulonglong *)
                   FUN_18000a800((int *)&local_b8,pbVar19 + uVar17,(ulonglong)uVar7,0,'\0');
          *(uint *)puVar8 = (int)*puVar8 + uVar17;
          uVar22 = *puVar8;
          local_100 = uVar22 >> 0x20;
          uVar20 = local_b0;
          uVar7 = local_138;
        } while (0 < (int)(uVar22 >> 0x20));
      }
    }
    FUN_18000a620((int *)&local_res20,"dash",(char *)pbVar19,uVar20,0);
    if ((0 < local_res20._4_4_) && (0x62807ff < uVar7)) {
      iVar6 = (int)local_res20;
      uVar21 = (ulonglong)local_res20 >> 0x20;
      pbVar15 = pbVar19 + ((ulonglong)local_res20 & 0xffffffff);
      FUN_18001f660(local_78,(byte *)"default_cdn",pbVar15,uVar21,uVar2,0,0);
      puVar8 = (ulonglong *)FUN_18000a620((int *)&local_res20,"cdns",(char *)pbVar15,uVar21,0);
      pbVar14 = local_78[0];
      *(int *)puVar8 = (int)*puVar8 + iVar6;
      uVar20 = *puVar8;
      puVar8 = (ulonglong *)
               FUN_18000a620((int *)&local_res20,(char *)local_78[0],
                             (char *)(pbVar19 + (uVar20 & 0xffffffff)),uVar20 >> 0x20,0);
      *(int *)puVar8 = (int)*puVar8 + (int)uVar20;
      uVar20 = *puVar8;
      puVar8 = (ulonglong *)FUN_18000a620((int *)&local_res20,"streams",(char *)pbVar15,uVar21,1);
      *(int *)puVar8 = (int)*puVar8 + iVar6;
      uVar21 = *puVar8;
      local_108 = uVar21;
      FUN_18001f660(&local_128,&DAT_180073960,pbVar19 + (uVar20 & 0xffffffff),uVar20 >> 0x20,uVar2,0
                    ,0);
      if ((local_120 != 0) && (0 < (int)(uVar21 >> 0x20))) {
        if ((local_120 + 3 <= local_11c) ||
           (uVar7 = FUN_180005e30(&local_128,local_120 + 3), uVar7 != 0)) {
          uVar20 = (ulonglong)local_120;
          local_120 = local_120 + 2;
          *(undefined1 *)(uVar20 + 2 + (longlong)local_128) = 0;
          *(undefined2 *)(uVar20 + (longlong)local_128) = 0x2323;
        }
        uVar7 = local_120;
        local_res20 = (LPWSTR)CONCAT44(local_res20._4_4_,local_120);
        puVar8 = (ulonglong *)
                 FUN_18000a800((int *)&local_c0,pbVar19 + (uVar21 & 0xffffffff),uVar21 >> 0x20,0,
                               '\0');
        *(int *)puVar8 = (int)*puVar8 + (int)uVar21;
        uVar20 = *puVar8;
        pbVar14 = local_78[0];
        if (0 < (int)(uVar20 >> 0x20)) {
          local_130 = uVar20 >> 0x20;
          do {
            local_b0 = uVar20 & 0xffffffff;
            uVar22 = uVar20 >> 0x20;
            pbVar19 = pbVar19 + local_b0;
            local_b8 = uVar22;
            FUN_18001f660(&local_e0,&DAT_18007393c,pbVar19,uVar22,uVar2,0,0x7fffffff);
            FUN_18001f660(&local_f8,(byte *)"quality",pbVar19,uVar22,uVar2,0,0x7fffffff);
            uVar17 = FUN_180006aa0((longlong *)&local_e0,0x2d,0,0xffffffff,'\0');
            pbVar19 = local_e0;
            uVar22 = (ulonglong)uVar17;
            if (((uVar17 < local_d8) && (local_e0[uVar22] = 0, uVar17 != 0)) &&
               (plVar9 = malloc(0x60), cVar5 = local_d0, plVar9 != (longlong *)0x0)) {
              *(undefined4 *)(plVar9 + 0xb) = 1;
              plVar9[1] = (longlong)&DAT_180075fb8;
              plVar9[3] = (longlong)&DAT_1800847c4;
              plVar9[4] = 0;
              *(undefined2 *)(plVar9 + 2) = 3;
              *(undefined2 *)(plVar9 + 5) = 0;
              *plVar9 = (longlong)VimeoRecord::vftable;
              plVar9[6] = (longlong)&DAT_1800847c4;
              plVar9[7] = 0;
              *(undefined2 *)(plVar9 + 8) = 0;
              plVar9[9] = 0;
              *(undefined4 *)(plVar9 + 10) = 0;
              if (uVar7 < local_120) {
                *(undefined1 *)((ulonglong)uVar7 + (longlong)local_128) = 0;
                local_120 = uVar7;
              }
              if (0 < (int)uVar17) {
                uVar7 = uVar17 * 3;
                if (((int)local_d0 << 8 | (int)local_118) != 0x102) {
                  uVar7 = uVar17;
                }
                uVar7 = uVar7 + local_120 + 1;
                if ((uVar7 <= local_11c) || (uVar7 = FUN_180005e30(&local_128,uVar7), uVar7 != 0)) {
                  uVar12 = (ulonglong)local_120;
                  local_120 = local_120 + uVar17;
                  *(undefined1 *)(uVar22 + (longlong)(uVar12 + (longlong)local_128)) = 0;
                  memcpy((void *)(uVar12 + (longlong)local_128),pbVar19,uVar22);
                }
              }
              *(undefined1 *)(plVar9 + 5) = 0;
              if ((*(uint *)((longlong)plVar9 + 0x24) < 8) &&
                 (uVar7 = FUN_180005e30(plVar9 + 3,8), uVar7 == 0)) {
                *(undefined4 *)(plVar9 + 4) = 0;
                *(undefined1 *)plVar9[3] = 0;
              }
              else {
                puVar3 = (undefined4 *)plVar9[3];
                *(undefined4 *)(plVar9 + 4) = 7;
                *(undefined1 *)((longlong)puVar3 + 7) = 0;
                *puVar3 = 0x6a6d6976;
                *(undefined2 *)(puVar3 + 1) = 0x6f73;
                *(undefined1 *)((longlong)puVar3 + 6) = 0x6e;
              }
              *(char *)(plVar9 + 8) = cVar5;
              if (((int)uVar17 < 1) ||
                 ((*(uint *)((longlong)plVar9 + 0x3c) < uVar17 + 1 &&
                  (uVar7 = FUN_180005e30(plVar9 + 6,uVar17 + 1), uVar7 == 0)))) {
                *(undefined4 *)(plVar9 + 7) = 0;
                *(undefined1 *)plVar9[6] = 0;
              }
              else {
                _Dst = (void *)plVar9[6];
                *(uint *)(plVar9 + 7) = uVar17;
                *(undefined1 *)(uVar22 + (longlong)_Dst) = 0;
                memcpy(_Dst,pbVar19,uVar22);
              }
              pWVar10 = local_f8;
              *(uint *)(plVar9 + 9) = local_134;
              local_138 = 0;
              if ((local_f0 == 0) ||
                 (iVar6 = FUN_18000f650((byte *)local_f8,(int *)&local_138,local_f0,10),
                 uVar7 = local_138, iVar6 == 0)) {
                uVar7 = 0;
              }
              *(uint *)((longlong)plVar9 + 0x4c) = uVar7;
              plVar23 = (longlong *)0x0;
              if (plVar9 != (longlong *)0xfffffffffffffff8) {
                plVar23 = plVar9;
              }
              plVar9 = FUN_1800499a0(*(longlong *)(*(longlong *)(param_1 + 0x10) + 0x20),
                                     *(longlong *)(param_1 + 0x10),&local_128,local_110,0,'\x01',
                                     plVar23);
              if (plVar23 != (longlong *)0x0) {
                piVar1 = (int *)((longlong)*(int *)(plVar23[1] + 4) + 8 + (longlong)plVar23);
                *piVar1 = *piVar1 + -1;
                if (*piVar1 == 0) {
                  (**(code **)*plVar23)(plVar23,1);
                }
              }
              if (plVar9 != (longlong *)0x0) {
                plVar23 = plVar9 + 0x14;
                *(undefined4 *)((longlong)plVar9 + 0x4c) = 1;
                *(undefined1 *)(plVar9 + 0x16) = 0;
                if ((*(uint *)((longlong)plVar9 + 0xac) < 4) &&
                   (uVar7 = FUN_180005e30(plVar23,4), uVar7 == 0)) {
                  *(undefined4 *)(plVar9 + 0x15) = 0;
                  *(undefined1 *)*plVar23 = 0;
                }
                else {
                  puVar4 = (undefined2 *)*plVar23;
                  *(undefined4 *)(plVar9 + 0x15) = 3;
                  *(undefined1 *)((longlong)puVar4 + 3) = 0;
                  *puVar4 = 0x504d;
                  *(undefined1 *)(puVar4 + 1) = 0x34;
                }
                pWVar11 = FUN_180007380(&local_f8);
                _Memory = pWVar10;
                if (pWVar11 != pWVar10) {
                  _Memory = pWVar11;
                }
                FUN_180023520(plVar9 + 0x17,L"%s%s%s %s",
                              (ulonglong)((int)local_a8 + 5 + local_f0 + local_88),local_90);
                if ((_Memory != pWVar10) && (_Memory != (LPWSTR)0x0)) {
                  free(_Memory);
                }
                FUN_18001c500(local_98,plVar9);
              }
              if (pWVar10 != &DAT_1800847c4) {
                free(pWVar10);
              }
              if (pbVar19 != (byte *)&DAT_1800847c4) {
                free(pbVar19);
              }
              uVar7 = (uint)local_res20;
            }
            else {
              if (local_f8 != &DAT_1800847c4) {
                free(local_f8);
              }
              if (pbVar19 != (byte *)&DAT_1800847c4) {
                free(pbVar19);
              }
            }
            pbVar19 = local_c8;
            uVar17 = local_108._4_4_ + (((int)uVar21 - (int)local_b0) - (int)local_b8);
            uVar18 = (int)uVar20 + (int)local_130;
            local_100 = CONCAT44(uVar17,uVar18);
            uVar21 = local_100;
            local_108 = local_100;
            puVar8 = (ulonglong *)
                     FUN_18000a800((int *)&local_c0,local_c8 + uVar18,(ulonglong)uVar17,0,'\0');
            *(uint *)puVar8 = (int)*puVar8 + uVar18;
            uVar20 = *puVar8;
            local_130 = uVar20 >> 0x20;
            pbVar14 = local_78[0];
          } while (0 < (int)(uVar20 >> 0x20));
        }
      }
      if (local_128 != &DAT_1800847c4) {
        free(local_128);
      }
      if (pbVar14 != (byte *)&DAT_1800847c4) {
        free(pbVar14);
      }
    }
    if (local_90 != &DAT_1800847c4) {
      free(local_90 + -2);
    }
    if (local_58 != &DAT_1800847c4) {
      free(local_58);
    }
  }
  return;
}


// rea decompile_all
// name: FUN_180049aa0
// address: 0x180049aa0
// body: available
// range: 0x180049aa0-0x18004a69a inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180049aa0(longlong param_1,char param_2)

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
  LPWSTR pWVar19;
  byte *pbVar20;
  ulonglong uVar21;
  ulonglong uVar22;
  ulonglong uVar23;
  longlong *plVar24;
  uint local_res20;
  uint uStackX_24;
  uint local_138 [2];
  LPWSTR local_130;
  uint local_128;
  uint local_124;
  char local_120;
  uint local_118;
  undefined8 local_110;
  int local_108;
  undefined8 local_100;
  undefined8 local_f8;
  byte *local_f0;
  uint local_e8;
  char local_e0;
  byte *local_d8;
  ulonglong local_d0;
  ulonglong local_c8;
  ulonglong local_c0;
  longlong local_b8;
  longlong local_b0;
  longlong local_a8;
  LPWSTR local_a0 [3];
  undefined8 *local_88;
  int local_80;
  byte *local_70 [3];
  ulonglong local_58;
  LPCWSTR local_50;
  uint local_48;
  byte local_40;
  
  if (param_2 == '\0') {
    bVar16 = false;
    uVar17 = 0;
    local_a8 = DAT_1800898c0;
    uVar7 = *(uint *)(DAT_1800898c0 + 0x118c);
    lVar13 = *(longlong *)(*(longlong *)(param_1 + 0x10) + 0x20);
    piVar1 = (int *)(lVar13 + 0x20);
    *piVar1 = *piVar1 + 1;
    local_108 = *(int *)(lVar13 + 0x20);
    local_138[0] = uVar7;
    local_b0 = FUN_180008730(0x51ce);
    local_b8 = -1;
    do {
      local_b8 = local_b8 + 1;
    } while (*(short *)(local_b0 + local_b8 * 2) != 0);
    lVar13 = *(longlong *)(param_1 + 0x10);
    uVar21 = *(ulonglong *)(lVar13 + 0x40);
    uVar2 = *(undefined1 *)(lVar13 + 0x33);
    pbVar20 = &DAT_180089830;
    if (*(byte **)(lVar13 + 0x38) != (byte *)0x0) {
      pbVar20 = *(byte **)(lVar13 + 0x38);
    }
    local_d8 = pbVar20;
    local_c0 = uVar21;
    FUN_18001fa40(&local_50,(byte *)"title",pbVar20,uVar21,uVar2,0,0x7fffffff);
    if (((local_48 != 0) &&
        (lVar13 = (longlong)*(int *)(*(longlong *)(*(longlong *)(param_1 + 0x10) + 0x18) + 8) +
                  *(longlong *)(param_1 + 0x10), local_48 != 0)) &&
       ((*(byte *)(lVar13 + 0xe0) < 0xbf || (*(int *)(lVar13 + 0xd0) == 0)))) {
      *(undefined1 *)(lVar13 + 0xe0) = 0xbe;
      FUN_180007aa0((longlong *)(lVar13 + 200),local_50,local_48,local_40,0);
    }
    FUN_18000a860((int *)&local_res20,"video",(char *)pbVar20,uVar21,0);
    pbVar14 = local_f0;
    if (0 < (int)uStackX_24) {
      FUN_18001fa40(&local_f0,(byte *)"duration",pbVar20 + local_res20,(ulonglong)uStackX_24,0,0,
                    0x7fffffff);
      pbVar14 = local_f0;
      local_res20 = 0;
      uVar17 = 0;
      if ((local_e8 != 0) &&
         (iVar6 = FUN_18000f940(local_f0,(int *)&local_res20,local_e8), iVar6 != 0)) {
        uVar17 = local_res20;
      }
      bVar16 = true;
    }
    local_118 = uVar17;
    if ((bVar16) && (pbVar14 != (byte *)&DAT_180089844)) {
      free(pbVar14);
    }
    FUN_18004bd90((longlong *)&local_88,uVar17,0);
    FUN_18000a860((int *)&local_110,"progressive",(char *)pbVar20,uVar21,1);
    uVar22 = local_110;
    if (0 < local_110._4_4_) {
      iVar6 = (int)local_110;
      puVar8 = (ulonglong *)
               FUN_18000aa40((int *)&local_c8,pbVar20 + (local_110 & 0xffffffff),local_110 >> 0x20,0
                             ,'\0');
      *(int *)puVar8 = (int)*puVar8 + iVar6;
      uVar23 = *puVar8;
      if (0 < (int)(uVar23 >> 0x20)) {
        local_f8 = uVar23 >> 0x20;
        do {
          local_d0 = uVar23 & 0xffffffff;
          uVar21 = uVar23 >> 0x20;
          pbVar14 = pbVar20 + local_d0;
          local_58 = uVar21;
          FUN_18001fa40(local_70,(byte *)"profile",pbVar14,uVar21,uVar2,0,0x7fffffff);
          pbVar15 = local_70[0];
          local_res20 = 0;
          if ((uint)local_70[1] != 0) {
            FUN_18000f940(local_70[0],(int *)&local_res20,(uint)local_70[1]);
          }
          if (pbVar15 != (byte *)&DAT_180089844) {
            free(pbVar15);
          }
          FUN_18001fa40(&local_f0,&DAT_180077bf0,pbVar14,uVar21,uVar2,0,0x7fffffff);
          FUN_18001fa40(&local_130,(byte *)"quality",pbVar14,uVar21,uVar2,0,0x7fffffff);
          plVar9 = FUN_18004b480(*(longlong *)(*(longlong *)(param_1 + 0x10) + 0x20),
                                 *(longlong *)(param_1 + 0x10),(undefined8 **)&local_f0,local_108,0,
                                 '\x01',(longlong *)0x0);
          if (plVar9 == (longlong *)0x0) {
            if (local_130 != (LPWSTR)&DAT_180089844) {
              free(local_130);
            }
            if (local_f0 != (byte *)&DAT_180089844) {
              free(local_f0);
            }
          }
          else {
            plVar24 = plVar9 + 0x14;
            *(undefined4 *)((longlong)plVar9 + 0x4c) = 1;
            *(undefined1 *)(plVar9 + 0x16) = 0;
            if ((*(uint *)((longlong)plVar9 + 0xac) < 4) &&
               (uVar7 = FUN_180006060(plVar24,4), uVar7 == 0)) {
              *(undefined4 *)(plVar9 + 0x15) = 0;
              *(undefined1 *)*plVar24 = 0;
            }
            else {
              puVar4 = (undefined2 *)*plVar24;
              *(undefined4 *)(plVar9 + 0x15) = 3;
              *(undefined1 *)((longlong)puVar4 + 3) = 0;
              *puVar4 = 0x504d;
              *(undefined1 *)(puVar4 + 1) = 0x34;
            }
            iVar6 = local_80;
            pWVar10 = FUN_1800075b0(&local_130);
            pWVar19 = local_130;
            if (pWVar10 != local_130) {
              pWVar19 = pWVar10;
            }
            FUN_180024100(plVar9 + 0x17,L"%s%s%s %s%s",
                          (ulonglong)((int)local_b8 + 10 + local_128 + iVar6),local_88);
            pWVar10 = local_130;
            if ((pWVar19 != local_130) && (pWVar19 != (LPWSTR)0x0)) {
              free(pWVar19);
            }
            FUN_18001cc70(local_a8,plVar9);
            if (pWVar10 != (LPWSTR)&DAT_180089844) {
              free(pWVar10);
            }
            pbVar20 = local_d8;
            if (local_f0 != (byte *)&DAT_180089844) {
              free(local_f0);
              pbVar20 = local_d8;
            }
          }
          uVar7 = local_110._4_4_ + (((int)uVar22 - (int)local_58) - (int)local_d0);
          uVar17 = (int)uVar23 + (int)local_f8;
          local_100 = CONCAT44(uVar7,uVar17);
          uVar22 = local_100;
          local_110 = local_100;
          puVar8 = (ulonglong *)
                   FUN_18000aa40((int *)&local_c8,pbVar20 + uVar17,(ulonglong)uVar7,0,'\0');
          *(uint *)puVar8 = (int)*puVar8 + uVar17;
          uVar23 = *puVar8;
          local_f8 = uVar23 >> 0x20;
          uVar21 = local_c0;
          uVar7 = local_138[0];
        } while (0 < (int)(uVar23 >> 0x20));
      }
    }
    FUN_18000a860((int *)&local_res20,"dash",(char *)pbVar20,uVar21,0);
    uVar17 = local_res20;
    if ((0 < (int)uStackX_24) && (0x62807ff < uVar7)) {
      uVar22 = (ulonglong)uStackX_24;
      pbVar15 = pbVar20 + local_res20;
      FUN_18001fa40(local_70,(byte *)"default_cdn",pbVar15,uVar22,uVar2,0,0);
      puVar8 = (ulonglong *)FUN_18000a860((int *)&local_res20,"cdns",(char *)pbVar15,uVar22,0);
      pbVar14 = local_70[0];
      *(uint *)puVar8 = (int)*puVar8 + uVar17;
      uVar21 = *puVar8;
      puVar8 = (ulonglong *)
               FUN_18000a860((int *)&local_res20,(char *)local_70[0],
                             (char *)(pbVar20 + (uVar21 & 0xffffffff)),uVar21 >> 0x20,0);
      *(int *)puVar8 = (int)*puVar8 + (int)uVar21;
      uVar21 = *puVar8;
      puVar8 = (ulonglong *)FUN_18000a860((int *)&local_res20,"streams",(char *)pbVar15,uVar22,1);
      *(uint *)puVar8 = (int)*puVar8 + uVar17;
      uVar22 = *puVar8;
      local_100 = uVar22;
      FUN_18001fa40(&local_130,&DAT_180077bf0,pbVar20 + (uVar21 & 0xffffffff),uVar21 >> 0x20,uVar2,0
                    ,0);
      if ((local_128 != 0) && (0 < (int)(uVar22 >> 0x20))) {
        if ((local_128 + 3 <= local_124) ||
           (uVar7 = FUN_180006060(&local_130,local_128 + 3), uVar7 != 0)) {
          uVar21 = (ulonglong)local_128;
          local_128 = local_128 + 2;
          *(undefined1 *)(uVar21 + 2 + (longlong)local_130) = 0;
          *(undefined2 *)(uVar21 + (longlong)local_130) = 0x2323;
        }
        uVar7 = local_128;
        local_res20 = local_128;
        puVar8 = (ulonglong *)
                 FUN_18000aa40((int *)&local_d0,pbVar20 + (uVar22 & 0xffffffff),uVar22 >> 0x20,0,
                               '\0');
        *(int *)puVar8 = (int)*puVar8 + (int)uVar22;
        uVar21 = *puVar8;
        pbVar14 = local_70[0];
        if (0 < (int)(uVar21 >> 0x20)) {
          local_110 = uVar21 >> 0x20;
          do {
            local_c0 = uVar21 & 0xffffffff;
            uVar23 = uVar21 >> 0x20;
            pbVar20 = pbVar20 + local_c0;
            local_c8 = uVar23;
            FUN_18001fa40(&local_f0,&DAT_180077bcc,pbVar20,uVar23,uVar2,0,0x7fffffff);
            FUN_18001fa40(local_a0,(byte *)"quality",pbVar20,uVar23,uVar2,0,0x7fffffff);
            uVar17 = FUN_180006cd0((longlong *)&local_f0,0x2d,0,0xffffffff,'\0');
            pbVar20 = local_f0;
            uVar23 = (ulonglong)uVar17;
            if (((uVar17 < local_e8) && (local_f0[uVar23] = 0, uVar17 != 0)) &&
               (plVar9 = malloc(0x60), cVar5 = local_e0, plVar9 != (longlong *)0x0)) {
              *(undefined4 *)(plVar9 + 0xb) = 1;
              plVar9[1] = (longlong)&DAT_18007a428;
              plVar9[3] = (longlong)&DAT_180089844;
              plVar9[4] = 0;
              *(undefined2 *)(plVar9 + 2) = 3;
              *(undefined2 *)(plVar9 + 5) = 0;
              *plVar9 = (longlong)VimeoRecord::vftable;
              plVar9[6] = (longlong)&DAT_180089844;
              plVar9[7] = 0;
              *(undefined2 *)(plVar9 + 8) = 0;
              plVar9[9] = 0;
              *(undefined4 *)(plVar9 + 10) = 0;
              if (uVar7 < local_128) {
                *(undefined1 *)((ulonglong)uVar7 + (longlong)local_130) = 0;
                local_128 = uVar7;
              }
              if (0 < (int)uVar17) {
                uVar7 = uVar17 * 3;
                if (((int)local_e0 << 8 | (int)local_120) != 0x102) {
                  uVar7 = uVar17;
                }
                uVar7 = uVar7 + local_128 + 1;
                if ((uVar7 <= local_124) || (uVar7 = FUN_180006060(&local_130,uVar7), uVar7 != 0)) {
                  uVar12 = (ulonglong)local_128;
                  local_128 = local_128 + uVar17;
                  *(undefined1 *)(uVar23 + (longlong)(uVar12 + (longlong)local_130)) = 0;
                  memcpy((void *)(uVar12 + (longlong)local_130),pbVar20,uVar23);
                }
              }
              *(undefined1 *)(plVar9 + 5) = 0;
              if ((*(uint *)((longlong)plVar9 + 0x24) < 8) &&
                 (uVar7 = FUN_180006060(plVar9 + 3,8), uVar7 == 0)) {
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
                  (uVar7 = FUN_180006060(plVar9 + 6,uVar17 + 1), uVar7 == 0)))) {
                *(undefined4 *)(plVar9 + 7) = 0;
                *(undefined1 *)plVar9[6] = 0;
              }
              else {
                _Dst = (void *)plVar9[6];
                *(uint *)(plVar9 + 7) = uVar17;
                *(undefined1 *)(uVar23 + (longlong)_Dst) = 0;
                memcpy(_Dst,pbVar20,uVar23);
              }
              pWVar19 = local_a0[0];
              *(uint *)(plVar9 + 9) = local_118;
              local_138[0] = 0;
              if (((uint)local_a0[1] == 0) ||
                 (iVar6 = FUN_18000f360((byte *)local_a0[0],(int *)local_138,(uint)local_a0[1],10),
                 uVar7 = local_138[0], iVar6 == 0)) {
                uVar7 = 0;
              }
              *(uint *)((longlong)plVar9 + 0x4c) = uVar7;
              plVar24 = (longlong *)0x0;
              if (plVar9 != (longlong *)0xfffffffffffffff8) {
                plVar24 = plVar9;
              }
              plVar9 = FUN_18004b480(*(longlong *)(*(longlong *)(param_1 + 0x10) + 0x20),
                                     *(longlong *)(param_1 + 0x10),(undefined8 **)&local_130,
                                     local_108,0,'\x01',plVar24);
              if (plVar24 != (longlong *)0x0) {
                piVar1 = (int *)((longlong)*(int *)(plVar24[1] + 4) + 8 + (longlong)plVar24);
                *piVar1 = *piVar1 + -1;
                if (*piVar1 == 0) {
                  (**(code **)*plVar24)(plVar24,1);
                }
              }
              if (plVar9 != (longlong *)0x0) {
                plVar24 = plVar9 + 0x14;
                *(undefined4 *)((longlong)plVar9 + 0x4c) = 1;
                *(undefined1 *)(plVar9 + 0x16) = 0;
                if ((*(uint *)((longlong)plVar9 + 0xac) < 4) &&
                   (uVar7 = FUN_180006060(plVar24,4), uVar7 == 0)) {
                  *(undefined4 *)(plVar9 + 0x15) = 0;
                  *(undefined1 *)*plVar24 = 0;
                }
                else {
                  puVar4 = (undefined2 *)*plVar24;
                  *(undefined4 *)(plVar9 + 0x15) = 3;
                  *(undefined1 *)((longlong)puVar4 + 3) = 0;
                  *puVar4 = 0x504d;
                  *(undefined1 *)(puVar4 + 1) = 0x34;
                }
                pWVar11 = FUN_1800075b0(local_a0);
                pWVar10 = pWVar19;
                if (pWVar11 != pWVar19) {
                  pWVar10 = pWVar11;
                }
                FUN_180024100(plVar9 + 0x17,L"%s%s%s %s",
                              (ulonglong)(uint)((int)local_b8 + 5 + (int)local_a0[1] + local_80),
                              local_88);
                if ((pWVar10 != pWVar19) && (pWVar10 != (LPWSTR)0x0)) {
                  free(pWVar10);
                }
                FUN_18001cc70(local_a8,plVar9);
              }
              if (pWVar19 != (LPWSTR)&DAT_180089844) {
                free(pWVar19);
              }
              uVar7 = local_res20;
              if (pbVar20 != (byte *)&DAT_180089844) {
                free(pbVar20);
                uVar7 = local_res20;
              }
            }
            else {
              if (local_a0[0] != (LPWSTR)&DAT_180089844) {
                free(local_a0[0]);
              }
              if (pbVar20 != (byte *)&DAT_180089844) {
                free(pbVar20);
              }
            }
            pbVar20 = local_d8;
            uVar17 = local_100._4_4_ + (((int)uVar22 - (int)local_c0) - (int)local_c8);
            uVar18 = (int)uVar21 + (int)local_110;
            local_f8 = CONCAT44(uVar17,uVar18);
            uVar22 = local_f8;
            local_100 = local_f8;
            puVar8 = (ulonglong *)
                     FUN_18000aa40((int *)&local_d0,local_d8 + uVar18,(ulonglong)uVar17,0,'\0');
            *(uint *)puVar8 = (int)*puVar8 + uVar18;
            uVar21 = *puVar8;
            local_110 = uVar21 >> 0x20;
            pbVar14 = local_70[0];
          } while (0 < (int)(uVar21 >> 0x20));
        }
      }
      if (local_130 != (LPWSTR)&DAT_180089844) {
        free(local_130);
      }
      if (pbVar14 != (byte *)&DAT_180089844) {
        free(pbVar14);
      }
    }
    if (local_88 != &DAT_180089844) {
      free((void *)((longlong)local_88 + -4));
    }
    if (local_50 != (LPCWSTR)&DAT_180089844) {
      free(local_50);
    }
  }
  return;
}


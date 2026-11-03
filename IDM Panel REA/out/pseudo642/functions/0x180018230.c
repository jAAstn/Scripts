// rea decompile_all
// name: FUN_180018230
// address: 0x180018230
// body: available
// range: 0x180018230-0x1800196ec inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_180018230(void *param_1)

{
  PHKEY phkResult;
  byte *pbVar1;
  longlong *plVar2;
  undefined *puVar3;
  void *pvVar4;
  undefined8 uVar5;
  char cVar6;
  LSTATUS LVar7;
  uint uVar8;
  undefined4 uVar9;
  uint uVar10;
  LPCWSTR pWVar11;
  longlong lVar12;
  LPWSTR pWVar13;
  void *pvVar14;
  byte bVar15;
  int iVar16;
  HKEY pHVar17;
  wchar_t *pwVar18;
  wchar_t *pwVar19;
  undefined8 *puVar20;
  uint uVar21;
  undefined8 *puVar22;
  ulonglong uVar23;
  ulonglong uVar24;
  byte *pbVar25;
  undefined1 uVar26;
  uint uVar27;
  DWORD DVar28;
  undefined8 uVar29;
  LPCWSTR lpName;
  DWORD DVar30;
  undefined **ppuVar31;
  bool bVar32;
  DWORD local_res10;
  DWORD local_res18 [2];
  DWORD local_res20 [2];
  uint local_e8 [2];
  HKEY local_e0;
  HKEY local_d8;
  LPCWSTR local_d0;
  undefined8 uStack_c8;
  undefined2 local_c0;
  wchar_t *local_b8;
  undefined8 local_b0;
  undefined *local_a8;
  LPCWSTR local_a0;
  uint local_98;
  uint uStack_94;
  undefined2 local_90;
  DWORD local_88 [2];
  HKEY local_80;
  HKEY local_78;
  HKEY local_70;
  HKEY local_68;
  HKEY local_60;
  HKEY local_58 [3];
  
  uVar10 = 0;
  local_90 = 0xff;
  lpName = &DAT_1800847c4;
  local_a0 = &DAT_1800847c4;
  local_98 = 0;
  uStack_94 = 0;
  local_res10._0_1_ = 0xff;
  local_e0 = (HKEY)0x0;
  local_60 = (HKEY)0x0;
  local_d8 = (HKEY)0x0;
  uVar29 = 0;
  local_70 = (HKEY)0x0;
  local_78 = (HKEY)0x0;
  local_68 = (HKEY)0x0;
  local_80 = (HKEY)0x0;
  RegCreateKeyExW((HKEY)0xffffffff80000001,L"SOFTWARE\\DownloadManager",0,(LPWSTR)0x0,0,0x2001d,
                  (LPSECURITY_ATTRIBUTES)0x0,&local_e0,(LPDWORD)0x0);
  if (local_e0 != (HKEY)0x0) {
    phkResult = (PHKEY)((longlong)param_1 + 0x2270);
    if (*phkResult != (HKEY)0x0) {
      RegCloseKey(*phkResult);
    }
    RegCreateKeyExW(local_e0,L"ConfigTime",0,(LPWSTR)0x0,0,0x2001b,(LPSECURITY_ATTRIBUTES)0x0,
                    phkResult,local_res18);
    pHVar17 = *phkResult;
    if (pHVar17 == (HKEY)0x0) {
LAB_1800183a9:
      FUN_180017aa0((longlong)param_1);
      RegOpenKeyExW(local_e0,L"menuExt",0,1,&local_60);
      ppuVar31 = &PTR_u_DebugFlags_18006ad20;
      uVar27 = uVar10;
      do {
        puVar3 = ppuVar31[2];
        pWVar11 = (LPCWSTR)*ppuVar31;
        uStack_c8 = ppuVar31[1];
        local_res20[0] = 4;
        local_a8._0_1_ = (byte)puVar3;
        bVar15 = (byte)local_a8 & 0xf;
        local_d0 = pWVar11;
        local_a8 = puVar3;
        if (bVar15 == 1) {
          LVar7 = RegQueryValueExW(local_e0,pWVar11,(LPDWORD)0x0,(LPDWORD)0x0,(LPBYTE)local_res18,
                                   local_res20);
          if (LVar7 == 0) {
            bVar32 = local_res18[0] != 0;
LAB_1800187d6:
            uStack_c8[(longlong)param_1] = bVar32;
          }
        }
        else if (bVar15 == 2) {
          LVar7 = RegQueryValueExW(local_e0,pWVar11,(LPDWORD)0x0,(LPDWORD)0x0,(LPBYTE)local_res18,
                                   local_res20);
          if (LVar7 == 0) {
            *(DWORD *)(uStack_c8 + (longlong)param_1) = local_res18[0];
          }
        }
        else if (bVar15 == 3) {
          if ((local_60 != (HKEY)0x0) &&
             (LVar7 = RegQueryValueExW(local_60,pWVar11,(LPDWORD)0x0,(LPDWORD)0x0,
                                       (LPBYTE)local_res18,local_res20), LVar7 == 0)) {
            bVar32 = local_res18[0] == 1;
            goto LAB_1800187d6;
          }
        }
        else if ((bVar15 == 4) &&
                (LVar7 = RegQueryValueExW(local_e0,pWVar11,(LPDWORD)0x0,(LPDWORD)0x0,(LPBYTE)0x0,
                                          local_res20), LVar7 == 0)) {
          uVar8 = (local_res20[0] & 0xfffffffe) + 2;
          if (uVar10 < uVar8) {
            uVar8 = FUN_1800077f0(&local_a0,uVar8);
            local_res10._0_1_ = (byte)local_90;
            lpName = local_a0;
            uVar10 = uStack_94;
            if (uVar8 == 0) goto LAB_180018589;
          }
          local_res20[0] = uVar10;
          LVar7 = RegQueryValueExW(local_e0,pWVar11,(LPDWORD)0x0,(LPDWORD)0x0,(LPBYTE)lpName,
                                   local_res20);
          if (LVar7 == 0) {
            uVar8 = local_res20[0] >> 1;
            if (((uVar10 == 0) || (uVar10 - 1 >> 1 <= uVar8)) &&
               (uVar8 = uVar10 - 1 >> 1, uVar10 == 0)) {
              uVar8 = 0;
            }
            local_98 = FUN_18000111c(lpName,(ulonglong)uVar8);
            lpName[local_98] = L'\0';
            if (((ulonglong)puVar3 & 0x20) != 0) {
              FUN_180007d50((longlong *)&local_a0);
              FUN_180007ea0((ulonglong *)&local_a0);
              local_res10._0_1_ = (byte)local_90;
              lpName = local_a0;
              uVar10 = uStack_94;
            }
            uVar8 = local_98;
            if (((ulonglong)puVar3 & 0x10) == 0) {
              iVar16 = -1;
              pWVar11 = lpName;
              do {
                iVar16 = iVar16 + -1;
                cVar6 = '\0';
                if (*pWVar11 == L'\0') break;
                if (0x7f < (ushort)*pWVar11) {
                  cVar6 = '\x01';
                  break;
                }
                pWVar11 = pWVar11 + 1;
              } while (iVar16 != 0);
              local_b0 = 0;
              local_a8 = (undefined *)
                         (CONCAT71((int7)((ulonglong)local_a8 >> 8),-cVar6) & 0xffffffffffff0002);
              local_b8 = &DAT_1800847c4;
              FUN_180006180((longlong *)&local_b8,lpName,local_98,(byte)local_res10,0);
              puVar22 = (undefined8 *)(uStack_c8 + (longlong)param_1);
              if ((undefined2 *)*puVar22 != &DAT_1800847c4) {
                free((undefined2 *)*puVar22);
              }
              *(byte *)(puVar22 + 2) = (byte)local_a8;
              *(int *)((longlong)puVar22 + 0xc) = local_b0._4_4_;
              if (local_b0._4_4_ == 0) {
                uVar9 = 0;
                *(undefined4 *)((longlong)puVar22 + 0xc) = 0;
                pwVar19 = &DAT_1800847c4;
                pwVar18 = local_b8;
              }
              else {
                pwVar18 = &DAT_1800847c4;
                pwVar19 = local_b8;
                uVar9 = (undefined4)local_b0;
              }
              *puVar22 = pwVar19;
              *(undefined4 *)(puVar22 + 1) = uVar9;
              if (pwVar18 != &DAT_1800847c4) {
                free(pwVar18);
              }
            }
            else {
              puVar22 = (undefined8 *)(uStack_c8 + (longlong)param_1);
              if ((undefined2 *)*puVar22 != &DAT_1800847c4) {
                free((undefined2 *)*puVar22 + -2);
              }
              *(byte *)(puVar22 + 2) = (byte)local_res10;
              *(uint *)((longlong)puVar22 + 0xc) = uVar10;
              if (uVar10 == 0) {
                *puVar22 = &DAT_1800847c4;
                puVar22[1] = 0;
              }
              else {
                *puVar22 = lpName;
                lpName = &DAT_1800847c4;
                *(uint *)(puVar22 + 1) = uVar8;
                local_a0 = &DAT_1800847c4;
                local_98 = 0;
                uStack_94 = 0;
                uVar10 = 0;
              }
            }
          }
        }
LAB_180018589:
        uVar27 = uVar27 + 1;
        ppuVar31 = ppuVar31 + 3;
      } while (uVar27 < 0x15);
      DAT_1800847e4 = (byte)((uint)*(undefined4 *)((longlong)param_1 + 0x119c) >> 0x1c) & 1;
      LVar7 = RegOpenKeyExW(local_e0,L"SpecialKeys",0,1,&local_d8);
      if (LVar7 == 0) {
        local_res20[0] = 4;
        local_res18[0] = 0;
        RegQueryValueExW(local_d8,L"UseKeyToForce",(LPDWORD)0x0,(LPDWORD)0x0,(LPBYTE)local_res18,
                         local_res20);
        if (local_res18[0] != 0) {
          local_res20[0] = 4;
          LVar7 = RegQueryValueExW(local_d8,L"ShiftF",(LPDWORD)0x0,(LPDWORD)0x0,(LPBYTE)local_res18,
                                   local_res20);
          pbVar1 = (byte *)((longlong)param_1 + 0x2080);
          if (LVar7 == 0) {
            *pbVar1 = *pbVar1 & 0xfe;
            *pbVar1 = *pbVar1 | local_res18[0] != 0;
          }
          local_res20[0] = 4;
          LVar7 = RegQueryValueExW(local_d8,L"CtrlF",(LPDWORD)0x0,(LPDWORD)0x0,(LPBYTE)local_res18,
                                   local_res20);
          if (LVar7 == 0) {
            *pbVar1 = *pbVar1 & 0xfd;
            *pbVar1 = *pbVar1 | -(local_res18[0] != 0) & 2U;
          }
          local_res20[0] = 4;
          LVar7 = RegQueryValueExW(local_d8,L"AltF",(LPDWORD)0x0,(LPDWORD)0x0,(LPBYTE)local_res18,
                                   local_res20);
          if (LVar7 == 0) {
            *pbVar1 = *pbVar1 & 0xfb;
            *pbVar1 = *pbVar1 | -(local_res18[0] != 0) & 4U;
          }
          pbVar25 = (byte *)((longlong)param_1 + 0x2080);
          local_res20[0] = 4;
          LVar7 = RegQueryValueExW(local_d8,L"InsF",(LPDWORD)0x0,(LPDWORD)0x0,(LPBYTE)local_res18,
                                   local_res20);
          if (LVar7 == 0) {
            *pbVar25 = -(local_res18[0] != 0) & 8U | *pbVar1 & 0xf7;
          }
          local_res20[0] = 4;
          LVar7 = RegQueryValueExW(local_d8,L"CheckMouse",(LPDWORD)0x0,(LPDWORD)0x0,
                                   (LPBYTE)local_res18,local_res20);
          if (LVar7 == 0) {
            *pbVar25 = *pbVar25 & 0x7f;
            *pbVar25 = *pbVar25 | -(local_res18[0] != 0) & 0x80U;
          }
        }
        local_res18[0] = 0;
        local_res20[0] = 4;
        RegQueryValueExW(local_d8,L"UseKeyToPrevent",(LPDWORD)0x0,(LPDWORD)0x0,(LPBYTE)local_res18,
                         local_res20);
        if (local_res18[0] != 0) {
          local_res20[0] = 4;
          LVar7 = RegQueryValueExW(local_d8,L"ShiftP",(LPDWORD)0x0,(LPDWORD)0x0,(LPBYTE)local_res18,
                                   local_res20);
          pbVar1 = (byte *)((longlong)param_1 + 0x2081);
          if (LVar7 == 0) {
            *pbVar1 = *pbVar1 & 0xfe;
            *pbVar1 = *pbVar1 | local_res18[0] != 0;
          }
          local_res20[0] = 4;
          LVar7 = RegQueryValueExW(local_d8,L"CtrlP",(LPDWORD)0x0,(LPDWORD)0x0,(LPBYTE)local_res18,
                                   local_res20);
          if (LVar7 == 0) {
            *pbVar1 = *pbVar1 & 0xfd;
            *pbVar1 = *pbVar1 | -(local_res18[0] != 0) & 2U;
          }
          local_res20[0] = 4;
          LVar7 = RegQueryValueExW(local_d8,L"AltP",(LPDWORD)0x0,(LPDWORD)0x0,(LPBYTE)local_res18,
                                   local_res20);
          if (LVar7 == 0) {
            *pbVar1 = *pbVar1 & 0xfb;
            *pbVar1 = *pbVar1 | -(local_res18[0] != 0) & 4U;
          }
          local_res20[0] = 4;
          LVar7 = RegQueryValueExW(local_d8,L"DelP",(LPDWORD)0x0,(LPDWORD)0x0,(LPBYTE)local_res18,
                                   local_res20);
          if (LVar7 == 0) {
            *(byte *)((longlong)param_1 + 0x2081) = -(local_res18[0] != 0) & 0x10U | *pbVar1 & 0xef;
          }
        }
      }
      if (uVar10 < 0x20a) {
        FUN_1800077f0(&local_a0,0x20a);
        local_res10._0_1_ = (byte)local_90;
        lpName = local_a0;
        uVar10 = uStack_94;
      }
      LVar7 = RegOpenKeyExW(local_e0,L"IDMBI",0,0x20019,&local_70);
      DVar28 = 0;
      if (LVar7 == 0) {
        while( true ) {
          uVar27 = 0;
          local_e8[0] = uVar27;
          if (uVar10 != 0) {
            local_e8[0] = uVar10 - 1 >> 1;
          }
          LVar7 = RegEnumKeyExW(local_70,DVar28,lpName,local_e8,(LPDWORD)0x0,(LPWSTR)0x0,
                                (LPDWORD)0x0,(PFILETIME)0x0);
          uVar8 = local_e8[0];
          if (LVar7 != 0) break;
          if (uVar10 != 0) {
            uVar27 = uVar10 - 1 >> 1;
          }
          uVar23 = (ulonglong)local_e8[0];
          if (uVar27 < local_e8[0]) {
LAB_180018c74:
            DVar28 = DVar28 + 1;
          }
          else {
            local_98 = local_e8[0];
            lpName[uVar23] = L'\0';
            LVar7 = RegOpenKeyExW(local_70,lpName,0,0xf003f,local_58);
            if (LVar7 != 0) goto LAB_180018c74;
            local_res18[0] = 1;
            local_res20[0] = 4;
            RegQueryValueExW(local_58[0],L"Int",(LPDWORD)0x0,(LPDWORD)0x0,(LPBYTE)local_res18,
                             local_res20);
            RegCloseKey(local_58[0]);
            lVar12 = 0x1320;
            if (local_res18[0] != 0) {
              lVar12 = 0x1308;
            }
            iVar16 = *(int *)(lVar12 + 8 + (longlong)param_1);
            plVar2 = (longlong *)(lVar12 + (longlong)param_1);
            if ((iVar16 != 0) &&
               ((uVar27 = iVar16 * 2 + 4, uVar27 <= *(uint *)((longlong)plVar2 + 0xc) ||
                (uVar27 = FUN_1800077f0(plVar2,uVar27), uVar27 != 0)))) {
              *(undefined2 *)(*plVar2 + (ulonglong)*(uint *)(plVar2 + 1) * 2) = 0x7c;
              *(int *)(plVar2 + 1) = (int)plVar2[1] + 1;
              *(undefined2 *)(*plVar2 + (ulonglong)*(uint *)(plVar2 + 1) * 2) = 0;
            }
            if ((int)uVar8 < 1) goto LAB_180018c74;
            uVar27 = uVar8 * 2 + ((int)plVar2[1] + 1) * 2;
            if ((*(uint *)((longlong)plVar2 + 0xc) < uVar27) &&
               (uVar27 = FUN_1800077f0(plVar2,uVar27), uVar27 == 0)) goto LAB_180018c74;
            pvVar14 = (void *)(*plVar2 + (ulonglong)*(uint *)(plVar2 + 1) * 2);
            *(uint *)(plVar2 + 1) = *(uint *)(plVar2 + 1) + uVar8;
            *(undefined2 *)((longlong)pvVar14 + uVar23 * 2) = 0;
            memcpy(pvVar14,lpName,(ulonglong)(uVar8 * 2));
            DVar28 = DVar28 + 1;
          }
        }
      }
      DVar28 = 0;
      LVar7 = RegOpenKeyExW(local_e0,L"DwnlPanel",0,0x20019,&local_78);
      if (LVar7 == 0) {
        RegOpenKeyExW(local_78,L"MinSize",0,0x20019,&local_68);
        local_res20[0] = 4;
        LVar7 = RegQueryValueExW(local_78,L"DonlCaptWP",(LPDWORD)0x0,(LPDWORD)0x0,
                                 (LPBYTE)local_res18,local_res20);
        if (LVar7 == 0) {
          *(bool *)((longlong)param_1 + 0x11ab) = local_res18[0] == 1;
        }
        plVar2 = (longlong *)((longlong)param_1 + 0x11e8);
        *(undefined4 *)((longlong)param_1 + 0x11f0) = 0;
        *(undefined1 *)*plVar2 = 0;
        local_d0 = (LPCWSTR)((longlong)param_1 + 0x1418);
        DVar30 = DVar28;
        while( true ) {
          if (uVar10 == 0) {
            local_e8[0] = 0;
          }
          else {
            local_e8[0] = uVar10 - 1 >> 1;
          }
          local_res20[0] = 4;
          LVar7 = RegEnumValueW(local_78,DVar28,lpName,local_e8,(LPDWORD)0x0,local_88,
                                (LPBYTE)local_res18,local_res20);
          uVar27 = local_e8[0];
          if (LVar7 != 0) break;
          if (local_e8[0] < 6) {
            if (uVar10 == 0) {
              uVar8 = 0;
            }
            else {
              uVar8 = uVar10 - 1 >> 1;
            }
            if (local_e8[0] <= uVar8) {
              lpName[local_e8[0]] = L'\0';
              local_98 = local_e8[0];
              if ((local_88[0] == 4) && (local_res18[0] == 1)) {
                if ((local_68 != (HKEY)0x0) && ((int)DVar30 < 100)) {
                  local_res20[0] = 4;
                  LVar7 = RegQueryValueExW(local_68,lpName,(LPDWORD)0x0,local_88,(LPBYTE)local_res18
                                           ,local_res20);
                  if ((LVar7 == 0) && (local_88[0] == 4)) {
                    FUN_180006180((longlong *)
                                  (((longlong)(int)DVar30 + 0xa0) * 0x20 + (longlong)param_1),lpName
                                  ,uVar27,(byte)local_res10,0);
                    DVar30 = DVar30 + 1;
                    *(DWORD *)local_d0 = local_res18[0];
                    local_d0 = local_d0 + 0x10;
                  }
                }
                if ((*(int *)((longlong)param_1 + 0x11f0) != 0) &&
                   ((uVar8 = *(int *)((longlong)param_1 + 0x11f0) + 2,
                    uVar8 <= *(uint *)((longlong)param_1 + 0x11f4) ||
                    (uVar8 = FUN_180005e30(plVar2,uVar8), uVar8 != 0)))) {
                  *(undefined1 *)((ulonglong)*(uint *)((longlong)param_1 + 0x11f0) + *plVar2) = 0x7c
                  ;
                  uVar8 = *(int *)((longlong)param_1 + 0x11f0) + 1;
                  *(uint *)((longlong)param_1 + 0x11f0) = uVar8;
                  *(undefined1 *)((ulonglong)uVar8 + *plVar2) = 0;
                }
                FUN_180006180(plVar2,lpName,uVar27,(byte)local_res10,
                              *(uint *)((longlong)param_1 + 0x11f0));
              }
            }
          }
          DVar28 = DVar28 + 1;
        }
      }
      uVar26 = 0;
      LVar7 = RegOpenKeyExW(local_e0,L"DwnlSelPanel",0,0x20019,&local_80);
      if (LVar7 == 0) {
        local_res20[0] = 4;
        uVar26 = 0;
        LVar7 = RegQueryValueExW(local_80,L"PanelMode",(LPDWORD)0x0,(LPDWORD)0x0,(LPBYTE)local_res18
                                 ,local_res20);
        if (LVar7 == 0) {
          *(bool *)((longlong)param_1 + 0x11ac) = local_res18[0] != 2;
        }
        if (local_res18[0] == 3) {
          uVar26 = 0;
          LVar7 = RegQueryInfoKeyW(local_80,(LPWSTR)0x0,(LPDWORD)0x0,(LPDWORD)0x0,local_res20,
                                   local_e8,(LPDWORD)0x0,(LPDWORD)0x0,(LPDWORD)0x0,(LPDWORD)0x0,
                                   (LPDWORD)0x0,(PFILETIME)0x0);
          if (((LVar7 == 0) && (local_res20[0] != 0)) && (local_e8[0] != 0)) {
            uVar27 = 0;
            local_d0 = &DAT_1800847c4;
            iVar16 = (local_e8[0] + 2) * local_res20[0];
            uStack_c8 = (undefined *)0x0;
            local_c0 = 0xff;
            uVar23 = 0;
            if ((0 < iVar16) && (uVar8 = iVar16 * 2 + 2, uVar23 = 0, uVar8 != 0)) {
              FUN_1800077f0(&local_d0,uVar8);
              uVar23 = (ulonglong)uStack_c8 & 0xffffffff;
            }
            pWVar11 = local_d0;
            uVar21 = (uint)uVar23;
            uVar8 = local_e8[0] * 2 + 2;
            if (uVar10 < uVar8) {
              FUN_1800077f0(&local_a0,uVar8);
              lpName = local_a0;
              uVar10 = uStack_94;
            }
            if (uVar10 != 0) {
              uVar27 = uVar10 - 1 >> 1;
            }
            local_res20[0] = uVar27 + 1;
            local_res10 = 0;
            local_e8[0] = local_res20[0];
            iVar16 = RegEnumKeyExW(local_80,0,lpName,local_e8,(LPDWORD)0x0,(LPWSTR)0x0,(LPDWORD)0x0,
                                   (PFILETIME)0x0);
            uVar27 = local_e8[0];
            puVar3 = uStack_c8;
            while (local_e8[0] = uVar27, uStack_c8 = puVar3, iVar16 == 0) {
              if (uVar10 == 0) {
                uVar8 = 0;
              }
              else {
                uVar8 = uVar10 - 1 >> 1;
              }
              if (uVar27 <= uVar8) {
                lpName[uVar27] = L'\0';
                if ((int)uVar23 != 0) {
                  uVar8 = (int)uVar23 * 2 + 4;
                  uStack_c8._4_4_ = (uint)((ulonglong)puVar3 >> 0x20);
                  bVar32 = uStack_c8._4_4_ < uVar8;
                  uVar24 = uVar23;
                  if (bVar32) {
                    uVar8 = FUN_1800077f0(&local_d0,uVar8);
                    uVar23 = (ulonglong)uStack_c8 & 0xffffffff;
                    uVar24 = uVar23;
                    pWVar11 = local_d0;
                    if (uVar8 == 0) goto LAB_180019099;
                  }
                  uVar8 = (int)uVar24 + 1;
                  uVar23 = (ulonglong)uVar8;
                  uStack_c8 = (undefined *)CONCAT44(uStack_c8._4_4_,uVar8);
                  pWVar11[uVar24] = L'|';
                  pWVar11[uVar23] = L'\0';
                }
LAB_180019099:
                if ((uVar27 == 0) || ((*lpName != L'*' && ((uVar27 == 0 || (*lpName != L'~')))))) {
                  uVar8 = (int)uVar23 * 2 + 4;
                  uVar24 = uVar23;
                  if (uStack_c8._4_4_ < uVar8) {
                    uVar8 = FUN_1800077f0(&local_d0,uVar8);
                    uVar23 = (ulonglong)uStack_c8 & 0xffffffff;
                    uVar24 = uVar23;
                    pWVar11 = local_d0;
                    if (uVar8 == 0) goto LAB_1800190e4;
                  }
                  uVar8 = (int)uVar24 + 1;
                  uVar23 = (ulonglong)uVar8;
                  uStack_c8 = (undefined *)CONCAT44(uStack_c8._4_4_,uVar8);
                  pWVar11[uVar24] = L'~';
                  pWVar11[uVar23] = L'\0';
                }
LAB_1800190e4:
                if (0 < (int)uVar27) {
                  uVar8 = uVar27 * 2 + 2 + (int)uVar23 * 2;
                  uVar24 = uVar23;
                  if (uStack_c8._4_4_ < uVar8) {
                    uVar8 = FUN_1800077f0(&local_d0,uVar8);
                    uVar23 = (ulonglong)uStack_c8 & 0xffffffff;
                    uVar24 = uVar23;
                    pWVar11 = local_d0;
                    if (uVar8 == 0) goto LAB_180019132;
                  }
                  uVar8 = (int)uVar24 + uVar27;
                  uVar23 = (ulonglong)uVar8;
                  uStack_c8 = (undefined *)CONCAT44(uStack_c8._4_4_,uVar8);
                  (pWVar11 + uVar24)[uVar27] = L'\0';
                  memcpy(pWVar11 + uVar24,lpName,(ulonglong)(uVar27 * 2));
                }
              }
LAB_180019132:
              uVar21 = (uint)uVar23;
              local_res10 = local_res10 + 1;
              local_e8[0] = local_res20[0];
              iVar16 = RegEnumKeyExW(local_80,local_res10,lpName,local_e8,(LPDWORD)0x0,(LPWSTR)0x0,
                                     (LPDWORD)0x0,(PFILETIME)0x0);
              uVar27 = local_e8[0];
              puVar3 = uStack_c8;
            }
            iVar16 = -1;
            pWVar13 = lpName;
            do {
              iVar16 = iVar16 + -1;
              cVar6 = '\0';
              if (*pWVar13 == L'\0') break;
              if (0x7f < (ushort)*pWVar13) {
                cVar6 = '\x01';
                break;
              }
              pWVar13 = pWVar13 + 1;
            } while (iVar16 != 0);
            local_b8 = &DAT_1800847c4;
            uVar26 = (undefined1)uVar21;
            local_b0 = 0;
            local_a8 = (undefined *)
                       (CONCAT71((int7)((ulonglong)local_a8 >> 8),-cVar6) & 0xffffffffffff0002);
            FUN_180006180((longlong *)&local_b8,pWVar11,uVar21,(byte)local_c0,0);
            if (*(undefined2 **)((longlong)param_1 + 0x1278) != &DAT_1800847c4) {
              free(*(undefined2 **)((longlong)param_1 + 0x1278));
            }
            *(byte *)((longlong)param_1 + 0x1288) = (byte)local_a8;
            *(int *)((longlong)param_1 + 0x1284) = local_b0._4_4_;
            if (local_b0._4_4_ == 0) {
              *(undefined2 **)((longlong)param_1 + 0x1278) = &DAT_1800847c4;
              *(undefined8 *)((longlong)param_1 + 0x1280) = 0;
              if (local_b8 != &DAT_1800847c4) {
                free(local_b8);
              }
            }
            else {
              *(wchar_t **)((longlong)param_1 + 0x1278) = local_b8;
              *(undefined4 *)((longlong)param_1 + 0x1280) = (undefined4)local_b0;
            }
            if (pWVar11 != &DAT_1800847c4) {
              free(pWVar11 + -2);
            }
          }
        }
      }
      pHVar17 = local_e0;
      FUN_180059110(local_e0,(longlong)param_1);
      FUN_180008de0((short)pHVar17,local_e0,uVar26);
      FUN_1800198b0((longlong)param_1);
      FUN_180019e40((longlong)param_1);
    }
    else {
      if (local_res18[0] == 1) {
        local_res18[0] = *(DWORD *)((longlong)param_1 + 0x1190);
        RegSetValueExW(pHVar17,(LPCWSTR)0x0,0,4,(BYTE *)local_res18,4);
        goto LAB_1800183a9;
      }
      local_res20[0] = 4;
      LVar7 = RegQueryValueExW(pHVar17,(LPCWSTR)0x0,(LPDWORD)0x0,(LPDWORD)0x0,(LPBYTE)local_res18,
                               local_res20);
      if (LVar7 != 0) goto LAB_1800183a9;
      if (*(DWORD *)((longlong)param_1 + 0x1190) != local_res18[0]) {
        *(DWORD *)((longlong)param_1 + 0x1190) = local_res18[0];
        goto LAB_1800183a9;
      }
    }
    uVar29 = 1;
  }
  DVar28 = 0;
  lVar12 = 4;
  plVar2 = (longlong *)((longlong)param_1 + 0x1350);
  uVar10 = 0;
  if (*(int *)((longlong)param_1 + 0x1358) == 0) {
    if ((0x24d < *(uint *)((longlong)param_1 + 0x135c)) ||
       (uVar27 = FUN_1800077f0(plVar2,0x24e), uVar27 != 0)) {
      puVar22 = (undefined8 *)*plVar2;
      pwVar18 = 
      L"proxy|*proxy|proxy*|avp|avwebgrd|AvastSvc|avgnsx|ekrn|AdMunch|TmProxy|privoxy|Proxomitron|WebProxy|aoltpsd3|3proxy|FreeProxy|polipo|ASProxy|RPS|ServicepointService|EasyRedirect|SrCoreSvc|astrill|PsClikSeguro|AdguardSvc|AllProxyService|AdAwareService|LavasoftTcpService|ISUSPM|BHipsSvc|Proxifier"
      ;
      *(undefined4 *)((longlong)param_1 + 0x1358) = 0x126;
      *(undefined2 *)((longlong)puVar22 + 0x24c) = 0;
      do {
        uVar5 = *(undefined8 *)(pwVar18 + 4);
        *puVar22 = *(undefined8 *)pwVar18;
        puVar22[1] = uVar5;
        uVar5 = *(undefined8 *)(pwVar18 + 0xc);
        puVar22[2] = *(undefined8 *)(pwVar18 + 8);
        puVar22[3] = uVar5;
        uVar5 = *(undefined8 *)(pwVar18 + 0x14);
        puVar22[4] = *(undefined8 *)(pwVar18 + 0x10);
        puVar22[5] = uVar5;
        uVar5 = *(undefined8 *)(pwVar18 + 0x1c);
        puVar22[6] = *(undefined8 *)(pwVar18 + 0x18);
        puVar22[7] = uVar5;
        uVar5 = *(undefined8 *)(pwVar18 + 0x24);
        puVar22[8] = *(undefined8 *)(pwVar18 + 0x20);
        puVar22[9] = uVar5;
        uVar5 = *(undefined8 *)(pwVar18 + 0x2c);
        puVar22[10] = *(undefined8 *)(pwVar18 + 0x28);
        puVar22[0xb] = uVar5;
        uVar5 = *(undefined8 *)(pwVar18 + 0x34);
        puVar22[0xc] = *(undefined8 *)(pwVar18 + 0x30);
        puVar22[0xd] = uVar5;
        puVar20 = puVar22 + 0x10;
        pwVar19 = pwVar18 + 0x38;
        uVar5 = *(undefined8 *)(pwVar18 + 0x3c);
        pwVar18 = pwVar18 + 0x40;
        puVar22[0xe] = *(undefined8 *)pwVar19;
        puVar22[0xf] = uVar5;
        lVar12 = lVar12 + -1;
        puVar22 = puVar20;
      } while (lVar12 != 0);
      goto LAB_18001940a;
    }
    *(undefined4 *)((longlong)param_1 + 0x1358) = 0;
    *(undefined2 *)*plVar2 = 0;
  }
  else {
    uVar27 = *(int *)((longlong)param_1 + 0x1358) * 2 + 4;
    if ((uVar27 <= *(uint *)((longlong)param_1 + 0x135c)) ||
       (uVar27 = FUN_1800077f0(plVar2,uVar27), uVar27 != 0)) {
      *(undefined2 *)(*plVar2 + (ulonglong)*(uint *)((longlong)param_1 + 0x1358) * 2) = 0x7c;
      *(int *)((longlong)param_1 + 0x1358) = *(int *)((longlong)param_1 + 0x1358) + 1;
      *(undefined2 *)(*plVar2 + (ulonglong)*(uint *)((longlong)param_1 + 0x1358) * 2) = 0;
    }
    uVar27 = *(int *)((longlong)param_1 + 0x1358) * 2 + 0x24e;
    if ((uVar27 <= *(uint *)((longlong)param_1 + 0x135c)) ||
       (uVar27 = FUN_1800077f0(plVar2,uVar27), uVar27 != 0)) {
      puVar22 = (undefined8 *)(*plVar2 + (ulonglong)*(uint *)((longlong)param_1 + 0x1358) * 2);
      *(uint *)((longlong)param_1 + 0x1358) = *(uint *)((longlong)param_1 + 0x1358) + 0x126;
      pwVar18 = 
      L"proxy|*proxy|proxy*|avp|avwebgrd|AvastSvc|avgnsx|ekrn|AdMunch|TmProxy|privoxy|Proxomitron|WebProxy|aoltpsd3|3proxy|FreeProxy|polipo|ASProxy|RPS|ServicepointService|EasyRedirect|SrCoreSvc|astrill|PsClikSeguro|AdguardSvc|AllProxyService|AdAwareService|LavasoftTcpService|ISUSPM|BHipsSvc|Proxifier"
      ;
      *(undefined2 *)((longlong)puVar22 + 0x24c) = 0;
      do {
        uVar5 = *(undefined8 *)(pwVar18 + 4);
        *puVar22 = *(undefined8 *)pwVar18;
        puVar22[1] = uVar5;
        uVar5 = *(undefined8 *)(pwVar18 + 0xc);
        puVar22[2] = *(undefined8 *)(pwVar18 + 8);
        puVar22[3] = uVar5;
        uVar5 = *(undefined8 *)(pwVar18 + 0x14);
        puVar22[4] = *(undefined8 *)(pwVar18 + 0x10);
        puVar22[5] = uVar5;
        uVar5 = *(undefined8 *)(pwVar18 + 0x1c);
        puVar22[6] = *(undefined8 *)(pwVar18 + 0x18);
        puVar22[7] = uVar5;
        uVar5 = *(undefined8 *)(pwVar18 + 0x24);
        puVar22[8] = *(undefined8 *)(pwVar18 + 0x20);
        puVar22[9] = uVar5;
        uVar5 = *(undefined8 *)(pwVar18 + 0x2c);
        puVar22[10] = *(undefined8 *)(pwVar18 + 0x28);
        puVar22[0xb] = uVar5;
        uVar5 = *(undefined8 *)(pwVar18 + 0x34);
        puVar22[0xc] = *(undefined8 *)(pwVar18 + 0x30);
        puVar22[0xd] = uVar5;
        puVar20 = puVar22 + 0x10;
        pwVar19 = pwVar18 + 0x38;
        uVar5 = *(undefined8 *)(pwVar18 + 0x3c);
        pwVar18 = pwVar18 + 0x40;
        puVar22[0xe] = *(undefined8 *)pwVar19;
        puVar22[0xf] = uVar5;
        lVar12 = lVar12 + -1;
        puVar22 = puVar20;
      } while (lVar12 != 0);
LAB_18001940a:
      uVar5 = *(undefined8 *)(pwVar18 + 4);
      *puVar20 = *(undefined8 *)pwVar18;
      puVar20[1] = uVar5;
      uVar5 = *(undefined8 *)(pwVar18 + 0xc);
      puVar20[2] = *(undefined8 *)(pwVar18 + 8);
      puVar20[3] = uVar5;
      uVar5 = *(undefined8 *)(pwVar18 + 0x14);
      puVar20[4] = *(undefined8 *)(pwVar18 + 0x10);
      puVar20[5] = uVar5;
      uVar5 = *(undefined8 *)(pwVar18 + 0x1c);
      puVar20[6] = *(undefined8 *)(pwVar18 + 0x18);
      puVar20[7] = uVar5;
      puVar20[8] = *(undefined8 *)(pwVar18 + 0x20);
      *(undefined4 *)(puVar20 + 9) = *(undefined4 *)(pwVar18 + 0x24);
    }
  }
  uVar27 = *(uint *)((longlong)param_1 + 0x13d0);
  plVar2 = (longlong *)((longlong)param_1 + 0x13b0);
  if (uVar27 == 0) {
    if (*(uint *)((longlong)param_1 + 0x13bc) < 0x412) {
      FUN_1800077f0(plVar2,0x412);
    }
    if (*(int *)((longlong)param_1 + 0x13bc) != 0) {
      DVar28 = *(int *)((longlong)param_1 + 0x13bc) - 1U >> 1;
    }
    DVar28 = GetModuleFileNameW(DAT_180084838,(LPWSTR)*plVar2,DVar28);
    if (DVar28 == 0) goto LAB_180019494;
    if (*(int *)((longlong)param_1 + 0x13bc) != 0) {
      uVar10 = *(int *)((longlong)param_1 + 0x13bc) - 1U >> 1;
    }
    if (DVar28 <= uVar10) {
      *(DWORD *)((longlong)param_1 + 0x13b8) = DVar28;
      *(undefined2 *)(*plVar2 + (ulonglong)DVar28 * 2) = 0;
    }
    FUN_18000ecd0((longlong *)((longlong)param_1 + 0x13b0));
    local_a8 = (undefined *)CONCAT62(local_a8._2_6_,0xff);
    local_b0._4_4_ = 0x32;
    pvVar14 = malloc(0x36);
    local_b8 = (wchar_t *)((longlong)pvVar14 + 4);
    if (pvVar14 == (void *)0x0) {
      local_b8 = (wchar_t *)0x0;
    }
    if (local_b8 == (wchar_t *)0x0) {
      local_b0 = 0;
      local_b8 = &DAT_1800847c4;
    }
    else {
      builtin_wcsncpy(local_b8,L"IDMan.exe",10);
      local_b0 = CONCAT44(local_b0._4_4_,9);
    }
    pwVar18 = local_b8;
    uVar10 = *(uint *)((longlong)param_1 + 0x13b8);
    plVar2 = (longlong *)((longlong)param_1 + 0x13c8);
    pvVar14 = *(void **)((longlong)param_1 + 0x13b0);
    if ((int)uVar10 < 1) {
LAB_1800196b7:
      *(undefined4 *)((longlong)param_1 + 0x13d0) = 0;
      *(undefined2 *)*plVar2 = 0;
    }
    else {
      uVar27 = uVar10 * 2 + 2;
      if ((*(uint *)((longlong)param_1 + 0x13d4) < uVar27) &&
         (uVar27 = FUN_1800077f0(plVar2,uVar27), uVar27 == 0)) goto LAB_1800196b7;
      pvVar4 = (void *)*plVar2;
      *(uint *)((longlong)param_1 + 0x13d0) = uVar10;
      *(undefined2 *)((longlong)pvVar4 + (ulonglong)uVar10 * 2) = 0;
      memcpy(pvVar4,pvVar14,(ulonglong)(uVar10 * 2));
    }
    FUN_18000eae0(plVar2,&local_b8);
    if (pwVar18 != &DAT_1800847c4) {
      free(pwVar18 + -2);
    }
    goto LAB_180019494;
  }
  pvVar14 = *(void **)((longlong)param_1 + 0x13c8);
  if ((int)uVar27 < 1) {
LAB_180019477:
    *(undefined4 *)((longlong)param_1 + 0x13b8) = 0;
    *(undefined2 *)*plVar2 = 0;
  }
  else {
    uVar10 = uVar27 * 2 + 2;
    if ((*(uint *)((longlong)param_1 + 0x13bc) < uVar10) &&
       (uVar10 = FUN_1800077f0(plVar2,uVar10), uVar10 == 0)) goto LAB_180019477;
    pvVar4 = (void *)*plVar2;
    *(uint *)((longlong)param_1 + 0x13b8) = uVar27;
    *(undefined2 *)((longlong)pvVar4 + (ulonglong)uVar27 * 2) = 0;
    memcpy(pvVar4,pvVar14,(ulonglong)(uVar27 * 2));
  }
  FUN_18000ecd0(plVar2);
LAB_180019494:
  FUN_1800196f0((longlong)param_1);
  if ((*(HKEY *)((longlong)param_1 + 0x2270) != (HKEY)0x0) &&
     (*(HANDLE *)((longlong)param_1 + 0x2260) != (HANDLE)0x0)) {
    RegNotifyChangeKeyValue
              (*(HKEY *)((longlong)param_1 + 0x2270),1,5,*(HANDLE *)((longlong)param_1 + 0x2260),1);
  }
  if (local_80 != (HKEY)0x0) {
    RegCloseKey(local_80);
  }
  if (local_68 != (HKEY)0x0) {
    RegCloseKey(local_68);
  }
  if (local_78 != (HKEY)0x0) {
    RegCloseKey(local_78);
  }
  if (local_70 != (HKEY)0x0) {
    RegCloseKey(local_70);
  }
  if (local_d8 != (HKEY)0x0) {
    RegCloseKey(local_d8);
  }
  if (local_60 != (HKEY)0x0) {
    RegCloseKey(local_60);
  }
  if (local_e0 != (HKEY)0x0) {
    RegCloseKey(local_e0);
  }
  if (*(int *)((longlong)param_1 + 0x1190) == -1) {
    FUN_180015850(param_1);
    uVar29 = 0;
  }
  if (lpName != &DAT_1800847c4) {
    free(lpName + -2);
  }
  return uVar29;
}


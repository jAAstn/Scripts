// rea decompile_all
// name: FUN_18003c130
// address: 0x18003c130
// body: available
// range: 0x18003c130-0x18003c905 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_18003c130(longlong param_1,undefined8 param_2,undefined1 param_3,undefined4 param_4,
                  char *param_5,LPCWSTR param_6,uint param_7,undefined1 param_8)

{
  int *piVar1;
  uint *puVar2;
  LPCWSTR _Src;
  char cVar3;
  int iVar4;
  uint uVar5;
  uint uVar6;
  DWORD DVar7;
  HMODULE pHVar8;
  FARPROC pFVar9;
  INT_PTR IVar10;
  ulonglong uVar11;
  longlong *plVar12;
  longlong *plVar13;
  ulonglong *puVar14;
  void *pvVar15;
  undefined2 uVar16;
  undefined8 **ppuVar17;
  int iVar18;
  undefined8 *puVar19;
  ulonglong uVar20;
  undefined4 local_res8 [2];
  int local_res10 [2];
  int local_res18 [2];
  longlong lVar21;
  LPCWSTR local_108;
  undefined8 local_100;
  undefined2 local_f8;
  undefined8 *local_f0;
  undefined8 local_e8;
  undefined2 local_e0;
  undefined8 *local_d8;
  undefined8 local_d0;
  undefined2 local_c8;
  uint local_c0 [2];
  undefined8 *local_b8;
  undefined8 local_b0;
  undefined2 local_a8;
  uint local_a0 [2];
  undefined2 local_98 [4];
  longlong local_90;
  undefined2 local_88;
  undefined8 *local_80;
  undefined2 local_78;
  undefined8 **local_70;
  undefined2 local_68;
  undefined8 **local_60;
  undefined2 local_58;
  LPCWSTR *local_50;
  undefined2 *local_48;
  undefined4 local_40;
  
  local_res18[0] = CONCAT31(local_res18[0]._1_3_,param_3);
  uVar20 = 0;
  local_res8[0] = 2;
  iVar18 = 0;
  local_res10[0] = 0;
  local_b8 = &DAT_180089844;
  local_b0 = 0;
  local_a8 = 0;
  local_108 = (LPCWSTR)&DAT_180089844;
  local_100 = 0;
  local_f8 = 0;
  local_d8 = &DAT_180089844;
  local_d0 = 0;
  local_c8 = 0xff;
  FUN_18000fb30(&DAT_180079bf8,(longlong)&local_f0,0x11);
  lVar21 = param_1 + 0x2c;
  iVar4 = sscanf(param_5,"%hu:%hu:%u:%u:%u:%u:%u:%u",param_1 + 0x28,param_1 + 0x2a,lVar21,local_c0,
                 param_1 + 0x34,param_1 + 0x38,local_res10,local_res8);
  if ((3 < iVar4) && (*(char *)(*(longlong *)(param_1 + 0x20) + 0x2131) != '\0')) {
    local_90 = param_1 + 0x2f0;
    puVar19 = (undefined8 *)(param_1 + 0x308);
    local_70 = &local_b8;
    local_98[0] = 0x570;
    local_60 = &local_d8;
    local_88 = 0x571;
    local_50 = &local_108;
    local_48 = local_98;
    local_78 = 0x57d;
    local_68 = 0x672;
    local_58 = 0x574;
    local_40 = 5;
    local_80 = puVar19;
    cVar3 = FUN_18003b4f0(&local_48,param_6,param_7,(undefined8 *)local_a0);
    if (cVar3 != '\0') {
      ppuVar17 = &local_f0;
      *(undefined1 *)(param_1 + 0x420) = param_8;
      iVar4 = FUN_180006e00((longlong *)&local_b8,(byte *)ppuVar17,0,0xffffffff,lVar21,'\0');
      uVar16 = SUB82(ppuVar17,0);
      *(undefined4 *)(param_1 + 0x30) = param_4;
      *(byte *)(param_1 + 0x421) = (byte)((uint)iVar4 >> 0x1f) ^ 1;
      if ((0x5b < *(ushort *)(param_1 + 0x28)) && (*(int *)(param_1 + 0x38) == 0)) {
        uVar5 = FUN_18001b2f0(*(longlong *)(param_1 + 0x20));
        *(uint *)(param_1 + 0x38) = uVar5;
      }
      if (*(int *)(param_1 + 0x34) == 0) {
        *(undefined4 *)(param_1 + 0x34) = 0x1010903;
      }
      if (*(char *)(param_1 + 0x2b9) == '\0') {
        if (6 < *(uint *)(param_1 + 0x310)) {
          uVar16 = 0x97f0;
          iVar4 = strncmp((char *)*puVar19,"Chrome/",7);
          if (iVar4 == 0) {
            *(char *)(param_1 + 0x2b9) = '\x03';
            goto LAB_18003c355;
          }
        }
        if (7 < *(uint *)(param_1 + 0x310)) {
          uVar16 = 0x97f8;
          iVar4 = strncmp((char *)*puVar19,"Mozilla/",8);
          if (iVar4 == 0) {
            *(undefined1 *)(param_1 + 0x2b9) = 2;
          }
        }
      }
LAB_18003c355:
      if ((*(ushort *)(param_1 + 0x28) < 0x5a) || ((int)local_d0 == 0)) {
        if (*(char *)(param_1 + 0x2b9) == '\x03') {
          puVar19 = (undefined8 *)(param_1 + 800);
          if (*(uint *)(param_1 + 0x32c) < 0x38) {
            uVar16 = 0x38;
            uVar5 = FUN_180007a20(puVar19,0x38);
            if (uVar5 == 0) {
              *(undefined4 *)(param_1 + 0x328) = 0;
              *(undefined2 *)*puVar19 = 0;
              goto LAB_18003c49f;
            }
          }
          *(undefined4 *)(param_1 + 0x328) = 0x1b;
          builtin_wcsncpy((wchar_t *)*puVar19,L"Chrome_RenderWidgetHostHWND",0x1c);
        }
        else if (*(char *)(param_1 + 0x2b9) == '\x02') {
          puVar19 = (undefined8 *)(param_1 + 800);
          if (*(uint *)(param_1 + 0x32c) < 0x26) {
            uVar16 = 0x26;
            uVar5 = FUN_180007a20(puVar19,0x26);
            if (uVar5 == 0) {
              *(undefined4 *)(param_1 + 0x328) = 0;
              *(undefined2 *)*puVar19 = 0;
              goto LAB_18003c49f;
            }
          }
          *(undefined4 *)(param_1 + 0x328) = 0x12;
          builtin_wcsncpy((wchar_t *)*puVar19,L"MozillaWindowClass",0x13);
        }
      }
      else {
        if (*(undefined8 **)(param_1 + 800) != &DAT_180089844) {
          free((void *)((longlong)*(undefined8 **)(param_1 + 800) + -4));
        }
        *(undefined1 *)(param_1 + 0x330) = (undefined1)local_c8;
        *(int *)(param_1 + 0x32c) = local_d0._4_4_;
        if (local_d0._4_4_ == 0) {
          *(undefined8 **)(param_1 + 800) = &DAT_180089844;
          *(undefined8 *)(param_1 + 0x328) = 0;
        }
        else {
          *(undefined8 **)(param_1 + 800) = local_d8;
          *(int *)(param_1 + 0x328) = (int)local_d0;
          local_d8 = &DAT_180089844;
          local_d0 = 0;
        }
      }
LAB_18003c49f:
      if ((uint)local_100 != 0) {
        uVar5 = FUN_180006cd0((longlong *)&local_108,0x2d,0,0xffffffff,'\0');
        _Src = local_108;
        puVar19 = (undefined8 *)(param_1 + 0x338);
        if (((int)(uint)local_100 < 0) || ((uint)local_100 <= uVar5)) {
          uVar5 = (uint)local_100;
        }
        *(byte *)(param_1 + 0x348) = (byte)local_f8;
        if (((int)uVar5 < 1) ||
           ((*(uint *)(param_1 + 0x344) < uVar5 + 1 &&
            (uVar6 = FUN_180006060(puVar19,uVar5 + 1), uVar6 == 0)))) {
          *(undefined4 *)(param_1 + 0x340) = 0;
          *(undefined1 *)*puVar19 = 0;
        }
        else {
          pvVar15 = (void *)*puVar19;
          *(uint *)(param_1 + 0x340) = uVar5;
          *(undefined1 *)((ulonglong)uVar5 + (longlong)pvVar15) = 0;
          memcpy(pvVar15,_Src,(ulonglong)uVar5);
        }
        pHVar8 = GetModuleHandleW(L"KERNEL32.DLL");
        uVar16 = 0x9888;
        pFVar9 = GetProcAddress(pHVar8,"GetLocaleInfoEx");
        local_res18[0] = 0;
        if (pFVar9 == (FARPROC)0x0) {
          pHVar8 = LoadLibraryW(L"NLSDL.DLL");
          if (pHVar8 == (HMODULE)0x0) goto LAB_18003c674;
          uVar16 = 0x98b0;
          pFVar9 = GetProcAddress(pHVar8,"DownlevelLocaleNameToLCID");
          iVar4 = iVar18;
          if (pFVar9 != (FARPROC)0x0) {
            local_f0 = &DAT_180089844;
            local_e8 = 0;
            local_e0 = 0xff;
            FUN_180007aa0((longlong *)&local_f0,local_108,(uint)local_100,(byte)local_f8,0);
            puVar19 = local_f0;
            uVar16 = 0;
            IVar10 = (*pFVar9)(local_f0);
            if (puVar19 != &DAT_180089844) {
              free((void *)((longlong)puVar19 + -4));
            }
            iVar4 = 0;
            if ((LCID)IVar10 != 0) {
              uVar16 = 1;
              iVar4 = GetLocaleInfoW((LCID)IVar10,0x20000001,(LPWSTR)local_res18,2);
            }
          }
          FreeLibrary(pHVar8);
        }
        else {
          local_f0 = &DAT_180089844;
          local_e8 = 0;
          local_e0 = 0xff;
          FUN_180007aa0((longlong *)&local_f0,local_108,(uint)local_100,(byte)local_f8,0);
          puVar19 = local_f0;
          uVar16 = 1;
          IVar10 = (*pFVar9)(local_f0,0x20000001,local_res18,2);
          iVar4 = (int)IVar10;
          if (puVar19 != &DAT_180089844) {
            free((void *)((longlong)puVar19 + -4));
          }
        }
        if ((iVar4 == 2) && (local_res18[0] != 0)) {
          *(short *)(param_1 + 0x350) = (short)local_res18[0];
        }
      }
LAB_18003c674:
      puVar2 = (uint *)(param_1 + 700);
      if (local_c0[0] == 0) {
        uVar5 = *puVar2;
        if (uVar5 == 0) {
          uVar5 = FUN_180017450(*(longlong *)(param_1 + 0x20),uVar16,
                                *(undefined2 *)(param_1 + 0x478));
          *puVar2 = uVar5;
          if (uVar5 == 0) goto LAB_18003c8a7;
        }
        uVar11 = FUN_1800490c0(uVar5);
        local_c0[0] = (uint)uVar11;
        if (local_c0[0] != 0) goto LAB_18003c6c3;
      }
      else {
LAB_18003c6c3:
        *puVar2 = local_c0[0];
      }
      plVar12 = FUN_1800438b0(*(longlong **)(param_1 + 0x18),*puVar2,'\x04');
      if (plVar12 != (longlong *)0x0) {
        (**(code **)*plVar12)(plVar12,1);
      }
      plVar13 = FUN_180009820((longlong *)&local_f0,*(DWORD *)(param_1 + 700));
      plVar12 = (longlong *)(param_1 + 0x2c0);
      if ((undefined8 *)*plVar12 != &DAT_180089844) {
        free((void *)(*plVar12 + -4));
      }
      *(char *)(param_1 + 0x2d0) = (char)plVar13[2];
      iVar4 = *(int *)((longlong)plVar13 + 0xc);
      *(int *)(param_1 + 0x2cc) = iVar4;
      if (iVar4 == 0) {
        *plVar12 = (longlong)&DAT_180089844;
        *(undefined8 *)(param_1 + 0x2c8) = 0;
      }
      else {
        *plVar12 = *plVar13;
        *(int *)(param_1 + 0x2c8) = (int)plVar13[1];
        *plVar13 = (longlong)&DAT_180089844;
        plVar13[1] = 0;
      }
      iVar4 = *(int *)(param_1 + 0x2c8);
      if (local_f0 != &DAT_180089844) {
        free((void *)((longlong)local_f0 + -4));
      }
      if (iVar4 != 0) {
        puVar14 = (ulonglong *)FUN_18000efe0(local_a0,(longlong *)(param_1 + 0x2c0),'\0');
        lVar21 = *(longlong *)(param_1 + 0x2c0);
        uVar11 = *puVar14;
        iVar4 = (int)(uVar11 >> 0x20);
        if (iVar4 < 1) {
LAB_18003c7ca:
          puVar19 = &DAT_180089844;
        }
        else {
          pvVar15 = malloc((ulonglong)(iVar4 * 2 + 0x24));
          puVar19 = (undefined8 *)((longlong)pvVar15 + 4);
          if (pvVar15 == (void *)0x0) {
            puVar19 = (undefined8 *)0x0;
          }
          if (puVar19 == (undefined8 *)0x0) goto LAB_18003c7ca;
          *(undefined2 *)((longlong)puVar19 + (uVar11 >> 0x20) * 2) = 0;
          memcpy(puVar19,(void *)(lVar21 + (uVar11 & 0xffffffff) * 2),(ulonglong)(uint)(iVar4 * 2));
          uVar20 = uVar11 >> 0x20;
          iVar18 = iVar4 * 2 + 0x20;
        }
        if (*(undefined8 **)(param_1 + 0x2d8) != &DAT_180089844) {
          free((void *)((longlong)*(undefined8 **)(param_1 + 0x2d8) + -4));
        }
        *(undefined1 *)(param_1 + 0x2e8) = 0xff;
        *(int *)(param_1 + 0x2e4) = iVar18;
        if (iVar18 == 0) {
          *(undefined8 *)(param_1 + 0x2e0) = 0;
          *(undefined8 **)(param_1 + 0x2d8) = &DAT_180089844;
          if (puVar19 != &DAT_180089844) {
            free((void *)((longlong)puVar19 + -4));
          }
        }
        else {
          *(undefined8 **)(param_1 + 0x2d8) = puVar19;
          *(int *)(param_1 + 0x2e0) = (int)uVar20;
        }
      }
      if (local_res10[0] != 0) {
        iVar18 = local_res10[0] * 1000;
        *(int *)(param_1 + 0x354) = iVar18;
        DVar7 = GetTickCount();
        *(DWORD *)(param_1 + 0x358) = DVar7 + iVar18;
        piVar1 = (int *)(*(longlong *)(param_1 + 0x18) + 0x20);
        *piVar1 = *piVar1 + 1;
      }
      if ((*(uint *)(DAT_1800898c0 + 0x1194) & 0x40000000) != 0) {
        *(undefined1 *)(param_1 + 0x421) = 0;
      }
      FUN_18001af40(*(longlong *)(param_1 + 0x20),(longlong *)(param_1 + 0x2c0),
                    *(ushort *)(param_1 + 0x2a));
      FUN_180040e50(param_1);
      FUN_180041020(param_1);
      FUN_1800413a0(param_1);
      *(undefined1 *)(param_1 + 0x410) = 8;
      goto LAB_18003c8b9;
    }
  }
LAB_18003c8a7:
  FUN_1800395e0(param_1,'\x01');
  FUN_180039110(param_1);
LAB_18003c8b9:
  if (local_d8 != &DAT_180089844) {
    free((void *)((longlong)local_d8 + -4));
  }
  if (local_108 != (LPCWSTR)&DAT_180089844) {
    free(local_108);
  }
  if (local_b8 != &DAT_180089844) {
    free(local_b8);
  }
  return;
}


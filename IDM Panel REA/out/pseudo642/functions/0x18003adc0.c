// rea decompile_all
// name: FUN_18003adc0
// address: 0x18003adc0
// body: available
// range: 0x18003adc0-0x18003b55d inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_18003adc0(longlong param_1,undefined8 param_2,undefined1 param_3,undefined4 param_4,
                  char *param_5,LPCWSTR param_6,uint param_7,undefined1 param_8)

{
  int *piVar1;
  undefined8 *puVar2;
  longlong *plVar3;
  LPCWSTR _Src;
  char cVar4;
  int iVar5;
  uint uVar6;
  uint uVar7;
  DWORD DVar8;
  HMODULE pHVar9;
  FARPROC pFVar10;
  INT_PTR IVar11;
  ulonglong uVar12;
  longlong *plVar13;
  ulonglong *puVar14;
  void *pvVar15;
  undefined2 uVar16;
  undefined2 **ppuVar17;
  undefined2 *puVar18;
  ulonglong uVar19;
  int iVar20;
  undefined4 local_res8 [2];
  int local_res10 [2];
  int local_res18 [2];
  longlong lVar21;
  LPCWSTR local_108;
  undefined8 local_100;
  undefined2 local_f8;
  undefined2 *local_f0;
  undefined8 local_e8;
  undefined2 local_e0;
  undefined2 *local_d8;
  undefined8 local_d0;
  undefined2 local_c8;
  int local_c0 [2];
  undefined2 *local_b8;
  undefined8 local_b0;
  undefined2 local_a8;
  uint local_a0 [2];
  undefined2 local_98 [4];
  longlong local_90;
  undefined2 local_88;
  undefined8 *local_80;
  undefined2 local_78;
  undefined2 **local_70;
  undefined2 local_68;
  undefined2 **local_60;
  undefined2 local_58;
  LPCWSTR *local_50;
  undefined2 *local_48;
  undefined4 local_40;
  
  local_res18[0] = CONCAT31(local_res18[0]._1_3_,param_3);
  local_res8[0] = 2;
  local_res10[0] = 0;
  local_b8 = &DAT_1800847c4;
  local_b0 = 0;
  local_a8 = 0;
  local_108 = &DAT_1800847c4;
  local_100 = 0;
  local_f8 = 0;
  local_d8 = &DAT_1800847c4;
  local_d0 = 0;
  local_c8 = 0xff;
  FUN_18000fa30(&DAT_180075060,(longlong)&local_f0,0x11);
  lVar21 = param_1 + 0x24;
  iVar5 = sscanf(param_5,"%hu:%hu:%u:%u:%u:%u:%u:%u",param_1 + 0x20,param_1 + 0x22,lVar21,local_c0,
                 param_1 + 0x2c,param_1 + 0x30,local_res10,local_res8);
  if (3 < iVar5) {
    local_90 = param_1 + 0x428;
    puVar2 = (undefined8 *)(param_1 + 0x440);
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
    local_80 = puVar2;
    cVar4 = FUN_18003a200(&local_48,param_6,param_7,(undefined8 *)local_a0);
    if (cVar4 != '\0') {
      ppuVar17 = &local_f0;
      *(undefined1 *)(param_1 + 0x48) = param_8;
      iVar5 = FUN_180006bd0((longlong *)&local_b8,(byte *)ppuVar17,0,0xffffffff,lVar21,'\0');
      uVar16 = SUB82(ppuVar17,0);
      *(undefined4 *)(param_1 + 0x28) = param_4;
      *(byte *)(param_1 + 0x49) = (byte)((uint)iVar5 >> 0x1f) ^ 1;
      if ((0x5b < *(ushort *)(param_1 + 0x20)) && (*(int *)(param_1 + 0x30) == 0)) {
        uVar6 = FUN_18001ac00(*(longlong *)(param_1 + 0x18));
        *(uint *)(param_1 + 0x30) = uVar6;
      }
      if (*(int *)(param_1 + 0x2c) == 0) {
        *(undefined4 *)(param_1 + 0x2c) = 0x1010903;
      }
      if (*(char *)(param_1 + 0x3f1) == '\0') {
        if (6 < *(uint *)(param_1 + 0x448)) {
          uVar16 = 0x5528;
          iVar5 = strncmp((char *)*puVar2,"Chrome/",7);
          if (iVar5 == 0) {
            *(char *)(param_1 + 0x3f1) = '\x03';
            goto LAB_18003afce;
          }
        }
        if (7 < *(uint *)(param_1 + 0x448)) {
          uVar16 = 0x5530;
          iVar5 = strncmp((char *)*puVar2,"Mozilla/",8);
          if (iVar5 == 0) {
            *(undefined1 *)(param_1 + 0x3f1) = 2;
          }
        }
      }
LAB_18003afce:
      if ((*(ushort *)(param_1 + 0x20) < 0x5a) || ((int)local_d0 == 0)) {
        if (*(char *)(param_1 + 0x3f1) == '\x03') {
          puVar2 = (undefined8 *)(param_1 + 0x458);
          if (*(uint *)(param_1 + 0x464) < 0x38) {
            uVar16 = 0x38;
            uVar6 = FUN_1800077f0(puVar2,0x38);
            if (uVar6 == 0) {
              *(undefined4 *)(param_1 + 0x460) = 0;
              *(undefined2 *)*puVar2 = 0;
              goto LAB_18003b118;
            }
          }
          *(undefined4 *)(param_1 + 0x460) = 0x1b;
          builtin_wcsncpy((wchar_t *)*puVar2,L"Chrome_RenderWidgetHostHWND",0x1c);
        }
        else if (*(char *)(param_1 + 0x3f1) == '\x02') {
          puVar2 = (undefined8 *)(param_1 + 0x458);
          if (*(uint *)(param_1 + 0x464) < 0x26) {
            uVar16 = 0x26;
            uVar6 = FUN_1800077f0(puVar2,0x26);
            if (uVar6 == 0) {
              *(undefined4 *)(param_1 + 0x460) = 0;
              *(undefined2 *)*puVar2 = 0;
              goto LAB_18003b118;
            }
          }
          *(undefined4 *)(param_1 + 0x460) = 0x12;
          builtin_wcsncpy((wchar_t *)*puVar2,L"MozillaWindowClass",0x13);
        }
      }
      else {
        if (*(undefined2 **)(param_1 + 0x458) != &DAT_1800847c4) {
          free(*(undefined2 **)(param_1 + 0x458) + -2);
        }
        *(undefined1 *)(param_1 + 0x468) = (undefined1)local_c8;
        *(int *)(param_1 + 0x464) = local_d0._4_4_;
        if (local_d0._4_4_ == 0) {
          *(undefined2 **)(param_1 + 0x458) = &DAT_1800847c4;
          *(undefined8 *)(param_1 + 0x460) = 0;
        }
        else {
          *(undefined2 **)(param_1 + 0x458) = local_d8;
          *(int *)(param_1 + 0x460) = (int)local_d0;
          local_d8 = &DAT_1800847c4;
          local_d0 = 0;
        }
      }
LAB_18003b118:
      if ((uint)local_100 != 0) {
        uVar6 = FUN_180006aa0((longlong *)&local_108,0x2d,0,0xffffffff,'\0');
        _Src = local_108;
        puVar2 = (undefined8 *)(param_1 + 0x470);
        if (((int)(uint)local_100 < 0) || ((uint)local_100 <= uVar6)) {
          uVar6 = (uint)local_100;
        }
        *(byte *)(param_1 + 0x480) = (byte)local_f8;
        if (((int)uVar6 < 1) ||
           ((*(uint *)(param_1 + 0x47c) < uVar6 + 1 &&
            (uVar7 = FUN_180005e30(puVar2,uVar6 + 1), uVar7 == 0)))) {
          *(undefined4 *)(param_1 + 0x478) = 0;
          *(undefined1 *)*puVar2 = 0;
        }
        else {
          pvVar15 = (void *)*puVar2;
          *(uint *)(param_1 + 0x478) = uVar6;
          *(undefined1 *)((ulonglong)uVar6 + (longlong)pvVar15) = 0;
          memcpy(pvVar15,_Src,(ulonglong)uVar6);
        }
        pHVar9 = GetModuleHandleW(L"KERNEL32.DLL");
        uVar16 = 0x55c0;
        pFVar10 = GetProcAddress(pHVar9,"GetLocaleInfoEx");
        local_res18[0] = 0;
        if (pFVar10 == (FARPROC)0x0) {
          pHVar9 = LoadLibraryW(L"NLSDL.DLL");
          if (pHVar9 == (HMODULE)0x0) goto LAB_18003b2ed;
          uVar16 = 0x55e8;
          pFVar10 = GetProcAddress(pHVar9,"DownlevelLocaleNameToLCID");
          iVar5 = 0;
          if (pFVar10 != (FARPROC)0x0) {
            local_f0 = &DAT_1800847c4;
            local_e8 = 0;
            local_e0 = 0xff;
            FUN_180007870((longlong *)&local_f0,local_108,(uint)local_100,(byte)local_f8,0);
            puVar18 = local_f0;
            uVar16 = 0;
            IVar11 = (*pFVar10)(local_f0);
            if (puVar18 != &DAT_1800847c4) {
              free(puVar18 + -2);
            }
            iVar5 = 0;
            if ((LCID)IVar11 != 0) {
              uVar16 = 1;
              iVar5 = GetLocaleInfoW((LCID)IVar11,0x20000001,(LPWSTR)local_res18,2);
            }
          }
          FreeLibrary(pHVar9);
        }
        else {
          local_f0 = &DAT_1800847c4;
          local_e8 = 0;
          local_e0 = 0xff;
          FUN_180007870((longlong *)&local_f0,local_108,(uint)local_100,(byte)local_f8,0);
          puVar18 = local_f0;
          uVar16 = 1;
          IVar11 = (*pFVar10)(local_f0,0x20000001,local_res18,2);
          iVar5 = (int)IVar11;
          if (puVar18 != &DAT_1800847c4) {
            free(puVar18 + -2);
          }
        }
        if ((iVar5 == 2) && (local_res18[0] != 0)) {
          *(short *)(param_1 + 0x488) = (short)local_res18[0];
        }
      }
LAB_18003b2ed:
      if (local_c0[0] == 0) {
        uVar6 = *(uint *)(param_1 + 0x3f4);
        if (uVar6 == 0) {
          uVar6 = FUN_180016db0(*(longlong *)(param_1 + 0x18),uVar16,*(undefined2 *)(param_1 + 0xa8)
                               );
          *(uint *)(param_1 + 0x3f4) = uVar6;
          if (uVar6 == 0) goto LAB_18003b319;
        }
        uVar12 = FUN_180047590(uVar6);
        local_c0[0] = (int)uVar12;
        if (local_c0[0] != 0) goto LAB_18003b33b;
      }
      else {
LAB_18003b33b:
        *(int *)(param_1 + 0x3f4) = local_c0[0];
      }
      plVar13 = FUN_1800095e0((longlong *)&local_f0,*(DWORD *)(param_1 + 0x3f4));
      plVar3 = (longlong *)(param_1 + 0x3f8);
      if ((undefined2 *)*plVar3 != &DAT_1800847c4) {
        free((undefined2 *)*plVar3 + -2);
      }
      *(char *)(param_1 + 0x408) = (char)plVar13[2];
      iVar5 = *(int *)((longlong)plVar13 + 0xc);
      *(int *)(param_1 + 0x404) = iVar5;
      if (iVar5 == 0) {
        *plVar3 = (longlong)&DAT_1800847c4;
        *(undefined4 *)(param_1 + 0x404) = 0;
        *(undefined4 *)(param_1 + 0x400) = 0;
      }
      else {
        *plVar3 = *plVar13;
        *(int *)(param_1 + 0x400) = (int)plVar13[1];
        *plVar13 = (longlong)&DAT_1800847c4;
        plVar13[1] = 0;
      }
      iVar5 = *(int *)(param_1 + 0x400);
      if (local_f0 != &DAT_1800847c4) {
        free(local_f0 + -2);
      }
      if (iVar5 != 0) {
        puVar14 = (ulonglong *)FUN_18000eec0(local_a0,(longlong *)(param_1 + 0x3f8),'\0');
        lVar21 = *(longlong *)(param_1 + 0x3f8);
        uVar12 = *puVar14;
        uVar19 = uVar12 >> 0x20;
        iVar5 = (int)(uVar12 >> 0x20);
        if (iVar5 < 1) {
LAB_18003b43f:
          puVar18 = &DAT_1800847c4;
          iVar20 = 0;
          uVar19 = 0;
        }
        else {
          iVar20 = iVar5 * 2 + 0x20;
          pvVar15 = malloc((ulonglong)(iVar5 * 2 + 0x24));
          puVar18 = (undefined2 *)((longlong)pvVar15 + 4);
          if (pvVar15 == (void *)0x0) {
            puVar18 = (undefined2 *)0x0;
          }
          if (puVar18 == (undefined2 *)0x0) goto LAB_18003b43f;
          puVar18[uVar19] = 0;
          memcpy(puVar18,(void *)((uVar12 & 0xffffffff) * 2 + lVar21),(ulonglong)(uint)(iVar5 * 2));
        }
        if (*(undefined2 **)(param_1 + 0x410) != &DAT_1800847c4) {
          free(*(undefined2 **)(param_1 + 0x410) + -2);
        }
        *(undefined1 *)(param_1 + 0x420) = 0xff;
        *(int *)(param_1 + 0x41c) = iVar20;
        if (iVar20 == 0) {
          *(undefined2 **)(param_1 + 0x410) = &DAT_1800847c4;
          *(undefined8 *)(param_1 + 0x418) = 0;
          if (puVar18 != &DAT_1800847c4) {
            free(puVar18 + -2);
          }
        }
        else {
          *(undefined2 **)(param_1 + 0x410) = puVar18;
          *(int *)(param_1 + 0x418) = (int)uVar19;
        }
      }
      if (local_res10[0] != 0) {
        iVar5 = local_res10[0] * 1000;
        *(int *)(param_1 + 0x54) = iVar5;
        DVar8 = GetTickCount();
        *(DWORD *)(param_1 + 0x58) = DVar8 + iVar5;
        piVar1 = (int *)(*(longlong *)(param_1 + 0x10) + 0x20);
        *piVar1 = *piVar1 + 1;
      }
      if ((*(uint *)(DAT_180084840 + 0x119c) & 0x40000000) != 0) {
        *(undefined1 *)(param_1 + 0x49) = 0;
      }
      FUN_18001a850(*(longlong *)(param_1 + 0x18),plVar3,*(ushort *)(param_1 + 0x22));
      FUN_18003f8e0(param_1);
      FUN_18003fab0(param_1);
      FUN_18003fe30(param_1);
      *(undefined1 *)(param_1 + 0x38) = 8;
      goto LAB_18003b511;
    }
  }
LAB_18003b319:
  FUN_180038260(param_1,'\x01');
  FUN_180037dc0(param_1);
LAB_18003b511:
  if (local_d8 != &DAT_1800847c4) {
    free(local_d8 + -2);
  }
  if (local_108 != &DAT_1800847c4) {
    free(local_108);
  }
  if (local_b8 != &DAT_1800847c4) {
    free(local_b8);
  }
  return;
}


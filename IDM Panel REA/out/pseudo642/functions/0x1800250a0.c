// rea decompile_all
// name: FUN_1800250a0
// address: 0x1800250a0
// body: available
// range: 0x1800250a0-0x180025ad0 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8
FUN_1800250a0(longlong param_1,undefined8 *param_2,undefined4 *param_3,undefined8 *param_4,
             undefined4 *param_5,uint *param_6)

{
  undefined1 *puVar1;
  undefined4 *puVar2;
  byte bVar3;
  void *_Src;
  UINT UVar4;
  ulonglong *puVar5;
  LPCWSTR _Dst;
  BSTR pOVar6;
  BSTR extraout_RAX;
  undefined8 *puVar7;
  longlong lVar8;
  uint uVar9;
  undefined1 uVar11;
  ulonglong uVar12;
  longlong lVar13;
  undefined2 *puVar14;
  longlong *plVar15;
  BSTR pOVar16;
  int iVar17;
  uint uVar18;
  undefined2 *puVar19;
  uint local_res8 [2];
  undefined2 *local_58;
  ulonglong local_50;
  ushort local_48;
  undefined2 *local_40;
  ulonglong local_38;
  ushort local_30;
  undefined2 *puVar10;
  
  pOVar16 = (BSTR)0x0;
  local_res8[0] = 0;
  *param_3 = *(undefined4 *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xd4 + param_1);
  *param_4 = *(undefined8 *)(param_1 + 0x70);
  *param_5 = *(undefined4 *)(param_1 + 0x78);
  lVar13 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8);
  uVar9 = *(uint *)(lVar13 + 0x78 + param_1);
  pOVar6 = pOVar16;
  if (uVar9 == 0) {
LAB_18002512f:
    if ((BSTR)*param_2 != pOVar6) {
      SysFreeString((BSTR)*param_2);
      *param_2 = pOVar6;
    }
  }
  else {
    UVar4 = SysStringLen((BSTR)*param_2);
    puVar7 = (undefined8 *)(param_1 + 0x70 + lVar13);
    if (UVar4 < uVar9) {
      pOVar6 = FUN_180007420(puVar7,(BSTR)0x0);
      goto LAB_18002512f;
    }
    FUN_180007420(puVar7,(BSTR)*param_2);
  }
  puVar10 = *(undefined2 **)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xf0 + param_1);
  pOVar6 = pOVar16;
  puVar14 = local_58;
  puVar19 = local_40;
  if ((puVar10 != (undefined2 *)0x0) && (*(uint *)(puVar10 + 0x10) != 0)) {
    local_58 = &DAT_1800847c4;
    local_50 = 0;
    local_48 = 0xff;
    FUN_180007870((longlong *)&local_58,*(LPCWSTR *)(puVar10 + 0xc),*(uint *)(puVar10 + 0x10),
                  *(byte *)(puVar10 + 0x14),0);
    local_40 = &DAT_1800847c4;
    iVar17 = (uint)local_50;
    uVar12 = local_50 & 0xffffffff;
    local_38 = 0;
    local_30 = 0xff;
    uVar9 = (uint)local_50 * 2 + 8;
    puVar10 = (undefined2 *)(ulonglong)uVar9;
    uVar9 = FUN_1800077f0(&local_40,uVar9);
    puVar19 = local_40;
    puVar14 = local_58;
    if (uVar9 != 0) {
      puVar2 = (undefined4 *)(local_40 + uVar12);
      *(undefined2 *)puVar2 = 0;
      puVar10 = local_58;
      memcpy(local_40,local_58,(ulonglong)(uint)(iVar17 * 2));
      *(undefined2 *)((longlong)puVar2 + 6) = 0;
      *puVar2 = 0x2f003a;
      *(undefined2 *)(puVar2 + 1) = 0x2f;
    }
    if (puVar19 != (undefined2 *)0x0) {
      pOVar6 = (BSTR)0xffffffffffffffff;
      do {
        pOVar6 = (BSTR)((longlong)pOVar6 + 1);
      } while (puVar19[(longlong)pOVar6] != 0);
    }
    FUN_180023770(param_2,puVar10,puVar19,(uint)pOVar6);
    pOVar6 = (BSTR)0x3;
  }
  if ((((ulonglong)pOVar6 & 2) != 0) &&
     (pOVar6 = (BSTR)(ulonglong)((uint)pOVar6 & 0xfffffffd), puVar19 != &DAT_1800847c4)) {
    free(puVar19 + -2);
  }
  if ((((ulonglong)pOVar6 & 1) != 0) && (puVar14 != &DAT_1800847c4)) {
    free(puVar14 + -2);
  }
  if ((*(char *)(param_1 + 0x7c) != '\0') && ((*(uint *)(DAT_180084840 + 0x119c) & 0x20000000) == 0)
     ) {
    FUN_180023770(param_2,puVar10,L"rtmpe://",8);
  }
  uVar9 = *(uint *)(param_1 + 0x30);
  if (uVar9 != 0) {
    UVar4 = SysStringLen((BSTR)param_2[9]);
    if (UVar4 < uVar9) {
      pOVar6 = FUN_180007420((undefined8 *)(param_1 + 0x28),(BSTR)0x0);
      if ((BSTR)param_2[9] != pOVar6) {
        SysFreeString((BSTR)param_2[9]);
        param_2[9] = pOVar6;
      }
    }
    else {
      FUN_180007420((undefined8 *)(param_1 + 0x28),(BSTR)param_2[9]);
    }
  }
  lVar13 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8);
  if (*(int *)(lVar13 + 0xa8 + param_1) != 0) {
    lVar13 = lVar13 + param_1;
    uVar9 = *(uint *)(lVar13 + 0xa8);
    pOVar6 = pOVar16;
    if (uVar9 != 0) {
      UVar4 = SysStringLen((BSTR)param_2[0xb]);
      puVar7 = (undefined8 *)(lVar13 + 0xa0);
      if (uVar9 <= UVar4) {
        FUN_180007420(puVar7,(BSTR)param_2[0xb]);
        goto LAB_18002532a;
      }
      pOVar6 = FUN_180007420(puVar7,(BSTR)0x0);
    }
    if ((BSTR)param_2[0xb] != pOVar6) {
      SysFreeString((BSTR)param_2[0xb]);
      param_2[0xb] = pOVar6;
    }
  }
LAB_18002532a:
  uVar9 = *(uint *)(param_1 + 0x48);
  if (uVar9 != 0) {
    UVar4 = SysStringLen((BSTR)param_2[0x17]);
    if (UVar4 < uVar9) {
      pOVar6 = FUN_180007ff0((undefined8 *)(param_1 + 0x40),(BSTR)0x0);
      if ((BSTR)param_2[0x17] != pOVar6) {
        SysFreeString((BSTR)param_2[0x17]);
        param_2[0x17] = pOVar6;
      }
    }
    else {
      FUN_180007ff0((undefined8 *)(param_1 + 0x40),(BSTR)param_2[0x17]);
    }
  }
  lVar13 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8);
  if (*(int *)(lVar13 + 0xc0 + param_1) == 0) {
    if (*(int *)(param_1 + 0x18) != 0) {
      puVar5 = (ulonglong *)FUN_18000edf0(local_res8,(int *)(param_1 + 0x10),'\0');
      lVar13 = *(longlong *)(param_1 + 0x10);
      uVar12 = *puVar5;
      bVar3 = *(byte *)(param_1 + 0x20);
      pOVar6 = (BSTR)(uVar12 >> 0x20);
      iVar17 = (int)(uVar12 >> 0x20);
      if ((iVar17 < 1) || (_Dst = malloc((ulonglong)(iVar17 + 0x10)), _Dst == (LPCWSTR)0x0)) {
        _Dst = &DAT_1800847c4;
        pOVar6 = pOVar16;
      }
      else {
        *(undefined1 *)((longlong)_Dst + (longlong)pOVar6) = 0;
        memcpy(_Dst,(void *)((uVar12 & 0xffffffff) + lVar13),(size_t)pOVar6);
      }
      plVar15 = (longlong *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xb8 + param_1);
      FUN_180007870(plVar15,_Dst,(uint)pOVar6,bVar3,0);
      uVar9 = *(uint *)(plVar15 + 1);
      pOVar6 = pOVar16;
      if (uVar9 == 0) {
LAB_180025538:
        if ((BSTR)param_2[0x16] != pOVar6) {
          SysFreeString((BSTR)param_2[0x16]);
          param_2[0x16] = pOVar6;
        }
      }
      else {
        UVar4 = SysStringLen((BSTR)param_2[0x16]);
        if (UVar4 < uVar9) {
          pOVar6 = FUN_180007ff0(plVar15,(BSTR)0x0);
          goto LAB_180025538;
        }
        FUN_180007ff0(plVar15,(BSTR)param_2[0x16]);
      }
      if (_Dst != &DAT_1800847c4) {
        free(_Dst);
      }
    }
  }
  else {
    lVar13 = lVar13 + param_1;
    uVar9 = *(uint *)(lVar13 + 0xc0);
    pOVar6 = pOVar16;
    if (uVar9 != 0) {
      UVar4 = SysStringLen((BSTR)param_2[0x16]);
      puVar7 = (undefined8 *)(lVar13 + 0xb8);
      if (uVar9 <= UVar4) {
        FUN_180007ff0(puVar7,(BSTR)param_2[0x16]);
        goto LAB_1800253d4;
      }
      pOVar6 = FUN_180007ff0(puVar7,(BSTR)0x0);
    }
    if ((BSTR)param_2[0x16] != pOVar6) {
      SysFreeString((BSTR)param_2[0x16]);
      param_2[0x16] = pOVar6;
    }
  }
LAB_1800253d4:
  if ((0x41 < DAT_180084878) &&
     (lVar13 = *(int *)(*(longlong *)(param_1 + 8) + 8) + param_1, *(int *)(lVar13 + 0x90) != 0)) {
    local_58 = &DAT_1800847c4;
    local_50 = 0;
    local_48 = (ushort)*(byte *)(lVar13 + 0x98);
    uVar9 = *(int *)(lVar13 + 0x90) + 2;
    if ((uVar9 == 0) || (uVar9 = FUN_180005e30(&local_58,uVar9), uVar9 != 0)) {
      puVar10 = local_58;
      uVar11 = *(undefined1 *)(lVar13 + 0x98);
      puVar1 = (undefined1 *)((longlong)local_58 + 1);
      *puVar1 = 0;
      *(undefined1 *)local_58 = 1;
      uVar9 = *(uint *)(lVar13 + 0x90);
      _Src = *(void **)(lVar13 + 0x88);
      local_48 = CONCAT11(local_48._1_1_,uVar11);
      uVar18 = uVar9 + 1;
      puVar1[uVar9] = 0;
      local_50 = CONCAT44(local_50._4_4_,uVar18);
      memcpy(puVar1,_Src,(ulonglong)uVar9);
    }
    else {
      puVar10 = local_58;
      uVar18 = (uint)local_50;
    }
    pOVar6 = pOVar16;
    if (uVar18 == 0) {
LAB_1800255df:
      if ((BSTR)param_2[6] != pOVar6) {
        SysFreeString((BSTR)param_2[6]);
        param_2[6] = pOVar6;
      }
    }
    else {
      UVar4 = SysStringLen((BSTR)param_2[6]);
      if (uVar18 <= UVar4) {
        pOVar6 = (BSTR)param_2[6];
      }
      pOVar6 = FUN_180007420(&local_58,pOVar6);
      if (UVar4 < uVar18) goto LAB_1800255df;
    }
    if (puVar10 != &DAT_1800847c4) {
      free(puVar10);
    }
  }
  lVar13 = *(longlong *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xd8 + param_1);
  if (lVar13 != 0) {
    lVar8 = (longlong)*(int *)(*(longlong *)(lVar13 + 0x18) + 8);
    if ((*(int *)(lVar8 + 0x88 + lVar13) != 0) && (*(char *)(lVar13 + 0x31) == '\0')) {
      lVar8 = lVar8 + lVar13;
      uVar9 = *(uint *)(lVar8 + 0x88);
      pOVar6 = pOVar16;
      if (uVar9 != 0) {
        UVar4 = SysStringLen((BSTR)param_2[0xd]);
        puVar7 = (undefined8 *)(lVar8 + 0x80);
        if (uVar9 <= UVar4) {
          FUN_180007420(puVar7,(BSTR)param_2[0xd]);
          goto LAB_180025682;
        }
        pOVar6 = FUN_180007420(puVar7,(BSTR)0x0);
      }
      if ((BSTR)param_2[0xd] != pOVar6) {
        SysFreeString((BSTR)param_2[0xd]);
        param_2[0xd] = pOVar6;
      }
    }
LAB_180025682:
    lVar8 = *(longlong *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xd8 + param_1);
    lVar13 = (longlong)*(int *)(*(longlong *)(lVar8 + 0x18) + 8);
    if (*(int *)(lVar13 + 0xd0 + lVar8) != 0) {
      lVar13 = lVar13 + lVar8;
      uVar9 = *(uint *)(lVar13 + 0xd0);
      pOVar6 = pOVar16;
      if (uVar9 != 0) {
        UVar4 = SysStringLen((BSTR)param_2[10]);
        puVar7 = (undefined8 *)(lVar13 + 200);
        if (uVar9 <= UVar4) {
          FUN_180007ff0(puVar7,(BSTR)param_2[10]);
          goto LAB_1800256f5;
        }
        pOVar6 = FUN_180007ff0(puVar7,(BSTR)0x0);
      }
      if ((BSTR)param_2[10] != pOVar6) {
        SysFreeString((BSTR)param_2[10]);
        param_2[10] = pOVar6;
      }
    }
  }
LAB_1800256f5:
  lVar13 = FUN_1800015f8(*(longlong **)
                          ((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xf0 + param_1),0,
                         0x180083128,0x180083240,0);
  if (lVar13 != 0) {
    uVar9 = *(uint *)(lVar13 + 0x78);
    if (uVar9 != 0) {
      UVar4 = SysStringLen((BSTR)param_2[1]);
      if (UVar4 < uVar9) {
        pOVar6 = FUN_180007420((undefined8 *)(lVar13 + 0x70),(BSTR)0x0);
        if ((BSTR)param_2[1] != pOVar6) {
          SysFreeString((BSTR)param_2[1]);
          param_2[1] = pOVar6;
        }
      }
      else {
        FUN_180007420((undefined8 *)(lVar13 + 0x70),(BSTR)param_2[1]);
      }
    }
    if ((*(int *)(lVar13 + 0x40) != 0) && (*(char *)(lVar13 + 0x36) == '\0')) {
      lVar8 = FUN_180049ec0(DAT_180084840 + 0x1138,*(int *)(lVar13 + 0x40));
      if (lVar8 == 0) {
        return 0;
      }
      FUN_18000e400((longlong *)&local_40,*(byte **)(lVar8 + 0x58),*(uint *)(lVar8 + 0x60),'\0');
      uVar12 = local_38;
      local_58 = &DAT_1800847c4;
      local_50 = 0;
      uVar11 = (undefined1)local_30;
      local_48 = local_30 & 0xff;
      iVar17 = (int)local_38;
      uVar9 = iVar17 + 4;
      if ((uVar9 == 0) || (uVar9 = FUN_180005e30(&local_58,uVar9), uVar9 != 0)) {
        puVar10 = local_58;
        puVar1 = (undefined1 *)((longlong)local_58 + 3);
        *puVar1 = 0;
        *local_58 = 0x7561;
        *(undefined1 *)(local_58 + 1) = 0x3d;
        local_48 = CONCAT11(local_48._1_1_,uVar11);
        uVar9 = iVar17 + 3;
        local_50 = CONCAT44(local_50._4_4_,uVar9);
        puVar1[uVar12 & 0xffffffff] = 0;
        memcpy(puVar1,local_40,uVar12 & 0xffffffff);
      }
      else {
        puVar10 = local_58;
        uVar9 = (uint)local_50;
      }
      pOVar6 = pOVar16;
      if (uVar9 == 0) {
LAB_18002585c:
        if ((BSTR)param_2[0xc] != pOVar6) {
          SysFreeString((BSTR)param_2[0xc]);
          param_2[0xc] = pOVar6;
        }
      }
      else {
        UVar4 = SysStringLen((BSTR)param_2[0xc]);
        if (uVar9 <= UVar4) {
          pOVar6 = (BSTR)param_2[0xc];
        }
        pOVar6 = FUN_180007420(&local_58,pOVar6);
        if (UVar4 < uVar9) goto LAB_18002585c;
      }
      if (puVar10 != &DAT_1800847c4) {
        free(puVar10);
      }
      if (local_40 != &DAT_1800847c4) {
        free(local_40);
      }
    }
    if (*(char *)(lVar13 + 0x37) != '\0') {
      *param_6 = *param_6 | 0x100;
    }
  }
  lVar13 = FUN_1800015f8(*(longlong **)
                          ((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xf0 + param_1),0,
                         0x180083128,0x1800831c8,0);
  if (lVar13 != 0) {
    puVar7 = *(undefined8 **)(lVar13 + 0x58);
    if (puVar7 != (undefined8 *)0x0) {
      uVar9 = *(uint *)(puVar7 + 1);
      pOVar6 = pOVar16;
      if (uVar9 != 0) {
        UVar4 = SysStringLen((BSTR)param_2[3]);
        if (uVar9 <= UVar4) {
          FUN_180007420(puVar7,(BSTR)param_2[3]);
          goto LAB_180025928;
        }
        pOVar6 = FUN_180007420(puVar7,(BSTR)0x0);
      }
      if ((BSTR)param_2[3] != pOVar6) {
        SysFreeString((BSTR)param_2[3]);
        param_2[3] = pOVar6;
      }
    }
LAB_180025928:
    puVar7 = *(undefined8 **)(lVar13 + 0x60);
    if (puVar7 == (undefined8 *)0x0) {
      uVar9 = *(uint *)(lVar13 + 0x48);
      pOVar6 = pOVar16;
      if (uVar9 != 0) {
        UVar4 = SysStringLen((BSTR)param_2[0xc]);
        if (uVar9 <= UVar4) {
          FUN_180007420((undefined8 *)(lVar13 + 0x40),(BSTR)param_2[0xc]);
          goto LAB_1800259c0;
        }
        pOVar6 = FUN_180007420((undefined8 *)(lVar13 + 0x40),(BSTR)0x0);
      }
      if ((BSTR)param_2[0xc] != pOVar6) {
        SysFreeString((BSTR)param_2[0xc]);
        param_2[0xc] = pOVar6;
      }
    }
    else {
      uVar9 = *(uint *)(puVar7 + 1);
      pOVar6 = pOVar16;
      if (uVar9 != 0) {
        UVar4 = SysStringLen((BSTR)param_2[0xc]);
        if (uVar9 <= UVar4) {
          FUN_180007420(puVar7,(BSTR)param_2[0xc]);
          goto LAB_1800259c0;
        }
        pOVar6 = FUN_180007420(puVar7,(BSTR)0x0);
      }
      if ((BSTR)param_2[0xc] != pOVar6) {
        SysFreeString((BSTR)param_2[0xc]);
        param_2[0xc] = pOVar6;
      }
    }
  }
LAB_1800259c0:
  lVar13 = FUN_1800015f8(*(longlong **)
                          ((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xf0 + param_1),0,
                         0x180083128,0x180083150,0);
  if (lVar13 != 0) {
    uVar9 = *(uint *)(lVar13 + 0x38);
    pOVar6 = pOVar16;
    if (uVar9 != 0) {
      UVar4 = SysStringLen((BSTR)param_2[0xc]);
      if (uVar9 <= UVar4) {
        FUN_180007420((undefined8 *)(lVar13 + 0x30),(BSTR)param_2[0xc]);
        goto LAB_180025a39;
      }
      pOVar6 = FUN_180007420((undefined8 *)(lVar13 + 0x30),(BSTR)0x0);
    }
    if ((BSTR)param_2[0xc] != pOVar6) {
      SysFreeString((BSTR)param_2[0xc]);
      param_2[0xc] = pOVar6;
    }
  }
LAB_180025a39:
  pOVar6 = (BSTR)FUN_1800015f8(*(longlong **)
                                ((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xf0 + param_1
                                ),0,0x180083128,0x180083218,0);
  if ((pOVar6 != (BSTR)0x0) &&
     (puVar7 = *(undefined8 **)(pOVar6 + 0x20), puVar7 != (undefined8 *)0x0)) {
    uVar9 = *(uint *)(puVar7 + 1);
    if (uVar9 != 0) {
      UVar4 = SysStringLen((BSTR)param_2[0xc]);
      if (uVar9 <= UVar4) {
        pOVar6 = FUN_180007420(puVar7,(BSTR)param_2[0xc]);
        goto LAB_180025ab1;
      }
      pOVar6 = FUN_180007420(puVar7,(BSTR)0x0);
      pOVar16 = pOVar6;
    }
    if ((BSTR)param_2[0xc] != pOVar16) {
      SysFreeString((BSTR)param_2[0xc]);
      param_2[0xc] = pOVar16;
      pOVar6 = extraout_RAX;
    }
  }
LAB_180025ab1:
  return CONCAT71((int7)((ulonglong)pOVar6 >> 8),1);
}


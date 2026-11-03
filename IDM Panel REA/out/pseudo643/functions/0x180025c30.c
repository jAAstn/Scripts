// rea decompile_all
// name: FUN_180025c30
// address: 0x180025c30
// body: available
// range: 0x180025c30-0x180026612 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8
FUN_180025c30(longlong param_1,undefined8 *param_2,undefined4 *param_3,undefined8 *param_4,
             undefined4 *param_5,uint *param_6)

{
  undefined1 *puVar1;
  undefined4 *puVar2;
  byte bVar3;
  undefined1 uVar4;
  void *_Src;
  UINT UVar5;
  ulonglong *puVar6;
  LPCWSTR _Dst;
  BSTR pOVar7;
  BSTR extraout_RAX;
  undefined8 *puVar8;
  longlong lVar9;
  uint uVar10;
  longlong *plVar12;
  BSTR pOVar13;
  int iVar14;
  uint uVar15;
  longlong lVar16;
  uint local_res8 [2];
  undefined8 *local_58;
  undefined8 local_50;
  ushort local_48;
  undefined8 *local_40;
  ulonglong local_38;
  byte local_30;
  ulonglong uVar11;
  
  pOVar13 = (BSTR)0x0;
  local_res8[0] = 0;
  *param_3 = *(undefined4 *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xd4 + param_1);
  *param_4 = *(undefined8 *)(param_1 + 0x70);
  *param_5 = *(undefined4 *)(param_1 + 0x78);
  lVar16 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8);
  uVar10 = *(uint *)(lVar16 + 0x78 + param_1);
  pOVar7 = pOVar13;
  if (uVar10 == 0) {
LAB_180025cc0:
    if ((BSTR)*param_2 != pOVar7) {
      SysFreeString((BSTR)*param_2);
      *param_2 = pOVar7;
    }
  }
  else {
    UVar5 = SysStringLen((BSTR)*param_2);
    puVar8 = (undefined8 *)(param_1 + 0x70 + lVar16);
    if (UVar5 < uVar10) {
      pOVar7 = FUN_180007650(puVar8,(BSTR)0x0);
      goto LAB_180025cc0;
    }
    FUN_180007650(puVar8,(BSTR)*param_2);
  }
  uVar11 = *(ulonglong *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xf0 + param_1);
  puVar8 = local_58;
  pOVar7 = pOVar13;
  if ((uVar11 != 0) && (*(uint *)(uVar11 + 0x20) != 0)) {
    local_58 = &DAT_180089844;
    local_50 = 0;
    local_48 = 0xff;
    FUN_180007aa0((longlong *)&local_58,*(LPCWSTR *)(uVar11 + 0x18),*(uint *)(uVar11 + 0x20),
                  *(byte *)(uVar11 + 0x28),0);
    uVar10 = (uint)local_50 * 2 + 8;
    uVar11 = (ulonglong)uVar10;
    if (local_50._4_4_ < uVar10) {
      uVar10 = FUN_180007a20(&local_58,uVar10);
      if (uVar10 != 0) {
        goto LAB_180025d42;
      }
    }
    else {
LAB_180025d42:
      puVar2 = (undefined4 *)((longlong)local_58 + (ulonglong)(uint)local_50 * 2);
      *(undefined2 *)((longlong)puVar2 + 6) = 0;
      *puVar2 = 0x2f003a;
      *(undefined2 *)(puVar2 + 1) = 0x2f;
    }
    puVar8 = local_58;
    if (local_58 != (undefined8 *)0x0) {
      pOVar7 = (BSTR)0xffffffffffffffff;
      do {
        pOVar7 = (BSTR)((longlong)pOVar7 + 1);
      } while (*(short *)((longlong)local_58 + (longlong)pOVar7 * 2) != 0);
    }
    FUN_180024360(param_2,uVar11,local_58,(uint)pOVar7);
    pOVar7 = (BSTR)0x1;
  }
  if ((pOVar7 != (BSTR)0x0) && (puVar8 != &DAT_180089844)) {
    free((void *)((longlong)puVar8 + -4));
  }
  if ((*(char *)(param_1 + 0x7c) != '\0') && ((*(uint *)(DAT_1800898c0 + 0x1194) & 0x20000000) == 0)
     ) {
    FUN_180024360(param_2,uVar11,L"rtmpe://",8);
  }
  uVar10 = *(uint *)(param_1 + 0x30);
  if (uVar10 != 0) {
    UVar5 = SysStringLen((BSTR)param_2[9]);
    if (UVar5 < uVar10) {
      pOVar7 = FUN_180007650((undefined8 *)(param_1 + 0x28),(BSTR)0x0);
      if ((BSTR)param_2[9] != pOVar7) {
        SysFreeString((BSTR)param_2[9]);
        param_2[9] = pOVar7;
      }
    }
    else {
      FUN_180007650((undefined8 *)(param_1 + 0x28),(BSTR)param_2[9]);
    }
  }
  lVar16 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8);
  if (*(int *)(lVar16 + 0xa8 + param_1) != 0) {
    lVar16 = lVar16 + param_1;
    uVar10 = *(uint *)(lVar16 + 0xa8);
    pOVar7 = pOVar13;
    if (uVar10 != 0) {
      UVar5 = SysStringLen((BSTR)param_2[0xb]);
      puVar8 = (undefined8 *)(lVar16 + 0xa0);
      if (uVar10 <= UVar5) {
        FUN_180007650(puVar8,(BSTR)param_2[0xb]);
        goto LAB_180025e88;
      }
      pOVar7 = FUN_180007650(puVar8,(BSTR)0x0);
    }
    if ((BSTR)param_2[0xb] != pOVar7) {
      SysFreeString((BSTR)param_2[0xb]);
      param_2[0xb] = pOVar7;
    }
  }
LAB_180025e88:
  uVar10 = *(uint *)(param_1 + 0x48);
  if (uVar10 != 0) {
    UVar5 = SysStringLen((BSTR)param_2[0x17]);
    if (UVar5 < uVar10) {
      pOVar7 = FUN_180008230((undefined8 *)(param_1 + 0x40),(BSTR)0x0);
      if ((BSTR)param_2[0x17] != pOVar7) {
        SysFreeString((BSTR)param_2[0x17]);
        param_2[0x17] = pOVar7;
      }
    }
    else {
      FUN_180008230((undefined8 *)(param_1 + 0x40),(BSTR)param_2[0x17]);
    }
  }
  lVar16 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8);
  if (*(int *)(lVar16 + 0xc0 + param_1) == 0) {
    if (*(int *)(param_1 + 0x18) != 0) {
      puVar6 = (ulonglong *)FUN_18000ef10(local_res8,(int *)(param_1 + 0x10),'\0');
      lVar16 = *(longlong *)(param_1 + 0x10);
      uVar11 = *puVar6;
      bVar3 = *(byte *)(param_1 + 0x20);
      pOVar7 = (BSTR)(uVar11 >> 0x20);
      iVar14 = (int)(uVar11 >> 0x20);
      if ((iVar14 < 1) || (_Dst = malloc((ulonglong)(iVar14 + 0x10)), _Dst == (LPCWSTR)0x0)) {
        _Dst = (LPCWSTR)&DAT_180089844;
        pOVar7 = pOVar13;
      }
      else {
        *(undefined1 *)((longlong)_Dst + (longlong)pOVar7) = 0;
        memcpy(_Dst,(void *)((uVar11 & 0xffffffff) + lVar16),(size_t)pOVar7);
      }
      plVar12 = (longlong *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xb8 + param_1);
      FUN_180007aa0(plVar12,_Dst,(uint)pOVar7,bVar3,0);
      uVar10 = *(uint *)(plVar12 + 1);
      pOVar7 = pOVar13;
      if (uVar10 == 0) {
LAB_18002601a:
        if ((BSTR)param_2[0x16] != pOVar7) {
          SysFreeString((BSTR)param_2[0x16]);
          param_2[0x16] = pOVar7;
        }
      }
      else {
        UVar5 = SysStringLen((BSTR)param_2[0x16]);
        if (UVar5 < uVar10) {
          pOVar7 = FUN_180008230(plVar12,(BSTR)0x0);
          goto LAB_18002601a;
        }
        FUN_180008230(plVar12,(BSTR)param_2[0x16]);
      }
      if (_Dst != (LPCWSTR)&DAT_180089844) {
        free(_Dst);
      }
    }
  }
  else {
    lVar16 = lVar16 + param_1;
    uVar10 = *(uint *)(lVar16 + 0xc0);
    pOVar7 = pOVar13;
    if (uVar10 != 0) {
      UVar5 = SysStringLen((BSTR)param_2[0x16]);
      puVar8 = (undefined8 *)(lVar16 + 0xb8);
      if (uVar10 <= UVar5) {
        FUN_180008230(puVar8,(BSTR)param_2[0x16]);
        goto LAB_180026048;
      }
      pOVar7 = FUN_180008230(puVar8,(BSTR)0x0);
    }
    if ((BSTR)param_2[0x16] != pOVar7) {
      SysFreeString((BSTR)param_2[0x16]);
      param_2[0x16] = pOVar7;
    }
  }
LAB_180026048:
  if ((0x41 < DAT_180089908) &&
     (lVar16 = *(int *)(*(longlong *)(param_1 + 8) + 8) + param_1, *(int *)(lVar16 + 0x90) != 0)) {
    local_58 = &DAT_180089844;
    local_50 = 0;
    local_48 = (ushort)*(byte *)(lVar16 + 0x98);
    uVar10 = *(int *)(lVar16 + 0x90) + 2;
    if ((uVar10 == 0) || (uVar10 = FUN_180006060(&local_58,uVar10), uVar10 != 0)) {
      puVar8 = local_58;
      uVar4 = *(undefined1 *)(lVar16 + 0x98);
      puVar1 = (undefined1 *)((longlong)local_58 + 1);
      *puVar1 = 0;
      *(undefined1 *)local_58 = 1;
      uVar10 = *(uint *)(lVar16 + 0x90);
      _Src = *(void **)(lVar16 + 0x88);
      local_48 = CONCAT11(local_48._1_1_,uVar4);
      uVar15 = uVar10 + 1;
      puVar1[uVar10] = 0;
      local_50 = CONCAT44(local_50._4_4_,uVar15);
      memcpy(puVar1,_Src,(ulonglong)uVar10);
    }
    else {
      puVar8 = local_58;
      uVar15 = (uint)local_50;
    }
    pOVar7 = pOVar13;
    if (uVar15 == 0) {
LAB_18002611b:
      if ((BSTR)param_2[6] != pOVar7) {
        SysFreeString((BSTR)param_2[6]);
        param_2[6] = pOVar7;
      }
    }
    else {
      UVar5 = SysStringLen((BSTR)param_2[6]);
      if (uVar15 <= UVar5) {
        pOVar7 = (BSTR)param_2[6];
      }
      pOVar7 = FUN_180007650(&local_58,pOVar7);
      if (UVar5 < uVar15) goto LAB_18002611b;
    }
    if (puVar8 != &DAT_180089844) {
      free(puVar8);
    }
  }
  lVar16 = *(longlong *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xd8 + param_1);
  if (lVar16 != 0) {
    lVar9 = (longlong)*(int *)(*(longlong *)(lVar16 + 0x18) + 8);
    if ((*(int *)(lVar9 + 0x88 + lVar16) != 0) && (*(char *)(lVar16 + 0x31) == '\0')) {
      lVar9 = lVar9 + lVar16;
      uVar10 = *(uint *)(lVar9 + 0x88);
      pOVar7 = pOVar13;
      if (uVar10 != 0) {
        UVar5 = SysStringLen((BSTR)param_2[0xd]);
        puVar8 = (undefined8 *)(lVar9 + 0x80);
        if (uVar10 <= UVar5) {
          FUN_180007650(puVar8,(BSTR)param_2[0xd]);
          goto LAB_1800261be;
        }
        pOVar7 = FUN_180007650(puVar8,(BSTR)0x0);
      }
      if ((BSTR)param_2[0xd] != pOVar7) {
        SysFreeString((BSTR)param_2[0xd]);
        param_2[0xd] = pOVar7;
      }
    }
LAB_1800261be:
    lVar9 = *(longlong *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xd8 + param_1);
    lVar16 = (longlong)*(int *)(*(longlong *)(lVar9 + 0x18) + 8);
    if (*(int *)(lVar16 + 0xd0 + lVar9) != 0) {
      lVar16 = lVar16 + lVar9;
      uVar10 = *(uint *)(lVar16 + 0xd0);
      pOVar7 = pOVar13;
      if (uVar10 != 0) {
        UVar5 = SysStringLen((BSTR)param_2[10]);
        puVar8 = (undefined8 *)(lVar16 + 200);
        if (uVar10 <= UVar5) {
          FUN_180008230(puVar8,(BSTR)param_2[10]);
          goto LAB_180026231;
        }
        pOVar7 = FUN_180008230(puVar8,(BSTR)0x0);
      }
      if ((BSTR)param_2[10] != pOVar7) {
        SysFreeString((BSTR)param_2[10]);
        param_2[10] = pOVar7;
      }
    }
  }
LAB_180026231:
  lVar16 = FUN_1800015f8(*(longlong **)
                          ((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xf0 + param_1),0,
                         0x180088128,0x180088290,0);
  if (lVar16 != 0) {
    uVar10 = *(uint *)(lVar16 + 0x90);
    if (uVar10 != 0) {
      UVar5 = SysStringLen((BSTR)param_2[1]);
      if (UVar5 < uVar10) {
        pOVar7 = FUN_180007650((undefined8 *)(lVar16 + 0x88),(BSTR)0x0);
        if ((BSTR)param_2[1] != pOVar7) {
          SysFreeString((BSTR)param_2[1]);
          param_2[1] = pOVar7;
        }
      }
      else {
        FUN_180007650((undefined8 *)(lVar16 + 0x88),(BSTR)param_2[1]);
      }
    }
    if ((*(int *)(lVar16 + 0x40) != 0) && (*(char *)(lVar16 + 0x36) == '\0')) {
      lVar9 = FUN_18004b9a0(DAT_1800898c0 + 0x1130,*(int *)(lVar16 + 0x40));
      if (lVar9 == 0) {
        return 0;
      }
      FUN_18000e520((longlong *)&local_40,*(byte **)(lVar9 + 0x58),*(uint *)(lVar9 + 0x60),'\0');
      local_58 = &DAT_180089844;
      local_50 = 0;
      local_48 = (ushort)local_30;
      uVar10 = (int)local_38 + 4;
      if ((uVar10 == 0) || (uVar10 = FUN_180006060(&local_58,uVar10), uVar10 != 0)) {
        puVar8 = local_58;
        puVar1 = (undefined1 *)((longlong)local_58 + 3);
        *puVar1 = 0;
        *(undefined2 *)local_58 = 0x7561;
        *(undefined1 *)((longlong)local_58 + 2) = 0x3d;
        local_48 = CONCAT11(local_48._1_1_,local_30);
        uVar10 = (int)local_38 + 3;
        local_50 = CONCAT44(local_50._4_4_,uVar10);
        puVar1[local_38 & 0xffffffff] = 0;
        memcpy(puVar1,local_40,local_38 & 0xffffffff);
      }
      else {
        puVar8 = local_58;
        uVar10 = (uint)local_50;
      }
      pOVar7 = pOVar13;
      if (uVar10 == 0) {
LAB_18002639e:
        if ((BSTR)param_2[0xc] != pOVar7) {
          SysFreeString((BSTR)param_2[0xc]);
          param_2[0xc] = pOVar7;
        }
      }
      else {
        UVar5 = SysStringLen((BSTR)param_2[0xc]);
        if (uVar10 <= UVar5) {
          pOVar7 = (BSTR)param_2[0xc];
        }
        pOVar7 = FUN_180007650(&local_58,pOVar7);
        if (UVar5 < uVar10) goto LAB_18002639e;
      }
      if (puVar8 != &DAT_180089844) {
        free(puVar8);
      }
      if (local_40 != &DAT_180089844) {
        free(local_40);
      }
    }
    if (*(char *)(lVar16 + 0x37) != '\0') {
      *param_6 = *param_6 | 0x100;
    }
  }
  lVar16 = FUN_1800015f8(*(longlong **)
                          ((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xf0 + param_1),0,
                         0x180088128,0x1800881c8,0);
  if (lVar16 != 0) {
    puVar8 = *(undefined8 **)(lVar16 + 0x58);
    if (puVar8 != (undefined8 *)0x0) {
      uVar10 = *(uint *)(puVar8 + 1);
      pOVar7 = pOVar13;
      if (uVar10 != 0) {
        UVar5 = SysStringLen((BSTR)param_2[3]);
        if (uVar10 <= UVar5) {
          FUN_180007650(puVar8,(BSTR)param_2[3]);
          goto LAB_18002646a;
        }
        pOVar7 = FUN_180007650(puVar8,(BSTR)0x0);
      }
      if ((BSTR)param_2[3] != pOVar7) {
        SysFreeString((BSTR)param_2[3]);
        param_2[3] = pOVar7;
      }
    }
LAB_18002646a:
    puVar8 = *(undefined8 **)(lVar16 + 0x60);
    if (puVar8 == (undefined8 *)0x0) {
      uVar10 = *(uint *)(lVar16 + 0x48);
      pOVar7 = pOVar13;
      if (uVar10 != 0) {
        UVar5 = SysStringLen((BSTR)param_2[0xc]);
        if (uVar10 <= UVar5) {
          FUN_180007650((undefined8 *)(lVar16 + 0x40),(BSTR)param_2[0xc]);
          goto LAB_180026502;
        }
        pOVar7 = FUN_180007650((undefined8 *)(lVar16 + 0x40),(BSTR)0x0);
      }
      if ((BSTR)param_2[0xc] != pOVar7) {
        SysFreeString((BSTR)param_2[0xc]);
        param_2[0xc] = pOVar7;
      }
    }
    else {
      uVar10 = *(uint *)(puVar8 + 1);
      pOVar7 = pOVar13;
      if (uVar10 != 0) {
        UVar5 = SysStringLen((BSTR)param_2[0xc]);
        if (uVar10 <= UVar5) {
          FUN_180007650(puVar8,(BSTR)param_2[0xc]);
          goto LAB_180026502;
        }
        pOVar7 = FUN_180007650(puVar8,(BSTR)0x0);
      }
      if ((BSTR)param_2[0xc] != pOVar7) {
        SysFreeString((BSTR)param_2[0xc]);
        param_2[0xc] = pOVar7;
      }
    }
  }
LAB_180026502:
  lVar16 = FUN_1800015f8(*(longlong **)
                          ((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xf0 + param_1),0,
                         0x180088128,0x180088150,0);
  if (lVar16 != 0) {
    uVar10 = *(uint *)(lVar16 + 0x38);
    pOVar7 = pOVar13;
    if (uVar10 != 0) {
      UVar5 = SysStringLen((BSTR)param_2[0xc]);
      if (uVar10 <= UVar5) {
        FUN_180007650((undefined8 *)(lVar16 + 0x30),(BSTR)param_2[0xc]);
        goto LAB_18002657b;
      }
      pOVar7 = FUN_180007650((undefined8 *)(lVar16 + 0x30),(BSTR)0x0);
    }
    if ((BSTR)param_2[0xc] != pOVar7) {
      SysFreeString((BSTR)param_2[0xc]);
      param_2[0xc] = pOVar7;
    }
  }
LAB_18002657b:
  pOVar7 = (BSTR)FUN_1800015f8(*(longlong **)
                                ((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xf0 + param_1
                                ),0,0x180088128,0x180088268,0);
  if ((pOVar7 != (BSTR)0x0) &&
     (puVar8 = *(undefined8 **)(pOVar7 + 0x20), puVar8 != (undefined8 *)0x0)) {
    uVar10 = *(uint *)(puVar8 + 1);
    if (uVar10 != 0) {
      UVar5 = SysStringLen((BSTR)param_2[0xc]);
      if (uVar10 <= UVar5) {
        pOVar7 = FUN_180007650(puVar8,(BSTR)param_2[0xc]);
        goto LAB_1800265f3;
      }
      pOVar7 = FUN_180007650(puVar8,(BSTR)0x0);
      pOVar13 = pOVar7;
    }
    if ((BSTR)param_2[0xc] != pOVar13) {
      SysFreeString((BSTR)param_2[0xc]);
      param_2[0xc] = pOVar13;
      pOVar7 = extraout_RAX;
    }
  }
LAB_1800265f3:
  return CONCAT71((int7)((ulonglong)pOVar7 >> 8),1);
}


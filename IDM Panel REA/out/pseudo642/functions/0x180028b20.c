// rea decompile_all
// name: FUN_180028b20
// address: 0x180028b20
// body: available
// range: 0x180028b20-0x1800298b2 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8
FUN_180028b20(longlong param_1,undefined8 *param_2,uint *param_3,undefined8 param_4,
             undefined4 *param_5,uint *param_6,longlong *param_7)

{
  undefined1 *_Dst;
  undefined4 *puVar1;
  undefined1 uVar2;
  int iVar3;
  void *_Src;
  undefined2 *puVar4;
  UINT UVar5;
  uint uVar6;
  uint uVar7;
  int iVar8;
  uint *puVar9;
  BSTR pOVar10;
  longlong lVar11;
  BSTR pOVar12;
  BSTR extraout_RAX;
  undefined8 *puVar13;
  longlong lVar14;
  longlong lVar15;
  undefined2 *puVar16;
  BSTR pOVar17;
  longlong lVar18;
  longlong *plVar19;
  longlong *plVar20;
  bool bVar21;
  bool bVar22;
  undefined2 *local_78;
  ulonglong local_70;
  ushort local_68;
  undefined2 *local_60;
  undefined8 local_58;
  undefined2 local_50;
  undefined2 *local_48 [4];
  
  pOVar17 = (BSTR)0x0;
  if (param_7 == (longlong *)0x0) {
    lVar14 = *(longlong *)(param_1 + 0x28);
    lVar18 = (longlong)*(int *)(*(longlong *)(lVar14 + 0x18) + 0xc);
    lVar11 = lVar14 + lVar18;
    plVar20 = (longlong *)(lVar11 + 0x18);
    lVar15 = lVar14;
    if (*(int *)(lVar11 + 0x30) == 0) {
      if (*(char *)(lVar14 + 0x2e) == '\0') {
        lVar11 = (longlong)*(int *)(*(longlong *)(lVar14 + 0x18) + 8);
        lVar15 = *(longlong *)(lVar11 + 0xf0 + lVar14);
        if ((lVar15 == 0) || (*(char *)(lVar15 + 0x2e) == '\0')) {
          lVar15 = *(longlong *)(lVar11 + 0xe8 + lVar14);
        }
      }
    }
    else if (*(char *)(lVar14 + 0x2e) == '\0') {
      plVar19 = (longlong *)(lVar11 + 0x28);
      goto LAB_180028bd4;
    }
    if (lVar15 == 0) {
      plVar19 = (longlong *)(lVar14 + 0x28 + lVar18);
    }
    else {
      plVar19 = (longlong *)((longlong)*(int *)(*(longlong *)(lVar15 + 0x18) + 8) + 0x80 + lVar15);
    }
  }
  else {
    plVar19 = param_7 + 2;
    plVar20 = param_7;
  }
LAB_180028bd4:
  *param_3 = *(uint *)((longlong)*(int *)(*plVar20 + 8) + 0xcc + (longlong)plVar20) & 0xfa7ff5e7;
  *param_5 = *(undefined4 *)(param_1 + 0x4c);
  uVar6 = *(uint *)(param_1 + 0x60);
  pOVar10 = pOVar17;
  if (uVar6 == 0) {
LAB_180028c29:
    if ((BSTR)*param_2 != pOVar10) {
      SysFreeString((BSTR)*param_2);
      *param_2 = pOVar10;
    }
  }
  else {
    UVar5 = SysStringLen((BSTR)*param_2);
    if (UVar5 < uVar6) {
      pOVar10 = FUN_180007420((undefined8 *)(param_1 + 0x58),(BSTR)0x0);
      goto LAB_180028c29;
    }
    FUN_180007420((undefined8 *)(param_1 + 0x58),(BSTR)*param_2);
  }
  puVar16 = *(undefined2 **)(param_1 + 0xe8);
  if ((puVar16 != (undefined2 *)0x0) && (*(uint *)(puVar16 + 0x10) != 0)) {
    local_78 = &DAT_1800847c4;
    local_70 = 0;
    local_68 = 0xff;
    FUN_180007870((longlong *)&local_78,*(LPCWSTR *)(puVar16 + 0xc),*(uint *)(puVar16 + 0x10),
                  *(byte *)(puVar16 + 0x14),0);
    local_60 = &DAT_1800847c4;
    local_58 = 0;
    local_50 = 0xff;
    uVar6 = (uint)local_70 * 2 + 8;
    puVar16 = (undefined2 *)(ulonglong)uVar6;
    uVar6 = FUN_1800077f0(&local_60,uVar6);
    puVar4 = local_60;
    if (uVar6 != 0) {
      puVar1 = (undefined4 *)(local_60 + (local_70 & 0xffffffff));
      *(undefined2 *)puVar1 = 0;
      puVar16 = local_78;
      memcpy(local_60,local_78,(ulonglong)((uint)local_70 * 2));
      *(undefined2 *)((longlong)puVar1 + 6) = 0;
      *puVar1 = 0x2f003a;
      *(undefined2 *)(puVar1 + 1) = 0x2f;
    }
    pOVar10 = pOVar17;
    if (puVar4 != (undefined2 *)0x0) {
      pOVar10 = (BSTR)0xffffffffffffffff;
      do {
        pOVar10 = (BSTR)((longlong)pOVar10 + 1);
      } while (puVar4[(longlong)pOVar10] != 0);
    }
    FUN_180023770(param_2,puVar16,puVar4,(uint)pOVar10);
    if (puVar4 != &DAT_1800847c4) {
      free(puVar4 + -2);
    }
    if (local_78 != &DAT_1800847c4) {
      free(local_78 + -2);
    }
  }
  if ((*(char *)(param_1 + 0x3c) != '\0') && ((*(uint *)(DAT_180084840 + 0x119c) & 0x20000000) == 0)
     ) {
    FUN_180023770(param_2,puVar16,L"rtmpe://",8);
  }
  uVar6 = *(uint *)(plVar19 + 1);
  if (uVar6 != 0) {
    UVar5 = SysStringLen((BSTR)param_2[1]);
    if (UVar5 < uVar6) {
      pOVar10 = FUN_180007420(plVar19,(BSTR)0x0);
      if ((BSTR)param_2[1] != pOVar10) {
        SysFreeString((BSTR)param_2[1]);
        param_2[1] = pOVar10;
      }
    }
    else {
      FUN_180007420(plVar19,(BSTR)param_2[1]);
    }
  }
  uVar6 = *(uint *)(param_1 + 0xa8);
  if (uVar6 != 0) {
    UVar5 = SysStringLen((BSTR)param_2[9]);
    if (UVar5 < uVar6) {
      pOVar10 = FUN_180007420((undefined8 *)(param_1 + 0xa0),(BSTR)0x0);
      if ((BSTR)param_2[9] != pOVar10) {
        SysFreeString((BSTR)param_2[9]);
        param_2[9] = pOVar10;
      }
    }
    else {
      FUN_180007420((undefined8 *)(param_1 + 0xa0),(BSTR)param_2[9]);
    }
  }
  uVar6 = *(uint *)(param_1 + 0xc0);
  if (uVar6 != 0) {
    UVar5 = SysStringLen((BSTR)param_2[0x17]);
    if (UVar5 < uVar6) {
      pOVar10 = FUN_180007ff0((undefined8 *)(param_1 + 0xb8),(BSTR)0x0);
      if ((BSTR)param_2[0x17] != pOVar10) {
        SysFreeString((BSTR)param_2[0x17]);
        param_2[0x17] = pOVar10;
      }
    }
    else {
      FUN_180007ff0((undefined8 *)(param_1 + 0xb8),(BSTR)param_2[0x17]);
    }
  }
  plVar19 = (longlong *)CONCAT62(param_7._2_6_,param_7._0_2_);
  if (plVar19 == (longlong *)0x0) {
LAB_180028e8b:
    uVar6 = *(uint *)(param_1 + 0xd8);
    if (uVar6 != 0) {
      UVar5 = SysStringLen((BSTR)param_2[0x16]);
      bVar21 = uVar6 < UVar5;
      bVar22 = uVar6 == UVar5;
      puVar13 = (undefined8 *)(param_1 + 0xd0);
      goto LAB_180028eac;
    }
    lVar14 = *(longlong *)(param_1 + 0x28);
    lVar11 = (longlong)*(int *)(*(longlong *)(lVar14 + 0x18) + 8);
    if (*(int *)(lVar11 + 0xd0 + lVar14) != 0) {
      lVar11 = lVar11 + lVar14;
      uVar6 = *(uint *)(lVar11 + 0xd0);
      pOVar10 = pOVar17;
      if (uVar6 != 0) {
        UVar5 = SysStringLen((BSTR)param_2[0x16]);
        puVar13 = (undefined8 *)(lVar11 + 200);
        if (uVar6 <= UVar5) {
          FUN_180007ff0(puVar13,(BSTR)param_2[0x16]);
          goto LAB_180028f2e;
        }
        pOVar10 = FUN_180007ff0(puVar13,(BSTR)0x0);
      }
      pOVar12 = (BSTR)param_2[0x16];
      bVar21 = pOVar12 == pOVar10;
      goto LAB_180028f1f;
    }
  }
  else {
    iVar8 = *(int *)(*plVar19 + 8);
    uVar6 = *(uint *)((longlong)iVar8 + 0xb8 + (longlong)plVar19);
    if (uVar6 == 0) goto LAB_180028e8b;
    UVar5 = SysStringLen((BSTR)param_2[0x16]);
    bVar21 = uVar6 < UVar5;
    bVar22 = uVar6 == UVar5;
    puVar13 = (undefined8 *)((longlong)plVar19 + (longlong)iVar8 + 0xb0);
LAB_180028eac:
    if (bVar21 || bVar22) {
      FUN_180007ff0(puVar13,(BSTR)param_2[0x16]);
    }
    else {
      pOVar10 = FUN_180007ff0(puVar13,(BSTR)0x0);
      pOVar12 = (BSTR)param_2[0x16];
      bVar21 = pOVar12 == pOVar10;
LAB_180028f1f:
      if (!bVar21) {
        SysFreeString(pOVar12);
        param_2[0x16] = pOVar10;
      }
    }
  }
LAB_180028f2e:
  uVar6 = *(uint *)(plVar20 + 0xc);
  if (uVar6 != 0) {
    UVar5 = SysStringLen((BSTR)param_2[4]);
    if (UVar5 < uVar6) {
      pOVar10 = FUN_180007420(plVar20 + 0xb,(BSTR)0x0);
      if ((BSTR)param_2[4] != pOVar10) {
        SysFreeString((BSTR)param_2[4]);
        param_2[4] = pOVar10;
      }
    }
    else {
      FUN_180007420(plVar20 + 0xb,(BSTR)param_2[4]);
    }
  }
  uVar6 = *(uint *)(plVar20 + 0xf);
  if (uVar6 != 0) {
    UVar5 = SysStringLen((BSTR)param_2[5]);
    if (UVar5 < uVar6) {
      pOVar10 = FUN_180007420(plVar20 + 0xe,(BSTR)0x0);
      if ((BSTR)param_2[5] != pOVar10) {
        SysFreeString((BSTR)param_2[5]);
        param_2[5] = pOVar10;
      }
    }
    else {
      FUN_180007420(plVar20 + 0xe,(BSTR)param_2[5]);
    }
  }
  uVar6 = *(uint *)(plVar20 + 0x12);
  if (uVar6 != 0) {
    UVar5 = SysStringLen((BSTR)param_2[7]);
    if (UVar5 < uVar6) {
      pOVar10 = FUN_180007420(plVar20 + 0x11,(BSTR)0x0);
      if ((BSTR)param_2[7] != pOVar10) {
        SysFreeString((BSTR)param_2[7]);
        param_2[7] = pOVar10;
      }
    }
    else {
      FUN_180007420(plVar20 + 0x11,(BSTR)param_2[7]);
    }
  }
  iVar8 = *(int *)(*plVar20 + 8);
  uVar6 = *(uint *)((longlong)iVar8 + 0xa0 + (longlong)plVar20);
  if (uVar6 != 0) {
    UVar5 = SysStringLen((BSTR)param_2[0xb]);
    puVar13 = (undefined8 *)((longlong)plVar20 + (longlong)iVar8 + 0x98);
    if (UVar5 < uVar6) {
      pOVar10 = FUN_180007420(puVar13,(BSTR)0x0);
      if ((BSTR)param_2[0xb] != pOVar10) {
        SysFreeString((BSTR)param_2[0xb]);
        param_2[0xb] = pOVar10;
      }
    }
    else {
      FUN_180007420(puVar13,(BSTR)param_2[0xb]);
    }
  }
  uVar6 = *(uint *)(plVar20 + 0x27);
  if (uVar6 != 0) {
    UVar5 = SysStringLen((BSTR)param_2[0x14]);
    if (UVar5 < uVar6) {
      pOVar10 = FUN_180007420(plVar20 + 0x26,(BSTR)0x0);
      if ((BSTR)param_2[0x14] != pOVar10) {
        SysFreeString((BSTR)param_2[0x14]);
        param_2[0x14] = pOVar10;
      }
    }
    else {
      FUN_180007420(plVar20 + 0x26,(BSTR)param_2[0x14]);
    }
  }
  if (*(short *)(param_1 + 0x3e) < 0) {
    if ((int)plVar20[9] != 0) {
      puVar9 = FUN_18000c650((uint *)&param_7,(longlong *)(param_1 + 0x58));
      iVar8 = strncmp(*(char **)(param_1 + 0x58),
                      *(char **)((longlong)*(int *)(*plVar20 + 8) + 0x68 + (longlong)plVar20),
                      (ulonglong)(puVar9[1] + *puVar9));
      if (iVar8 == 0) {
        uVar6 = *(uint *)(plVar20 + 9);
        pOVar10 = (BSTR)0x0;
        if (uVar6 != 0) {
          uVar7 = SysStringLen((BSTR)param_2[2]);
          plVar19 = plVar20 + 8;
          goto LAB_180029114;
        }
        goto LAB_18002912e;
      }
    }
  }
  else {
    uVar6 = *(uint *)(param_1 + 0x78);
    pOVar10 = pOVar17;
    if (uVar6 != 0) {
      uVar7 = SysStringLen((BSTR)param_2[2]);
      plVar19 = (longlong *)(param_1 + 0x70);
LAB_180029114:
      if (uVar6 <= uVar7) {
        FUN_180007420(plVar19,(BSTR)param_2[2]);
        goto LAB_180029141;
      }
      pOVar10 = FUN_180007420(plVar19,(BSTR)0x0);
    }
LAB_18002912e:
    if ((BSTR)param_2[2] != pOVar10) {
      SysFreeString((BSTR)param_2[2]);
      param_2[2] = pOVar10;
    }
  }
LAB_180029141:
  if (0x41 < DAT_180084878) {
    iVar8 = *(int *)(*plVar20 + 8);
    iVar3 = *(int *)((longlong)plVar20 + (longlong)iVar8 + 0x88);
    if (iVar3 != 0) {
      uVar6 = iVar3 + 2;
      local_70 = 0;
      local_78 = &DAT_1800847c4;
      local_68 = (ushort)*(byte *)((longlong)plVar20 + (longlong)iVar8 + 0x90);
      if ((uVar6 == 0) || (uVar6 = FUN_180005e30(&local_78,uVar6), uVar6 != 0)) {
        puVar16 = local_78;
        uVar2 = *(undefined1 *)((longlong)plVar20 + (longlong)iVar8 + 0x90);
        _Dst = (undefined1 *)((longlong)local_78 + 1);
        *_Dst = 0;
        *(undefined1 *)local_78 = 1;
        uVar6 = *(uint *)((longlong)plVar20 + (longlong)iVar8 + 0x88);
        _Src = *(void **)((longlong)plVar20 + (longlong)iVar8 + 0x80);
        local_68 = CONCAT11(local_68._1_1_,uVar2);
        uVar7 = uVar6 + 1;
        _Dst[uVar6] = 0;
        local_70 = CONCAT44(local_70._4_4_,uVar7);
        memcpy(_Dst,_Src,(ulonglong)uVar6);
      }
      else {
        puVar16 = local_78;
        uVar7 = (uint)local_70;
      }
      pOVar10 = pOVar17;
      if (uVar7 == 0) {
LAB_18002920d:
        if ((BSTR)param_2[6] != pOVar10) {
          SysFreeString((BSTR)param_2[6]);
          param_2[6] = pOVar10;
        }
      }
      else {
        UVar5 = SysStringLen((BSTR)param_2[6]);
        if (uVar7 <= UVar5) {
          pOVar10 = (BSTR)param_2[6];
        }
        pOVar10 = FUN_180007420(&local_78,pOVar10);
        if (UVar5 < uVar7) goto LAB_18002920d;
      }
      if (puVar16 != &DAT_1800847c4) {
        free(puVar16);
      }
    }
  }
  if (0x5b < DAT_180084878) {
    param_7._0_2_ = 3;
    FUN_1800235e0(param_2 + 6,&param_7,1);
    lVar11 = *(longlong *)(param_1 + 0x28);
    pOVar10 = pOVar17;
    if (lVar11 != 0) {
      pOVar10 = (BSTR)((longlong)*(int *)(*(longlong *)(lVar11 + 0x18) + 8) + 0x18 + lVar11);
    }
    FUN_18001cbb0(DAT_180084840,(longlong *)&local_60,*(longlong *)(pOVar10 + 0x28),
                  (longlong)pOVar10,*(uint *)(pOVar10 + 0x66),'\x01');
    FUN_1800235e0(param_2 + 6,local_60,(uint)local_58);
    if (local_60 != &DAT_1800847c4) {
      free(local_60 + -2);
    }
  }
  lVar11 = *(longlong *)(param_1 + 0x28);
  if (*(char *)(lVar11 + 0x2d) == '\0') {
    lVar11 = *(longlong *)((longlong)*(int *)(*(longlong *)(lVar11 + 0x18) + 8) + 0xe8 + lVar11);
  }
  if (lVar11 != 0) {
    lVar14 = (longlong)*(int *)(*(longlong *)(lVar11 + 0x18) + 8);
    if (*(int *)(lVar14 + 0xd0 + lVar11) != 0) {
      lVar14 = lVar14 + lVar11;
      uVar6 = *(uint *)(lVar14 + 0xd0);
      pOVar10 = pOVar17;
      if (uVar6 != 0) {
        UVar5 = SysStringLen((BSTR)param_2[10]);
        puVar13 = (undefined8 *)(lVar14 + 200);
        if (uVar6 <= UVar5) {
          FUN_180007ff0(puVar13,(BSTR)param_2[10]);
          goto LAB_180029355;
        }
        pOVar10 = FUN_180007ff0(puVar13,(BSTR)0x0);
      }
      if ((BSTR)param_2[10] != pOVar10) {
        SysFreeString((BSTR)param_2[10]);
        param_2[10] = pOVar10;
      }
    }
LAB_180029355:
    lVar14 = (longlong)*(int *)(*(longlong *)(lVar11 + 0x18) + 8);
    if (*(int *)(lVar14 + 0x88 + lVar11) != 0) {
      lVar14 = lVar14 + lVar11;
      uVar6 = *(uint *)(lVar14 + 0x88);
      pOVar10 = pOVar17;
      if (uVar6 != 0) {
        UVar5 = SysStringLen((BSTR)param_2[0xd]);
        puVar13 = (undefined8 *)(lVar14 + 0x80);
        if (uVar6 <= UVar5) {
          FUN_180007420(puVar13,(BSTR)param_2[0xd]);
          goto LAB_1800293b7;
        }
        pOVar10 = FUN_180007420(puVar13,(BSTR)0x0);
      }
      if ((BSTR)param_2[0xd] != pOVar10) {
        SysFreeString((BSTR)param_2[0xd]);
        param_2[0xd] = pOVar10;
      }
    }
  }
LAB_1800293b7:
  lVar11 = FUN_1800015f8(*(longlong **)(param_1 + 0xe8),0,0x180083128,0x180083240,0);
  if (lVar11 != 0) {
    uVar6 = *(uint *)(lVar11 + 0x78);
    if (uVar6 != 0) {
      UVar5 = SysStringLen((BSTR)param_2[1]);
      if (UVar5 < uVar6) {
        pOVar10 = FUN_180007420((undefined8 *)(lVar11 + 0x70),(BSTR)0x0);
        if ((BSTR)param_2[1] != pOVar10) {
          SysFreeString((BSTR)param_2[1]);
          param_2[1] = pOVar10;
        }
      }
      else {
        FUN_180007420((undefined8 *)(lVar11 + 0x70),(BSTR)param_2[1]);
      }
    }
    if ((*(int *)(lVar11 + 0x40) != 0) && (*(char *)(lVar11 + 0x36) == '\0')) {
      lVar14 = FUN_180049ec0(DAT_180084840 + 0x1138,*(int *)(lVar11 + 0x40));
      if (lVar14 == 0) {
        return 0;
      }
      local_78 = &DAT_1800847c4;
      uVar6 = (uint)((*(int *)(lVar11 + 0xa8) + *(int *)(lVar14 + 0x60) + *(int *)(lVar11 + 0x90)) *
                    4) / 3;
      local_70 = 0;
      local_68 = 0;
      if ((0 < (int)(uVar6 + 100)) && (uVar6 = uVar6 + 0x65, uVar6 != 0)) {
        FUN_180005e30(&local_78,uVar6);
      }
      FUN_18000e400((longlong *)local_48,*(byte **)(lVar14 + 0x58),*(uint *)(lVar14 + 0x60),'\0');
      puVar16 = local_48[0];
      FUN_1800049e0((longlong *)&local_78,"au=%s",0,local_48[0]);
      if (puVar16 != &DAT_1800847c4) {
        free(puVar16);
      }
      pOVar10 = pOVar17;
      puVar16 = local_60;
      if (*(int *)(lVar11 + 0x90) != 0) {
        FUN_18000e400((longlong *)&local_60,*(byte **)(lVar11 + 0xa0),*(uint *)(lVar11 + 0xa8),'\0')
        ;
        FUN_18000e400((longlong *)local_48,*(byte **)(lVar11 + 0x88),*(uint *)(lVar11 + 0x90),'\0');
        puVar16 = local_60;
        FUN_180029ca0((longlong *)&local_78,",sl=%s,asl=%s",0,local_48[0]);
        pOVar10 = (BSTR)0x3;
      }
      pOVar12 = pOVar10;
      if ((((ulonglong)pOVar10 & 2) != 0) &&
         (pOVar12 = (BSTR)(ulonglong)((uint)pOVar10 & 0xfffffffd), local_48[0] != &DAT_1800847c4)) {
        free(local_48[0]);
        pOVar12 = (BSTR)((ulonglong)pOVar10 & 0xfffffffd);
      }
      if ((((ulonglong)pOVar12 & 1) != 0) && (puVar16 != &DAT_1800847c4)) {
        free(puVar16);
      }
      if (*(longlong *)(lVar11 + 0x48) != 0) {
        FUN_180029ca0((longlong *)&local_78,",len=%lld",0,*(longlong *)(lVar11 + 0x48));
      }
      if (*(short *)(lVar11 + 0x52) != 0) {
        FUN_180029ca0((longlong *)&local_78,",init=%u-%u",0,(ulonglong)*(ushort *)(lVar11 + 0x50));
      }
      lVar14 = FUN_1800015f8(*(longlong **)(lVar14 + 0xe8),0,0x180083128,0x180083240,0);
      if (lVar14 != 0) {
        if (*(longlong *)(lVar14 + 0x48) != 0) {
          FUN_180029ca0((longlong *)&local_78,",alen=%lld",0,*(longlong *)(lVar14 + 0x48));
        }
        if (*(short *)(lVar14 + 0x52) != 0) {
          FUN_180029ca0((longlong *)&local_78,",ainit=%u-%u",0,(ulonglong)*(ushort *)(lVar14 + 0x50)
                       );
        }
      }
      uVar6 = (uint)local_70;
      pOVar10 = pOVar17;
      if ((uint)local_70 == 0) {
LAB_180029664:
        if ((BSTR)param_2[0xc] != pOVar10) {
          SysFreeString((BSTR)param_2[0xc]);
          param_2[0xc] = pOVar10;
        }
      }
      else {
        UVar5 = SysStringLen((BSTR)param_2[0xc]);
        if (UVar5 < uVar6) {
          pOVar10 = FUN_180007420(&local_78,(BSTR)0x0);
          goto LAB_180029664;
        }
        FUN_180007420(&local_78,(BSTR)param_2[0xc]);
      }
      if (local_78 != &DAT_1800847c4) {
        free(local_78);
      }
    }
    if (*(char *)(lVar11 + 0x37) != '\0') {
      *param_6 = *param_6 | 0x100;
    }
  }
  lVar11 = FUN_1800015f8(*(longlong **)(param_1 + 0xe8),0,0x180083128,0x1800831c8,0);
  if (lVar11 != 0) {
    puVar13 = *(undefined8 **)(lVar11 + 0x58);
    if (puVar13 != (undefined8 *)0x0) {
      uVar6 = *(uint *)(puVar13 + 1);
      pOVar10 = pOVar17;
      if (uVar6 != 0) {
        UVar5 = SysStringLen((BSTR)param_2[3]);
        if (uVar6 <= UVar5) {
          FUN_180007420(puVar13,(BSTR)param_2[3]);
          goto LAB_180029718;
        }
        pOVar10 = FUN_180007420(puVar13,(BSTR)0x0);
      }
      if ((BSTR)param_2[3] != pOVar10) {
        SysFreeString((BSTR)param_2[3]);
        param_2[3] = pOVar10;
      }
    }
LAB_180029718:
    puVar13 = *(undefined8 **)(lVar11 + 0x60);
    if (puVar13 == (undefined8 *)0x0) {
      uVar6 = *(uint *)(lVar11 + 0x48);
      pOVar10 = pOVar17;
      if (uVar6 != 0) {
        UVar5 = SysStringLen((BSTR)param_2[0xc]);
        if (uVar6 <= UVar5) {
          FUN_180007420((undefined8 *)(lVar11 + 0x40),(BSTR)param_2[0xc]);
          goto LAB_1800297b0;
        }
        pOVar10 = FUN_180007420((undefined8 *)(lVar11 + 0x40),(BSTR)0x0);
      }
      if ((BSTR)param_2[0xc] != pOVar10) {
        SysFreeString((BSTR)param_2[0xc]);
        param_2[0xc] = pOVar10;
      }
    }
    else {
      uVar6 = *(uint *)(puVar13 + 1);
      pOVar10 = pOVar17;
      if (uVar6 != 0) {
        UVar5 = SysStringLen((BSTR)param_2[0xc]);
        if (uVar6 <= UVar5) {
          FUN_180007420(puVar13,(BSTR)param_2[0xc]);
          goto LAB_1800297b0;
        }
        pOVar10 = FUN_180007420(puVar13,(BSTR)0x0);
      }
      if ((BSTR)param_2[0xc] != pOVar10) {
        SysFreeString((BSTR)param_2[0xc]);
        param_2[0xc] = pOVar10;
      }
    }
  }
LAB_1800297b0:
  lVar11 = FUN_1800015f8(*(longlong **)(param_1 + 0xe8),0,0x180083128,0x180083150,0);
  if (lVar11 != 0) {
    uVar6 = *(uint *)(lVar11 + 0x38);
    pOVar10 = pOVar17;
    if (uVar6 != 0) {
      UVar5 = SysStringLen((BSTR)param_2[0xc]);
      if (uVar6 <= UVar5) {
        FUN_180007420((undefined8 *)(lVar11 + 0x30),(BSTR)param_2[0xc]);
        goto LAB_18002981f;
      }
      pOVar10 = FUN_180007420((undefined8 *)(lVar11 + 0x30),(BSTR)0x0);
    }
    if ((BSTR)param_2[0xc] != pOVar10) {
      SysFreeString((BSTR)param_2[0xc]);
      param_2[0xc] = pOVar10;
    }
  }
LAB_18002981f:
  pOVar10 = (BSTR)FUN_1800015f8(*(longlong **)(param_1 + 0xe8),0,0x180083128,0x180083218,0);
  if ((pOVar10 != (BSTR)0x0) &&
     (puVar13 = *(undefined8 **)(pOVar10 + 0x20), puVar13 != (undefined8 *)0x0)) {
    uVar6 = *(uint *)(puVar13 + 1);
    if (uVar6 != 0) {
      UVar5 = SysStringLen((BSTR)param_2[0xc]);
      if (uVar6 <= UVar5) {
        pOVar10 = FUN_180007420(puVar13,(BSTR)param_2[0xc]);
        goto LAB_180029890;
      }
      pOVar10 = FUN_180007420(puVar13,(BSTR)0x0);
      pOVar17 = pOVar10;
    }
    if ((BSTR)param_2[0xc] != pOVar17) {
      SysFreeString((BSTR)param_2[0xc]);
      param_2[0xc] = pOVar17;
      pOVar10 = extraout_RAX;
    }
  }
LAB_180029890:
  return CONCAT71((int7)((ulonglong)pOVar10 >> 8),1);
}


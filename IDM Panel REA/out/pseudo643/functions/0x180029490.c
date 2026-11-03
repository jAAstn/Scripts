// rea decompile_all
// name: FUN_180029490
// address: 0x180029490
// body: available
// range: 0x180029490-0x18002a250 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8
FUN_180029490(longlong param_1,undefined8 *param_2,uint *param_3,undefined8 param_4,
             undefined4 *param_5,uint *param_6,longlong *param_7)

{
  undefined1 *_Dst;
  undefined4 *puVar1;
  undefined1 uVar2;
  int iVar3;
  void *_Src;
  UINT UVar4;
  uint uVar5;
  int iVar6;
  uint *puVar7;
  BSTR pOVar8;
  longlong lVar9;
  BSTR pOVar10;
  BSTR extraout_RAX;
  undefined8 *puVar11;
  longlong lVar12;
  uint uVar13;
  longlong lVar14;
  longlong *plVar16;
  BSTR pOVar17;
  longlong lVar18;
  longlong *plVar19;
  bool bVar20;
  bool bVar21;
  undefined8 *local_78;
  undefined8 local_70;
  ushort local_68;
  undefined8 *local_60 [3];
  undefined8 *local_48 [4];
  ulonglong uVar15;
  
  pOVar17 = (BSTR)0x0;
  if (param_7 == (longlong *)0x0) {
    lVar12 = *(longlong *)(param_1 + 0x28);
    lVar18 = (longlong)*(int *)(*(longlong *)(lVar12 + 0x18) + 0xc);
    lVar9 = lVar12 + lVar18;
    plVar16 = (longlong *)(lVar9 + 0x18);
    lVar14 = lVar12;
    if (*(int *)(lVar9 + 0x30) == 0) {
      if (*(char *)(lVar12 + 0x2e) == '\0') {
        lVar9 = (longlong)*(int *)(*(longlong *)(lVar12 + 0x18) + 8);
        lVar14 = *(longlong *)(lVar9 + 0xf0 + lVar12);
        if ((lVar14 == 0) || (*(char *)(lVar14 + 0x2e) == '\0')) {
          lVar14 = *(longlong *)(lVar9 + 0xe8 + lVar12);
        }
      }
    }
    else if (*(char *)(lVar12 + 0x2e) == '\0') {
      plVar19 = (longlong *)(lVar9 + 0x28);
      goto LAB_180029544;
    }
    if (lVar14 == 0) {
      plVar19 = (longlong *)(lVar12 + 0x28 + lVar18);
    }
    else {
      plVar19 = (longlong *)((longlong)*(int *)(*(longlong *)(lVar14 + 0x18) + 8) + 0x80 + lVar14);
    }
  }
  else {
    plVar19 = param_7 + 2;
    plVar16 = param_7;
  }
LAB_180029544:
  *param_3 = *(uint *)((longlong)*(int *)(*plVar16 + 8) + 0xcc + (longlong)plVar16) & 0xfa7ff5e7;
  *param_5 = *(undefined4 *)(param_1 + 0x4c);
  uVar13 = *(uint *)(param_1 + 0x60);
  pOVar8 = pOVar17;
  if (uVar13 == 0) {
LAB_180029598:
    if ((BSTR)*param_2 != pOVar8) {
      SysFreeString((BSTR)*param_2);
      *param_2 = pOVar8;
    }
  }
  else {
    UVar4 = SysStringLen((BSTR)*param_2);
    if (UVar4 < uVar13) {
      pOVar8 = FUN_180007650((undefined8 *)(param_1 + 0x58),(BSTR)0x0);
      goto LAB_180029598;
    }
    FUN_180007650((undefined8 *)(param_1 + 0x58),(BSTR)*param_2);
  }
  uVar15 = *(ulonglong *)(param_1 + 0xe8);
  if ((uVar15 != 0) && (*(uint *)(uVar15 + 0x20) != 0)) {
    local_78 = &DAT_180089844;
    local_70 = 0;
    local_68 = 0xff;
    FUN_180007aa0((longlong *)&local_78,*(LPCWSTR *)(uVar15 + 0x18),*(uint *)(uVar15 + 0x20),
                  *(byte *)(uVar15 + 0x28),0);
    uVar13 = (uint)local_70 * 2 + 8;
    uVar15 = (ulonglong)uVar13;
    if (local_70._4_4_ < uVar13) {
      uVar13 = FUN_180007a20(&local_78,uVar13);
      if (uVar13 != 0) {
        goto LAB_180029610;
      }
    }
    else {
LAB_180029610:
      puVar1 = (undefined4 *)((longlong)local_78 + (ulonglong)(uint)local_70 * 2);
      *(undefined2 *)((longlong)puVar1 + 6) = 0;
      *puVar1 = 0x2f003a;
      *(undefined2 *)(puVar1 + 1) = 0x2f;
    }
    puVar11 = local_78;
    pOVar8 = pOVar17;
    if (local_78 != (undefined8 *)0x0) {
      pOVar8 = (BSTR)0xffffffffffffffff;
      do {
        pOVar8 = (BSTR)((longlong)pOVar8 + 1);
      } while (*(short *)((longlong)local_78 + (longlong)pOVar8 * 2) != 0);
    }
    FUN_180024360(param_2,uVar15,local_78,(uint)pOVar8);
    if (puVar11 != &DAT_180089844) {
      free((void *)((longlong)puVar11 + -4));
    }
  }
  if ((*(char *)(param_1 + 0x3c) != '\0') && ((*(uint *)(DAT_1800898c0 + 0x1194) & 0x20000000) == 0)
     ) {
    FUN_180024360(param_2,uVar15,L"rtmpe://",8);
  }
  uVar13 = *(uint *)(plVar19 + 1);
  if (uVar13 != 0) {
    UVar4 = SysStringLen((BSTR)param_2[1]);
    if (UVar4 < uVar13) {
      pOVar8 = FUN_180007650(plVar19,(BSTR)0x0);
      if ((BSTR)param_2[1] != pOVar8) {
        SysFreeString((BSTR)param_2[1]);
        param_2[1] = pOVar8;
      }
    }
    else {
      FUN_180007650(plVar19,(BSTR)param_2[1]);
    }
  }
  uVar13 = *(uint *)(param_1 + 0xa8);
  if (uVar13 != 0) {
    UVar4 = SysStringLen((BSTR)param_2[9]);
    if (UVar4 < uVar13) {
      pOVar8 = FUN_180007650((undefined8 *)(param_1 + 0xa0),(BSTR)0x0);
      if ((BSTR)param_2[9] != pOVar8) {
        SysFreeString((BSTR)param_2[9]);
        param_2[9] = pOVar8;
      }
    }
    else {
      FUN_180007650((undefined8 *)(param_1 + 0xa0),(BSTR)param_2[9]);
    }
  }
  uVar13 = *(uint *)(param_1 + 0xc0);
  if (uVar13 != 0) {
    UVar4 = SysStringLen((BSTR)param_2[0x17]);
    if (UVar4 < uVar13) {
      pOVar8 = FUN_180008230((undefined8 *)(param_1 + 0xb8),(BSTR)0x0);
      if ((BSTR)param_2[0x17] != pOVar8) {
        SysFreeString((BSTR)param_2[0x17]);
        param_2[0x17] = pOVar8;
      }
    }
    else {
      FUN_180008230((undefined8 *)(param_1 + 0xb8),(BSTR)param_2[0x17]);
    }
  }
  plVar19 = (longlong *)CONCAT62(param_7._2_6_,param_7._0_2_);
  if (plVar19 == (longlong *)0x0) {
LAB_1800297d8:
    uVar13 = *(uint *)(param_1 + 0xd8);
    if (uVar13 != 0) {
      UVar4 = SysStringLen((BSTR)param_2[0x16]);
      bVar20 = uVar13 < UVar4;
      bVar21 = uVar13 == UVar4;
      puVar11 = (undefined8 *)(param_1 + 0xd0);
      goto LAB_1800297fb;
    }
    lVar12 = *(longlong *)(param_1 + 0x28);
    lVar9 = (longlong)*(int *)(*(longlong *)(lVar12 + 0x18) + 8);
    if (*(int *)(lVar9 + 0xd0 + lVar12) != 0) {
      lVar9 = lVar9 + lVar12;
      uVar13 = *(uint *)(lVar9 + 0xd0);
      pOVar8 = pOVar17;
      if (uVar13 != 0) {
        UVar4 = SysStringLen((BSTR)param_2[0x16]);
        puVar11 = (undefined8 *)(lVar9 + 200);
        if (uVar13 <= UVar4) {
          FUN_180008230(puVar11,(BSTR)param_2[0x16]);
          goto LAB_18002987d;
        }
        pOVar8 = FUN_180008230(puVar11,(BSTR)0x0);
      }
      pOVar10 = (BSTR)param_2[0x16];
      bVar20 = pOVar10 == pOVar8;
      goto LAB_18002986e;
    }
  }
  else {
    iVar6 = *(int *)(*plVar19 + 8);
    uVar13 = *(uint *)((longlong)iVar6 + 0xb8 + (longlong)plVar19);
    if (uVar13 == 0) goto LAB_1800297d8;
    UVar4 = SysStringLen((BSTR)param_2[0x16]);
    bVar20 = uVar13 < UVar4;
    bVar21 = uVar13 == UVar4;
    puVar11 = (undefined8 *)((longlong)plVar19 + (longlong)iVar6 + 0xb0);
LAB_1800297fb:
    if (bVar20 || bVar21) {
      FUN_180008230(puVar11,(BSTR)param_2[0x16]);
    }
    else {
      pOVar8 = FUN_180008230(puVar11,(BSTR)0x0);
      pOVar10 = (BSTR)param_2[0x16];
      bVar20 = pOVar10 == pOVar8;
LAB_18002986e:
      if (!bVar20) {
        SysFreeString(pOVar10);
        param_2[0x16] = pOVar8;
      }
    }
  }
LAB_18002987d:
  uVar13 = *(uint *)(plVar16 + 0xc);
  if (uVar13 != 0) {
    UVar4 = SysStringLen((BSTR)param_2[4]);
    if (UVar4 < uVar13) {
      pOVar8 = FUN_180007650(plVar16 + 0xb,(BSTR)0x0);
      if ((BSTR)param_2[4] != pOVar8) {
        SysFreeString((BSTR)param_2[4]);
        param_2[4] = pOVar8;
      }
    }
    else {
      FUN_180007650(plVar16 + 0xb,(BSTR)param_2[4]);
    }
  }
  uVar13 = *(uint *)(plVar16 + 0xf);
  if (uVar13 != 0) {
    UVar4 = SysStringLen((BSTR)param_2[5]);
    if (UVar4 < uVar13) {
      pOVar8 = FUN_180007650(plVar16 + 0xe,(BSTR)0x0);
      if ((BSTR)param_2[5] != pOVar8) {
        SysFreeString((BSTR)param_2[5]);
        param_2[5] = pOVar8;
      }
    }
    else {
      FUN_180007650(plVar16 + 0xe,(BSTR)param_2[5]);
    }
  }
  uVar13 = *(uint *)(plVar16 + 0x12);
  if (uVar13 != 0) {
    UVar4 = SysStringLen((BSTR)param_2[7]);
    if (UVar4 < uVar13) {
      pOVar8 = FUN_180007650(plVar16 + 0x11,(BSTR)0x0);
      if ((BSTR)param_2[7] != pOVar8) {
        SysFreeString((BSTR)param_2[7]);
        param_2[7] = pOVar8;
      }
    }
    else {
      FUN_180007650(plVar16 + 0x11,(BSTR)param_2[7]);
    }
  }
  iVar6 = *(int *)(*plVar16 + 8);
  uVar13 = *(uint *)((longlong)iVar6 + 0xa0 + (longlong)plVar16);
  if (uVar13 != 0) {
    UVar4 = SysStringLen((BSTR)param_2[0xb]);
    puVar11 = (undefined8 *)((longlong)plVar16 + (longlong)iVar6 + 0x98);
    if (UVar4 < uVar13) {
      pOVar8 = FUN_180007650(puVar11,(BSTR)0x0);
      if ((BSTR)param_2[0xb] != pOVar8) {
        SysFreeString((BSTR)param_2[0xb]);
        param_2[0xb] = pOVar8;
      }
    }
    else {
      FUN_180007650(puVar11,(BSTR)param_2[0xb]);
    }
  }
  uVar13 = *(uint *)(plVar16 + 0x2a);
  if (uVar13 != 0) {
    UVar4 = SysStringLen((BSTR)param_2[0x14]);
    if (UVar4 < uVar13) {
      pOVar8 = FUN_180007650(plVar16 + 0x29,(BSTR)0x0);
      if ((BSTR)param_2[0x14] != pOVar8) {
        SysFreeString((BSTR)param_2[0x14]);
        param_2[0x14] = pOVar8;
      }
    }
    else {
      FUN_180007650(plVar16 + 0x29,(BSTR)param_2[0x14]);
    }
  }
  if (*(short *)(param_1 + 0x3e) < 0) {
    if ((int)plVar16[9] != 0) {
      puVar7 = FUN_18000c760((uint *)&param_7,(longlong *)(param_1 + 0x58));
      iVar6 = strncmp(*(char **)(param_1 + 0x58),
                      *(char **)((longlong)*(int *)(*plVar16 + 8) + 0x68 + (longlong)plVar16),
                      (ulonglong)(puVar7[1] + *puVar7));
      if (iVar6 == 0) {
        uVar13 = *(uint *)(plVar16 + 9);
        pOVar8 = (BSTR)0x0;
        if (uVar13 != 0) {
          uVar5 = SysStringLen((BSTR)param_2[2]);
          plVar19 = plVar16 + 8;
          goto LAB_180029a6c;
        }
        goto LAB_180029a86;
      }
    }
  }
  else {
    uVar13 = *(uint *)(param_1 + 0x78);
    pOVar8 = pOVar17;
    if (uVar13 != 0) {
      uVar5 = SysStringLen((BSTR)param_2[2]);
      plVar19 = (longlong *)(param_1 + 0x70);
LAB_180029a6c:
      if (uVar13 <= uVar5) {
        FUN_180007650(plVar19,(BSTR)param_2[2]);
        goto LAB_180029a99;
      }
      pOVar8 = FUN_180007650(plVar19,(BSTR)0x0);
    }
LAB_180029a86:
    if ((BSTR)param_2[2] != pOVar8) {
      SysFreeString((BSTR)param_2[2]);
      param_2[2] = pOVar8;
    }
  }
LAB_180029a99:
  if (0x41 < DAT_180089908) {
    iVar6 = *(int *)(*plVar16 + 8);
    iVar3 = *(int *)((longlong)plVar16 + (longlong)iVar6 + 0x88);
    if (iVar3 != 0) {
      uVar13 = iVar3 + 2;
      local_78 = &DAT_180089844;
      local_70 = 0;
      local_68 = (ushort)*(byte *)((longlong)plVar16 + (longlong)iVar6 + 0x90);
      if ((uVar13 == 0) || (uVar13 = FUN_180006060(&local_78,uVar13), uVar13 != 0)) {
        puVar11 = local_78;
        uVar2 = *(undefined1 *)((longlong)plVar16 + (longlong)iVar6 + 0x90);
        _Dst = (undefined1 *)((longlong)local_78 + 1);
        *_Dst = 0;
        *(undefined1 *)local_78 = 1;
        uVar13 = *(uint *)((longlong)plVar16 + (longlong)iVar6 + 0x88);
        _Src = *(void **)((longlong)plVar16 + (longlong)iVar6 + 0x80);
        local_68 = CONCAT11(local_68._1_1_,uVar2);
        uVar5 = uVar13 + 1;
        _Dst[uVar13] = 0;
        local_70 = CONCAT44(local_70._4_4_,uVar5);
        memcpy(_Dst,_Src,(ulonglong)uVar13);
      }
      else {
        puVar11 = local_78;
        uVar5 = (uint)local_70;
      }
      pOVar8 = pOVar17;
      if (uVar5 == 0) {
LAB_180029b68:
        if ((BSTR)param_2[6] != pOVar8) {
          SysFreeString((BSTR)param_2[6]);
          param_2[6] = pOVar8;
        }
      }
      else {
        UVar4 = SysStringLen((BSTR)param_2[6]);
        if (uVar5 <= UVar4) {
          pOVar8 = (BSTR)param_2[6];
        }
        pOVar8 = FUN_180007650(&local_78,pOVar8);
        if (UVar4 < uVar5) goto LAB_180029b68;
      }
      if (puVar11 != &DAT_180089844) {
        free(puVar11);
      }
    }
  }
  if (0x5b < DAT_180089908) {
    param_7._0_2_ = 3;
    FUN_1800241d0(param_2 + 6,&param_7,1);
    lVar9 = *(longlong *)(param_1 + 0x28);
    pOVar8 = pOVar17;
    if (lVar9 != 0) {
      pOVar8 = (BSTR)((longlong)*(int *)(*(longlong *)(lVar9 + 0x18) + 8) + 0x18 + lVar9);
    }
    FUN_18001d1c0(DAT_1800898c0,(longlong *)&local_78,*(longlong **)(pOVar8 + 0x28),(longlong)pOVar8
                  ,*(uint *)(pOVar8 + 0x66),'\x01');
    FUN_1800241d0(param_2 + 6,local_78,(uint)local_70);
    if (local_78 != &DAT_180089844) {
      free((void *)((longlong)local_78 + -4));
    }
  }
  lVar9 = *(longlong *)(param_1 + 0x28);
  if (*(char *)(lVar9 + 0x2d) == '\0') {
    lVar9 = *(longlong *)((longlong)*(int *)(*(longlong *)(lVar9 + 0x18) + 8) + 0xe8 + lVar9);
  }
  if (lVar9 != 0) {
    lVar12 = (longlong)*(int *)(*(longlong *)(lVar9 + 0x18) + 8);
    if (*(int *)(lVar12 + 0xd0 + lVar9) != 0) {
      lVar12 = lVar12 + lVar9;
      uVar13 = *(uint *)(lVar12 + 0xd0);
      pOVar8 = pOVar17;
      if (uVar13 != 0) {
        UVar4 = SysStringLen((BSTR)param_2[10]);
        puVar11 = (undefined8 *)(lVar12 + 200);
        if (uVar13 <= UVar4) {
          FUN_180008230(puVar11,(BSTR)param_2[10]);
          goto LAB_180029cac;
        }
        pOVar8 = FUN_180008230(puVar11,(BSTR)0x0);
      }
      if ((BSTR)param_2[10] != pOVar8) {
        SysFreeString((BSTR)param_2[10]);
        param_2[10] = pOVar8;
      }
    }
LAB_180029cac:
    lVar12 = (longlong)*(int *)(*(longlong *)(lVar9 + 0x18) + 8);
    if (*(int *)(lVar12 + 0x88 + lVar9) != 0) {
      lVar12 = lVar12 + lVar9;
      uVar13 = *(uint *)(lVar12 + 0x88);
      pOVar8 = pOVar17;
      if (uVar13 != 0) {
        UVar4 = SysStringLen((BSTR)param_2[0xd]);
        puVar11 = (undefined8 *)(lVar12 + 0x80);
        if (uVar13 <= UVar4) {
          FUN_180007650(puVar11,(BSTR)param_2[0xd]);
          goto LAB_180029d0e;
        }
        pOVar8 = FUN_180007650(puVar11,(BSTR)0x0);
      }
      if ((BSTR)param_2[0xd] != pOVar8) {
        SysFreeString((BSTR)param_2[0xd]);
        param_2[0xd] = pOVar8;
      }
    }
  }
LAB_180029d0e:
  lVar9 = FUN_1800015f8(*(longlong **)(param_1 + 0xe8),0,0x180088128,0x180088290,0);
  if (lVar9 != 0) {
    uVar13 = *(uint *)(lVar9 + 0x78);
    if (uVar13 != 0) {
      UVar4 = SysStringLen((BSTR)param_2[7]);
      if (UVar4 < uVar13) {
        pOVar8 = FUN_180007650((undefined8 *)(lVar9 + 0x70),(BSTR)0x0);
        if ((BSTR)param_2[7] != pOVar8) {
          SysFreeString((BSTR)param_2[7]);
          param_2[7] = pOVar8;
        }
      }
      else {
        FUN_180007650((undefined8 *)(lVar9 + 0x70),(BSTR)param_2[7]);
      }
    }
    uVar13 = *(uint *)(lVar9 + 0x90);
    if (uVar13 != 0) {
      UVar4 = SysStringLen((BSTR)param_2[1]);
      if (UVar4 < uVar13) {
        pOVar8 = FUN_180007650((undefined8 *)(lVar9 + 0x88),(BSTR)0x0);
        if ((BSTR)param_2[1] != pOVar8) {
          SysFreeString((BSTR)param_2[1]);
          param_2[1] = pOVar8;
        }
      }
      else {
        FUN_180007650((undefined8 *)(lVar9 + 0x88),(BSTR)param_2[1]);
      }
    }
    if ((*(int *)(lVar9 + 0x40) != 0) && (*(char *)(lVar9 + 0x36) == '\0')) {
      lVar12 = FUN_18004b9a0(DAT_1800898c0 + 0x1130,*(int *)(lVar9 + 0x40));
      if (lVar12 == 0) {
        return 0;
      }
      local_78 = &DAT_180089844;
      uVar13 = (uint)((*(int *)(lVar9 + 0xc0) + *(int *)(lVar12 + 0x60) + *(int *)(lVar9 + 0xa8)) *
                     4) / 3;
      local_70 = 0;
      local_68 = 0;
      if ((0 < (int)(uVar13 + 100)) && (uVar13 = uVar13 + 0x65, uVar13 != 0)) {
        FUN_180006060(&local_78,uVar13);
      }
      FUN_18000e520((longlong *)local_48,*(byte **)(lVar12 + 0x58),*(uint *)(lVar12 + 0x60),'\0');
      puVar11 = local_48[0];
      FUN_180004c30((longlong *)&local_78,"au=%s",0,local_48[0]);
      if (puVar11 != &DAT_180089844) {
        free(puVar11);
      }
      pOVar8 = pOVar17;
      if (*(uint *)(lVar9 + 0xa8) != 0) {
        FUN_18000e520((longlong *)local_48,*(byte **)(lVar9 + 0xa0),*(uint *)(lVar9 + 0xa8),'\0');
        FUN_18000e520((longlong *)local_60,*(byte **)(lVar9 + 0xb8),*(uint *)(lVar9 + 0xc0),'\0');
        FUN_18002a660((longlong *)&local_78,",sl=%s,asl=%s",0,local_48[0]);
        pOVar8 = (BSTR)0x3;
      }
      pOVar10 = pOVar8;
      if ((((ulonglong)pOVar8 & 2) != 0) &&
         (pOVar10 = (BSTR)(ulonglong)((uint)pOVar8 & 0xfffffffd), local_48[0] != &DAT_180089844)) {
        free(local_48[0]);
        pOVar10 = (BSTR)((ulonglong)pOVar8 & 0xfffffffd);
      }
      if ((((ulonglong)pOVar10 & 1) != 0) && (local_60[0] != &DAT_180089844)) {
        free(local_60[0]);
      }
      if (*(longlong *)(lVar9 + 0x48) != 0) {
        FUN_18002a660((longlong *)&local_78,",len=%lld",0,*(longlong *)(lVar9 + 0x48));
      }
      if (*(short *)(lVar9 + 0x52) != 0) {
        FUN_18002a660((longlong *)&local_78,",init=%u-%u",0,(ulonglong)*(ushort *)(lVar9 + 0x50));
      }
      lVar12 = FUN_1800015f8(*(longlong **)(lVar12 + 0xe8),0,0x180088128,0x180088290,0);
      if (lVar12 != 0) {
        if (*(longlong *)(lVar12 + 0x48) != 0) {
          FUN_18002a660((longlong *)&local_78,",alen=%lld",0,*(longlong *)(lVar12 + 0x48));
        }
        if (*(short *)(lVar12 + 0x52) != 0) {
          FUN_18002a660((longlong *)&local_78,",ainit=%u-%u",0,(ulonglong)*(ushort *)(lVar12 + 0x50)
                       );
        }
      }
      uVar13 = (uint)local_70;
      pOVar8 = pOVar17;
      if ((uint)local_70 == 0) {
LAB_18002a002:
        if ((BSTR)param_2[0xc] != pOVar8) {
          SysFreeString((BSTR)param_2[0xc]);
          param_2[0xc] = pOVar8;
        }
      }
      else {
        UVar4 = SysStringLen((BSTR)param_2[0xc]);
        if (UVar4 < uVar13) {
          pOVar8 = FUN_180007650(&local_78,(BSTR)0x0);
          goto LAB_18002a002;
        }
        FUN_180007650(&local_78,(BSTR)param_2[0xc]);
      }
      if (local_78 != &DAT_180089844) {
        free(local_78);
      }
    }
    if (*(char *)(lVar9 + 0x37) != '\0') {
      *param_6 = *param_6 | 0x100;
    }
  }
  lVar9 = FUN_1800015f8(*(longlong **)(param_1 + 0xe8),0,0x180088128,0x1800881c8,0);
  if (lVar9 != 0) {
    puVar11 = *(undefined8 **)(lVar9 + 0x58);
    if (puVar11 != (undefined8 *)0x0) {
      uVar13 = *(uint *)(puVar11 + 1);
      pOVar8 = pOVar17;
      if (uVar13 != 0) {
        UVar4 = SysStringLen((BSTR)param_2[3]);
        if (uVar13 <= UVar4) {
          FUN_180007650(puVar11,(BSTR)param_2[3]);
          goto LAB_18002a0b6;
        }
        pOVar8 = FUN_180007650(puVar11,(BSTR)0x0);
      }
      if ((BSTR)param_2[3] != pOVar8) {
        SysFreeString((BSTR)param_2[3]);
        param_2[3] = pOVar8;
      }
    }
LAB_18002a0b6:
    puVar11 = *(undefined8 **)(lVar9 + 0x60);
    if (puVar11 == (undefined8 *)0x0) {
      uVar13 = *(uint *)(lVar9 + 0x48);
      pOVar8 = pOVar17;
      if (uVar13 != 0) {
        UVar4 = SysStringLen((BSTR)param_2[0xc]);
        if (uVar13 <= UVar4) {
          FUN_180007650((undefined8 *)(lVar9 + 0x40),(BSTR)param_2[0xc]);
          goto LAB_18002a14e;
        }
        pOVar8 = FUN_180007650((undefined8 *)(lVar9 + 0x40),(BSTR)0x0);
      }
      if ((BSTR)param_2[0xc] != pOVar8) {
        SysFreeString((BSTR)param_2[0xc]);
        param_2[0xc] = pOVar8;
      }
    }
    else {
      uVar13 = *(uint *)(puVar11 + 1);
      pOVar8 = pOVar17;
      if (uVar13 != 0) {
        UVar4 = SysStringLen((BSTR)param_2[0xc]);
        if (uVar13 <= UVar4) {
          FUN_180007650(puVar11,(BSTR)param_2[0xc]);
          goto LAB_18002a14e;
        }
        pOVar8 = FUN_180007650(puVar11,(BSTR)0x0);
      }
      if ((BSTR)param_2[0xc] != pOVar8) {
        SysFreeString((BSTR)param_2[0xc]);
        param_2[0xc] = pOVar8;
      }
    }
  }
LAB_18002a14e:
  lVar9 = FUN_1800015f8(*(longlong **)(param_1 + 0xe8),0,0x180088128,0x180088150,0);
  if (lVar9 != 0) {
    uVar13 = *(uint *)(lVar9 + 0x38);
    pOVar8 = pOVar17;
    if (uVar13 != 0) {
      UVar4 = SysStringLen((BSTR)param_2[0xc]);
      if (uVar13 <= UVar4) {
        FUN_180007650((undefined8 *)(lVar9 + 0x30),(BSTR)param_2[0xc]);
        goto LAB_18002a1bd;
      }
      pOVar8 = FUN_180007650((undefined8 *)(lVar9 + 0x30),(BSTR)0x0);
    }
    if ((BSTR)param_2[0xc] != pOVar8) {
      SysFreeString((BSTR)param_2[0xc]);
      param_2[0xc] = pOVar8;
    }
  }
LAB_18002a1bd:
  pOVar8 = (BSTR)FUN_1800015f8(*(longlong **)(param_1 + 0xe8),0,0x180088128,0x180088268,0);
  if ((pOVar8 != (BSTR)0x0) &&
     (puVar11 = *(undefined8 **)(pOVar8 + 0x20), puVar11 != (undefined8 *)0x0)) {
    uVar13 = *(uint *)(puVar11 + 1);
    if (uVar13 != 0) {
      UVar4 = SysStringLen((BSTR)param_2[0xc]);
      if (uVar13 <= UVar4) {
        pOVar8 = FUN_180007650(puVar11,(BSTR)param_2[0xc]);
        goto LAB_18002a22e;
      }
      pOVar8 = FUN_180007650(puVar11,(BSTR)0x0);
      pOVar17 = pOVar8;
    }
    if ((BSTR)param_2[0xc] != pOVar17) {
      SysFreeString((BSTR)param_2[0xc]);
      param_2[0xc] = pOVar17;
      pOVar8 = extraout_RAX;
    }
  }
LAB_18002a22e:
  return CONCAT71((int7)((ulonglong)pOVar8 >> 8),1);
}


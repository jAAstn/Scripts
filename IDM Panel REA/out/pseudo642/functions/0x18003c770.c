// rea decompile_all
// name: FUN_18003c770
// address: 0x18003c770
// body: available
// range: 0x18003c770-0x18003dbad inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


/* WARNING: Restarted to delay deadcode elimination for space: register */

void FUN_18003c770(longlong param_1,uint param_2,undefined8 param_3,ulonglong param_4,char *param_5,
                  LPCWSTR param_6,uint param_7)

{
  undefined8 *puVar1;
  uint uVar2;
  bool bVar3;
  char cVar4;
  int iVar5;
  UINT UVar6;
  HRESULT HVar7;
  BSTR pOVar8;
  undefined4 *puVar9;
  BSTR pOVar10;
  undefined2 **ppuVar11;
  undefined8 uVar12;
  undefined2 **ppuVar13;
  SAFEARRAY *pSVar14;
  BSTR pOVar15;
  ulonglong uVar16;
  undefined4 uVar17;
  uint uVar18;
  BSTR pOVar19;
  int *piVar20;
  int iVar21;
  undefined2 **ppuVar22;
  LONG local_248;
  uint local_244;
  undefined8 local_240;
  longlong local_238;
  LONG local_230;
  uint local_22c;
  uint local_228;
  int local_224;
  uint local_220;
  undefined2 *local_218;
  undefined8 local_210;
  undefined2 local_208;
  undefined2 *local_200;
  undefined8 local_1f8;
  undefined2 local_1f0;
  undefined2 *local_1e8;
  undefined8 local_1e0;
  undefined2 local_1d8;
  undefined2 *local_1d0;
  undefined8 local_1c8;
  undefined2 local_1c0;
  undefined2 *local_1b8;
  undefined8 local_1b0;
  undefined2 local_1a8;
  undefined2 *local_1a0;
  undefined8 local_198;
  undefined2 local_190;
  undefined2 *local_188;
  undefined8 local_180;
  undefined2 local_178;
  undefined2 *local_170;
  undefined8 local_168;
  undefined2 local_160;
  undefined2 *local_158;
  undefined8 local_150;
  undefined2 local_148;
  undefined2 *local_140;
  undefined8 local_138;
  undefined2 local_130;
  undefined1 local_128 [8];
  undefined8 local_120;
  undefined1 local_118 [8];
  undefined8 local_110;
  undefined2 *local_108;
  uint local_100;
  undefined2 local_e8 [4];
  uint *local_e0;
  undefined2 local_d8;
  undefined2 **local_d0;
  undefined2 local_c8;
  undefined2 **local_c0;
  undefined2 local_b8;
  undefined2 **local_b0;
  undefined2 local_a8;
  undefined2 **local_a0;
  undefined2 local_98;
  undefined2 **local_90;
  undefined2 local_88;
  undefined2 **local_80;
  undefined2 local_78;
  undefined2 **local_70;
  undefined2 local_68;
  undefined2 **local_60;
  undefined2 local_58;
  undefined2 **local_50;
  undefined2 local_48;
  undefined2 **local_40;
  
  ppuVar13 = &local_188;
  pOVar19 = (BSTR)0x0;
  local_224 = 0;
  local_220 = 0;
  iVar5 = sscanf(param_5,"%u:%u:%u",&local_22c);
  if (iVar5 < 1) {
    FUN_180038260(param_1,'\x01');
    FUN_180037dc0(param_1);
    return;
  }
  local_170 = &DAT_1800847c4;
  local_200 = &DAT_1800847c4;
  local_1d0 = &DAT_1800847c4;
  local_1e8 = &DAT_1800847c4;
  local_188 = &DAT_1800847c4;
  local_218 = &DAT_1800847c4;
  local_158 = &DAT_1800847c4;
  local_1a0 = &DAT_1800847c4;
  local_1b8 = &DAT_1800847c4;
  local_140 = &DAT_1800847c4;
  local_e0 = &local_228;
  local_d0 = &local_170;
  local_c0 = &local_200;
  local_b0 = &local_1d0;
  local_a0 = &local_1e8;
  local_80 = &local_218;
  local_70 = &local_158;
  local_60 = &local_1a0;
  local_50 = &local_1b8;
  local_40 = &local_140;
  local_240 = local_e8;
  local_168 = 0;
  local_160 = 0;
  local_1f8 = 0;
  local_1f0 = 0;
  local_1c8 = 0;
  local_1c0 = 0;
  local_1e0 = 0;
  local_1d8 = 0;
  local_180 = 0;
  local_178 = 0;
  local_210 = 0;
  local_208 = 0;
  local_150 = 0;
  local_148 = 0;
  local_198 = 0;
  local_190 = 0;
  local_1b0 = 0;
  local_1a8 = 0;
  local_138 = 0;
  local_130 = 0;
  local_228 = 0;
  local_e8[0] = 0x408;
  local_d8 = 0x579;
  local_c8 = 0x506;
  local_b8 = 0x532;
  local_a8 = 0x533;
  local_98 = 0x536;
  local_88 = 0x507;
  local_78 = 0x56e;
  local_68 = 0x56f;
  local_58 = 0x564;
  local_48 = 0x566;
  local_238 = CONCAT44(local_238._4_4_,0xb);
  local_90 = ppuVar13;
  FUN_18003a200(&local_240,param_6,param_7,(undefined8 *)0x0);
  if (local_22c == 0) {
    local_22c = FUN_180042b30(&local_200);
    local_22c = local_22c & 0xff;
  }
  else {
    local_22c = local_22c & 7;
  }
  uVar18 = local_228 | 0x100000;
  local_228 = local_228 | 0x100000;
  FUN_18001cbb0(*(longlong *)(param_1 + 0x18),(longlong *)&local_108,param_1,0,uVar18,'\0');
  cVar4 = '\0';
  pOVar15 = (BSTR)0x0;
  pOVar8 = pOVar19;
  if (((uint)local_1f8 == 0) || (local_22c == 0)) goto LAB_18003d9e1;
  if ((param_4 & 0x10) == 0) {
    puVar9 = malloc(0x88);
    pOVar8 = pOVar15;
    if (((puVar9 == (undefined4 *)0x0) ||
        (pOVar10 = (BSTR)FUN_18001ba60(puVar9,0), pOVar10 == (BSTR)0x0)) ||
       (pOVar8 = pOVar10, *(longlong *)(pOVar10 + 0x24) == 0)) goto LAB_18003d9e1;
    uVar18 = (uint)local_1f8;
    pOVar15 = pOVar19;
    if ((uint)local_1f8 == 0) {
LAB_18003d4a6:
      if (*(BSTR *)(pOVar10 + 4) != pOVar15) {
        SysFreeString(*(BSTR *)(pOVar10 + 4));
        *(BSTR *)(pOVar10 + 4) = pOVar15;
      }
    }
    else {
      UVar6 = SysStringLen(*(BSTR *)(pOVar10 + 4));
      if (UVar6 < uVar18) {
        pOVar15 = FUN_180007420(&local_200,(BSTR)0x0);
        goto LAB_18003d4a6;
      }
      FUN_180007420(&local_200,*(BSTR *)(pOVar10 + 4));
    }
    uVar18 = (uint)local_1b0;
    pOVar15 = pOVar19;
    if ((uint)local_1b0 == 0) {
LAB_18003d4ed:
      if (*(BSTR *)(pOVar10 + 0x20) != pOVar15) {
        SysFreeString(*(BSTR *)(pOVar10 + 0x20));
        *(BSTR *)(pOVar10 + 0x20) = pOVar15;
      }
    }
    else {
      UVar6 = SysStringLen(*(BSTR *)(pOVar10 + 0x20));
      if (UVar6 < uVar18) {
        pOVar15 = FUN_180007420(&local_1b8,(BSTR)0x0);
        goto LAB_18003d4ed;
      }
      FUN_180007420(&local_1b8,*(BSTR *)(pOVar10 + 0x20));
    }
    local_244 = 0;
    SafeArrayGetLBound(*(SAFEARRAY **)(pOVar10 + 0x24),1,(LONG *)&local_244);
    uVar18 = local_244;
    if ((int)local_244 < 3) {
      local_248 = 0;
      SafeArrayGetUBound(*(SAFEARRAY **)(pOVar10 + 0x24),1,&local_248);
    }
    uVar2 = (uint)local_150;
    puVar1 = (undefined8 *)
             (*(longlong *)(*(longlong *)(pOVar10 + 0x24) + 0x10) + (longlong)(int)(2 - uVar18) * 8)
    ;
    if ((uint)local_150 == 0) {
LAB_18003d586:
      if ((BSTR)*puVar1 != pOVar19) {
        SysFreeString((BSTR)*puVar1);
        *puVar1 = pOVar19;
      }
    }
    else {
      UVar6 = SysStringLen((BSTR)*puVar1);
      if (UVar6 < uVar2) {
        pOVar19 = FUN_180007420(&local_158,(BSTR)0x0);
        goto LAB_18003d586;
      }
      FUN_180007420(&local_158,(BSTR)*puVar1);
    }
    pOVar19 = (BSTR)0x0;
    local_244 = 0;
    SafeArrayGetLBound(*(SAFEARRAY **)(pOVar10 + 0x24),1,(LONG *)&local_244);
    uVar18 = local_244;
    if ((int)local_244 < 8) {
      local_248 = 0;
      SafeArrayGetUBound(*(SAFEARRAY **)(pOVar10 + 0x24),1,&local_248);
    }
    uVar2 = (uint)local_210;
    puVar1 = (undefined8 *)
             (*(longlong *)(*(longlong *)(pOVar10 + 0x24) + 0x10) + (longlong)(int)(7 - uVar18) * 8)
    ;
    if ((uint)local_210 == 0) {
LAB_18003d61f:
      if ((BSTR)*puVar1 != pOVar19) {
        SysFreeString((BSTR)*puVar1);
        *puVar1 = pOVar19;
      }
    }
    else {
      UVar6 = SysStringLen((BSTR)*puVar1);
      if (UVar6 < uVar2) {
        pOVar19 = FUN_180007420(&local_218,(BSTR)0x0);
        goto LAB_18003d61f;
      }
      FUN_180007420(&local_218,(BSTR)*puVar1);
    }
    pOVar19 = (BSTR)0x0;
    local_244 = 0;
    SafeArrayGetLBound(*(SAFEARRAY **)(pOVar10 + 0x24),1,(LONG *)&local_244);
    uVar18 = local_244;
    if ((int)local_244 < 9) {
      local_248 = 0;
      SafeArrayGetUBound(*(SAFEARRAY **)(pOVar10 + 0x24),1,&local_248);
    }
    puVar1 = (undefined8 *)
             (*(longlong *)(*(longlong *)(pOVar10 + 0x24) + 0x10) + (longlong)(int)(8 - uVar18) * 8)
    ;
    if (local_100 == 0) {
LAB_18003d6bc:
      if ((BSTR)*puVar1 != pOVar19) {
        SysFreeString((BSTR)*puVar1);
        *puVar1 = pOVar19;
      }
    }
    else {
      UVar6 = SysStringLen((BSTR)*puVar1);
      if (UVar6 < local_100) {
        pOVar19 = FUN_180007ff0(&local_108,(BSTR)0x0);
        goto LAB_18003d6bc;
      }
      FUN_180007ff0(&local_108,(BSTR)*puVar1);
    }
    pOVar19 = (BSTR)0x0;
    local_244 = 0;
    SafeArrayGetLBound(*(SAFEARRAY **)(pOVar10 + 0x24),1,(LONG *)&local_244);
    uVar18 = local_244;
    if ((int)local_244 < 10) {
      local_248 = 0;
      SafeArrayGetUBound(*(SAFEARRAY **)(pOVar10 + 0x24),1,&local_248);
    }
    uVar2 = (uint)local_198;
    puVar1 = (undefined8 *)
             (*(longlong *)(*(longlong *)(pOVar10 + 0x24) + 0x10) + (longlong)(int)(9 - uVar18) * 8)
    ;
    if ((uint)local_198 == 0) {
LAB_18003d753:
      if ((BSTR)*puVar1 != pOVar19) {
        SysFreeString((BSTR)*puVar1);
        *puVar1 = pOVar19;
      }
    }
    else {
      UVar6 = SysStringLen((BSTR)*puVar1);
      if (UVar6 < uVar2) {
        pOVar19 = FUN_180007420(&local_1a0,(BSTR)0x0);
        goto LAB_18003d753;
      }
      FUN_180007420(&local_1a0,(BSTR)*puVar1);
    }
    ppuVar22 = (undefined2 **)0x0;
    local_244 = 0;
    SafeArrayGetLBound(*(SAFEARRAY **)(pOVar10 + 0x24),1,(LONG *)&local_244);
    uVar18 = local_244;
    if ((int)local_244 < 0x15) {
      local_248 = 0;
      SafeArrayGetUBound(*(SAFEARRAY **)(pOVar10 + 0x24),1,&local_248);
    }
    uVar2 = (uint)local_168;
    puVar1 = (undefined8 *)
             (*(longlong *)(*(longlong *)(pOVar10 + 0x24) + 0x10) +
             (longlong)(int)(0x14 - uVar18) * 8);
    if ((uint)local_168 == 0) {
LAB_18003d7ea:
      ppuVar11 = (undefined2 **)*puVar1;
      if (ppuVar11 != ppuVar22) {
        SysFreeString((BSTR)ppuVar11);
        *puVar1 = ppuVar22;
      }
    }
    else {
      UVar6 = SysStringLen((BSTR)*puVar1);
      ppuVar11 = &local_170;
      if (UVar6 < uVar2) {
        ppuVar22 = (undefined2 **)FUN_180007420(ppuVar11,(BSTR)0x0);
        goto LAB_18003d7ea;
      }
      FUN_180007420(ppuVar11,(BSTR)*puVar1);
    }
    *(uint *)(pOVar10 + 0x40) = local_228;
    if (local_22c == 1) {
      uVar18 = (uint)local_1c8;
      ppuVar22 = (undefined2 **)0x0;
      pOVar19 = (BSTR)0x0;
      if ((uint)local_1c8 == 0) {
LAB_18003d8cd:
        if (*(BSTR *)(pOVar10 + 8) != pOVar19) {
          SysFreeString(*(BSTR *)(pOVar10 + 8));
          *(BSTR *)(pOVar10 + 8) = pOVar19;
        }
      }
      else {
        UVar6 = SysStringLen(*(BSTR *)(pOVar10 + 8));
        if (UVar6 < uVar18) {
          pOVar19 = FUN_180007420(&local_1d0,(BSTR)0x0);
          goto LAB_18003d8cd;
        }
        FUN_180007420(&local_1d0,*(BSTR *)(pOVar10 + 8));
      }
      uVar18 = (uint)local_1e0;
      ppuVar11 = ppuVar22;
      if ((uint)local_1e0 == 0) {
LAB_18003d914:
        if (*(undefined2 ***)(pOVar10 + 0xc) != ppuVar11) {
          SysFreeString((BSTR)*(undefined2 ***)(pOVar10 + 0xc));
          *(undefined2 ***)(pOVar10 + 0xc) = ppuVar11;
        }
      }
      else {
        UVar6 = SysStringLen(*(BSTR *)(pOVar10 + 0xc));
        if (UVar6 < uVar18) {
          ppuVar11 = (undefined2 **)FUN_180007420(&local_1e8,(BSTR)0x0);
          goto LAB_18003d914;
        }
        FUN_180007420(&local_1e8,*(BSTR *)(pOVar10 + 0xc));
      }
      local_244 = 0;
      SafeArrayGetLBound(*(SAFEARRAY **)(pOVar10 + 0x24),1,(LONG *)&local_244);
      uVar18 = local_244;
      if ((int)local_244 < 1) {
        local_248 = 0;
        SafeArrayGetUBound(*(SAFEARRAY **)(pOVar10 + 0x24),1,&local_248);
      }
      uVar2 = (uint)local_180;
      puVar1 = (undefined8 *)
               (*(longlong *)(*(longlong *)(pOVar10 + 0x24) + 0x10) + (longlong)(int)-uVar18 * 8);
      if ((uint)local_180 != 0) {
        UVar6 = SysStringLen((BSTR)*puVar1);
        if (uVar2 <= UVar6) {
          FUN_180007420(ppuVar13,(BSTR)*puVar1);
          goto LAB_18003d9bb;
        }
        ppuVar22 = (undefined2 **)FUN_180007420(ppuVar13,(BSTR)0x0);
      }
      ppuVar13 = (undefined2 **)*puVar1;
      if (ppuVar13 != ppuVar22) {
        SysFreeString((BSTR)ppuVar13);
        *puVar1 = ppuVar22;
      }
    }
    else if (local_22c == 2) {
      uVar18 = (uint)local_210;
      ppuVar22 = (undefined2 **)0x0;
      if ((uint)local_210 != 0) {
        UVar6 = SysStringLen(*(BSTR *)(pOVar10 + 8));
        ppuVar13 = &local_218;
        if (uVar18 <= UVar6) {
          FUN_180007420(ppuVar13,*(BSTR *)(pOVar10 + 8));
          goto LAB_18003d9bb;
        }
        ppuVar22 = (undefined2 **)FUN_180007420(ppuVar13,(BSTR)0x0);
      }
      ppuVar13 = *(undefined2 ***)(pOVar10 + 8);
      if (ppuVar13 != ppuVar22) {
        SysFreeString((BSTR)ppuVar13);
        *(undefined2 ***)(pOVar10 + 8) = ppuVar22;
      }
    }
    else {
      ppuVar13 = ppuVar11;
      if ((local_22c != 4) && (local_22c != 7)) goto LAB_18003d9e1;
    }
LAB_18003d9bb:
    uVar12 = FUN_18001bde0(ppuVar13,pOVar10);
    cVar4 = (char)uVar12;
    if (cVar4 == -1) goto LAB_18003dad3;
  }
  else if ((local_224 == 0) || (local_224 == *(int *)(param_1 + 0x1a8))) {
    local_244 = *(uint *)(param_1 + 0x1a4);
    pOVar8 = pOVar15;
    if ((local_244 < *(uint *)(param_1 + 0x1a0)) && (local_220 <= *(uint *)(param_1 + 0x1a0))) {
      uVar18 = local_244;
      if (local_220 != 0) {
        uVar18 = local_220 - 1;
      }
      pOVar19 = (BSTR)0x0;
      iVar21 = 0;
      iVar5 = 0;
      local_240 = (undefined2 *)(ulonglong)uVar18;
      local_244 = uVar18;
      UVar6 = SafeArrayGetDim(*(SAFEARRAY **)(param_1 + 0x198));
      uVar16 = (ulonglong)UVar6;
      if (UVar6 != 0) {
        piVar20 = (int *)((longlong)&local_240 + uVar16 * 4);
        do {
          UVar6 = (UINT)uVar16;
          local_248 = 0;
          piVar20 = piVar20 + -1;
          SafeArrayGetLBound(*(SAFEARRAY **)(param_1 + 0x198),UVar6,&local_248);
          local_230 = 0;
          SafeArrayGetUBound(*(SAFEARRAY **)(param_1 + 0x198),UVar6,&local_230);
          iVar5 = (iVar5 * ((local_230 - local_248) + 1) - local_248) + *piVar20;
          uVar16 = (ulonglong)(UVar6 - 1);
        } while (UVar6 - 1 != 0);
      }
      uVar2 = (uint)local_1f8;
      puVar1 = (undefined8 *)
               (*(longlong *)(*(longlong *)(param_1 + 0x198) + 0x10) + (longlong)iVar5 * 8);
      pOVar8 = pOVar19;
      if ((uint)local_1f8 == 0) {
LAB_18003cb3c:
        if ((BSTR)*puVar1 != pOVar8) {
          SysFreeString((BSTR)*puVar1);
          *puVar1 = pOVar8;
        }
      }
      else {
        UVar6 = SysStringLen((BSTR)*puVar1);
        if (UVar6 < uVar2) {
          pOVar8 = FUN_180007420(&local_200,(BSTR)0x0);
          goto LAB_18003cb3c;
        }
        FUN_180007420(&local_200,(BSTR)*puVar1);
      }
      iVar5 = 0;
      local_240 = (undefined2 *)CONCAT44(2,uVar18);
      UVar6 = SafeArrayGetDim(*(SAFEARRAY **)(param_1 + 0x198));
      uVar16 = (ulonglong)UVar6;
      if (UVar6 != 0) {
        piVar20 = (int *)((longlong)&local_240 + uVar16 * 4);
        do {
          UVar6 = (UINT)uVar16;
          local_230 = 0;
          piVar20 = piVar20 + -1;
          SafeArrayGetLBound(*(SAFEARRAY **)(param_1 + 0x198),UVar6,&local_230);
          local_248 = 0;
          SafeArrayGetUBound(*(SAFEARRAY **)(param_1 + 0x198),UVar6,&local_248);
          iVar5 = (iVar5 * ((local_248 - local_230) + 1) - local_230) + *piVar20;
          uVar16 = (ulonglong)(UVar6 - 1);
        } while (UVar6 - 1 != 0);
      }
      pSVar14 = *(SAFEARRAY **)(param_1 + 0x198);
      bVar3 = false;
      uVar2 = (uint)local_138;
      puVar1 = (undefined8 *)((longlong)pSVar14->pvData + (longlong)iVar5 * 8);
      pOVar8 = pOVar19;
      if ((uint)local_138 != 0) {
        UVar6 = SysStringLen((BSTR)*puVar1);
        bVar3 = uVar2 <= UVar6;
        if (uVar2 <= UVar6) {
          pOVar8 = (BSTR)*puVar1;
        }
        pOVar8 = FUN_180007420(&local_140,pOVar8);
        pSVar14 = *(SAFEARRAY **)(param_1 + 0x198);
      }
      if ((!bVar3) && ((BSTR)*puVar1 != pOVar8)) {
        SysFreeString((BSTR)*puVar1);
        *puVar1 = pOVar8;
        pSVar14 = *(SAFEARRAY **)(param_1 + 0x198);
      }
      if ((uint)local_180 == 0) {
        ppuVar13 = (undefined2 **)(param_1 + 0x1d0);
      }
      local_240 = (undefined2 *)CONCAT44(3,uVar18);
      UVar6 = SafeArrayGetDim(pSVar14);
      uVar16 = (ulonglong)UVar6;
      if (UVar6 != 0) {
        piVar20 = (int *)((longlong)&local_240 + uVar16 * 4);
        do {
          UVar6 = (UINT)uVar16;
          local_230 = 0;
          piVar20 = piVar20 + -1;
          SafeArrayGetLBound(*(SAFEARRAY **)(param_1 + 0x198),UVar6,&local_230);
          local_248 = 0;
          SafeArrayGetUBound(*(SAFEARRAY **)(param_1 + 0x198),UVar6,&local_248);
          iVar21 = (iVar21 * ((local_248 - local_230) + 1) - local_230) + *piVar20;
          uVar16 = (ulonglong)(UVar6 - 1);
          uVar18 = local_244;
        } while (UVar6 - 1 != 0);
      }
      uVar2 = *(uint *)(ppuVar13 + 1);
      puVar1 = (undefined8 *)
               (*(longlong *)(*(longlong *)(param_1 + 0x198) + 0x10) + (longlong)iVar21 * 8);
      pOVar8 = pOVar19;
      if (uVar2 == 0) {
LAB_18003cd1b:
        if ((BSTR)*puVar1 != pOVar8) {
          SysFreeString((BSTR)*puVar1);
          *puVar1 = pOVar8;
        }
      }
      else {
        UVar6 = SysStringLen((BSTR)*puVar1);
        if (UVar6 < uVar2) {
          pOVar8 = FUN_180007420(ppuVar13,(BSTR)0x0);
          goto LAB_18003cd1b;
        }
        FUN_180007420(ppuVar13,(BSTR)*puVar1);
      }
      iVar5 = 0;
      local_240 = (undefined2 *)CONCAT44(6,uVar18);
      UVar6 = SafeArrayGetDim(*(SAFEARRAY **)(param_1 + 0x198));
      uVar16 = (ulonglong)UVar6;
      if (UVar6 != 0) {
        piVar20 = (int *)((longlong)&local_240 + uVar16 * 4);
        do {
          UVar6 = (UINT)uVar16;
          local_248 = 0;
          piVar20 = piVar20 + -1;
          SafeArrayGetLBound(*(SAFEARRAY **)(param_1 + 0x198),UVar6,&local_248);
          local_244 = 0;
          SafeArrayGetUBound(*(SAFEARRAY **)(param_1 + 0x198),UVar6,(LONG *)&local_244);
          iVar5 = (iVar5 * ((local_244 - local_248) + 1) - local_248) + *piVar20;
          uVar16 = (ulonglong)(UVar6 - 1);
        } while (UVar6 - 1 != 0);
      }
      pSVar14 = *(SAFEARRAY **)(param_1 + 0x198);
      bVar3 = false;
      uVar2 = (uint)local_1b0;
      puVar1 = (undefined8 *)((longlong)pSVar14->pvData + (longlong)iVar5 * 8);
      if ((uint)local_1b0 != 0) {
        UVar6 = SysStringLen((BSTR)*puVar1);
        bVar3 = uVar2 <= UVar6;
        if (uVar2 <= UVar6) {
          pOVar19 = (BSTR)*puVar1;
        }
        pOVar19 = FUN_180007420(&local_1b8,pOVar19);
        pSVar14 = *(SAFEARRAY **)(param_1 + 0x198);
      }
      if ((!bVar3) && ((BSTR)*puVar1 != pOVar19)) {
        SysFreeString((BSTR)*puVar1);
        *puVar1 = pOVar19;
        pSVar14 = *(SAFEARRAY **)(param_1 + 0x198);
      }
      ppuVar13 = &local_218;
      if ((uint)local_210 == 0) {
        ppuVar13 = (undefined2 **)(param_1 + 0x1e8);
      }
      local_240 = (undefined2 *)CONCAT44(0xb,uVar18);
      iVar5 = 0;
      UVar6 = SafeArrayGetDim(pSVar14);
      uVar16 = (ulonglong)UVar6;
      if (UVar6 != 0) {
        piVar20 = (int *)((longlong)&local_240 + uVar16 * 4);
        do {
          UVar6 = (UINT)uVar16;
          local_248 = 0;
          piVar20 = piVar20 + -1;
          SafeArrayGetLBound(*(SAFEARRAY **)(param_1 + 0x198),UVar6,&local_248);
          local_244 = 0;
          SafeArrayGetUBound(*(SAFEARRAY **)(param_1 + 0x198),UVar6,(LONG *)&local_244);
          iVar5 = (iVar5 * ((local_244 - local_248) + 1) - local_248) + *piVar20;
          uVar16 = (ulonglong)(UVar6 - 1);
        } while (UVar6 - 1 != 0);
      }
      uVar2 = *(uint *)(ppuVar13 + 1);
      pOVar19 = (BSTR)0x0;
      puVar1 = (undefined8 *)
               (*(longlong *)(*(longlong *)(param_1 + 0x198) + 0x10) + (longlong)iVar5 * 8);
      if (uVar2 == 0) {
LAB_18003cefa:
        if ((BSTR)*puVar1 != pOVar19) {
          SysFreeString((BSTR)*puVar1);
          *puVar1 = pOVar19;
        }
      }
      else {
        UVar6 = SysStringLen((BSTR)*puVar1);
        if (UVar6 < uVar2) {
          pOVar19 = FUN_180007420(ppuVar13,(BSTR)0x0);
          goto LAB_18003cefa;
        }
        FUN_180007420(ppuVar13,(BSTR)*puVar1);
      }
      pOVar19 = (BSTR)0x0;
      iVar5 = 0;
      local_240 = (undefined2 *)CONCAT44(0xc,uVar18);
      UVar6 = SafeArrayGetDim(*(SAFEARRAY **)(param_1 + 0x198));
      uVar16 = (ulonglong)UVar6;
      if (UVar6 != 0) {
        piVar20 = (int *)((longlong)&local_240 + uVar16 * 4);
        do {
          UVar6 = (UINT)uVar16;
          local_248 = 0;
          piVar20 = piVar20 + -1;
          SafeArrayGetLBound(*(SAFEARRAY **)(param_1 + 0x198),UVar6,&local_248);
          local_244 = 0;
          SafeArrayGetUBound(*(SAFEARRAY **)(param_1 + 0x198),UVar6,(LONG *)&local_244);
          iVar5 = (iVar5 * ((local_244 - local_248) + 1) - local_248) + *piVar20;
          uVar16 = (ulonglong)(UVar6 - 1);
        } while (UVar6 - 1 != 0);
      }
      pSVar14 = *(SAFEARRAY **)(param_1 + 0x198);
      bVar3 = false;
      puVar1 = (undefined8 *)((longlong)pSVar14->pvData + (longlong)iVar5 * 8);
      if (local_100 != 0) {
        UVar6 = SysStringLen((BSTR)*puVar1);
        bVar3 = local_100 <= UVar6;
        if (local_100 <= UVar6) {
          pOVar19 = (BSTR)*puVar1;
        }
        pOVar19 = FUN_180007ff0(&local_108,pOVar19);
        pSVar14 = *(SAFEARRAY **)(param_1 + 0x198);
      }
      if ((!bVar3) && ((BSTR)*puVar1 != pOVar19)) {
        SysFreeString((BSTR)*puVar1);
        *puVar1 = pOVar19;
        pSVar14 = *(SAFEARRAY **)(param_1 + 0x198);
      }
      ppuVar13 = &local_1a0;
      if ((uint)local_198 == 0) {
        ppuVar13 = (undefined2 **)(param_1 + 0x218);
      }
      local_240 = (undefined2 *)CONCAT44(0xd,uVar18);
      iVar5 = 0;
      UVar6 = SafeArrayGetDim(pSVar14);
      uVar16 = (ulonglong)UVar6;
      if (UVar6 != 0) {
        piVar20 = (int *)((longlong)&local_240 + uVar16 * 4);
        do {
          UVar6 = (UINT)uVar16;
          local_248 = 0;
          piVar20 = piVar20 + -1;
          SafeArrayGetLBound(*(SAFEARRAY **)(param_1 + 0x198),UVar6,&local_248);
          local_244 = 0;
          SafeArrayGetUBound(*(SAFEARRAY **)(param_1 + 0x198),UVar6,(LONG *)&local_244);
          iVar5 = (iVar5 * ((local_244 - local_248) + 1) - local_248) + *piVar20;
          uVar16 = (ulonglong)(UVar6 - 1);
        } while (UVar6 - 1 != 0);
      }
      pSVar14 = *(SAFEARRAY **)(param_1 + 0x198);
      bVar3 = false;
      uVar2 = *(uint *)(ppuVar13 + 1);
      pOVar19 = (BSTR)0x0;
      puVar1 = (undefined8 *)((longlong)pSVar14->pvData + (longlong)iVar5 * 8);
      if (uVar2 != 0) {
        UVar6 = SysStringLen((BSTR)*puVar1);
        bVar3 = uVar2 <= UVar6;
        if (UVar6 < uVar2) {
          pOVar19 = (BSTR)0x0;
        }
        else {
          pOVar19 = (BSTR)*puVar1;
        }
        pOVar19 = FUN_180007420(ppuVar13,pOVar19);
        pSVar14 = *(SAFEARRAY **)(param_1 + 0x198);
      }
      if ((!bVar3) && ((BSTR)*puVar1 != pOVar19)) {
        SysFreeString((BSTR)*puVar1);
        *puVar1 = pOVar19;
        pSVar14 = *(SAFEARRAY **)(param_1 + 0x198);
      }
      ppuVar13 = &local_170;
      if ((uint)local_168 == 0) {
        ppuVar13 = (undefined2 **)(param_1 + 0x1b8);
      }
      local_240 = (undefined2 *)CONCAT44(0x19,uVar18);
      iVar5 = 0;
      UVar6 = SafeArrayGetDim(pSVar14);
      uVar16 = (ulonglong)UVar6;
      if (UVar6 != 0) {
        piVar20 = (int *)((longlong)&local_240 + uVar16 * 4);
        do {
          UVar6 = (UINT)uVar16;
          local_248 = 0;
          piVar20 = piVar20 + -1;
          SafeArrayGetLBound(*(SAFEARRAY **)(param_1 + 0x198),UVar6,&local_248);
          local_244 = 0;
          SafeArrayGetUBound(*(SAFEARRAY **)(param_1 + 0x198),UVar6,(LONG *)&local_244);
          iVar5 = (iVar5 * ((local_244 - local_248) + 1) - local_248) + *piVar20;
          uVar16 = (ulonglong)(UVar6 - 1);
        } while (UVar6 - 1 != 0);
      }
      uVar2 = *(uint *)(ppuVar13 + 1);
      pOVar19 = (BSTR)0x0;
      puVar1 = (undefined8 *)
               (*(longlong *)(*(longlong *)(param_1 + 0x198) + 0x10) + (longlong)iVar5 * 8);
      if (uVar2 == 0) {
LAB_18003d1da:
        if ((BSTR)*puVar1 != pOVar19) {
          SysFreeString((BSTR)*puVar1);
          *puVar1 = pOVar19;
        }
      }
      else {
        UVar6 = SysStringLen((BSTR)*puVar1);
        if (UVar6 < uVar2) {
          pOVar19 = FUN_180007420(ppuVar13,(BSTR)0x0);
          goto LAB_18003d1da;
        }
        FUN_180007420(ppuVar13,(BSTR)*puVar1);
      }
      pOVar19 = (BSTR)0x0;
      if (local_22c == 1) {
        iVar5 = 0;
        local_240 = (undefined2 *)CONCAT44(1,uVar18);
        UVar6 = SafeArrayGetDim(*(SAFEARRAY **)(param_1 + 0x198));
        uVar16 = (ulonglong)UVar6;
        if (UVar6 != 0) {
          piVar20 = (int *)((longlong)&local_240 + uVar16 * 4);
          do {
            UVar6 = (UINT)uVar16;
            local_248 = 0;
            piVar20 = piVar20 + -1;
            SafeArrayGetLBound(*(SAFEARRAY **)(param_1 + 0x198),UVar6,&local_248);
            local_244 = 0;
            SafeArrayGetUBound(*(SAFEARRAY **)(param_1 + 0x198),UVar6,(LONG *)&local_244);
            iVar5 = (iVar5 * ((local_244 - local_248) + 1) - local_248) + *piVar20;
            uVar16 = (ulonglong)(UVar6 - 1);
          } while (UVar6 - 1 != 0);
        }
        uVar2 = (uint)local_1e0;
        puVar1 = (undefined8 *)
                 (*(longlong *)(*(longlong *)(param_1 + 0x198) + 0x10) + (longlong)iVar5 * 8);
        pOVar8 = pOVar19;
        if ((uint)local_1e0 == 0) {
LAB_18003d2c6:
          if ((BSTR)*puVar1 != pOVar8) {
            SysFreeString((BSTR)*puVar1);
            *puVar1 = pOVar8;
          }
        }
        else {
          UVar6 = SysStringLen((BSTR)*puVar1);
          if (UVar6 < uVar2) {
            pOVar8 = FUN_180007420(&local_1e8,(BSTR)0x0);
            goto LAB_18003d2c6;
          }
          FUN_180007420(&local_1e8,(BSTR)*puVar1);
        }
        iVar5 = 0;
        local_240 = (undefined2 *)CONCAT44(0x18,uVar18);
        UVar6 = SafeArrayGetDim(*(SAFEARRAY **)(param_1 + 0x198));
        uVar16 = (ulonglong)UVar6;
        if (UVar6 != 0) {
          piVar20 = (int *)((longlong)&local_240 + uVar16 * 4);
          do {
            UVar6 = (UINT)uVar16;
            local_248 = 0;
            piVar20 = piVar20 + -1;
            SafeArrayGetLBound(*(SAFEARRAY **)(param_1 + 0x198),UVar6,&local_248);
            local_244 = 0;
            SafeArrayGetUBound(*(SAFEARRAY **)(param_1 + 0x198),UVar6,(LONG *)&local_244);
            iVar5 = (iVar5 * ((local_244 - local_248) + 1) - local_248) + *piVar20;
            uVar16 = (ulonglong)(UVar6 - 1);
          } while (UVar6 - 1 != 0);
        }
        uVar18 = (uint)local_1c8;
        puVar1 = (undefined8 *)
                 (*(longlong *)(*(longlong *)(param_1 + 0x198) + 0x10) + (longlong)iVar5 * 8);
        if ((uint)local_1c8 != 0) {
          UVar6 = SysStringLen((BSTR)*puVar1);
          if (uVar18 <= UVar6) {
            FUN_180007420(&local_1d0,(BSTR)*puVar1);
            goto LAB_18003d3b7;
          }
          pOVar19 = FUN_180007420(&local_1d0,(BSTR)0x0);
        }
        if ((BSTR)*puVar1 != pOVar19) {
          SysFreeString((BSTR)*puVar1);
          *puVar1 = pOVar19;
        }
      }
LAB_18003d3b7:
      if ((param_4 & 1) != 0) {
        local_240 = (undefined2 *)((ulonglong)local_240 & 0xffffffffffffff00);
        local_238 = 0;
        local_128[0] = 0;
        local_120 = 0;
        local_118[0] = 0;
        local_110 = 0xffffffffffffffff;
        FUN_1800401a0(param_1,param_2,2,1,(ulonglong *)local_118,(ulonglong *)local_128,&local_240);
      }
      iVar5 = *(int *)(param_1 + 0x1a4) + 1;
      *(int *)(param_1 + 0x1a4) = iVar5;
      if (iVar5 == *(int *)(param_1 + 0x1a0)) {
        FUN_180041a40(param_1);
      }
      goto LAB_18003dad3;
    }
  }
LAB_18003d9e1:
  if ((param_4 & 1) != 0) {
    local_238 = (longlong)cVar4;
    local_118[0] = 0;
    uVar17 = 4;
    if (cVar4 != '\0') {
      uVar17 = 2;
    }
    local_110 = 0;
    local_128[0] = 0;
    local_120 = 0;
    local_240 = (undefined2 *)((ulonglong)local_240 & 0xffffffffffffff00);
    FUN_1800401a0(param_1,param_2,uVar17,1,&local_240,(ulonglong *)local_128,(ulonglong *)local_118)
    ;
  }
  if (pOVar8 != (BSTR)0x0) {
    VariantClear((VARIANTARG *)(pOVar8 + 0x28));
    if (((*(SAFEARRAY **)(pOVar8 + 0x24) != (SAFEARRAY *)0x0) &&
        (HVar7 = SafeArrayUnlock(*(SAFEARRAY **)(pOVar8 + 0x24)), -1 < HVar7)) &&
       (HVar7 = SafeArrayDestroy(*(SAFEARRAY **)(pOVar8 + 0x24)), -1 < HVar7)) {
      pOVar8[0x24] = L'\0';
      pOVar8[0x25] = L'\0';
      pOVar8[0x26] = L'\0';
      pOVar8[0x27] = L'\0';
    }
    SysFreeString(*(BSTR *)(pOVar8 + 0x20));
    SysFreeString(*(BSTR *)(pOVar8 + 0x1c));
    SysFreeString(*(BSTR *)(pOVar8 + 0x18));
    SysFreeString(*(BSTR *)(pOVar8 + 0x14));
    SysFreeString(*(BSTR *)(pOVar8 + 0x10));
    SysFreeString(*(BSTR *)(pOVar8 + 0xc));
    SysFreeString(*(BSTR *)(pOVar8 + 8));
    SysFreeString(*(BSTR *)(pOVar8 + 4));
    free(pOVar8);
  }
LAB_18003dad3:
  if (local_108 != &DAT_1800847c4) {
    free(local_108 + -2);
  }
  if (local_140 != &DAT_1800847c4) {
    free(local_140);
  }
  if (local_1b8 != &DAT_1800847c4) {
    free(local_1b8);
  }
  if (local_1a0 != &DAT_1800847c4) {
    free(local_1a0);
  }
  if (local_158 != &DAT_1800847c4) {
    free(local_158);
  }
  if (local_218 != &DAT_1800847c4) {
    free(local_218);
  }
  if (local_188 != &DAT_1800847c4) {
    free(local_188);
  }
  if (local_1e8 != &DAT_1800847c4) {
    free(local_1e8);
  }
  if (local_1d0 != &DAT_1800847c4) {
    free(local_1d0);
  }
  if (local_200 != &DAT_1800847c4) {
    free(local_200);
  }
  if (local_170 != &DAT_1800847c4) {
    free(local_170);
  }
  return;
}


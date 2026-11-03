// rea decompile_all
// name: FUN_180024850
// address: 0x180024850
// body: available
// range: 0x180024850-0x180025096 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8
FUN_180024850(longlong param_1,undefined8 *param_2,undefined4 *param_3,longlong *param_4,
             VARIANTARG *param_5)

{
  undefined4 *puVar1;
  uint uVar2;
  UINT UVar3;
  uint uVar4;
  BSTR pOVar5;
  BSTR extraout_RAX;
  undefined8 *puVar6;
  undefined8 *puVar7;
  longlong lVar8;
  undefined2 *puVar9;
  ulonglong uVar10;
  BSTR pOVar11;
  longlong lVar12;
  undefined2 *puVar13;
  undefined2 *puVar14;
  uint local_res8 [2];
  LONG local_res10 [2];
  undefined2 *local_68;
  ulonglong local_60;
  undefined2 local_58;
  undefined2 *local_50;
  undefined8 local_48;
  undefined2 local_40;
  
  pOVar11 = (BSTR)0x0;
  *param_3 = *(undefined4 *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xd4 + param_1);
  lVar12 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8);
  local_res8[0] = *(uint *)(lVar12 + 0x78 + param_1);
  pOVar5 = pOVar11;
  if (local_res8[0] == 0) {
LAB_1800248cb:
    if ((BSTR)*param_2 != pOVar5) {
      SysFreeString((BSTR)*param_2);
      *param_2 = pOVar5;
    }
  }
  else {
    UVar3 = SysStringLen((BSTR)*param_2);
    puVar6 = (undefined8 *)(param_1 + 0x70 + lVar12);
    if (UVar3 < local_res8[0]) {
      pOVar5 = FUN_180007420(puVar6,(BSTR)0x0);
      goto LAB_1800248cb;
    }
    FUN_180007420(puVar6,(BSTR)*param_2);
  }
  lVar12 = *(longlong *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xf0 + param_1);
  pOVar5 = pOVar11;
  puVar13 = local_68;
  puVar14 = local_50;
  if ((lVar12 != 0) && (*(uint *)(lVar12 + 0x20) != 0)) {
    local_68 = &DAT_1800847c4;
    local_60 = 0;
    local_58 = 0xff;
    FUN_180007870((longlong *)&local_68,*(LPCWSTR *)(lVar12 + 0x18),*(uint *)(lVar12 + 0x20),
                  *(byte *)(lVar12 + 0x28),0);
    uVar10 = local_60 & 0xffffffff;
    local_50 = &DAT_1800847c4;
    local_48 = 0;
    local_40 = 0xff;
    local_res8[0] = (int)local_60 * 2;
    puVar9 = (undefined2 *)(ulonglong)(local_res8[0] + 8);
    uVar4 = FUN_1800077f0(&local_50,local_res8[0] + 8);
    puVar14 = local_50;
    puVar13 = local_68;
    if (uVar4 != 0) {
      puVar1 = (undefined4 *)(local_50 + uVar10);
      *(undefined2 *)puVar1 = 0;
      puVar9 = local_68;
      memcpy(local_50,local_68,(ulonglong)local_res8[0]);
      *(undefined2 *)((longlong)puVar1 + 6) = 0;
      *puVar1 = 0x2f003a;
      *(undefined2 *)(puVar1 + 1) = 0x2f;
    }
    if (puVar14 != (undefined2 *)0x0) {
      pOVar5 = (BSTR)0xffffffffffffffff;
      do {
        pOVar5 = (BSTR)((longlong)pOVar5 + 1);
      } while (puVar14[(longlong)pOVar5] != 0);
    }
    FUN_180023770(param_2,puVar9,puVar14,(uint)pOVar5);
    pOVar5 = (BSTR)0x3;
  }
  if ((((ulonglong)pOVar5 & 2) != 0) &&
     (pOVar5 = (BSTR)(ulonglong)((uint)pOVar5 & 0xfffffffd), puVar14 != &DAT_1800847c4)) {
    free(puVar14 + -2);
  }
  if ((((ulonglong)pOVar5 & 1) != 0) && (puVar13 != &DAT_1800847c4)) {
    free(puVar13 + -2);
  }
  uVar4 = *(uint *)(param_1 + 0x18);
  if (uVar4 != 0) {
    UVar3 = SysStringLen((BSTR)param_2[7]);
    if (UVar3 < uVar4) {
      pOVar5 = FUN_180007420((undefined8 *)(param_1 + 0x10),(BSTR)0x0);
      if ((BSTR)param_2[7] != pOVar5) {
        SysFreeString((BSTR)param_2[7]);
        param_2[7] = pOVar5;
      }
    }
    else {
      FUN_180007420((undefined8 *)(param_1 + 0x10),(BSTR)param_2[7]);
    }
  }
  if (*(int *)(param_1 + 0x30) != 0) {
    local_res8[0] = 0;
    SafeArrayGetLBound((SAFEARRAY *)*param_4,1,(LONG *)local_res8);
    uVar4 = local_res8[0];
    if ((int)local_res8[0] < 4) {
      local_res10[0] = 0;
      SafeArrayGetUBound((SAFEARRAY *)*param_4,1,local_res10);
    }
    uVar2 = *(uint *)(param_1 + 0x30);
    puVar6 = (undefined8 *)(*(longlong *)(*param_4 + 0x10) + (longlong)(int)(3 - uVar4) * 8);
    pOVar5 = pOVar11;
    if (uVar2 != 0) {
      UVar3 = SysStringLen((BSTR)*puVar6);
      if (uVar2 <= UVar3) {
        FUN_180007420((undefined8 *)(param_1 + 0x28),(BSTR)*puVar6);
        goto LAB_180024ad9;
      }
      pOVar5 = FUN_180007420((undefined8 *)(param_1 + 0x28),(BSTR)0x0);
    }
    if ((BSTR)*puVar6 != pOVar5) {
      SysFreeString((BSTR)*puVar6);
      *puVar6 = pOVar5;
    }
  }
LAB_180024ad9:
  if (*(int *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0x90 + param_1) != 0) {
    local_res8[0] = 0;
    SafeArrayGetLBound((SAFEARRAY *)*param_4,1,(LONG *)local_res8);
    uVar4 = local_res8[0];
    if ((int)local_res8[0] < 0x15) {
      local_res10[0] = 0;
      SafeArrayGetUBound((SAFEARRAY *)*param_4,1,local_res10);
    }
    lVar12 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8);
    uVar2 = *(uint *)(lVar12 + 0x90 + param_1);
    puVar6 = (undefined8 *)(*(longlong *)(*param_4 + 0x10) + (longlong)(int)(0x14 - uVar4) * 8);
    pOVar5 = pOVar11;
    if (uVar2 != 0) {
      UVar3 = SysStringLen((BSTR)*puVar6);
      puVar7 = (undefined8 *)(param_1 + 0x88 + lVar12);
      if (uVar2 <= UVar3) {
        FUN_180007420(puVar7,(BSTR)*puVar6);
        goto LAB_180024b8a;
      }
      pOVar5 = FUN_180007420(puVar7,(BSTR)0x0);
    }
    if ((BSTR)*puVar6 != pOVar5) {
      SysFreeString((BSTR)*puVar6);
      *puVar6 = pOVar5;
    }
  }
LAB_180024b8a:
  if (*(int *)(param_1 + 0x80) != 0) {
    local_res8[0] = 0;
    SafeArrayGetLBound((SAFEARRAY *)*param_4,1,(LONG *)local_res8);
    uVar4 = local_res8[0];
    if ((int)local_res8[0] < 0x17) {
      local_res10[0] = 0;
      SafeArrayGetUBound((SAFEARRAY *)*param_4,1,local_res10);
    }
    VarBstrFromUI4(*(ULONG *)(param_1 + 0x80),0x7f,0,
                   (BSTR *)(*(longlong *)(*param_4 + 0x10) + (longlong)(int)(0x16 - uVar4) * 8));
  }
  lVar12 = *(longlong *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xd8 + param_1);
  if (lVar12 != 0) {
    lVar8 = (longlong)*(int *)(*(longlong *)(lVar12 + 0x18) + 8);
    if ((*(int *)(lVar8 + 0x88 + lVar12) != 0) && (*(char *)(lVar12 + 0x31) == '\0')) {
      lVar8 = lVar8 + lVar12;
      local_res8[0] = 0;
      SafeArrayGetLBound((SAFEARRAY *)*param_4,1,(LONG *)local_res8);
      uVar4 = local_res8[0];
      if ((int)local_res8[0] < 8) {
        local_res10[0] = 0;
        SafeArrayGetUBound((SAFEARRAY *)*param_4,1,local_res10);
      }
      uVar2 = *(uint *)(lVar8 + 0x88);
      puVar6 = (undefined8 *)(*(longlong *)(*param_4 + 0x10) + (longlong)(int)(7 - uVar4) * 8);
      pOVar5 = pOVar11;
      if (uVar2 != 0) {
        UVar3 = SysStringLen((BSTR)*puVar6);
        puVar7 = (undefined8 *)(lVar8 + 0x80);
        if (uVar2 <= UVar3) {
          FUN_180007420(puVar7,(BSTR)*puVar6);
          goto LAB_180024cb9;
        }
        pOVar5 = FUN_180007420(puVar7,(BSTR)0x0);
      }
      if ((BSTR)*puVar6 != pOVar5) {
        SysFreeString((BSTR)*puVar6);
        *puVar6 = pOVar5;
      }
    }
LAB_180024cb9:
    lVar8 = *(longlong *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xd8 + param_1);
    lVar12 = (longlong)*(int *)(*(longlong *)(lVar8 + 0x18) + 8);
    if (*(int *)(lVar12 + 0xd0 + lVar8) != 0) {
      lVar12 = lVar12 + lVar8;
      local_res8[0] = 0;
      SafeArrayGetLBound((SAFEARRAY *)*param_4,1,(LONG *)local_res8);
      uVar4 = local_res8[0];
      if ((int)local_res8[0] < 3) {
        local_res10[0] = 0;
        SafeArrayGetUBound((SAFEARRAY *)*param_4,1,local_res10);
      }
      uVar2 = *(uint *)(lVar12 + 0xd0);
      puVar6 = (undefined8 *)(*(longlong *)(*param_4 + 0x10) + (longlong)(int)(2 - uVar4) * 8);
      pOVar5 = pOVar11;
      if (uVar2 != 0) {
        UVar3 = SysStringLen((BSTR)*puVar6);
        puVar7 = (undefined8 *)(lVar12 + 200);
        if (uVar2 <= UVar3) {
          FUN_180007ff0(puVar7,(BSTR)*puVar6);
          goto LAB_180024d72;
        }
        pOVar5 = FUN_180007ff0(puVar7,(BSTR)0x0);
      }
      if ((BSTR)*puVar6 != pOVar5) {
        SysFreeString((BSTR)*puVar6);
        *puVar6 = pOVar5;
      }
    }
LAB_180024d72:
    lVar12 = *(longlong *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xd8 + param_1);
    if (*(int *)((longlong)*(int *)(*(longlong *)(lVar12 + 0x18) + 0xc) + 0x60 + lVar12) != 0) {
      local_res8[0] = 0;
      SafeArrayGetLBound((SAFEARRAY *)*param_4,1,(LONG *)local_res8);
      uVar4 = local_res8[0];
      if ((int)local_res8[0] < 10) {
        local_res10[0] = 0;
        SafeArrayGetUBound((SAFEARRAY *)*param_4,1,local_res10);
      }
      lVar12 = *(int *)(*(longlong *)(lVar12 + 0x18) + 0xc) + lVar12;
      uVar2 = *(uint *)(lVar12 + 0x60);
      puVar6 = (undefined8 *)(*(longlong *)(*param_4 + 0x10) + (longlong)(int)(9 - uVar4) * 8);
      pOVar5 = pOVar11;
      if (uVar2 != 0) {
        UVar3 = SysStringLen((BSTR)*puVar6);
        puVar7 = (undefined8 *)(lVar12 + 0x58);
        if (uVar2 <= UVar3) {
          FUN_180007420(puVar7,(BSTR)*puVar6);
          goto LAB_180024e2c;
        }
        pOVar5 = FUN_180007420(puVar7,(BSTR)0x0);
      }
      if ((BSTR)*puVar6 != pOVar5) {
        SysFreeString((BSTR)*puVar6);
        *puVar6 = pOVar5;
      }
    }
LAB_180024e2c:
    lVar8 = *(longlong *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xd8 + param_1);
    lVar12 = (longlong)*(int *)(*(longlong *)(lVar8 + 0x18) + 0xc);
    if (*(int *)(lVar12 + 0x78 + lVar8) != 0) {
      lVar12 = lVar12 + lVar8;
      local_res8[0] = 0;
      SafeArrayGetLBound((SAFEARRAY *)*param_4,1,(LONG *)local_res8);
      uVar4 = local_res8[0];
      if ((int)local_res8[0] < 0xb) {
        local_res10[0] = 0;
        SafeArrayGetUBound((SAFEARRAY *)*param_4,1,local_res10);
      }
      uVar2 = *(uint *)(lVar12 + 0x78);
      puVar6 = (undefined8 *)(*(longlong *)(*param_4 + 0x10) + (longlong)(int)(10 - uVar4) * 8);
      pOVar5 = pOVar11;
      if (uVar2 != 0) {
        UVar3 = SysStringLen((BSTR)*puVar6);
        puVar7 = (undefined8 *)(lVar12 + 0x70);
        if (uVar2 <= UVar3) {
          FUN_180007420(puVar7,(BSTR)*puVar6);
          goto LAB_180024edc;
        }
        pOVar5 = FUN_180007420(puVar7,(BSTR)0x0);
      }
      if ((BSTR)*puVar6 != pOVar5) {
        SysFreeString((BSTR)*puVar6);
        *puVar6 = pOVar5;
      }
    }
LAB_180024edc:
    lVar12 = *(longlong *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xd8 + param_1);
    if (*(int *)((longlong)*(int *)(*(longlong *)(lVar12 + 0x18) + 0xc) + 0x90 + lVar12) != 0) {
      local_res8[0] = 0;
      SafeArrayGetLBound((SAFEARRAY *)*param_4,1,(LONG *)local_res8);
      uVar4 = local_res8[0];
      if ((int)local_res8[0] < 0xc) {
        local_res10[0] = 0;
        SafeArrayGetUBound((SAFEARRAY *)*param_4,1,local_res10);
      }
      lVar12 = *(int *)(*(longlong *)(lVar12 + 0x18) + 0xc) + lVar12;
      uVar2 = *(uint *)(lVar12 + 0x90);
      puVar6 = (undefined8 *)(*(longlong *)(*param_4 + 0x10) + (longlong)(int)(0xb - uVar4) * 8);
      pOVar5 = pOVar11;
      if (uVar2 != 0) {
        UVar3 = SysStringLen((BSTR)*puVar6);
        puVar7 = (undefined8 *)(lVar12 + 0x88);
        if (uVar2 <= UVar3) {
          FUN_180007420(puVar7,(BSTR)*puVar6);
          goto LAB_180024f9f;
        }
        pOVar5 = FUN_180007420(puVar7,(BSTR)0x0);
      }
      if ((BSTR)*puVar6 != pOVar5) {
        SysFreeString((BSTR)*puVar6);
        *puVar6 = pOVar5;
      }
    }
  }
LAB_180024f9f:
  lVar12 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8);
  if (*(int *)(lVar12 + 0xa8 + param_1) != 0) {
    FUN_180003c70(param_5,*(char **)(lVar12 + 0xa0 + param_1));
  }
  lVar12 = FUN_1800015f8(*(longlong **)
                          ((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xf0 + param_1),0,
                         0x180083128,0x180083150,0);
  pOVar5 = (BSTR)0x0;
  if (lVar12 != 0) {
    local_res8[0] = 0;
    SafeArrayGetLBound((SAFEARRAY *)*param_4,1,(LONG *)local_res8);
    uVar4 = local_res8[0];
    if ((int)local_res8[0] < 5) {
      local_res10[0] = 0;
      SafeArrayGetUBound((SAFEARRAY *)*param_4,1,local_res10);
    }
    pOVar5 = (BSTR)*param_4;
    uVar2 = *(uint *)(lVar12 + 0x38);
    puVar6 = (undefined8 *)(*(longlong *)(pOVar5 + 8) + (longlong)(int)(4 - uVar4) * 8);
    if (uVar2 != 0) {
      UVar3 = SysStringLen((BSTR)*puVar6);
      if (uVar2 <= UVar3) {
        pOVar5 = FUN_180007420((undefined8 *)(lVar12 + 0x30),(BSTR)*puVar6);
        goto LAB_18002507d;
      }
      pOVar5 = FUN_180007420((undefined8 *)(lVar12 + 0x30),(BSTR)0x0);
      pOVar11 = pOVar5;
    }
    if ((BSTR)*puVar6 != pOVar11) {
      SysFreeString((BSTR)*puVar6);
      *puVar6 = pOVar11;
      pOVar5 = extraout_RAX;
    }
  }
LAB_18002507d:
  return CONCAT71((int7)((ulonglong)pOVar5 >> 8),1);
}


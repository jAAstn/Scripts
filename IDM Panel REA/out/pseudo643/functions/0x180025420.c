// rea decompile_all
// name: FUN_180025420
// address: 0x180025420
// body: available
// range: 0x180025420-0x180025c2e inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8
FUN_180025420(longlong param_1,undefined8 *param_2,undefined4 *param_3,longlong *param_4,
             VARIANTARG *param_5)

{
  undefined4 *puVar1;
  uint uVar2;
  UINT UVar3;
  BSTR pOVar4;
  BSTR extraout_RAX;
  undefined8 *puVar5;
  undefined8 *puVar6;
  longlong lVar7;
  uint uVar8;
  BSTR pOVar10;
  longlong lVar11;
  uint local_res8 [2];
  LONG local_res10 [2];
  undefined8 *local_58;
  undefined8 local_50;
  undefined2 local_48;
  ulonglong uVar9;
  
  pOVar10 = (BSTR)0x0;
  *param_3 = *(undefined4 *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xd4 + param_1);
  lVar11 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8);
  local_res8[0] = *(uint *)(lVar11 + 0x78 + param_1);
  pOVar4 = pOVar10;
  if (local_res8[0] == 0) {
LAB_18002549b:
    if ((BSTR)*param_2 != pOVar4) {
      SysFreeString((BSTR)*param_2);
      *param_2 = pOVar4;
    }
  }
  else {
    UVar3 = SysStringLen((BSTR)*param_2);
    puVar5 = (undefined8 *)(param_1 + 0x70 + lVar11);
    if (UVar3 < local_res8[0]) {
      pOVar4 = FUN_180007650(puVar5,(BSTR)0x0);
      goto LAB_18002549b;
    }
    FUN_180007650(puVar5,(BSTR)*param_2);
  }
  lVar11 = *(longlong *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xf0 + param_1);
  pOVar4 = pOVar10;
  puVar5 = local_58;
  if ((lVar11 != 0) && (*(uint *)(lVar11 + 0x20) != 0)) {
    local_58 = &DAT_180089844;
    local_50 = 0;
    local_48 = 0xff;
    FUN_180007aa0((longlong *)&local_58,*(LPCWSTR *)(lVar11 + 0x18),*(uint *)(lVar11 + 0x20),
                  *(byte *)(lVar11 + 0x28),0);
    uVar8 = (uint)local_50 * 2 + 8;
    uVar9 = (ulonglong)uVar8;
    if (local_50._4_4_ < uVar8) {
      uVar8 = FUN_180007a20(&local_58,uVar8);
      if (uVar8 != 0) {
        goto LAB_18002551c;
      }
    }
    else {
LAB_18002551c:
      puVar1 = (undefined4 *)((longlong)local_58 + (ulonglong)(uint)local_50 * 2);
      *(undefined2 *)((longlong)puVar1 + 6) = 0;
      *puVar1 = 0x2f003a;
      *(undefined2 *)(puVar1 + 1) = 0x2f;
    }
    puVar5 = local_58;
    if (local_58 != (undefined8 *)0x0) {
      pOVar4 = (BSTR)0xffffffffffffffff;
      do {
        pOVar4 = (BSTR)((longlong)pOVar4 + 1);
      } while (*(short *)((longlong)local_58 + (longlong)pOVar4 * 2) != 0);
    }
    FUN_180024360(param_2,uVar9,local_58,(uint)pOVar4);
    pOVar4 = (BSTR)0x1;
  }
  if ((pOVar4 != (BSTR)0x0) && (puVar5 != &DAT_180089844)) {
    free((void *)((longlong)puVar5 + -4));
  }
  uVar8 = *(uint *)(param_1 + 0x18);
  if (uVar8 != 0) {
    UVar3 = SysStringLen((BSTR)param_2[7]);
    if (UVar3 < uVar8) {
      pOVar4 = FUN_180007650((undefined8 *)(param_1 + 0x10),(BSTR)0x0);
      if ((BSTR)param_2[7] != pOVar4) {
        SysFreeString((BSTR)param_2[7]);
        param_2[7] = pOVar4;
      }
    }
    else {
      FUN_180007650((undefined8 *)(param_1 + 0x10),(BSTR)param_2[7]);
    }
  }
  if (*(int *)(param_1 + 0x30) != 0) {
    local_res8[0] = 0;
    SafeArrayGetLBound((SAFEARRAY *)*param_4,1,(LONG *)local_res8);
    uVar8 = local_res8[0];
    if ((int)local_res8[0] < 4) {
      local_res10[0] = 0;
      SafeArrayGetUBound((SAFEARRAY *)*param_4,1,local_res10);
    }
    uVar2 = *(uint *)(param_1 + 0x30);
    puVar5 = (undefined8 *)(*(longlong *)(*param_4 + 0x10) + (longlong)(int)(3 - uVar8) * 8);
    pOVar4 = pOVar10;
    if (uVar2 != 0) {
      UVar3 = SysStringLen((BSTR)*puVar5);
      if (uVar2 <= UVar3) {
        FUN_180007650((undefined8 *)(param_1 + 0x28),(BSTR)*puVar5);
        goto LAB_180025663;
      }
      pOVar4 = FUN_180007650((undefined8 *)(param_1 + 0x28),(BSTR)0x0);
    }
    if ((BSTR)*puVar5 != pOVar4) {
      SysFreeString((BSTR)*puVar5);
      *puVar5 = pOVar4;
    }
  }
LAB_180025663:
  if (*(int *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0x90 + param_1) != 0) {
    local_res8[0] = 0;
    SafeArrayGetLBound((SAFEARRAY *)*param_4,1,(LONG *)local_res8);
    uVar8 = local_res8[0];
    if ((int)local_res8[0] < 0x15) {
      local_res10[0] = 0;
      SafeArrayGetUBound((SAFEARRAY *)*param_4,1,local_res10);
    }
    lVar11 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8);
    uVar2 = *(uint *)(lVar11 + 0x90 + param_1);
    puVar5 = (undefined8 *)(*(longlong *)(*param_4 + 0x10) + (longlong)(int)(0x14 - uVar8) * 8);
    pOVar4 = pOVar10;
    if (uVar2 != 0) {
      UVar3 = SysStringLen((BSTR)*puVar5);
      puVar6 = (undefined8 *)(param_1 + 0x88 + lVar11);
      if (uVar2 <= UVar3) {
        FUN_180007650(puVar6,(BSTR)*puVar5);
        goto LAB_180025717;
      }
      pOVar4 = FUN_180007650(puVar6,(BSTR)0x0);
    }
    if ((BSTR)*puVar5 != pOVar4) {
      SysFreeString((BSTR)*puVar5);
      *puVar5 = pOVar4;
    }
  }
LAB_180025717:
  if (*(int *)(param_1 + 0x80) != 0) {
    local_res8[0] = 0;
    SafeArrayGetLBound((SAFEARRAY *)*param_4,1,(LONG *)local_res8);
    uVar8 = local_res8[0];
    if ((int)local_res8[0] < 0x17) {
      local_res10[0] = 0;
      SafeArrayGetUBound((SAFEARRAY *)*param_4,1,local_res10);
    }
    VarBstrFromUI4(*(ULONG *)(param_1 + 0x80),0x7f,0,
                   (BSTR *)(*(longlong *)(*param_4 + 0x10) + (longlong)(int)(0x16 - uVar8) * 8));
  }
  lVar11 = *(longlong *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xd8 + param_1);
  if (lVar11 != 0) {
    lVar7 = (longlong)*(int *)(*(longlong *)(lVar11 + 0x18) + 8);
    if ((*(int *)(lVar7 + 0x88 + lVar11) != 0) && (*(char *)(lVar11 + 0x31) == '\0')) {
      lVar7 = lVar7 + lVar11;
      local_res8[0] = 0;
      SafeArrayGetLBound((SAFEARRAY *)*param_4,1,(LONG *)local_res8);
      uVar8 = local_res8[0];
      if ((int)local_res8[0] < 8) {
        local_res10[0] = 0;
        SafeArrayGetUBound((SAFEARRAY *)*param_4,1,local_res10);
      }
      uVar2 = *(uint *)(lVar7 + 0x88);
      puVar5 = (undefined8 *)(*(longlong *)(*param_4 + 0x10) + (longlong)(int)(7 - uVar8) * 8);
      pOVar4 = pOVar10;
      if (uVar2 != 0) {
        UVar3 = SysStringLen((BSTR)*puVar5);
        puVar6 = (undefined8 *)(lVar7 + 0x80);
        if (uVar2 <= UVar3) {
          FUN_180007650(puVar6,(BSTR)*puVar5);
          goto LAB_18002584b;
        }
        pOVar4 = FUN_180007650(puVar6,(BSTR)0x0);
      }
      if ((BSTR)*puVar5 != pOVar4) {
        SysFreeString((BSTR)*puVar5);
        *puVar5 = pOVar4;
      }
    }
LAB_18002584b:
    lVar7 = *(longlong *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xd8 + param_1);
    lVar11 = (longlong)*(int *)(*(longlong *)(lVar7 + 0x18) + 8);
    if (*(int *)(lVar11 + 0xd0 + lVar7) != 0) {
      lVar11 = lVar11 + lVar7;
      local_res8[0] = 0;
      SafeArrayGetLBound((SAFEARRAY *)*param_4,1,(LONG *)local_res8);
      uVar8 = local_res8[0];
      if ((int)local_res8[0] < 3) {
        local_res10[0] = 0;
        SafeArrayGetUBound((SAFEARRAY *)*param_4,1,local_res10);
      }
      uVar2 = *(uint *)(lVar11 + 0xd0);
      puVar5 = (undefined8 *)(*(longlong *)(*param_4 + 0x10) + (longlong)(int)(2 - uVar8) * 8);
      pOVar4 = pOVar10;
      if (uVar2 != 0) {
        UVar3 = SysStringLen((BSTR)*puVar5);
        puVar6 = (undefined8 *)(lVar11 + 200);
        if (uVar2 <= UVar3) {
          FUN_180008230(puVar6,(BSTR)*puVar5);
          goto LAB_180025907;
        }
        pOVar4 = FUN_180008230(puVar6,(BSTR)0x0);
      }
      if ((BSTR)*puVar5 != pOVar4) {
        SysFreeString((BSTR)*puVar5);
        *puVar5 = pOVar4;
      }
    }
LAB_180025907:
    lVar11 = *(longlong *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xd8 + param_1);
    if (*(int *)((longlong)*(int *)(*(longlong *)(lVar11 + 0x18) + 0xc) + 0x60 + lVar11) != 0) {
      local_res8[0] = 0;
      SafeArrayGetLBound((SAFEARRAY *)*param_4,1,(LONG *)local_res8);
      uVar8 = local_res8[0];
      if ((int)local_res8[0] < 10) {
        local_res10[0] = 0;
        SafeArrayGetUBound((SAFEARRAY *)*param_4,1,local_res10);
      }
      lVar11 = *(int *)(*(longlong *)(lVar11 + 0x18) + 0xc) + lVar11;
      uVar2 = *(uint *)(lVar11 + 0x60);
      puVar5 = (undefined8 *)(*(longlong *)(*param_4 + 0x10) + (longlong)(int)(9 - uVar8) * 8);
      pOVar4 = pOVar10;
      if (uVar2 != 0) {
        UVar3 = SysStringLen((BSTR)*puVar5);
        puVar6 = (undefined8 *)(lVar11 + 0x58);
        if (uVar2 <= UVar3) {
          FUN_180007650(puVar6,(BSTR)*puVar5);
          goto LAB_1800259c2;
        }
        pOVar4 = FUN_180007650(puVar6,(BSTR)0x0);
      }
      if ((BSTR)*puVar5 != pOVar4) {
        SysFreeString((BSTR)*puVar5);
        *puVar5 = pOVar4;
      }
    }
LAB_1800259c2:
    lVar7 = *(longlong *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xd8 + param_1);
    lVar11 = (longlong)*(int *)(*(longlong *)(lVar7 + 0x18) + 0xc);
    if (*(int *)(lVar11 + 0x78 + lVar7) != 0) {
      lVar11 = lVar11 + lVar7;
      local_res8[0] = 0;
      SafeArrayGetLBound((SAFEARRAY *)*param_4,1,(LONG *)local_res8);
      uVar8 = local_res8[0];
      if ((int)local_res8[0] < 0xb) {
        local_res10[0] = 0;
        SafeArrayGetUBound((SAFEARRAY *)*param_4,1,local_res10);
      }
      uVar2 = *(uint *)(lVar11 + 0x78);
      puVar5 = (undefined8 *)(*(longlong *)(*param_4 + 0x10) + (longlong)(int)(10 - uVar8) * 8);
      pOVar4 = pOVar10;
      if (uVar2 != 0) {
        UVar3 = SysStringLen((BSTR)*puVar5);
        puVar6 = (undefined8 *)(lVar11 + 0x70);
        if (uVar2 <= UVar3) {
          FUN_180007650(puVar6,(BSTR)*puVar5);
          goto LAB_180025a75;
        }
        pOVar4 = FUN_180007650(puVar6,(BSTR)0x0);
      }
      if ((BSTR)*puVar5 != pOVar4) {
        SysFreeString((BSTR)*puVar5);
        *puVar5 = pOVar4;
      }
    }
LAB_180025a75:
    lVar11 = *(longlong *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xd8 + param_1);
    if (*(int *)((longlong)*(int *)(*(longlong *)(lVar11 + 0x18) + 0xc) + 0x90 + lVar11) != 0) {
      local_res8[0] = 0;
      SafeArrayGetLBound((SAFEARRAY *)*param_4,1,(LONG *)local_res8);
      uVar8 = local_res8[0];
      if ((int)local_res8[0] < 0xc) {
        local_res10[0] = 0;
        SafeArrayGetUBound((SAFEARRAY *)*param_4,1,local_res10);
      }
      lVar11 = *(int *)(*(longlong *)(lVar11 + 0x18) + 0xc) + lVar11;
      uVar2 = *(uint *)(lVar11 + 0x90);
      puVar5 = (undefined8 *)(*(longlong *)(*param_4 + 0x10) + (longlong)(int)(0xb - uVar8) * 8);
      pOVar4 = pOVar10;
      if (uVar2 != 0) {
        UVar3 = SysStringLen((BSTR)*puVar5);
        puVar6 = (undefined8 *)(lVar11 + 0x88);
        if (uVar2 <= UVar3) {
          FUN_180007650(puVar6,(BSTR)*puVar5);
          goto LAB_180025b39;
        }
        pOVar4 = FUN_180007650(puVar6,(BSTR)0x0);
      }
      if ((BSTR)*puVar5 != pOVar4) {
        SysFreeString((BSTR)*puVar5);
        *puVar5 = pOVar4;
      }
    }
  }
LAB_180025b39:
  lVar11 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8);
  if (*(int *)(lVar11 + 0xa8 + param_1) != 0) {
    FUN_180003ee0(param_5,*(char **)(lVar11 + 0xa0 + param_1));
  }
  lVar11 = FUN_1800015f8(*(longlong **)
                          ((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xf0 + param_1),0,
                         0x180088128,0x180088150,0);
  pOVar4 = (BSTR)0x0;
  if (lVar11 != 0) {
    local_res8[0] = 0;
    SafeArrayGetLBound((SAFEARRAY *)*param_4,1,(LONG *)local_res8);
    uVar8 = local_res8[0];
    if ((int)local_res8[0] < 5) {
      local_res10[0] = 0;
      SafeArrayGetUBound((SAFEARRAY *)*param_4,1,local_res10);
    }
    pOVar4 = (BSTR)*param_4;
    uVar2 = *(uint *)(lVar11 + 0x38);
    puVar5 = (undefined8 *)(*(longlong *)(pOVar4 + 8) + (longlong)(int)(4 - uVar8) * 8);
    if (uVar2 != 0) {
      UVar3 = SysStringLen((BSTR)*puVar5);
      if (uVar2 <= UVar3) {
        pOVar4 = FUN_180007650((undefined8 *)(lVar11 + 0x30),(BSTR)*puVar5);
        goto LAB_180025c15;
      }
      pOVar4 = FUN_180007650((undefined8 *)(lVar11 + 0x30),(BSTR)0x0);
      pOVar10 = pOVar4;
    }
    if ((BSTR)*puVar5 != pOVar10) {
      SysFreeString((BSTR)*puVar5);
      *puVar5 = pOVar10;
      pOVar4 = extraout_RAX;
    }
  }
LAB_180025c15:
  return CONCAT71((int7)((ulonglong)pOVar4 >> 8),1);
}


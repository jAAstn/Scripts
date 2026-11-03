// rea decompile_all
// name: FUN_18002c420
// address: 0x18002c420
// body: available
// range: 0x18002c420-0x18002cf08 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_18002c420(longlong *param_1,longlong param_2,ulonglong param_3,longlong *param_4)

{
  int iVar1;
  uint uVar2;
  int iVar3;
  UINT UVar4;
  BSTR pOVar5;
  BSTR pOVar6;
  BSTR extraout_RAX;
  undefined8 *puVar7;
  undefined8 *puVar8;
  longlong *plVar9;
  longlong lVar10;
  LONG local_res8 [2];
  ulonglong local_res18 [2];
  
  pOVar5 = (BSTR)0x0;
  iVar1 = *(int *)(*param_1 + 0xc);
  uVar2 = *(uint *)((longlong)iVar1 + 0x18 + (longlong)param_1);
  local_res18[0] = param_3;
  if (uVar2 == 0) {
LAB_18002c484:
    if (*(BSTR *)(param_2 + 8) != pOVar5) {
      SysFreeString(*(BSTR *)(param_2 + 8));
      *(BSTR *)(param_2 + 8) = pOVar5;
    }
  }
  else {
    UVar4 = SysStringLen(*(BSTR *)(param_2 + 8));
    puVar7 = (undefined8 *)((longlong)param_1 + (longlong)iVar1 + 0x10);
    if (UVar4 < uVar2) {
      pOVar5 = FUN_180007420(puVar7,(BSTR)0x0);
      goto LAB_18002c484;
    }
    FUN_180007420(puVar7,*(BSTR *)(param_2 + 8));
  }
  local_res18[0] = local_res18[0] & 0xffffffff00000000;
  SafeArrayGetLBound((SAFEARRAY *)*param_4,1,(LONG *)local_res18);
  iVar1 = (int)local_res18[0];
  if ((int)local_res18[0] < 8) {
    local_res8[0] = 0;
    SafeArrayGetUBound((SAFEARRAY *)*param_4,1,local_res8);
  }
  if (*(longlong *)((longlong)((SAFEARRAY *)*param_4)->pvData + (longlong)(7 - iVar1) * 8) == 0) {
    local_res18[0] = local_res18[0] & 0xffffffff00000000;
    SafeArrayGetLBound((SAFEARRAY *)*param_4,1,(LONG *)local_res18);
    iVar1 = (int)local_res18[0];
    if ((int)local_res18[0] < 8) {
      local_res8[0] = 0;
      SafeArrayGetUBound((SAFEARRAY *)*param_4,1,local_res8);
    }
    pOVar5 = (BSTR)0x0;
    iVar3 = *(int *)(*param_1 + 0xc);
    uVar2 = *(uint *)((longlong)iVar3 + 0x18 + (longlong)param_1);
    puVar7 = (undefined8 *)(*(longlong *)(*param_4 + 0x10) + (longlong)(7 - iVar1) * 8);
    if (uVar2 != 0) {
      UVar4 = SysStringLen((BSTR)*puVar7);
      puVar8 = (undefined8 *)((longlong)param_1 + (longlong)iVar3 + 0x10);
      if (uVar2 <= UVar4) {
        FUN_180007420(puVar8,(BSTR)*puVar7);
        goto LAB_18002c58b;
      }
      pOVar5 = FUN_180007420(puVar8,(BSTR)0x0);
    }
    if ((BSTR)*puVar7 != pOVar5) {
      SysFreeString((BSTR)*puVar7);
      *puVar7 = pOVar5;
    }
  }
LAB_18002c58b:
  pOVar5 = (BSTR)0x0;
  iVar1 = *(int *)(*param_1 + 0xc);
  uVar2 = *(uint *)((longlong)iVar1 + 0x48 + (longlong)param_1);
  if (uVar2 == 0) {
LAB_18002c5ca:
    if (*(BSTR *)(param_2 + 0x10) != pOVar5) {
      SysFreeString(*(BSTR *)(param_2 + 0x10));
      *(BSTR *)(param_2 + 0x10) = pOVar5;
    }
  }
  else {
    UVar4 = SysStringLen(*(BSTR *)(param_2 + 0x10));
    puVar7 = (undefined8 *)((longlong)param_1 + (longlong)iVar1 + 0x40);
    if (UVar4 < uVar2) {
      pOVar5 = FUN_180007420(puVar7,(BSTR)0x0);
      goto LAB_18002c5ca;
    }
    FUN_180007420(puVar7,*(BSTR *)(param_2 + 0x10));
  }
  pOVar5 = (BSTR)0x0;
  iVar1 = *(int *)(*param_1 + 0xc);
  uVar2 = *(uint *)((longlong)iVar1 + 0x60 + (longlong)param_1);
  if (uVar2 == 0) {
LAB_18002c61c:
    if (*(BSTR *)(param_2 + 0x20) != pOVar5) {
      SysFreeString(*(BSTR *)(param_2 + 0x20));
      *(BSTR *)(param_2 + 0x20) = pOVar5;
    }
  }
  else {
    UVar4 = SysStringLen(*(BSTR *)(param_2 + 0x20));
    puVar7 = (undefined8 *)((longlong)param_1 + (longlong)iVar1 + 0x58);
    if (UVar4 < uVar2) {
      pOVar5 = FUN_180007420(puVar7,(BSTR)0x0);
      goto LAB_18002c61c;
    }
    FUN_180007420(puVar7,*(BSTR *)(param_2 + 0x20));
  }
  pOVar5 = (BSTR)0x0;
  iVar1 = *(int *)(*param_1 + 0xc);
  uVar2 = *(uint *)((longlong)iVar1 + 0x78 + (longlong)param_1);
  if (uVar2 == 0) {
LAB_18002c66e:
    if (*(BSTR *)(param_2 + 0x28) != pOVar5) {
      SysFreeString(*(BSTR *)(param_2 + 0x28));
      *(BSTR *)(param_2 + 0x28) = pOVar5;
    }
  }
  else {
    UVar4 = SysStringLen(*(BSTR *)(param_2 + 0x28));
    puVar7 = (undefined8 *)((longlong)param_1 + (longlong)iVar1 + 0x70);
    if (UVar4 < uVar2) {
      pOVar5 = FUN_180007420(puVar7,(BSTR)0x0);
      goto LAB_18002c66e;
    }
    FUN_180007420(puVar7,*(BSTR *)(param_2 + 0x28));
  }
  local_res18[0] = local_res18[0] & 0xffffffff00000000;
  iVar1 = *(int *)(*param_1 + 0xc);
  SafeArrayGetLBound((SAFEARRAY *)*param_4,1,(LONG *)local_res18);
  iVar3 = (int)local_res18[0];
  if ((int)local_res18[0] < 1) {
    local_res8[0] = 0;
    SafeArrayGetUBound((SAFEARRAY *)*param_4,1,local_res8);
  }
  uVar2 = *(uint *)((longlong)iVar1 + 0x90 + (longlong)param_1);
  pOVar5 = (BSTR)0x0;
  puVar7 = (undefined8 *)(*(longlong *)(*param_4 + 0x10) + (longlong)-iVar3 * 8);
  if (uVar2 == 0) {
LAB_18002c710:
    if ((BSTR)*puVar7 != pOVar5) {
      SysFreeString((BSTR)*puVar7);
      *puVar7 = pOVar5;
    }
  }
  else {
    UVar4 = SysStringLen((BSTR)*puVar7);
    puVar8 = (undefined8 *)((longlong)param_1 + (longlong)iVar1 + 0x88);
    if (UVar4 < uVar2) {
      pOVar5 = FUN_180007420(puVar8,(BSTR)0x0);
      goto LAB_18002c710;
    }
    FUN_180007420(puVar8,(BSTR)*puVar7);
  }
  pOVar5 = (BSTR)0x0;
  local_res18[0] = local_res18[0] & 0xffffffff00000000;
  SafeArrayGetLBound((SAFEARRAY *)*param_4,1,(LONG *)local_res18);
  iVar1 = (int)local_res18[0];
  if ((int)local_res18[0] < 5) {
    local_res8[0] = 0;
    SafeArrayGetUBound((SAFEARRAY *)*param_4,1,local_res8);
  }
  iVar3 = *(int *)(*param_1 + 0xc);
  uVar2 = *(uint *)((longlong)iVar3 + 0xa8 + (longlong)param_1);
  puVar7 = (undefined8 *)(*(longlong *)(*param_4 + 0x10) + (longlong)(4 - iVar1) * 8);
  if (uVar2 == 0) {
LAB_18002c7b0:
    if ((BSTR)*puVar7 != pOVar5) {
      SysFreeString((BSTR)*puVar7);
      *puVar7 = pOVar5;
    }
  }
  else {
    UVar4 = SysStringLen((BSTR)*puVar7);
    puVar8 = (undefined8 *)((longlong)param_1 + (longlong)iVar3 + 0xa0);
    if (UVar4 < uVar2) {
      pOVar5 = FUN_180007420(puVar8,(BSTR)0x0);
      goto LAB_18002c7b0;
    }
    FUN_180007420(puVar8,(BSTR)*puVar7);
  }
  pOVar5 = (BSTR)0x0;
  local_res18[0] = local_res18[0] & 0xffffffff00000000;
  SafeArrayGetLBound((SAFEARRAY *)*param_4,1,(LONG *)local_res18);
  iVar1 = (int)local_res18[0];
  if ((int)local_res18[0] < 6) {
    local_res8[0] = 0;
    SafeArrayGetUBound((SAFEARRAY *)*param_4,1,local_res8);
  }
  iVar3 = *(int *)(*param_1 + 0xc);
  uVar2 = *(uint *)((longlong)iVar3 + 0xc0 + (longlong)param_1);
  puVar7 = (undefined8 *)(*(longlong *)(*param_4 + 0x10) + (longlong)(5 - iVar1) * 8);
  if (uVar2 == 0) {
LAB_18002c850:
    if ((BSTR)*puVar7 != pOVar5) {
      SysFreeString((BSTR)*puVar7);
      *puVar7 = pOVar5;
    }
  }
  else {
    UVar4 = SysStringLen((BSTR)*puVar7);
    puVar8 = (undefined8 *)((longlong)param_1 + (longlong)iVar3 + 0xb8);
    if (UVar4 < uVar2) {
      pOVar5 = FUN_180007420(puVar8,(BSTR)0x0);
      goto LAB_18002c850;
    }
    FUN_180007420(puVar8,(BSTR)*puVar7);
  }
  pOVar5 = (BSTR)0x0;
  local_res18[0] = local_res18[0] & 0xffffffff00000000;
  SafeArrayGetLBound((SAFEARRAY *)*param_4,1,(LONG *)local_res18);
  iVar1 = (int)local_res18[0];
  if ((int)local_res18[0] < 7) {
    local_res8[0] = 0;
    SafeArrayGetUBound((SAFEARRAY *)*param_4,1,local_res8);
  }
  uVar2 = *(uint *)(param_1 + 9);
  puVar7 = (undefined8 *)(*(longlong *)(*param_4 + 0x10) + (longlong)(6 - iVar1) * 8);
  if (uVar2 == 0) {
LAB_18002c8df:
    if ((BSTR)*puVar7 != pOVar5) {
      SysFreeString((BSTR)*puVar7);
      *puVar7 = pOVar5;
    }
  }
  else {
    UVar4 = SysStringLen((BSTR)*puVar7);
    if (UVar4 < uVar2) {
      pOVar5 = FUN_180007420(param_1 + 8,(BSTR)0x0);
      goto LAB_18002c8df;
    }
    FUN_180007420(param_1 + 8,(BSTR)*puVar7);
  }
  pOVar5 = (BSTR)0x0;
  local_res18[0] = local_res18[0] & 0xffffffff00000000;
  SafeArrayGetLBound((SAFEARRAY *)*param_4,1,(LONG *)local_res18);
  iVar1 = (int)local_res18[0];
  if ((int)local_res18[0] < 0x13) {
    local_res8[0] = 0;
    SafeArrayGetUBound((SAFEARRAY *)*param_4,1,local_res8);
  }
  iVar3 = *(int *)(*param_1 + 0xc);
  uVar2 = *(uint *)((longlong)iVar3 + 0x138 + (longlong)param_1);
  puVar7 = (undefined8 *)(*(longlong *)(*param_4 + 0x10) + (longlong)(0x12 - iVar1) * 8);
  if (uVar2 == 0) {
LAB_18002c97f:
    if ((BSTR)*puVar7 != pOVar5) {
      SysFreeString((BSTR)*puVar7);
      *puVar7 = pOVar5;
    }
  }
  else {
    UVar4 = SysStringLen((BSTR)*puVar7);
    puVar8 = (undefined8 *)((longlong)param_1 + (longlong)iVar3 + 0x130);
    if (UVar4 < uVar2) {
      pOVar5 = FUN_180007420(puVar8,(BSTR)0x0);
      goto LAB_18002c97f;
    }
    FUN_180007420(puVar8,(BSTR)*puVar7);
  }
  pOVar5 = (BSTR)0x0;
  local_res18[0] = local_res18[0] & 0xffffffff00000000;
  SafeArrayGetLBound((SAFEARRAY *)*param_4,1,(LONG *)local_res18);
  iVar1 = (int)local_res18[0];
  if ((int)local_res18[0] < 0x14) {
    local_res8[0] = 0;
    SafeArrayGetUBound((SAFEARRAY *)*param_4,1,local_res8);
  }
  uVar2 = *(uint *)(param_1 + 0xc);
  puVar7 = (undefined8 *)(*(longlong *)(*param_4 + 0x10) + (longlong)(0x13 - iVar1) * 8);
  if (uVar2 == 0) {
LAB_18002ca0e:
    if ((BSTR)*puVar7 != pOVar5) {
      SysFreeString((BSTR)*puVar7);
      *puVar7 = pOVar5;
    }
  }
  else {
    UVar4 = SysStringLen((BSTR)*puVar7);
    if (UVar4 < uVar2) {
      pOVar5 = FUN_180007420(param_1 + 0xb,(BSTR)0x0);
      goto LAB_18002ca0e;
    }
    FUN_180007420(param_1 + 0xb,(BSTR)*puVar7);
  }
  plVar9 = (longlong *)((longlong)*(int *)(*param_1 + 0xc) + 0x148 + (longlong)param_1);
  if (plVar9[1] != 0) {
    pOVar5 = FUN_1800033c0(plVar9);
    if (*(BSTR *)(param_2 + 0x18) != pOVar5) {
      SysFreeString(*(BSTR *)(param_2 + 0x18));
      *(BSTR *)(param_2 + 0x18) = pOVar5;
    }
  }
  pOVar5 = (BSTR)*param_1;
  lVar10 = *(longlong *)((longlong)*(int *)(pOVar5 + 6) + 0x160 + (longlong)param_1);
  if (lVar10 == 0) goto LAB_18002cef2;
  pOVar5 = (BSTR)0x0;
  local_res18[0] = local_res18[0] & 0xffffffff00000000;
  SafeArrayGetLBound((SAFEARRAY *)*param_4,1,(LONG *)local_res18);
  iVar1 = (int)local_res18[0];
  if ((int)local_res18[0] < 0xd) {
    local_res8[0] = 0;
    SafeArrayGetUBound((SAFEARRAY *)*param_4,1,local_res8);
  }
  lVar10 = *(int *)(*(longlong *)(lVar10 + 0x18) + 8) + lVar10;
  uVar2 = *(uint *)(lVar10 + 0x88);
  puVar7 = (undefined8 *)(*(longlong *)(*param_4 + 0x10) + (longlong)(0xc - iVar1) * 8);
  pOVar6 = pOVar5;
  if (uVar2 == 0) {
LAB_18002cafc:
    if ((BSTR)*puVar7 != pOVar6) {
      SysFreeString((BSTR)*puVar7);
      *puVar7 = pOVar6;
    }
  }
  else {
    UVar4 = SysStringLen((BSTR)*puVar7);
    puVar8 = (undefined8 *)(lVar10 + 0x80);
    if (UVar4 < uVar2) {
      pOVar6 = FUN_180007420(puVar8,(BSTR)0x0);
      goto LAB_18002cafc;
    }
    FUN_180007420(puVar8,(BSTR)*puVar7);
  }
  local_res18[0] = local_res18[0] & 0xffffffff00000000;
  lVar10 = *(longlong *)((longlong)*(int *)(*param_1 + 0xc) + 0x160 + (longlong)param_1);
  SafeArrayGetLBound((SAFEARRAY *)*param_4,1,(LONG *)local_res18);
  iVar1 = (int)local_res18[0];
  if ((int)local_res18[0] < 0xf) {
    local_res8[0] = 0;
    SafeArrayGetUBound((SAFEARRAY *)*param_4,1,local_res8);
  }
  lVar10 = *(int *)(*(longlong *)(lVar10 + 0x18) + 0xc) + lVar10;
  uVar2 = *(uint *)(lVar10 + 0x60);
  puVar7 = (undefined8 *)(*(longlong *)(*param_4 + 0x10) + (longlong)(0xe - iVar1) * 8);
  pOVar6 = pOVar5;
  if (uVar2 == 0) {
LAB_18002cba2:
    if ((BSTR)*puVar7 != pOVar6) {
      SysFreeString((BSTR)*puVar7);
      *puVar7 = pOVar6;
    }
  }
  else {
    UVar4 = SysStringLen((BSTR)*puVar7);
    puVar8 = (undefined8 *)(lVar10 + 0x58);
    if (UVar4 < uVar2) {
      pOVar6 = FUN_180007420(puVar8,(BSTR)0x0);
      goto LAB_18002cba2;
    }
    FUN_180007420(puVar8,(BSTR)*puVar7);
  }
  local_res18[0] = local_res18[0] & 0xffffffff00000000;
  lVar10 = *(longlong *)((longlong)*(int *)(*param_1 + 0xc) + 0x160 + (longlong)param_1);
  SafeArrayGetLBound((SAFEARRAY *)*param_4,1,(LONG *)local_res18);
  iVar1 = (int)local_res18[0];
  if ((int)local_res18[0] < 0x10) {
    local_res8[0] = 0;
    SafeArrayGetUBound((SAFEARRAY *)*param_4,1,local_res8);
  }
  lVar10 = *(int *)(*(longlong *)(lVar10 + 0x18) + 0xc) + lVar10;
  uVar2 = *(uint *)(lVar10 + 0x78);
  puVar7 = (undefined8 *)(*(longlong *)(*param_4 + 0x10) + (longlong)(0xf - iVar1) * 8);
  pOVar6 = pOVar5;
  if (uVar2 == 0) {
LAB_18002cc48:
    if ((BSTR)*puVar7 != pOVar6) {
      SysFreeString((BSTR)*puVar7);
      *puVar7 = pOVar6;
    }
  }
  else {
    UVar4 = SysStringLen((BSTR)*puVar7);
    puVar8 = (undefined8 *)(lVar10 + 0x70);
    if (UVar4 < uVar2) {
      pOVar6 = FUN_180007420(puVar8,(BSTR)0x0);
      goto LAB_18002cc48;
    }
    FUN_180007420(puVar8,(BSTR)*puVar7);
  }
  local_res18[0] = local_res18[0] & 0xffffffff00000000;
  lVar10 = *(longlong *)((longlong)*(int *)(*param_1 + 0xc) + 0x160 + (longlong)param_1);
  SafeArrayGetLBound((SAFEARRAY *)*param_4,1,(LONG *)local_res18);
  iVar1 = (int)local_res18[0];
  if ((int)local_res18[0] < 0x11) {
    local_res8[0] = 0;
    SafeArrayGetUBound((SAFEARRAY *)*param_4,1,local_res8);
  }
  lVar10 = *(int *)(*(longlong *)(lVar10 + 0x18) + 0xc) + lVar10;
  uVar2 = *(uint *)(lVar10 + 0x90);
  puVar7 = (undefined8 *)(*(longlong *)(*param_4 + 0x10) + (longlong)(0x10 - iVar1) * 8);
  pOVar6 = pOVar5;
  if (uVar2 == 0) {
LAB_18002ccf4:
    if ((BSTR)*puVar7 != pOVar6) {
      SysFreeString((BSTR)*puVar7);
      *puVar7 = pOVar6;
    }
  }
  else {
    UVar4 = SysStringLen((BSTR)*puVar7);
    puVar8 = (undefined8 *)(lVar10 + 0x88);
    if (UVar4 < uVar2) {
      pOVar6 = FUN_180007420(puVar8,(BSTR)0x0);
      goto LAB_18002ccf4;
    }
    FUN_180007420(puVar8,(BSTR)*puVar7);
  }
  local_res18[0] = local_res18[0] & 0xffffffff00000000;
  lVar10 = *(longlong *)((longlong)*(int *)(*param_1 + 0xc) + 0x160 + (longlong)param_1);
  SafeArrayGetLBound((SAFEARRAY *)*param_4,1,(LONG *)local_res18);
  iVar1 = (int)local_res18[0];
  if ((int)local_res18[0] < 0x12) {
    local_res8[0] = 0;
    SafeArrayGetUBound((SAFEARRAY *)*param_4,1,local_res8);
  }
  lVar10 = *(int *)(*(longlong *)(lVar10 + 0x18) + 0xc) + lVar10;
  uVar2 = *(uint *)(lVar10 + 0xc0);
  puVar7 = (undefined8 *)(*(longlong *)(*param_4 + 0x10) + (longlong)(0x11 - iVar1) * 8);
  pOVar6 = pOVar5;
  if (uVar2 == 0) {
LAB_18002cda0:
    if ((BSTR)*puVar7 != pOVar6) {
      SysFreeString((BSTR)*puVar7);
      *puVar7 = pOVar6;
    }
  }
  else {
    UVar4 = SysStringLen((BSTR)*puVar7);
    puVar8 = (undefined8 *)(lVar10 + 0xb8);
    if (UVar4 < uVar2) {
      pOVar6 = FUN_180007420(puVar8,(BSTR)0x0);
      goto LAB_18002cda0;
    }
    FUN_180007420(puVar8,(BSTR)*puVar7);
  }
  local_res18[0] = local_res18[0] & 0xffffffff00000000;
  lVar10 = *(longlong *)((longlong)*(int *)(*param_1 + 0xc) + 0x160 + (longlong)param_1);
  SafeArrayGetLBound((SAFEARRAY *)*param_4,1,(LONG *)local_res18);
  iVar1 = (int)local_res18[0];
  if ((int)local_res18[0] < 0x16) {
    local_res8[0] = 0;
    SafeArrayGetUBound((SAFEARRAY *)*param_4,1,local_res8);
  }
  lVar10 = *(int *)(*(longlong *)(lVar10 + 0x18) + 8) + lVar10;
  uVar2 = *(uint *)(lVar10 + 0xa0);
  puVar7 = (undefined8 *)(*(longlong *)(*param_4 + 0x10) + (longlong)(0x15 - iVar1) * 8);
  if (uVar2 == 0) {
LAB_18002ce4c:
    if ((BSTR)*puVar7 != pOVar5) {
      SysFreeString((BSTR)*puVar7);
      *puVar7 = pOVar5;
    }
  }
  else {
    UVar4 = SysStringLen((BSTR)*puVar7);
    puVar8 = (undefined8 *)(lVar10 + 0x98);
    if (UVar4 < uVar2) {
      pOVar5 = FUN_180007420(puVar8,(BSTR)0x0);
      goto LAB_18002ce4c;
    }
    FUN_180007420(puVar8,(BSTR)*puVar7);
  }
  lVar10 = *(longlong *)((longlong)*(int *)(*param_1 + 0xc) + 0x160 + (longlong)param_1);
  pOVar5 = *(BSTR *)(lVar10 + 0x18);
  if (*(longlong *)((longlong)*(int *)(pOVar5 + 6) + 0x168 + lVar10) != 0) {
    local_res18[0] = local_res18[0] & 0xffffffff00000000;
    SafeArrayGetLBound((SAFEARRAY *)*param_4,1,(LONG *)local_res18);
    iVar1 = (int)local_res18[0];
    if ((int)local_res18[0] < 0xe) {
      local_res8[0] = 0;
      SafeArrayGetUBound((SAFEARRAY *)*param_4,1,local_res8);
    }
    puVar7 = (undefined8 *)(*(longlong *)(*param_4 + 0x10) + (longlong)(0xd - iVar1) * 8);
    pOVar5 = FUN_1800033c0((longlong *)
                           ((longlong)*(int *)(*(longlong *)(lVar10 + 0x18) + 0xc) + lVar10 + 0x160)
                          );
    pOVar6 = (BSTR)*puVar7;
    if (pOVar6 != pOVar5) {
      SysFreeString(pOVar6);
      *puVar7 = pOVar5;
      pOVar5 = extraout_RAX;
    }
  }
LAB_18002cef2:
  return CONCAT71((int7)((ulonglong)pOVar5 >> 8),1);
}


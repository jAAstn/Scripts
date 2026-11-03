// rea decompile_all
// name: FUN_180044420
// address: 0x180044420
// body: available
// range: 0x180044420-0x1800447a5 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8
FUN_180044420(longlong param_1,undefined8 *param_2,undefined4 *param_3,longlong *param_4,
             VARIANTARG *param_5)

{
  undefined8 *puVar1;
  uint uVar2;
  LONG LVar3;
  UINT UVar4;
  undefined8 uVar5;
  BSTR pOVar6;
  BSTR extraout_RAX;
  BSTR extraout_RAX_00;
  BSTR pOVar7;
  LONG local_38 [2];
  LONG local_30 [2];
  
  uVar5 = FUN_1800244b0(param_1,param_2,param_3,param_4,param_5);
  if ((char)uVar5 == '\0') {
    return uVar5;
  }
  pOVar7 = (BSTR)0x0;
  uVar2 = *(uint *)(param_1 + 0x138);
  pOVar6 = pOVar7;
  if (uVar2 == 0) {
LAB_1800444a8:
    if ((BSTR)param_2[1] != pOVar6) {
      SysFreeString((BSTR)param_2[1]);
      param_2[1] = pOVar6;
    }
  }
  else {
    UVar4 = SysStringLen((BSTR)param_2[1]);
    if (UVar4 < uVar2) {
      pOVar6 = FUN_180007420((undefined8 *)(param_1 + 0x130),(BSTR)0x0);
      goto LAB_1800444a8;
    }
    FUN_180007420((undefined8 *)(param_1 + 0x130),(BSTR)param_2[1]);
  }
  uVar2 = *(uint *)(param_1 + 0x1b0);
  pOVar6 = pOVar7;
  if (uVar2 == 0) {
LAB_1800444f5:
    if ((BSTR)param_2[2] != pOVar6) {
      SysFreeString((BSTR)param_2[2]);
      param_2[2] = pOVar6;
    }
  }
  else {
    UVar4 = SysStringLen((BSTR)param_2[2]);
    if (UVar4 < uVar2) {
      pOVar6 = FUN_180007ff0((undefined8 *)(param_1 + 0x1a8),(BSTR)0x0);
      goto LAB_1800444f5;
    }
    FUN_180007ff0((undefined8 *)(param_1 + 0x1a8),(BSTR)param_2[2]);
  }
  local_38[0] = 0;
  SafeArrayGetLBound((SAFEARRAY *)*param_4,1,local_38);
  LVar3 = local_38[0];
  if (local_38[0] < 1) {
    local_30[0] = 0;
    SafeArrayGetUBound((SAFEARRAY *)*param_4,1,local_30);
  }
  uVar2 = *(uint *)(param_1 + 0x198);
  puVar1 = (undefined8 *)(*(longlong *)(*param_4 + 0x10) + (longlong)-LVar3 * 8);
  pOVar6 = pOVar7;
  if (uVar2 == 0) {
LAB_180044586:
    if ((BSTR)*puVar1 != pOVar6) {
      SysFreeString((BSTR)*puVar1);
      *puVar1 = pOVar6;
    }
  }
  else {
    UVar4 = SysStringLen((BSTR)*puVar1);
    if (UVar4 < uVar2) {
      pOVar6 = FUN_180007420((undefined8 *)(param_1 + 400),(BSTR)0x0);
      goto LAB_180044586;
    }
    FUN_180007420((undefined8 *)(param_1 + 400),(BSTR)*puVar1);
  }
  local_38[0] = 0;
  SafeArrayGetLBound((SAFEARRAY *)*param_4,1,local_38);
  LVar3 = local_38[0];
  if (local_38[0] < 5) {
    local_30[0] = 0;
    SafeArrayGetUBound((SAFEARRAY *)*param_4,1,local_30);
  }
  uVar2 = *(uint *)(param_1 + 0x180);
  puVar1 = (undefined8 *)(*(longlong *)(*param_4 + 0x10) + (longlong)(4 - LVar3) * 8);
  pOVar6 = pOVar7;
  if (uVar2 == 0) {
LAB_18004461b:
    if ((BSTR)*puVar1 != pOVar6) {
      SysFreeString((BSTR)*puVar1);
      *puVar1 = pOVar6;
    }
  }
  else {
    UVar4 = SysStringLen((BSTR)*puVar1);
    if (UVar4 < uVar2) {
      pOVar6 = FUN_180007420((undefined8 *)(param_1 + 0x178),(BSTR)0x0);
      goto LAB_18004461b;
    }
    FUN_180007420((undefined8 *)(param_1 + 0x178),(BSTR)*puVar1);
  }
  local_38[0] = 0;
  SafeArrayGetLBound((SAFEARRAY *)*param_4,1,local_38);
  LVar3 = local_38[0];
  if (local_38[0] < 6) {
    local_30[0] = 0;
    SafeArrayGetUBound((SAFEARRAY *)*param_4,1,local_30);
  }
  uVar2 = *(uint *)(param_1 + 0x168);
  puVar1 = (undefined8 *)(*(longlong *)(*param_4 + 0x10) + (longlong)(5 - LVar3) * 8);
  pOVar6 = pOVar7;
  if (uVar2 == 0) {
LAB_1800446b0:
    if ((BSTR)*puVar1 != pOVar6) {
      SysFreeString((BSTR)*puVar1);
      *puVar1 = pOVar6;
    }
  }
  else {
    UVar4 = SysStringLen((BSTR)*puVar1);
    if (UVar4 < uVar2) {
      pOVar6 = FUN_180007420((undefined8 *)(param_1 + 0x160),(BSTR)0x0);
      goto LAB_1800446b0;
    }
    FUN_180007420((undefined8 *)(param_1 + 0x160),(BSTR)*puVar1);
  }
  local_38[0] = 0;
  SafeArrayGetLBound((SAFEARRAY *)*param_4,1,local_38);
  LVar3 = local_38[0];
  if (local_38[0] < 8) {
    local_30[0] = 0;
    SafeArrayGetUBound((SAFEARRAY *)*param_4,1,local_30);
  }
  uVar2 = *(uint *)(param_1 + 0x150);
  pOVar6 = (BSTR)*param_4;
  puVar1 = (undefined8 *)(*(longlong *)(pOVar6 + 8) + (longlong)(7 - LVar3) * 8);
  if (uVar2 != 0) {
    UVar4 = SysStringLen((BSTR)*puVar1);
    if (uVar2 <= UVar4) {
      pOVar6 = FUN_180007420((undefined8 *)(param_1 + 0x148),(BSTR)*puVar1);
      goto LAB_180044763;
    }
    pOVar6 = FUN_180007420((undefined8 *)(param_1 + 0x148),(BSTR)0x0);
    pOVar7 = pOVar6;
  }
  if ((BSTR)*puVar1 != pOVar7) {
    SysFreeString((BSTR)*puVar1);
    *puVar1 = pOVar7;
    pOVar6 = extraout_RAX;
  }
LAB_180044763:
  if (*(longlong *)(param_1 + 0x1e8) != 0) {
    pOVar6 = FUN_1800033c0((longlong *)(param_1 + 0x1e0));
    if ((BSTR)param_2[3] != pOVar6) {
      SysFreeString((BSTR)param_2[3]);
      param_2[3] = pOVar6;
      pOVar6 = extraout_RAX_00;
    }
  }
  return CONCAT71((int7)((ulonglong)pOVar6 >> 8),1);
}


// rea decompile_all
// name: FUN_1800447b0
// address: 0x1800447b0
// body: available
// range: 0x1800447b0-0x180044a0c inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


BSTR FUN_1800447b0(longlong param_1,undefined8 *param_2,undefined4 *param_3,undefined8 *param_4,
                  undefined4 *param_5,uint *param_6)

{
  uint uVar1;
  UINT UVar2;
  BSTR pOVar3;
  BSTR extraout_RAX;
  BSTR extraout_RAX_00;
  BSTR extraout_RAX_01;
  BSTR extraout_RAX_02;
  BSTR extraout_RAX_03;
  BSTR extraout_RAX_04;
  BSTR extraout_RAX_05;
  BSTR pOVar4;
  BSTR pOVar5;
  
  pOVar3 = (BSTR)FUN_180024660(param_1,param_2,param_3,param_4,param_5,param_6);
  if ((char)pOVar3 == '\0') {
    return pOVar3;
  }
  pOVar5 = (BSTR)0x0;
  uVar1 = *(uint *)(param_1 + 0x138);
  pOVar4 = pOVar5;
  if (uVar1 == 0) {
LAB_180044836:
    if ((BSTR)param_2[1] != pOVar4) {
      SysFreeString((BSTR)param_2[1]);
      param_2[1] = pOVar4;
      pOVar3 = extraout_RAX;
    }
  }
  else {
    UVar2 = SysStringLen((BSTR)param_2[1]);
    if (UVar2 < uVar1) {
      pOVar3 = FUN_180007420((undefined8 *)(param_1 + 0x130),(BSTR)0x0);
      pOVar4 = pOVar3;
      goto LAB_180044836;
    }
    pOVar3 = FUN_180007420((undefined8 *)(param_1 + 0x130),(BSTR)param_2[1]);
  }
  uVar1 = *(uint *)(param_1 + 0x1b0);
  pOVar4 = pOVar5;
  if (uVar1 == 0) {
LAB_180044883:
    if ((BSTR)param_2[2] != pOVar4) {
      SysFreeString((BSTR)param_2[2]);
      param_2[2] = pOVar4;
      pOVar3 = extraout_RAX_00;
    }
  }
  else {
    UVar2 = SysStringLen((BSTR)param_2[2]);
    if (UVar2 < uVar1) {
      pOVar3 = FUN_180007ff0((undefined8 *)(param_1 + 0x1a8),(BSTR)0x0);
      pOVar4 = pOVar3;
      goto LAB_180044883;
    }
    pOVar3 = FUN_180007ff0((undefined8 *)(param_1 + 0x1a8),(BSTR)param_2[2]);
  }
  uVar1 = *(uint *)(param_1 + 0x198);
  pOVar4 = pOVar5;
  if (uVar1 == 0) {
LAB_1800448d0:
    if ((BSTR)param_2[7] != pOVar4) {
      SysFreeString((BSTR)param_2[7]);
      param_2[7] = pOVar4;
      pOVar3 = extraout_RAX_01;
    }
  }
  else {
    UVar2 = SysStringLen((BSTR)param_2[7]);
    if (UVar2 < uVar1) {
      pOVar3 = FUN_180007420((undefined8 *)(param_1 + 400),(BSTR)0x0);
      pOVar4 = pOVar3;
      goto LAB_1800448d0;
    }
    pOVar3 = FUN_180007420((undefined8 *)(param_1 + 400),(BSTR)param_2[7]);
  }
  uVar1 = *(uint *)(param_1 + 0x168);
  pOVar4 = pOVar5;
  if (uVar1 == 0) {
LAB_18004491d:
    if ((BSTR)param_2[8] != pOVar4) {
      SysFreeString((BSTR)param_2[8]);
      param_2[8] = pOVar4;
      pOVar3 = extraout_RAX_02;
    }
  }
  else {
    UVar2 = SysStringLen((BSTR)param_2[8]);
    if (UVar2 < uVar1) {
      pOVar3 = FUN_180007420((undefined8 *)(param_1 + 0x160),(BSTR)0x0);
      pOVar4 = pOVar3;
      goto LAB_18004491d;
    }
    pOVar3 = FUN_180007420((undefined8 *)(param_1 + 0x160),(BSTR)param_2[8]);
  }
  uVar1 = *(uint *)(param_1 + 0x180);
  pOVar4 = pOVar5;
  if (uVar1 == 0) {
LAB_18004496a:
    if ((BSTR)param_2[0xc] != pOVar4) {
      SysFreeString((BSTR)param_2[0xc]);
      param_2[0xc] = pOVar4;
      pOVar3 = extraout_RAX_03;
    }
  }
  else {
    UVar2 = SysStringLen((BSTR)param_2[0xc]);
    if (UVar2 < uVar1) {
      pOVar3 = FUN_180007420((undefined8 *)(param_1 + 0x178),(BSTR)0x0);
      pOVar4 = pOVar3;
      goto LAB_18004496a;
    }
    pOVar3 = FUN_180007420((undefined8 *)(param_1 + 0x178),(BSTR)param_2[0xc]);
  }
  uVar1 = *(uint *)(param_1 + 0x150);
  if (uVar1 != 0) {
    UVar2 = SysStringLen((BSTR)param_2[0xd]);
    if (uVar1 <= UVar2) {
      pOVar3 = FUN_180007420((undefined8 *)(param_1 + 0x148),(BSTR)param_2[0xd]);
      goto LAB_1800449cc;
    }
    pOVar3 = FUN_180007420((undefined8 *)(param_1 + 0x148),(BSTR)0x0);
    pOVar5 = pOVar3;
  }
  if ((BSTR)param_2[0xd] != pOVar5) {
    SysFreeString((BSTR)param_2[0xd]);
    param_2[0xd] = pOVar5;
    pOVar3 = extraout_RAX_04;
  }
LAB_1800449cc:
  if (*(longlong *)(param_1 + 0x1e8) != 0) {
    pOVar3 = FUN_1800033c0((longlong *)(param_1 + 0x1e0));
    if ((BSTR)param_2[3] != pOVar3) {
      SysFreeString((BSTR)param_2[3]);
      param_2[3] = pOVar3;
      pOVar3 = extraout_RAX_05;
    }
  }
  return (BSTR)CONCAT71((int7)((ulonglong)pOVar3 >> 8),1);
}


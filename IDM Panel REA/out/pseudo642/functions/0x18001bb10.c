// rea decompile_all
// name: FUN_18001bb10
// address: 0x18001bb10
// body: available
// range: 0x18001bb10-0x18001bc77 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Ghidra Listing reports a terminal call at 0x18001bc04 to 0x18001c500 FUN_18001c500 (external=false, thunk=false, hasNoReturn=false); fallthrough is excluded by Ghidra's flow model. The reason for the terminal flow is not established by this observation.; Ghidra Listing reports a terminal call at 0x18001bc66 to 0x18001bc80 FUN_18001bc80 (external=false, thunk=false, hasNoReturn=false); fallthrough is excluded by Ghidra's flow model. The reason for the terminal flow is not established by this observation.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_18001bb10(longlong *param_1,longlong *param_2)

{
  uint *puVar1;
  bool bVar2;
  byte bVar3;
  char cVar4;
  undefined4 uVar5;
  undefined7 extraout_var;
  undefined7 extraout_var_00;
  longlong *plVar6;
  ulonglong uVar7;
  undefined7 extraout_var_01;
  longlong lVar8;
  longlong *plVar9;
  
  bVar2 = FUN_180024370(param_2);
  if (bVar2) {
    return (ulonglong)*(byte *)((longlong)param_1 + 0x1184);
  }
  lVar8 = (longlong)*(int *)(param_2[1] + 8);
  if (*(int *)(lVar8 + 0x78 + (longlong)param_2) == 0) {
    return param_2[1] & 0xffffffffffffff00;
  }
  if ((*(char *)((longlong)param_2 + 0xc1) == '\0') && (*(char *)((longlong)param_2 + 0xc2) != '\0')
     ) {
    puVar1 = (uint *)(lVar8 + 0xd4 + (longlong)param_2);
    *puVar1 = *puVar1 | 0x1000;
  }
  uVar5 = 5000;
  if (*(byte *)(param_2 + 0x16) < 4) {
    uVar5 = 45000;
  }
  *(undefined4 *)(param_2 + 0x15) = uVar5;
  FUN_180009a90((longlong *)((longlong)*(int *)(param_2[1] + 8) + 0x38 + (longlong)param_2));
  plVar9 = param_1 + 0x5d4;
  if ((int)param_1[0x5d5] == 0) {
    plVar9 = (longlong *)((longlong)*(int *)(param_2[1] + 8) + 0x38 + (longlong)param_2);
  }
  bVar2 = FUN_18001a3d0((longlong)param_1,(longlong)param_2,plVar9);
  if (!bVar2) {
    return CONCAT71(extraout_var,1);
  }
  if (*(char *)((longlong)param_2 + 0xc1) != '\0') {
    if (*(char *)((longlong)param_2 + 0xc3) == '\0') {
      bVar3 = FUN_18001c500((longlong)param_1,param_2);
      return CONCAT71(extraout_var_00,bVar3);
    }
    return CONCAT71(extraout_var,2);
  }
  plVar9 = param_2;
  cVar4 = (**(code **)(*param_2 + 0x68))();
  if ((cVar4 != '\0') &&
     (plVar9 = (longlong *)(longlong)*(int *)(param_2[1] + 8),
     (*(byte *)((longlong)((longlong *)(longlong)*(int *)(param_2[1] + 8) + 10) + (longlong)param_2)
     & 1) != 0)) {
    plVar9 = param_2;
    plVar6 = (longlong *)(**(code **)(*param_2 + 0x58))();
    if (plVar6 == (longlong *)0x0) {
      if (param_1[0x5d0] == 0) goto LAB_18001bc59;
      bVar3 = FUN_18001cad0((longlong)param_1,param_2);
      uVar7 = CONCAT71(extraout_var_01,bVar3);
    }
    else {
      uVar7 = FUN_180040940((longlong)plVar6,param_2);
      param_1 = plVar6;
    }
    plVar9 = param_1;
    if ((char)uVar7 != '\0') {
      return uVar7;
    }
  }
LAB_18001bc59:
  uVar7 = FUN_18001bc80(plVar9,param_2);
  return uVar7;
}


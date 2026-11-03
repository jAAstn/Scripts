// rea decompile_all
// name: FUN_18001c200
// address: 0x18001c200
// body: available
// range: 0x18001c200-0x18001c37c inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Ghidra Listing reports a terminal call at 0x18001c2e5 to 0x18001cc70 FUN_18001cc70 (external=false, thunk=false, hasNoReturn=false); fallthrough is excluded by Ghidra's flow model. The reason for the terminal flow is not established by this observation.; Ghidra Listing reports a terminal call at 0x18001c366 to 0x18001c380 FUN_18001c380 (external=false, thunk=false, hasNoReturn=false); fallthrough is excluded by Ghidra's flow model. The reason for the terminal flow is not established by this observation.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_18001c200(longlong param_1,longlong *param_2)

{
  uint *puVar1;
  bool bVar2;
  char cVar3;
  longlong *plVar4;
  undefined7 extraout_var;
  ulonglong uVar5;
  undefined4 uVar6;
  longlong lVar7;
  longlong *plVar8;
  
  bVar2 = FUN_180024f40(param_2);
  if (bVar2) {
    return (ulonglong)*(byte *)(param_1 + 0x117c);
  }
  lVar7 = (longlong)*(int *)(param_2[1] + 8);
  if (*(int *)(lVar7 + 0x78 + (longlong)param_2) != 0) {
    if ((*(char *)((longlong)param_2 + 0xc1) == '\0') &&
       (*(char *)((longlong)param_2 + 0xc2) != '\0')) {
      puVar1 = (uint *)(lVar7 + 0xd4 + (longlong)param_2);
      *puVar1 = *puVar1 | 0x1000;
    }
    plVar4 = (longlong *)(**(code **)(*param_2 + 0x58))(param_2);
    uVar6 = 5000;
    if (*(byte *)(param_2 + 0x16) < 4) {
      uVar6 = 45000;
    }
    *(undefined4 *)(param_2 + 0x15) = uVar6;
    bVar2 = FUN_18001aac0(param_1,(longlong)param_2,plVar4 + 0x58);
    if (!bVar2) {
      return CONCAT71(extraout_var,1);
    }
    if (*(char *)((longlong)param_2 + 0xc1) != '\0') {
      if (*(char *)((longlong)param_2 + 0xc3) == '\0') {
        uVar5 = FUN_18001cc70(param_1,param_2);
        return uVar5;
      }
      return CONCAT71(extraout_var,2);
    }
    plVar8 = param_2;
    cVar3 = (**(code **)(*param_2 + 0x68))();
    if (((cVar3 != '\0') &&
        (plVar8 = (longlong *)(longlong)*(int *)(param_2[1] + 8),
        (*(byte *)((longlong)(plVar8 + 10) + (longlong)param_2) & 1) != 0)) &&
       (plVar8 = plVar4, lVar7 = FUN_1800015f8(plVar4,0,0x1800881f0,0x180088218,0), lVar7 != 0)) {
      plVar8 = (longlong *)FUN_1800015f8(plVar4,0,0x1800881f0,0x180088218,0);
      uVar5 = FUN_180041fd0((longlong)plVar8,param_2);
      if ((char)uVar5 != '\0') {
        return uVar5;
      }
    }
    uVar5 = FUN_18001c380(plVar8,param_2);
    return uVar5;
  }
  return param_2[1] & 0xffffffffffffff00;
}


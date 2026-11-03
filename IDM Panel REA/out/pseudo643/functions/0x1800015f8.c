// rea decompile_all
// name: FUN_1800015f8
// address: 0x1800015f8
// body: available
// range: 0x1800015f8-0x18000174c inclusive
// range: 0x18000174e-0x180001752 inclusive
// range: 0x18000177e-0x180001797 inclusive
// non_contiguous: true
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Ghidra Listing reports a terminal call at 0x180001748 to 0x180069033 MSVCRT.DLL::_CxxThrowException (external=false, thunk=true, hasNoReturn=true); fallthrough is excluded by Ghidra's flow model. This records Ghidra's FunctionManager flag, not an independent verification that the callee cannot return.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


longlong FUN_1800015f8(longlong *param_1,int param_2,longlong param_3,longlong param_4,int param_5)

{
  uint uVar1;
  PVOID pvVar2;
  int *piVar3;
  longlong lVar4;
  longlong lVar5;
  longlong lVar6;
  PVOID local_res8;
  bad_cast local_48 [32];
  
  lVar4 = 0;
  if (param_1 == (longlong *)0x0) {
    lVar4 = 0;
  }
  else {
    piVar3 = *(int **)(*param_1 + -8);
    lVar5 = (longlong)param_1 - (ulonglong)(uint)piVar3[1];
    if (piVar3[2] != 0) {
      lVar5 = lVar5 - *(int *)((longlong)param_1 - (ulonglong)(uint)piVar3[2]);
    }
    if (*piVar3 == 0) {
      pvVar2 = RtlPcToFileHeader(piVar3,&local_res8);
      local_res8 = pvVar2;
    }
    else {
      pvVar2 = (PVOID)((longlong)piVar3 - (longlong)piVar3[5]);
    }
    lVar6 = (longlong)param_1 + (-lVar5 - (longlong)param_2);
    uVar1 = *(uint *)((longlong)piVar3[4] + 4 + (longlong)pvVar2);
    if ((uVar1 & 1) == 0) {
      piVar3 = FUN_18000113c((longlong)piVar3,param_3,param_4,(longlong)pvVar2);
    }
    else if ((uVar1 & 2) == 0) {
      piVar3 = FUN_180001228(lVar5,(longlong)piVar3,param_3,lVar6,param_4,(longlong)pvVar2);
    }
    else {
      piVar3 = FUN_1800013b8(lVar5,(longlong)piVar3,param_3,lVar6,param_4,(longlong)pvVar2);
    }
    if (piVar3 == (int *)0x0) {
      if (param_5 != 0) {
        bad_cast::bad_cast(local_48,"Bad dynamic_cast!");
                    /* WARNING: Subroutine does not return */
        _CxxThrowException(local_48,(ThrowInfo *)&DAT_180084ac8);
      }
    }
    else {
      if (-1 < piVar3[3]) {
        lVar4 = (longlong)piVar3[3] +
                (longlong)*(int *)(*(longlong *)(piVar3[3] + lVar5) + (longlong)piVar3[4]);
      }
      lVar4 = lVar4 + piVar3[2] + lVar5;
    }
  }
  return lVar4;
}


// rea decompile_all
// name: FUN_180001a70
// address: 0x180001a70
// body: available
// range: 0x180001a70-0x180001ae4 inclusive
// range: 0x180001afa-0x180001b17 inclusive
// range: 0x180001b2d-0x180001b4e inclusive
// range: 0x180001b64-0x180001b7b inclusive
// range: 0x180001b8f-0x180001b9d inclusive
// range: 0x180001bb1-0x180001bc8 inclusive
// range: 0x180001bdc-0x180001bfe inclusive
// range: 0x180001c14-0x180001c3f inclusive
// range: 0x180001c46-0x180001c5c inclusive
// non_contiguous: true
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


/* WARNING: Globals starting with '_' overlap smaller symbols at the same address */

int FUN_180001a70(HMODULE param_1,ulonglong param_2,undefined8 param_3,undefined8 param_4)

{
  int iVar1;
  undefined8 uVar2;
  int iVar3;
  int iVar4;
  
  iVar3 = (int)param_2;
  iVar4 = 1;
  if ((iVar3 == 0) && (DAT_180084234 == 0)) {
    iVar4 = 0;
  }
  else {
    _DAT_180082c30 = iVar3;
    if ((iVar3 == 1) || (iVar3 == 2)) {
      if (DAT_18008c490 != (code *)0x0) {
        DAT_180084238 = 1;
        iVar4 = (*DAT_18008c490)(param_1,param_2,param_3,param_4,1);
      }
      iVar1 = 0;
      if (iVar4 != 0) {
        uVar2 = FUN_18000189c(param_1,iVar3,param_3);
        iVar1 = (int)uVar2;
      }
      if (iVar1 == 0) {
        _DAT_180082c30 = 0xffffffff;
        return 0;
      }
    }
    uVar2 = FUN_180013b70(param_1,iVar3);
    iVar4 = (int)uVar2;
    if ((iVar3 == 1) && (iVar4 == 0)) {
      FUN_180013b70(param_1,0);
      FUN_18000189c(param_1,0,0);
      if (DAT_18008c490 != (code *)0x0) {
        (*DAT_18008c490)(param_1,0,0);
      }
    }
    if ((iVar3 == 0) || (iVar3 == 3)) {
      uVar2 = FUN_18000189c(param_1,iVar3,param_3);
      iVar4 = (int)uVar2;
      if ((DAT_18008c490 != (code *)0x0) && (DAT_180084238 != 0)) {
        iVar4 = (*DAT_18008c490)(param_1,param_2 & 0xffffffff,param_3);
      }
    }
  }
  _DAT_180082c30 = 0xffffffff;
  return iVar4;
}


// rea decompile_all
// name: ControlMonitoring
// address: 0x180013d70
// body: available
// range: 0x180013d70-0x180013ec5 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Ghidra Listing reports a terminal call at 0x180013dc3 to 0x180013f00 FUN_180013f00 (external=false, thunk=false, hasNoReturn=false); fallthrough is excluded by Ghidra's flow model. The reason for the terminal flow is not established by this observation.; Ghidra Listing reports a terminal call at 0x180013dd3 to 0x180013f00 FUN_180013f00 (external=false, thunk=false, hasNoReturn=false); fallthrough is excluded by Ghidra's flow model. The reason for the terminal flow is not established by this observation.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


LSTATUS ControlMonitoring(int param_1,undefined8 param_2,undefined8 *param_3)

{
  void *_Memory;
  LSTATUS LVar1;
  undefined4 *puVar2;
  DWORD *_Memory_00;
  ulonglong uVar3;
  
                    /* 0x13d70  1  ControlMonitoring */
  _Memory = DAT_180084840;
  if (DAT_1800847e5 != '\0') {
    return 0x2f7;
  }
  if (param_1 == 1) {
    if (DAT_180084840 != (void *)0x0) {
      return 0x420;
    }
    puVar2 = malloc(0x2f28);
    if ((puVar2 != (undefined4 *)0x0) &&
       (_Memory_00 = FUN_180014d30(puVar2), _Memory_00 != (DWORD *)0x0)) {
      uVar3 = FUN_180015730(_Memory_00);
      if ((char)uVar3 != '\0') {
        return 0;
      }
      FUN_1800153e0((longlong)_Memory_00);
      free(_Memory_00);
      return 0x41e;
    }
    return 8;
  }
  if (param_1 == 2) {
    if (DAT_180084840 != (void *)0x0) {
      FUN_180015850(DAT_180084840);
      FUN_1800153e0((longlong)_Memory);
      free(_Memory);
      return 0;
    }
  }
  else {
    if (param_1 != 3) {
      if (param_1 == 4) {
        LVar1 = FUN_180013f00(1,param_2,param_3);
        return LVar1;
      }
      if (param_1 == 5) {
        LVar1 = FUN_180013f00(0,param_2,param_3);
        return LVar1;
      }
      return 0x41c;
    }
    if (param_3 == (undefined8 *)0x0) {
      return 0x57;
    }
    if (DAT_180084840 != (void *)0x0) {
      *param_3 = *(undefined8 *)((longlong)DAT_180084840 + 0x21b8);
      return 0;
    }
  }
  return 0x426;
}


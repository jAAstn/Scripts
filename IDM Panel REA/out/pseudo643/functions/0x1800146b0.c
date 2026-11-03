// rea decompile_all
// name: ControlMonitoring
// address: 0x1800146b0
// body: available
// range: 0x1800146b0-0x180014805 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Ghidra Listing reports a terminal call at 0x180014703 to 0x180014840 FUN_180014840 (external=false, thunk=false, hasNoReturn=false); fallthrough is excluded by Ghidra's flow model. The reason for the terminal flow is not established by this observation.; Ghidra Listing reports a terminal call at 0x180014713 to 0x180014840 FUN_180014840 (external=false, thunk=false, hasNoReturn=false); fallthrough is excluded by Ghidra's flow model. The reason for the terminal flow is not established by this observation.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


LSTATUS ControlMonitoring(int param_1,undefined8 param_2,undefined8 *param_3)

{
  LSTATUS LVar1;
  undefined2 *puVar2;
  ulonglong uVar3;
  
                    /* 0x146b0  1  ControlMonitoring */
  puVar2 = DAT_1800898c0;
  if (DAT_180089865 != '\0') {
    return 0x2f7;
  }
  if (param_1 == 1) {
    if (DAT_1800898c0 != (undefined2 *)0x0) {
      return 0x420;
    }
    puVar2 = malloc(0x2eb8);
    if ((puVar2 != (undefined2 *)0x0) &&
       (puVar2 = FUN_180015690(puVar2), puVar2 != (undefined2 *)0x0)) {
      uVar3 = FUN_180015fc0(puVar2);
      if ((char)uVar3 != '\0') {
        return 0;
      }
      FUN_180015c70((longlong)puVar2);
      free(puVar2);
      return 0x41e;
    }
    return 8;
  }
  if (param_1 == 2) {
    if (DAT_1800898c0 != (undefined2 *)0x0) {
      FUN_1800160e0(DAT_1800898c0);
      FUN_180015c70((longlong)puVar2);
      free(puVar2);
      return 0;
    }
  }
  else {
    if (param_1 != 3) {
      if (param_1 == 4) {
        LVar1 = FUN_180014840(1,param_2,param_3);
        return LVar1;
      }
      if (param_1 == 5) {
        LVar1 = FUN_180014840(0,param_2,param_3);
        return LVar1;
      }
      return 0x41c;
    }
    if (param_3 == (undefined8 *)0x0) {
      return 0x57;
    }
    if (DAT_1800898c0 != (undefined2 *)0x0) {
      *param_3 = *(undefined8 *)(DAT_1800898c0 + 0x10b4);
      return 0;
    }
  }
  return 0x426;
}


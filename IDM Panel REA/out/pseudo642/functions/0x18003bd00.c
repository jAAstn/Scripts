// rea decompile_all
// name: FUN_18003bd00
// address: 0x18003bd00
// body: available
// range: 0x18003bd00-0x18003bdd8 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_18003bd00(longlong param_1,undefined8 param_2,undefined1 param_3,uint param_4,char *param_5
                  )

{
  int iVar1;
  longlong *plVar2;
  ulonglong uVar3;
  uint local_res18;
  
  local_res18 = CONCAT31(local_res18._1_3_,param_3);
  iVar1 = sscanf(param_5,"%u");
  if (iVar1 < 1) {
    FUN_180038260(param_1,'\x01');
    FUN_180037dc0(param_1);
  }
  else {
    uVar3 = (ulonglong)local_res18;
    plVar2 = FUN_180037190((longlong *)(param_1 + 0x178),local_res18);
    if (plVar2 == (longlong *)0x0) {
      if ((param_4 & 0x20) == 0) {
        FUN_180040720(param_1,uVar3);
      }
    }
    else if ((param_4 & 0x20) == 0) {
      if (((param_4 & 0x80) != 0) || ((param_4 & 0x40) != 0)) {
        FUN_180036ba0((longlong)plVar2,(param_4 & 0x80) != 0,(byte)(param_4 >> 10) & 1);
      }
    }
    else {
      FUN_180036550(plVar2,'\0');
    }
  }
  return;
}


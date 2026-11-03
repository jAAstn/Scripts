// rea decompile_all
// name: FUN_180016eb0
// address: 0x180016eb0
// body: available
// range: 0x180016eb0-0x180016f00 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Ghidra Listing reports a terminal call at 0x180016eee to 0x180016f10 FUN_180016f10 (external=false, thunk=false, hasNoReturn=false); fallthrough is excluded by Ghidra's flow model. The reason for the terminal flow is not established by this observation.; Ghidra Listing reports a terminal call at 0x180016efb to 0x1800417a0 FUN_1800417a0 (external=false, thunk=false, hasNoReturn=false); fallthrough is excluded by Ghidra's flow model. The reason for the terminal flow is not established by this observation.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180016eb0(longlong param_1,longlong param_2,char param_3)

{
  longlong lVar1;
  char cVar2;
  
  lVar1 = *(int *)(*(longlong *)(param_2 + 8) + 8) + param_2;
  if ((*(byte *)(lVar1 + 0x50) & 1) == 0) {
    if ((*(byte *)(lVar1 + 0x50) & 4) != 0) {
      FUN_1800417a0(*(longlong *)(lVar1 + 0x58),param_2,param_3);
      return;
    }
  }
  else {
    cVar2 = -0x80;
    if (param_3 != -1) {
      if (param_3 == '\x03') {
        cVar2 = -0x7f;
      }
      else if (param_3 == '\x06') {
        cVar2 = '\x7f';
      }
      FUN_180016f10(param_1,*(undefined8 *)(lVar1 + 0x20),*(undefined4 *)(lVar1 + 0x28),cVar2);
      return;
    }
  }
  return;
}


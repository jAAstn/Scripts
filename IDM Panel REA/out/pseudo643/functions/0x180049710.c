// rea decompile_all
// name: FUN_180049710
// address: 0x180049710
// body: available
// range: 0x180049710-0x180049844 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Ghidra Listing reports a terminal call at 0x180049821 to 0x1800443f0 FUN_1800443f0 (external=false, thunk=false, hasNoReturn=false); fallthrough is excluded by Ghidra's flow model. The reason for the terminal flow is not established by this observation.; Ghidra Listing reports a terminal call at 0x180049840 to 0x1800443f0 FUN_1800443f0 (external=false, thunk=false, hasNoReturn=false); fallthrough is excluded by Ghidra's flow model. The reason for the terminal flow is not established by this observation.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180049710(longlong param_1,undefined8 param_2,char param_3)

{
  *(undefined1 *)(param_1 + 0x58) = 0;
  *(undefined8 *)(param_1 + 0x60) = 3;
  FUN_1800443f0(param_1,0x65,"~vimeo.com",10);
  FUN_1800443f0(param_1,0x66,"player\\.vimeo\\.com/video/\\d+",0x1c);
  FUN_1800443f0(param_1,0x6f,"player.vimeo.com",0x10);
  FUN_1800443f0(param_1,0x70,"^/video/",8);
  if (param_3 == '\0') {
    FUN_1800443f0(param_1,0x71,"\\bplayerConfig\\s*=\\s*\\{",0x17);
    FUN_1800443f0(param_1,0x72,"^(?:[^/]+|player\\.vimeo\\.com/video)/(\\d{2,})",0x2c);
    FUN_1800443f0(param_1,0x73,"$| video:scope $| video",0x17);
    FUN_1800443f0(param_1,0x74,"$> :scope >div.player",0x15);
    FUN_1800443f0(param_1,0x75,"$& div.vp-video $& div.vp-telecine",0x22);
    return;
  }
  FUN_1800443f0(param_1,0x71,"\"streams\":\\s*\\[",0xf);
  return;
}


// rea decompile_all
// name: FUN_180041cf0
// address: 0x180041cf0
// body: available
// range: 0x180041cf0-0x180041d58 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180041cf0(longlong param_1)

{
  longlong *plVar1;
  longlong *plVar2;
  longlong *plVar3;
  
  plVar1 = (longlong *)(param_1 + 0x178);
  plVar2 = (longlong *)*plVar1;
  if (plVar2 != plVar1) {
    plVar3 = plVar2 + -1;
    if (plVar2 == (longlong *)0x0) {
      plVar3 = (longlong *)0x0;
    }
    if (plVar3 != (longlong *)0x0) {
      while( true ) {
        if (((*(char *)((longlong)plVar3 + 0x76) != '\0') &&
            (*(char *)((longlong)plVar3 + 0x75) == '\0')) && ((int)plVar3[0xf] == 0)) {
                    /* WARNING: Could not recover jumptable at 0x000180041d51. Too many branches */
                    /* WARNING: Treating indirect jump as call */
          PostMessageW(plVar3[6],0x111,0x2712,0);
          return;
        }
        plVar2 = (longlong *)plVar3[1];
        if (plVar2 == plVar1) break;
        plVar3 = plVar2 + -1;
        if (plVar2 == (longlong *)0x0) {
          plVar3 = (longlong *)0x0;
        }
        if (plVar3 == (longlong *)0x0) {
          return;
        }
      }
    }
  }
  return;
}


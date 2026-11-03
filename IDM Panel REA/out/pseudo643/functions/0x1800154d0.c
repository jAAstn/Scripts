// rea decompile_all
// name: FUN_1800154d0
// address: 0x1800154d0
// body: available
// range: 0x1800154d0-0x1800155f5 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 * FUN_1800154d0(undefined8 *param_1,ulonglong param_2)

{
  *param_1 = RTMPRequest::vftable;
  *(undefined ***)((longlong)*(int *)(param_1[1] + 8) + 8 + (longlong)param_1) =
       RTMPRequest::vftable;
  if ((void *)param_1[0x3c] != (void *)0x0) {
    free((void *)param_1[0x3c]);
  }
  if ((undefined8 *)param_1[0x35] != &DAT_180089844) {
    free((void *)((longlong)param_1[0x35] + -4));
  }
  if ((undefined8 *)param_1[0x32] != &DAT_180089844) {
    free((undefined8 *)param_1[0x32]);
  }
  if ((undefined8 *)param_1[0x2f] != &DAT_180089844) {
    free((undefined8 *)param_1[0x2f]);
  }
  if ((undefined8 *)param_1[0x2c] != &DAT_180089844) {
    free((undefined8 *)param_1[0x2c]);
  }
  if ((undefined8 *)param_1[0x29] != &DAT_180089844) {
    free((undefined8 *)param_1[0x29]);
  }
  if ((undefined8 *)param_1[0x26] != &DAT_180089844) {
    free((undefined8 *)param_1[0x26]);
  }
  if ((undefined8 *)param_1[0x23] != &DAT_180089844) {
    free((undefined8 *)param_1[0x23]);
  }
  FUN_180014c90(param_1);
  FUN_18000fdb0(param_1 + 0x40);
  if ((param_2 & 1) != 0) {
    if ((param_2 & 4) == 0) {
      free(param_1);
      return param_1;
    }
    FUN_180006050();
  }
  return param_1;
}


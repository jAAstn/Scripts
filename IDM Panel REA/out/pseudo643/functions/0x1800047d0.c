// rea decompile_all
// name: FUN_1800047d0
// address: 0x1800047d0
// body: available
// range: 0x1800047d0-0x1800048a7 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_1800047d0(longlong *param_1,longlong *param_2,longlong *param_3)

{
  longlong *plVar1;
  
  if (param_3 == (longlong *)0x0) {
    return 0x80070057;
  }
  *param_3 = 0;
  if ((*param_2 != 0) || (param_2[1] != 0x46000000000000c0)) {
    if (((*param_2 == 0x20400) && (param_2[1] == 0x46000000000000c0)) ||
       ((*param_2 == 0x11d0c720a6ef9860 && (param_2[1] == -0x5635f2365fffc86d)))) {
      *param_3 = (longlong)param_1;
      (**(code **)(*param_1 + 8))();
      return 0;
    }
    if ((*param_2 != 0x11cfa42bdb01a1e3) || (param_2[1] != 0x64d02c5f8000208f)) {
      if ((*param_2 != 0x11cf83e9d10f6761) || (param_2[1] != 0x64d02c5f8000208f)) {
        return 0x80004002;
      }
      plVar1 = param_1 + 2;
      goto LAB_18000487d;
    }
  }
  plVar1 = param_1 + 1;
LAB_18000487d:
  if (param_1 == (longlong *)0x0) {
    plVar1 = (longlong *)0x0;
  }
  *param_3 = (longlong)plVar1;
  (**(code **)(*param_1 + 8))();
  return 0;
}


// rea decompile_all
// name: FUN_180025320
// address: 0x180025320
// body: available
// range: 0x180025320-0x18002541a inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Ghidra Listing reports a terminal call at 0x180025416 to 0x180026620 FUN_180026620 (external=false, thunk=false, hasNoReturn=false); fallthrough is excluded by Ghidra's flow model. The reason for the terminal flow is not established by this observation.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180025320(longlong param_1,longlong param_2)

{
  longlong lVar1;
  
  *(ulonglong *)(param_2 + 0x60) =
       (ulonglong)*(uint *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0x18 + param_1);
  *(undefined1 *)(param_2 + 0x58) = 1;
  *(ulonglong *)(param_2 + 0x70) =
       (ulonglong)*(uint *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0x20 + param_1);
  *(undefined1 *)(param_2 + 0x68) = 1;
  *(ulonglong *)(param_2 + 0x80) =
       (ulonglong)*(uint *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0x28 + param_1);
  *(undefined1 *)(param_2 + 0x78) = 1;
  lVar1 = *(longlong *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0x2c + param_1);
  *(undefined1 *)(param_2 + 0x88) = 3;
  *(ulonglong *)(param_2 + 0x90) = (lVar1 + 0xfe624e212ac18000U) / 10000;
  *(ulonglong *)(param_2 + 0xa0) = (ulonglong)*(byte *)(param_1 + 0xa0);
  *(undefined1 *)(param_2 + 0x98) = 0;
  *(ulonglong *)(param_2 + 0xb0) = (ulonglong)*(byte *)(param_1 + 0xb0);
  *(undefined1 *)(param_2 + 0xa8) = 0;
  lVar1 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8);
  if ((*(byte *)(lVar1 + 0x50 + param_1) & 4) != 0) {
    *(ulonglong *)(param_2 + 0xc0) = (ulonglong)*(uint *)(lVar1 + 0x60 + param_1);
    *(undefined1 *)(param_2 + 0xb8) = 1;
    *(undefined8 *)(param_2 + 0xd0) =
         *(undefined8 *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0x68 + param_1);
    *(undefined1 *)(param_2 + 200) = 3;
  }
  FUN_180026620(param_1,param_2);
  return;
}


// rea decompile_all
// name: FUN_180011620
// address: 0x180011620
// body: available
// range: 0x180011620-0x180011691 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_180011620(longlong param_1,longlong param_2,int param_3)

{
  uint uVar1;
  ulonglong uVar2;
  
  uVar1 = *(uint *)(param_1 + 0x18);
  uVar2 = (ulonglong)uVar1;
  if (uVar1 != 1) {
    if ((uVar1 == 2) && (*(uint **)(param_1 + 0x20) != (uint *)0x0)) {
      uVar2 = FUN_18001f0d0(*(uint **)(param_1 + 0x20),param_2,param_3);
      if ((int)uVar2 == 0) goto LAB_18001168a;
      uVar2 = FUN_1800015f8(*(longlong **)
                             ((longlong)
                              *(int *)(*(longlong *)(*(longlong *)(param_1 + 0x10) + 8) + 8) + 0xf0
                             + *(longlong *)(param_1 + 0x10)),0,0x180083128,0x180083150,0);
      if (uVar2 != 0) {
        *(undefined1 *)(uVar2 + 0x6d) = 1;
      }
    }
    return uVar2 & 0xffffffffffffff00;
  }
LAB_18001168a:
  return CONCAT71((int7)(uVar2 >> 8),1);
}


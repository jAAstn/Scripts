// rea decompile_all
// name: FUN_180028990
// address: 0x180028990
// body: available
// range: 0x180028990-0x180028adc inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_180028990(longlong param_1,longlong param_2)

{
  ulonglong uVar1;
  longlong lVar2;
  
  *(ulonglong *)(param_2 + 0x60) =
       (ulonglong)*(uint *)((longlong)*(int *)(*(longlong *)(param_1 + 0xa0) + 8) + 0xb0 + param_1);
  *(undefined1 *)(param_2 + 0x58) = 1;
  *(ulonglong *)(param_2 + 0x70) =
       (ulonglong)*(uint *)((longlong)*(int *)(*(longlong *)(param_1 + 0xa0) + 8) + 0xb8 + param_1);
  *(undefined1 *)(param_2 + 0x68) = 1;
  *(ulonglong *)(param_2 + 0x80) =
       (ulonglong)*(uint *)((longlong)*(int *)(*(longlong *)(param_1 + 0xa0) + 8) + 0xc0 + param_1);
  *(undefined1 *)(param_2 + 0x78) = 1;
  lVar2 = *(longlong *)((longlong)*(int *)(*(longlong *)(param_1 + 0xa0) + 8) + 0xc4 + param_1);
  *(undefined1 *)(param_2 + 0x88) = 3;
  *(ulonglong *)(param_2 + 0x90) = (lVar2 + 0xfe624e212ac18000U) / 10000;
  *(undefined1 *)(param_2 + 0x98) = 0;
  *(undefined8 *)(param_2 + 0xa0) = 1;
  *(undefined1 *)(param_2 + 0xa8) = 0;
  *(undefined8 *)(param_2 + 0xb0) = 4;
  lVar2 = (longlong)*(int *)(*(longlong *)(param_1 + 0xa0) + 8);
  if ((*(byte *)(lVar2 + 0xe8 + param_1) & 4) != 0) {
    *(ulonglong *)(param_2 + 0xc0) = (ulonglong)*(uint *)(lVar2 + 0xf8 + param_1);
    *(undefined1 *)(param_2 + 0xb8) = 1;
    *(undefined8 *)(param_2 + 0xd0) =
         *(undefined8 *)((longlong)*(int *)(*(longlong *)(param_1 + 0xa0) + 8) + 0x100 + param_1);
    *(undefined1 *)(param_2 + 200) = 3;
  }
  uVar1 = FUN_180025ae0(param_1,param_2);
  if ((char)uVar1 != '\0') {
    uVar1 = FUN_18002d5a0((longlong *)(param_1 + 0xf0),param_2);
    if ((char)uVar1 != '\0') {
      return CONCAT71((int7)(uVar1 >> 8),1);
    }
  }
  return uVar1 & 0xffffffffffffff00;
}


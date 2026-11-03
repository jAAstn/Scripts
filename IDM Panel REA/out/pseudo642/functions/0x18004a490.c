// rea decompile_all
// name: FUN_18004a490
// address: 0x18004a490
// body: available
// range: 0x18004a490-0x18004a545 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 * FUN_18004a490(void)

{
  undefined8 *puVar1;
  
  puVar1 = malloc(0xc0);
  if (puVar1 != (undefined8 *)0x0) {
    puVar1[3] = &DAT_1800847c4;
    puVar1[1] = &DAT_180076b80;
    *(undefined4 *)(puVar1 + 0x17) = 1;
    *(undefined2 *)(puVar1 + 2) = 1;
    puVar1[4] = 0;
    *(undefined2 *)(puVar1 + 5) = 0;
    *puVar1 = YouTubeRecord::vftable;
    puVar1[6] = 0;
    puVar1[7] = 0;
    *(undefined4 *)(puVar1 + 8) = 0;
    puVar1[9] = 0;
    *(undefined4 *)(puVar1 + 10) = 0;
    puVar1[0xb] = &DAT_1800847c4;
    puVar1[0xc] = 0;
    *(undefined2 *)(puVar1 + 0xd) = 0;
    puVar1[0xe] = &DAT_1800847c4;
    puVar1[0xf] = 0;
    *(undefined2 *)(puVar1 + 0x10) = 0;
    puVar1[0x11] = &DAT_1800847c4;
    puVar1[0x12] = 0;
    *(undefined2 *)(puVar1 + 0x13) = 0;
    puVar1[0x14] = &DAT_1800847c4;
    puVar1[0x15] = 0;
    *(undefined2 *)(puVar1 + 0x16) = 0;
    return puVar1;
  }
  return (undefined8 *)0x0;
}


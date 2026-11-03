// rea decompile_all
// name: FUN_18001b380
// address: 0x18001b380
// body: available
// range: 0x18001b380-0x18001b44c inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


/* WARNING: Restarted to delay deadcode elimination for space: register */

void FUN_18001b380(longlong param_1,char param_2)

{
  _SYSTEMTIME local_18;
  
  if ((*(char *)(param_1 + 0x11ad) != '\0') && (param_2 == '\0')) {
    return;
  }
  if (*(longlong *)(param_1 + 0x2ef8) != 0) {
    GetLocalTime(&local_18);
    if (*(char *)(param_1 + 0x2f00) == '\a') {
      fprintf(*(FILE **)(param_1 + 0x2ef8),"\r\n------------------------- {%I64u} %zu bytes\r\n",
              *(undefined8 *)(param_1 + 0x2f10),*(undefined8 *)(param_1 + 0x2f20));
    }
    fprintf(*(FILE **)(param_1 + 0x2ef8),
            "[%04d-%02d-%02d %02d:%02d:%02d.%03d] Traffic recording ended\r\n",
            (ulonglong)local_18.wYear,(ulonglong)local_18.wMonth);
    fclose(*(FILE **)(param_1 + 0x2ef8));
    *(undefined8 *)(param_1 + 0x2ef8) = 0;
  }
  return;
}


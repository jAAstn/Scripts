// rea decompile_all
// name: FUN_180047970
// address: 0x180047970
// body: available
// range: 0x180047970-0x180047b48 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180047970(void)

{
  uint uVar1;
  HMODULE pHVar2;
  
  if (DAT_18008c190 == '\0') {
    pHVar2 = GetModuleHandleW(L"KERNEL32.DLL");
    if ((pHVar2 != (HMODULE)0x0) && (uVar1 = FUN_180009540(), 0x5ffffff < uVar1)) {
      DAT_180084820 = GetProcAddress(pHVar2,"QueryFullProcessImageNameW");
    }
    if ((DAT_180084820 == (FARPROC)0x0) &&
       (pHVar2 = GetModuleHandleW(L"PSAPI.DLL"), pHVar2 != (HMODULE)0x0)) {
      uVar1 = FUN_180009540();
      if (0x500ffff < uVar1) {
        DAT_180084818 = GetProcAddress(pHVar2,"GetProcessImageFileNameW");
      }
      DAT_180084810 = GetProcAddress(pHVar2,"GetModuleFileNameExW");
    }
    pHVar2 = GetModuleHandleW(L"NTDLL.DLL");
    if (pHVar2 != (HMODULE)0x0) {
      DAT_180084828 = GetProcAddress(pHVar2,"NtQueryInformationProcess");
      DAT_1800848a8 = GetProcAddress(pHVar2,"NtQuerySystemInformation");
    }
    pHVar2 = (HMODULE)FUN_180009e20();
    if (pHVar2 != (HMODULE)0x0) {
      DAT_1800858c0 = GetProcAddress(pHVar2,"GetScaleFactorForMonitor");
      DAT_1800858b8 = GetProcAddress(pHVar2,"RegisterScaleChangeEvent");
      DAT_1800858b0 = GetProcAddress(pHVar2,"UnregisterScaleChangeEvent");
    }
    pHVar2 = GetModuleHandleW(L"MSVCRT.DLL");
    if (pHVar2 != (HMODULE)0x0) {
      DAT_1800847f8 = GetProcAddress(pHVar2,"_vsnprintf_l");
      DAT_1800847e8 = GetProcAddress(pHVar2,"_vsnwprintf_l");
      DAT_180084800 = GetProcAddress(pHVar2,"_vscprintf_l");
      DAT_1800847f0 = GetProcAddress(pHVar2,"_vscwprintf_l");
      DAT_180084808 = GetProcAddress(pHVar2,"_sscanf_l");
    }
    DAT_18008c190 = '\x01';
  }
  return;
}


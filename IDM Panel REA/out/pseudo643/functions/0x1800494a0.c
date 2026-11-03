// rea decompile_all
// name: FUN_1800494a0
// address: 0x1800494a0
// body: available
// range: 0x1800494a0-0x180049678 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_1800494a0(void)

{
  uint uVar1;
  HMODULE pHVar2;
  
  if (DAT_18008ffa0 == '\0') {
    pHVar2 = GetModuleHandleW(L"KERNEL32.DLL");
    if ((pHVar2 != (HMODULE)0x0) && (uVar1 = FUN_180009780(), 0x5ffffff < uVar1)) {
      DAT_1800898a0 = GetProcAddress(pHVar2,"QueryFullProcessImageNameW");
    }
    if ((DAT_1800898a0 == (FARPROC)0x0) &&
       (pHVar2 = GetModuleHandleW(L"PSAPI.DLL"), pHVar2 != (HMODULE)0x0)) {
      uVar1 = FUN_180009780();
      if (0x500ffff < uVar1) {
        DAT_180089898 = GetProcAddress(pHVar2,"GetProcessImageFileNameW");
      }
      DAT_180089890 = GetProcAddress(pHVar2,"GetModuleFileNameExW");
    }
    pHVar2 = GetModuleHandleW(L"NTDLL.DLL");
    if (pHVar2 != (HMODULE)0x0) {
      DAT_1800898a8 = GetProcAddress(pHVar2,"NtQueryInformationProcess");
      DAT_180089928 = GetProcAddress(pHVar2,"NtQuerySystemInformation");
    }
    pHVar2 = (HMODULE)FUN_18000a060();
    if (pHVar2 != (HMODULE)0x0) {
      DAT_180089940 = GetProcAddress(pHVar2,"GetScaleFactorForMonitor");
      DAT_180089938 = GetProcAddress(pHVar2,"RegisterScaleChangeEvent");
      DAT_180089930 = GetProcAddress(pHVar2,"UnregisterScaleChangeEvent");
    }
    pHVar2 = GetModuleHandleW(L"MSVCRT.DLL");
    if (pHVar2 != (HMODULE)0x0) {
      DAT_180089878 = GetProcAddress(pHVar2,"_vsnprintf_l");
      DAT_180089868 = GetProcAddress(pHVar2,"_vsnwprintf_l");
      DAT_180089880 = GetProcAddress(pHVar2,"_vscprintf_l");
      DAT_180089870 = GetProcAddress(pHVar2,"_vscwprintf_l");
      DAT_180089888 = GetProcAddress(pHVar2,"_sscanf_l");
    }
    DAT_18008ffa0 = '\x01';
  }
  return;
}


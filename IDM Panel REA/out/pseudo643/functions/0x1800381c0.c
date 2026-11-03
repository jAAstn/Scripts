// rea decompile_all
// name: FUN_1800381c0
// address: 0x1800381c0
// body: available
// range: 0x1800381c0-0x18003832b inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


/* WARNING: Globals starting with '_' overlap smaller symbols at the same address */

bool FUN_1800381c0(void)

{
  DWORD DVar1;
  HMODULE hModule;
  wchar_t *pwVar2;
  FARPROC pFVar3;
  WCHAR local_238 [284];
  
  if (DAT_180089900 != (FARPROC)0x0) {
    return true;
  }
  hModule = DAT_1800898b8;
  if (DAT_1800898b8 == (HMODULE)0x0) {
    hModule = GetModuleHandleW((LPCWSTR)0x0);
  }
  DVar1 = GetModuleFileNameW(hModule,local_238,0x104);
  if (DVar1 != 0) {
    DVar1 = GetLastError();
    if (DVar1 != 0x7a) {
      pwVar2 = wcsrchr(local_238,L'\\');
      if (pwVar2 == (wchar_t *)0x0) {
        pwVar2 = local_238;
      }
      else {
        pwVar2 = pwVar2 + 1;
      }
      builtin_wcsncpy(pwVar2,L"IDMBRBTN64.DLL",0xf);
      DAT_1800898f8 = LoadLibraryExW(local_238,(HANDLE)0x0,DAT_1800898b0);
      if (DAT_1800898f8 != (HMODULE)0x0) {
        pFVar3 = GetProcAddress(DAT_1800898f8,"GetVersionInfo");
        if (pFVar3 == (FARPROC)0x0) {
          _DAT_180089908 = CONCAT62(DAT_180089908_2,0x30);
        }
        else {
          _DAT_180089908 = (*pFVar3)(0);
        }
        DAT_180089900 = GetProcAddress(DAT_1800898f8,"CreateIDMButton3");
        if (DAT_180089900 != (FARPROC)0x0) {
          DAT_1800898f0 = GetProcAddress(DAT_1800898f8,"CreateDownlSelWtIDMButton");
          return DAT_180089900 != (FARPROC)0x0;
        }
        FreeLibrary(DAT_1800898f8);
        DAT_1800898f8 = (HMODULE)0x0;
      }
    }
  }
  return DAT_180089900 != (FARPROC)0x0;
}


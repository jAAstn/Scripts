// rea decompile_all
// name: FUN_18001a1d0
// address: 0x18001a1d0
// body: available
// range: 0x18001a1d0-0x18001a2fe inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_18001a1d0(longlong param_1,char param_2)

{
  int *lpData;
  PHKEY phkResult;
  int iVar1;
  int extraout_EAX;
  LSTATUS LVar2;
  HKEY local_res8;
  __time64_t _Var3;
  
  lpData = (int *)(param_1 + 0x1190);
  iVar1 = *lpData;
  local_res8 = (HKEY)0x0;
  _Var3 = _time64((__time64_t *)0x0);
  extraout_EAX = (int)_Var3;
  *lpData = extraout_EAX;
  if (extraout_EAX == iVar1) {
    *lpData = extraout_EAX + 1;
  }
  if (param_2 != '\0') {
    LVar2 = RegOpenKeyExW((HKEY)0xffffffff80000001,L"SOFTWARE\\DownloadManager",0,4,&local_res8);
    if (LVar2 == 0) {
      phkResult = (PHKEY)(param_1 + 0x2270);
      if (*phkResult != (HKEY)0x0) {
        RegCloseKey(*phkResult);
      }
      LVar2 = RegCreateKeyExW(local_res8,L"ConfigTime",0,(LPWSTR)0x0,0,0x2001b,
                              (LPSECURITY_ATTRIBUTES)0x0,phkResult,(LPDWORD)0x0);
      if (LVar2 == 0) {
        RegSetValueExW(*phkResult,(LPCWSTR)0x0,0,4,(BYTE *)lpData,4);
        if (*(HANDLE *)(param_1 + 0x2260) != (HANDLE)0x0) {
          RegNotifyChangeKeyValue(*phkResult,1,5,*(HANDLE *)(param_1 + 0x2260),1);
        }
      }
    }
  }
  if (local_res8 != (HKEY)0x0) {
    RegCloseKey(local_res8);
  }
  return;
}


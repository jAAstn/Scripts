// rea decompile_all
// name: FUN_180009d00
// address: 0x180009d00
// body: available
// range: 0x180009d00-0x180009e1d inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


/* WARNING: Function: __chkstk replaced with injection: alloca_probe */

DWORD FUN_180009d00(undefined8 param_1)

{
  DWORD *pDVar1;
  BOOL BVar2;
  DWORD DVar3;
  int iVar4;
  DWORD dwProcessId;
  HANDLE hProcess;
  wchar_t *pwVar5;
  uint uVar6;
  undefined8 local_res8;
  WCHAR local_1228 [260];
  undefined2 local_1020;
  DWORD local_1018 [1022];
  undefined8 uStack_20;
  
  uStack_20 = 0x180009d1d;
  local_res8 = param_1;
  BVar2 = EnumProcesses(local_1018,0x1000,(LPDWORD)&local_res8);
  if (BVar2 == 0) {
LAB_180009e00:
    dwProcessId = 0;
  }
  else {
    pDVar1 = local_1018;
    local_1020 = 0;
    uVar6 = (uint)local_res8 >> 2;
    do {
      do {
        do {
          if (uVar6 == 0) goto LAB_180009e00;
          dwProcessId = *pDVar1;
          pDVar1 = pDVar1 + 1;
          uVar6 = uVar6 - 1;
        } while ((dwProcessId == 0) ||
                (hProcess = OpenProcess(0x410,0,dwProcessId), hProcess == (HANDLE)0x0));
        DVar3 = GetModuleBaseNameW(hProcess,(HMODULE)0x0,local_1228,0x104);
        local_res8 = CONCAT44(local_res8._4_4_,DVar3);
        CloseHandle(hProcess);
      } while ((uint)local_res8 == 0);
      pwVar5 = wcsrchr(local_1228,L'.');
      if (local_1228 < pwVar5) {
        *pwVar5 = L'\0';
      }
      iVar4 = _wcsicmp(local_1228,L"ApplicationFrameHost");
    } while (iVar4 != 0);
  }
  return dwProcessId;
}


// rea decompile_all
// name: FUN_180048f60
// address: 0x180048f60
// body: available
// range: 0x180048f60-0x1800490b2 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


DWORD FUN_180048f60(DWORD param_1)

{
  uint uVar1;
  BOOL BVar2;
  int iVar3;
  DWORD DVar4;
  HANDLE pvVar5;
  _FILETIME local_res10;
  _FILETIME local_res18;
  _FILETIME local_res20;
  _FILETIME local_58;
  undefined1 local_50 [40];
  DWORD local_28;
  
  if (DAT_1800898a8 != (code *)0x0) {
    uVar1 = FUN_180009780();
    local_res18.dwLowDateTime = 0;
    local_res18.dwHighDateTime = 0;
    iVar3 = -0x3fffffff;
    DVar4 = 0x1000;
    if (uVar1 < 0x6000000) {
      DVar4 = 0x400;
    }
    pvVar5 = OpenProcess(DVar4,0,param_1);
    if (pvVar5 != (HANDLE)0x0) {
      BVar2 = GetProcessTimes(pvVar5,&local_res20,&local_res10,&local_res10,&local_res10);
      if (BVar2 != 0) {
        iVar3 = (*DAT_1800898a8)(pvVar5,0,local_50,0x30,0);
      }
      CloseHandle(pvVar5);
      if (iVar3 == 0) {
        pvVar5 = OpenProcess(DVar4,0,local_28);
        if (pvVar5 != (HANDLE)0x0) {
          BVar2 = GetProcessTimes(pvVar5,&local_58,&local_res18,&local_res10,&local_res10);
          if ((BVar2 != 0) &&
             (((longlong)local_res20 <= (longlong)local_58 || (local_res18 != (_FILETIME)0x0)))) {
            local_28 = 0;
          }
          CloseHandle(pvVar5);
          return local_28;
        }
        DVar4 = GetLastError();
        if (DVar4 != 0x57) {
          return local_28;
        }
      }
    }
  }
  return 0;
}


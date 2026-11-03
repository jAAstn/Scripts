// rea decompile_all
// name: FUN_180016210
// address: 0x180016210
// body: available
// range: 0x180016210-0x1800162c6 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


uint FUN_180016210(u_short *param_1)

{
  uint uVar1;
  DWORD DVar2;
  tagMSG local_38;
  
  uVar1 = CoInitialize((LPVOID)0x0);
  if ((int)uVar1 < 0) {
    FUN_180016d80(param_1,(HANDLE)0x0);
    FUN_1800044d0((longlong *)(param_1 + 0x1064));
    return uVar1 & 0xffff;
  }
  FUN_18005ca30((longlong)param_1);
  PeekMessageW(&local_38,(HWND)0x0,0x400,0x400,0);
  FUN_1800163c0((longlong)param_1);
  FUN_1800162d0(param_1);
  if (*(HANDLE *)(param_1 + 0x10b8) != (HANDLE)0x0) {
    ResumeThread(*(HANDLE *)(param_1 + 0x10b8));
  }
  DVar2 = FUN_180016490(param_1);
  FUN_180016d80(param_1,(HANDLE)0x0);
  FUN_1800044d0((longlong *)(param_1 + 0x1064));
  CoUninitialize();
  return DVar2;
}


// rea decompile_all
// name: FUN_1800170a0
// address: 0x1800170a0
// body: available
// range: 0x1800170a0-0x18001733f inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_1800170a0(longlong param_1)

{
  DWORD DVar1;
  int iVar2;
  HANDLE local_res8 [4];
  tagMSG local_38;
  
  local_res8[0] = *(HANDLE *)(param_1 + 0x21b8);
  if (local_res8[0] == (HANDLE)0x0) {
    return 0x236;
  }
  if (DAT_180084860 == (HWINEVENTHOOK)0x0) {
    DAT_180084860 = SetWinEventHook(3,3,(HMODULE)0x0,(WINEVENTPROC)&LAB_180017340,0,0,0);
  }
  if (DAT_180084858 == (HWINEVENTHOOK)0x0) {
    DAT_180084858 = SetWinEventHook(0x8005,0x8005,(HMODULE)0x0,(WINEVENTPROC)&LAB_180017340,0,0,0);
  }
  if ((((DAT_180084850 == (HHOOK)0x0) && ((*(byte *)(DAT_180084840 + 0x119c) & 2) == 0)) &&
      (DAT_180084850 = SetWindowsHookExW(0xd,FUN_180017380,(HINSTANCE)0x0,0),
      DAT_180084850 == (HHOOK)0x0)) && (DVar1 = GetLastError(), DVar1 == 0x594)) {
    DAT_180084850 = SetWindowsHookExW(0xd,FUN_180017380,DAT_180084838,0);
  }
  if (((DAT_180084848 == (HHOOK)0x0) && ((*(byte *)(DAT_180084840 + 0x119c) & 2) == 0)) &&
     ((DAT_180084848 = SetWindowsHookExW(0xe,FUN_180017380,(HINSTANCE)0x0,0),
      DAT_180084848 == (HHOOK)0x0 && (DVar1 = GetLastError(), DVar1 == 0x594)))) {
    DAT_180084848 = SetWindowsHookExW(0xe,FUN_180017380,DAT_180084838,0);
  }
  DVar1 = MsgWaitForMultipleObjects(1,local_res8,0,0xffffffff,0x1cff);
  while (DVar1 == 1) {
    iVar2 = PeekMessageW(&local_38,(HWND)0x0,0,0,1);
    while (iVar2 != 0) {
      TranslateMessage(&local_38);
      DispatchMessageW(&local_38);
      if ((local_38.hwnd == (HWND)0x0) && (local_38.message == 0x10)) goto LAB_1800172d0;
      iVar2 = PeekMessageW(&local_38,(HWND)0x0,0,0,1);
    }
    DVar1 = MsgWaitForMultipleObjects(1,local_res8,0,0xffffffff,0x1cff);
  }
LAB_1800172d0:
  if (DAT_180084860 != (HWINEVENTHOOK)0x0) {
    UnhookWinEvent(DAT_180084860);
    DAT_180084860 = (HWINEVENTHOOK)0x0;
  }
  if (DAT_180084858 != (HWINEVENTHOOK)0x0) {
    UnhookWinEvent(DAT_180084858);
    DAT_180084858 = (HWINEVENTHOOK)0x0;
  }
  if (DAT_180084850 != (HHOOK)0x0) {
    UnhookWindowsHookEx(DAT_180084850);
    DAT_180084850 = (HHOOK)0x0;
  }
  if (DAT_180084848 != (HHOOK)0x0) {
    UnhookWindowsHookEx(DAT_180084848);
    DAT_180084848 = (HHOOK)0x0;
  }
  return 0;
}


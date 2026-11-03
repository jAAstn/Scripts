// rea decompile_all
// name: FUN_180046cd0
// address: 0x180046cd0
// body: available
// range: 0x180046cd0-0x180046de0 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_180046cd0(undefined8 param_1,HWND param_2,undefined8 param_3)

{
  BOOL BVar1;
  int iVar2;
  ulonglong in_RAX;
  HMONITOR hMonitor;
  HDC hdc;
  undefined8 uVar3;
  undefined4 extraout_var;
  longlong local_58;
  undefined8 local_50;
  undefined8 local_48;
  undefined8 uStack_40;
  tagMONITORINFO local_38;
  
  if (param_2 != (HWND)0x0) {
    local_38.cbSize = 0x28;
    local_38.rcMonitor.left = 0;
    local_58 = 0;
    uStack_40 = 0;
    local_48 = 0;
    local_38.rcMonitor.top = 0;
    local_38.rcMonitor.right = 0;
    local_38.rcMonitor.bottom = 0;
    local_38.rcWork.left = 0;
    local_38.rcWork.top = 0;
    local_38.rcWork.right = 0;
    local_38.rcWork.bottom = 0;
    local_38.dwFlags = 0;
    local_50 = param_3;
    hMonitor = MonitorFromWindow(param_2,2);
    if (hMonitor != (HMONITOR)0x0) {
      BVar1 = GetMonitorInfoW(hMonitor,&local_38);
      if (BVar1 != 0) {
        local_48 = CONCAT44(local_38.rcMonitor.top,local_38.rcMonitor.left);
        uStack_40 = CONCAT44(local_38.rcMonitor.bottom,local_38.rcMonitor.right);
        goto LAB_180046d88;
      }
    }
    hdc = GetDC(param_2);
    in_RAX = 0;
    if (hdc != (HDC)0x0) {
      iVar2 = GetDeviceCaps(hdc,8);
      uStack_40 = CONCAT44(uStack_40._4_4_,iVar2);
      iVar2 = GetDeviceCaps(hdc,10);
      uStack_40 = CONCAT44(iVar2,(undefined4)uStack_40);
      ReleaseDC(param_2,hdc);
LAB_180046d88:
      uVar3 = FUN_180046c10(param_2,&local_58);
      if ((int)uVar3 != 0) {
        BVar1 = EnumChildWindows(param_2,FUN_180046c10,(LPARAM)&local_58);
        uVar3 = CONCAT44(extraout_var,BVar1);
      }
      *(bool *)param_1 = local_58 != 0;
      return CONCAT71((int7)((ulonglong)uVar3 >> 8),1);
    }
  }
  return in_RAX & 0xffffffffffffff00;
}


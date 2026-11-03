// rea decompile_all
// name: FUN_180017740
// address: 0x180017740
// body: available
// range: 0x180017740-0x18001783f inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined2 * FUN_180017740(longlong param_1,HWND param_2)

{
  BOOL BVar1;
  HMONITOR hMonitor;
  undefined2 *puVar2;
  undefined2 *puVar3;
  tagMONITORINFO local_38;
  
  hMonitor = MonitorFromWindow(param_2,2);
  if (hMonitor != (HMONITOR)0x0) {
    puVar2 = *(undefined2 **)(param_1 + 0x2280);
    puVar3 = puVar2 + (longlong)*(int *)(param_1 + 0x2288) * 0x10;
    for (; puVar2 < puVar3; puVar2 = puVar2 + 0x10) {
      if (*(HMONITOR *)(puVar2 + 4) == hMonitor) {
        return puVar2;
      }
    }
    puVar2 = FUN_180017840((longlong *)(param_1 + 0x2280));
    if (puVar2 != (undefined2 *)0x0) {
      *(short *)(param_1 + 0x23d8) = *(short *)(param_1 + 0x23d8) + 1;
      *puVar2 = *(undefined2 *)(param_1 + 0x23d8);
      *(HMONITOR *)(puVar2 + 4) = hMonitor;
      local_38.cbSize = 0x28;
      local_38.rcMonitor.left = 0;
      local_38.rcMonitor.top = 0;
      local_38.rcMonitor.right = 0;
      local_38.rcMonitor.bottom = 0;
      local_38.rcWork.left = 0;
      local_38.rcWork.top = 0;
      local_38.rcWork.right = 0;
      local_38.rcWork.bottom = 0;
      local_38.dwFlags = 0;
      BVar1 = GetMonitorInfoW(hMonitor,&local_38);
      if ((BVar1 != 0) && ((local_38._32_8_ & 0x100000000) != 0)) {
        *(undefined1 *)(puVar2 + 0xc) = 1;
      }
      if (DAT_1800858c0 != (code *)0x0) {
        (*DAT_1800858c0)(hMonitor,puVar2 + 8);
      }
      *(uint *)(puVar2 + 10) = (uint)*(ushort *)(param_1 + 0x119a) * *(int *)(puVar2 + 8);
      return puVar2;
    }
  }
  return (undefined2 *)0x0;
}


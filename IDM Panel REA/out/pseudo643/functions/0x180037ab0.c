// rea decompile_all
// name: FUN_180037ab0
// address: 0x180037ab0
// body: available
// range: 0x180037ab0-0x180037bc3 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180037ab0(longlong param_1,int *param_2,char param_3)

{
  int iVar1;
  tagPOINT local_res10;
  tagRECT local_18;
  
  if ((*param_2 < param_2[2]) && (param_2[1] < param_2[3])) {
    local_18.right = 0;
    local_18.bottom = 0;
    local_18.left = 0;
    local_18.top = 0;
    local_res10.x = 0;
    local_res10.y = 0;
    GetWindowRect(*(HWND *)(param_1 + 0x38),&local_18);
    ClientToScreen(*(HWND *)(param_1 + 0x38),&local_res10);
    iVar1 = local_res10.x - local_18.left;
    local_res10.y = local_res10.y - local_18.top;
    local_res10.x = iVar1;
    local_18.top = param_2[1] - local_res10.y;
    local_18.left = *param_2 - iVar1;
    local_18.bottom = param_2[3] - local_res10.y;
    local_18.right = param_2[2] - iVar1;
    if (param_3 != '\0') {
      OffsetRect(&local_18,*(int *)(param_1 + 0x40),
                 *(int *)(param_1 + 0x44) - *(int *)(param_1 + 0x70));
    }
    if ((*(longlong *)(param_1 + 0x60) != local_18._0_8_) ||
       (*(longlong *)(param_1 + 0x68) != local_18._8_8_)) {
      if (*(char *)(param_1 + 0x20) != '\0') {
        *(undefined1 *)(param_1 + 0x20) = 0;
        *(undefined1 *)(param_1 + 0x76) = 1;
      }
      *(LONG *)(param_1 + 0x60U) = local_18.left;
      *(LONG *)(param_1 + 100) = local_18.top;
      *(LONG *)(param_1 + 0x68) = local_18.right;
      *(LONG *)(param_1 + 0x6c) = local_18.bottom;
      if ((*(HWND *)(param_1 + 0x30) != (HWND)0x0) && (*(char *)(param_1 + 0x76) != '\0')) {
        SendMessageW(*(HWND *)(param_1 + 0x30),0x40b,param_1 + 0x60U,param_1 + 0x40);
      }
    }
  }
  return;
}


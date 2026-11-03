// rea decompile_all
// name: FUN_180036d20
// address: 0x180036d20
// body: available
// range: 0x180036d20-0x180036db3 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180036d20(longlong param_1,tagRECT *param_2)

{
  longlong *lParam;
  int iVar1;
  tagRECT tVar2;
  tagRECT tVar3;
  longlong lVar4;
  tagRECT local_18;
  
  local_18 = *param_2;
  if ((param_2->right <= local_18.left) || (lVar4 = local_18._8_8_, local_18.bottom <= local_18.top)
     ) {
    GetClientRect(*(HWND *)(param_1 + 0x38),&local_18);
    lVar4 = local_18._8_8_;
  }
  tVar2 = local_18;
  lParam = (longlong *)(param_1 + 0x40);
  iVar1 = local_18.top + *(int *)(param_1 + 0x70);
  local_18.top = iVar1;
  tVar3 = local_18;
  if ((*lParam != local_18._0_8_) || (*(longlong *)(param_1 + 0x48) != lVar4)) {
    local_18.right = tVar2.right;
    local_18.bottom = tVar2.bottom;
    *(LONG *)lParam = local_18.left;
    *(int *)(param_1 + 0x44) = iVar1;
    *(LONG *)(param_1 + 0x48) = local_18.right;
    *(LONG *)(param_1 + 0x4c) = local_18.bottom;
    if ((*(HWND *)(param_1 + 0x30) != (HWND)0x0) && (*(char *)(param_1 + 0x76) != '\0')) {
      local_18 = tVar3;
      SendMessageW(*(HWND *)(param_1 + 0x30),0x40b,param_1 + 0x60,(LPARAM)lParam);
    }
  }
  return;
}


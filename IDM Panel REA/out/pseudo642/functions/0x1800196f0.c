// rea decompile_all
// name: FUN_1800196f0
// address: 0x1800196f0
// body: available
// range: 0x1800196f0-0x1800198af inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_1800196f0(longlong param_1)

{
  int iVar1;
  DWORD DVar2;
  BOOL BVar3;
  ulonglong in_RAX;
  undefined4 extraout_var;
  undefined4 extraout_var_00;
  undefined8 uVar4;
  uint local_res8 [2];
  DWORD local_res10 [2];
  LPVOID local_res18 [2];
  _stat64 local_858;
  undefined **local_818;
  undefined1 *local_810;
  undefined1 *local_808;
  undefined1 local_800 [2024];
  
  if (*(int *)(param_1 + 0x13d0) == 0) {
LAB_1800198a5:
    return in_RAX & 0xffffffffffffff00;
  }
  iVar1 = _wstat64(*(wchar_t **)(param_1 + 0x13c8),&local_858);
  in_RAX = CONCAT44(extraout_var,iVar1);
  if (iVar1 < 0) goto LAB_1800198a5;
  if (*(longlong *)(param_1 + 0x13e0) == local_858.st_mtime) {
    return CONCAT71((int7)((ulonglong)local_858.st_mtime >> 8),1);
  }
  *(__time64_t *)(param_1 + 0x13e0) = local_858.st_mtime;
  DVar2 = GetFileVersionInfoSizeW(*(LPCWSTR *)(param_1 + 0x13c8),local_res10);
  in_RAX = CONCAT44(extraout_var_00,DVar2);
  if (DVar2 == 0) goto LAB_1800198a5;
  local_810 = local_800;
  local_808 = (undefined1 *)0x7e0;
  local_818 = AutoBuffer<2016>::vftable;
  local_res8[0] = DVar2;
  if ((ulonglong)DVar2 < 0x7e1) {
LAB_1800197c6:
    BVar3 = GetFileVersionInfoW(*(LPCWSTR *)(param_1 + 0x13c8),local_res10[0],(DWORD)in_RAX,
                                local_810);
    if ((BVar3 != 0) && (BVar3 = VerQueryValueW(local_810,L"\\",local_res18,local_res8), BVar3 != 0)
       ) {
      *(uint *)(param_1 + 0x1194) =
           (((*(uint *)((longlong)local_res18[0] + 8) >> 0x10 & 0xff) << 8 |
            *(uint *)((longlong)local_res18[0] + 8) & 0xff) << 8 |
           *(uint *)((longlong)local_res18[0] + 0xc) >> 0x10 & 0xff) << 8 |
           *(uint *)((longlong)local_res18[0] + 0xc) & 0xff;
      uVar4 = 1;
      goto LAB_180019856;
    }
  }
  else {
    local_810 = malloc((ulonglong)DVar2);
    local_808 = (undefined1 *)0x0;
    if (local_810 != (undefined1 *)0x0) {
      local_808 = (undefined1 *)(ulonglong)DVar2;
      in_RAX = (ulonglong)local_res8[0];
      goto LAB_1800197c6;
    }
  }
  uVar4 = 0;
LAB_180019856:
  local_818 = MemBuffer::vftable;
  if (local_810 == local_800) {
    local_810 = (undefined1 *)0x0;
  }
  if (local_810 != (undefined1 *)0x0) {
    free(local_810);
  }
  return uVar4;
}


// rea decompile_all
// name: FUN_1800099f0
// address: 0x1800099f0
// body: available
// range: 0x1800099f0-0x180009ccd inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


/* WARNING: Restarted to delay deadcode elimination for space: register */

undefined8 * FUN_1800099f0(undefined8 *param_1,undefined8 *param_2)

{
  DWORD DVar1;
  BOOL BVar2;
  void *pvVar3;
  void *_Dst;
  uint uVar4;
  undefined8 *_Dst_00;
  int iVar5;
  ulonglong uVar6;
  DWORD local_res10 [2];
  DWORD local_res18 [2];
  ushort *local_res20;
  void *local_8c8;
  undefined8 *local_8c0;
  undefined8 local_8b8;
  undefined2 local_8b0;
  wchar_t local_8a8 [56];
  undefined **local_838;
  undefined1 *local_830;
  ulonglong local_828;
  undefined1 local_820 [2024];
  
  local_8b0 = 0xff;
  local_8c0 = &DAT_180089844;
  local_8b8 = 0;
  DVar1 = GetFileVersionInfoSizeW((LPCWSTR)*param_2,local_res18);
  if (DVar1 == 0) {
LAB_180009cac:
    *(undefined2 *)(param_1 + 2) = 0xff;
    *param_1 = &DAT_180089844;
    param_1[1] = 0;
    return param_1;
  }
  local_830 = local_820;
  local_828 = 0x7e0;
  local_838 = AutoBuffer<2016>::vftable;
  local_res10[0] = DVar1;
  if (0x7e0 < (ulonglong)DVar1) {
    local_830 = malloc((ulonglong)DVar1);
    if (local_830 == (undefined1 *)0x0) goto LAB_180009cac;
    local_828 = (ulonglong)DVar1;
  }
  BVar2 = GetFileVersionInfoW((LPCWSTR)*param_2,local_res18[0],local_res10[0],local_830);
  if ((BVar2 == 0) ||
     (BVar2 = VerQueryValueW(local_830,L"\\VarFileInfo\\Translation",&local_res20,local_res10),
     BVar2 == 0)) {
LAB_180009ab4:
    param_1[1] = 0;
    *param_1 = &DAT_180089844;
    *(undefined2 *)(param_1 + 2) = 0xff;
    if (local_830 == local_820) {
      local_830 = (undefined1 *)0x0;
    }
    local_838 = MemBuffer::vftable;
    if (local_830 == (undefined1 *)0x0) {
      return param_1;
    }
    free(local_830);
    return param_1;
  }
  _snwprintf(local_8a8,0x32,L"\\StringFileInfo\\%04x%04x\\ProductName",(ulonglong)*local_res20);
  BVar2 = VerQueryValueW(local_830,local_8a8,&local_8c8,local_res10);
  if (BVar2 == 0) {
    _snwprintf(local_8a8,0x32,L"\\StringFileInfo\\%04x%04x\\FileDescription",(ulonglong)*local_res20
              );
    BVar2 = VerQueryValueW(local_830,local_8a8,&local_8c8,local_res10);
    if (BVar2 == 0) goto LAB_180009ab4;
  }
  _Dst_00 = &DAT_180089844;
  if (local_8c8 == (void *)0x0) {
LAB_180009c53:
    *(undefined2 *)_Dst_00 = 0;
    *(undefined2 *)(param_1 + 2) = 0xff;
  }
  else {
    uVar6 = 0xffffffffffffffff;
    do {
      uVar6 = uVar6 + 1;
    } while (*(short *)((longlong)local_8c8 + uVar6 * 2) != 0);
    iVar5 = (int)uVar6;
    if (iVar5 < 1) goto LAB_180009c53;
    uVar4 = iVar5 * 2 + 2;
    if ((uVar4 != 0) && (uVar4 = FUN_180007a20(&local_8c0,uVar4), _Dst_00 = local_8c0, uVar4 == 0))
    goto LAB_180009c53;
    *(undefined2 *)((longlong)_Dst_00 + (uVar6 & 0xffffffff) * 2) = 0;
    memcpy(_Dst_00,local_8c8,(ulonglong)(uint)(iVar5 * 2));
    *(undefined2 *)(param_1 + 2) = 0xff;
    *(int *)((longlong)param_1 + 0xc) = iVar5 * 2 + 0x20;
    pvVar3 = malloc((ulonglong)(iVar5 * 2 + 0x24));
    _Dst = (void *)((longlong)pvVar3 + 4);
    if (pvVar3 == (void *)0x0) {
      _Dst = (void *)0x0;
    }
    *param_1 = _Dst;
    if (_Dst != (void *)0x0) {
      *(undefined2 *)((longlong)_Dst + (uVar6 & 0xffffffff) * 2) = 0;
      memcpy(_Dst,_Dst_00,(ulonglong)(uint)(iVar5 * 2));
      goto LAB_180009c67;
    }
  }
  *param_1 = &DAT_180089844;
  uVar6 = 0;
  *(undefined4 *)((longlong)param_1 + 0xc) = 0;
LAB_180009c67:
  *(int *)(param_1 + 1) = (int)uVar6;
  if (local_830 == local_820) {
    local_830 = (undefined1 *)0x0;
  }
  local_838 = MemBuffer::vftable;
  if (local_830 != (undefined1 *)0x0) {
    free(local_830);
  }
  if (_Dst_00 != &DAT_180089844) {
    free((undefined2 *)((longlong)_Dst_00 + -4));
  }
  return param_1;
}


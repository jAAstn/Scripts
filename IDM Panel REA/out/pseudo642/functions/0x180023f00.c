// rea decompile_all
// name: FUN_180023f00
// address: 0x180023f00
// body: available
// range: 0x180023f00-0x1800240cb inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 * FUN_180023f00(undefined8 *param_1,longlong param_2,undefined1 param_3)

{
  int *piVar1;
  int iVar2;
  uint uVar3;
  void *_Src;
  void *_Dst;
  longlong lVar4;
  uint uVar5;
  
  *param_1 = FileRequest::vftable;
  *(undefined ***)((longlong)*(int *)(param_1[1] + 8) + 8 + (longlong)param_1) =
       FileRequest::vftable;
  param_1[2] = &DAT_1800847c4;
  param_1[3] = 0;
  *(undefined2 *)(param_1 + 4) = 0;
  param_1[5] = &DAT_1800847c4;
  param_1[6] = 0;
  *(undefined2 *)(param_1 + 7) = 0x100;
  param_1[8] = &DAT_1800847c4;
  param_1[9] = 0;
  *(undefined2 *)(param_1 + 10) = 0xff;
  param_1[0xb] = &DAT_1800847c4;
  param_1[0xc] = 0;
  *(undefined2 *)(param_1 + 0xd) = 0;
  *param_1 = NetworkRequest::vftable;
  param_1[0x13] = 0;
  param_1[0x12] = 0;
  param_1[0x11] = 0;
  param_1[0xe] = 0;
  *(undefined4 *)(param_1 + 0xf) = 0;
  *(undefined1 *)((longlong)param_1 + 0x7c) = 0;
  *(undefined4 *)(param_1 + 0x10) = 0;
  *(undefined ***)((longlong)*(int *)(param_1[1] + 8) + 8 + (longlong)param_1) =
       NetworkRequest::vftable;
  lVar4 = DAT_180084840;
  param_1[0x1a] = &DAT_1800847c4;
  param_1[0x1b] = 0;
  *(undefined2 *)(param_1 + 0x1c) = 0x100;
  param_1[0x1d] = &DAT_1800847c4;
  param_1[0x1e] = 0;
  *(undefined2 *)(param_1 + 0x1f) = 0x100;
  param_1[0x20] = &DAT_1800847c4;
  param_1[0x21] = 0;
  *(undefined2 *)(param_1 + 0x22) = 0x100;
  LOCK();
  piVar1 = (int *)(lVar4 + 0x2ef0);
  iVar2 = *piVar1;
  *piVar1 = *piVar1 + 1;
  UNLOCK();
  *(int *)((longlong)*(int *)(param_1[1] + 8) + 0x18 + (longlong)param_1) = iVar2 + 1;
  *(undefined1 *)((longlong)*(int *)(param_1[1] + 8) + 0x50 + (longlong)param_1) = param_3;
  *(longlong *)((longlong)*(int *)(param_1[1] + 8) + 0x58 + (longlong)param_1) = param_2;
  *(undefined4 *)((longlong)*(int *)(param_1[1] + 8) + 0x34 + (longlong)param_1) =
       *(undefined4 *)(param_2 + 0x3f4);
  uVar3 = *(uint *)(param_2 + 0x400);
  _Src = *(void **)(param_2 + 0x3f8);
  iVar2 = *(int *)(param_1[1] + 8);
  if ((int)uVar3 < 1) {
LAB_1800240a4:
    *(undefined4 *)((longlong)param_1 + (longlong)iVar2 + 0x40) = 0;
    **(undefined2 **)((longlong)param_1 + (longlong)iVar2 + 0x38) = 0;
  }
  else {
    uVar5 = uVar3 * 2 + 2;
    if (*(uint *)((longlong)param_1 + (longlong)iVar2 + 0x44) < uVar5) {
      uVar5 = FUN_1800077f0((undefined8 *)((longlong)param_1 + (longlong)iVar2 + 0x38),uVar5);
      if (uVar5 == 0) goto LAB_1800240a4;
    }
    _Dst = *(void **)((longlong)param_1 + (longlong)iVar2 + 0x38);
    *(uint *)((longlong)param_1 + (longlong)iVar2 + 0x40) = uVar3;
    *(undefined2 *)((longlong)_Dst + (ulonglong)uVar3 * 2) = 0;
    memcpy(_Dst,_Src,(ulonglong)(uVar3 * 2));
  }
  return param_1;
}


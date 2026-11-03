// rea decompile_all
// name: FUN_180023b50
// address: 0x180023b50
// body: available
// range: 0x180023b50-0x180023ef8 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 * FUN_180023b50(undefined8 *param_1,undefined1 *param_2,longlong param_3,char param_4)

{
  longlong *plVar1;
  int *piVar2;
  uint *puVar3;
  int iVar4;
  char cVar5;
  uint uVar6;
  void *_Src;
  void *_Dst;
  longlong lVar7;
  uint uVar8;
  undefined1 uVar9;
  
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
  param_1[0xe] = 0;
  *param_1 = NetworkRequest::vftable;
  param_1[0x13] = 0;
  param_1[0x12] = 0;
  param_1[0x11] = 0;
  *(undefined4 *)(param_1 + 0xf) = 0;
  *(undefined1 *)((longlong)param_1 + 0x7c) = 0;
  *(undefined4 *)(param_1 + 0x10) = 0;
  *(undefined ***)((longlong)*(int *)(param_1[1] + 8) + 8 + (longlong)param_1) =
       NetworkRequest::vftable;
  lVar7 = DAT_180084840;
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
  piVar2 = (int *)(lVar7 + 0x2ef0);
  iVar4 = *piVar2;
  *piVar2 = *piVar2 + 1;
  UNLOCK();
  *(int *)((longlong)*(int *)(param_1[1] + 8) + 0x18 + (longlong)param_1) = iVar4 + 1;
  *(undefined1 *)((longlong)*(int *)(param_1[1] + 8) + 0x50 + (longlong)param_1) = 1;
  *(longlong *)((longlong)*(int *)(param_1[1] + 8) + 0x58 + (longlong)param_1) = param_3;
  *(undefined8 *)((longlong)*(int *)(param_1[1] + 8) + 0x20 + (longlong)param_1) =
       *(undefined8 *)(param_2 + 0x18);
  *(undefined4 *)((longlong)*(int *)(param_1[1] + 8) + 0x28 + (longlong)param_1) =
       *(undefined4 *)(param_2 + 8);
  *(undefined1 *)(param_1 + 0x14) = *param_2;
  *(undefined1 *)((longlong)param_1 + 0xa1) = param_2[1];
  *(undefined1 *)(param_1 + 0x16) = param_2[0xc];
  *(undefined4 *)((longlong)param_1 + 0xb4) = *(undefined4 *)(param_2 + 4);
  *(undefined8 *)((longlong)*(int *)(param_1[1] + 8) + 0x2c + (longlong)param_1) =
       *(undefined8 *)(param_2 + 0x10);
  *(byte *)(param_1 + 0x18) = (byte)*(uint *)((longlong)param_1 + 0xb4) & 1;
  *(byte *)((longlong)param_1 + 0xc2) = (byte)(*(uint *)((longlong)param_1 + 0xb4) >> 1) & 1;
  *(undefined1 *)((longlong)param_1 + 0xc1) = 0;
  *(undefined2 *)((longlong)param_1 + 0xc3) = 0;
  if ((param_3 == 0) && (param_4 == '\0')) {
    uVar9 = 0;
  }
  else {
    uVar9 = 1;
  }
  *(undefined1 *)((longlong)*(int *)(param_1[1] + 8) + 0x52 + (longlong)param_1) = uVar9;
  *(undefined1 *)((longlong)*(int *)(param_1[1] + 8) + 0x51 + (longlong)param_1) = uVar9;
  param_1[0x17] = 0;
  *(undefined4 *)(param_1 + 0x19) = 0;
  *(undefined4 *)((longlong)param_1 + 0xa4) = 0;
  param_1[0xe] = *(undefined8 *)(param_2 + 0x28);
  *(undefined4 *)(param_1 + 0x15) = 45000;
  if (param_3 == 0) {
    *(undefined4 *)((longlong)*(int *)(param_1[1] + 8) + 0x34 + (longlong)param_1) =
         *(undefined4 *)(param_2 + 0x20);
  }
  else {
    *(undefined4 *)((longlong)*(int *)(param_1[1] + 8) + 0x34 + (longlong)param_1) =
         *(undefined4 *)(param_3 + 0x3f4);
    uVar6 = *(uint *)(param_3 + 0x400);
    iVar4 = *(int *)(param_1[1] + 8);
    _Src = *(void **)(param_3 + 0x3f8);
    if (0 < (int)uVar6) {
      uVar8 = uVar6 * 2 + 2;
      if ((uVar8 <= *(uint *)((longlong)param_1 + (longlong)iVar4 + 0x44)) ||
         (uVar8 = FUN_1800077f0((undefined8 *)((longlong)param_1 + (longlong)iVar4 + 0x38),uVar8),
         uVar8 != 0)) {
        _Dst = *(void **)((longlong)param_1 + (longlong)iVar4 + 0x38);
        *(uint *)((longlong)param_1 + (longlong)iVar4 + 0x40) = uVar6;
        *(undefined2 *)((longlong)_Dst + (ulonglong)uVar6 * 2) = 0;
        memcpy(_Dst,_Src,(ulonglong)(uVar6 * 2));
        goto LAB_180023e0c;
      }
    }
    *(undefined4 *)((longlong)param_1 + (longlong)iVar4 + 0x40) = 0;
    **(undefined2 **)((longlong)param_1 + (longlong)iVar4 + 0x38) = 0;
  }
LAB_180023e0c:
  cVar5 = *(char *)(param_1 + 0x16);
  plVar1 = param_1 + 1;
  if (cVar5 == '\x01') {
    *(undefined4 *)((longlong)*(int *)(*plVar1 + 8) + 0xd4 + (longlong)param_1) = 8;
  }
  else if (cVar5 == '\x02') {
    *(undefined4 *)((longlong)*(int *)(*plVar1 + 8) + 0xd4 + (longlong)param_1) = 0x10;
  }
  else if (cVar5 == '\x03') {
    *(undefined4 *)((longlong)*(int *)(*plVar1 + 8) + 0xd4 + (longlong)param_1) = 0x804;
    *(undefined1 *)((longlong)*(int *)(*plVar1 + 8) + 0x52 + (longlong)param_1) = 0;
  }
  else if (cVar5 == '\x04') {
    *(undefined4 *)((longlong)*(int *)(param_1[1] + 8) + 0xd4 + (longlong)param_1) = 0x104;
    *(undefined1 *)((longlong)param_1 + 0xc1) = 1;
  }
  if (*(char *)((longlong)*(int *)(*plVar1 + 8) + 0x51 + (longlong)param_1) != '\0') {
    puVar3 = (uint *)((longlong)*(int *)(*plVar1 + 8) + 0xd4 + (longlong)param_1);
    *puVar3 = *puVar3 | 0x100000;
  }
  if ((*(uint *)((longlong)param_1 + 0xb4) >> 8 & 1) == 0) {
    if ((*(uint *)((longlong)param_1 + 0xb4) & 0x208) != 0) {
      puVar3 = (uint *)((longlong)*(int *)(*plVar1 + 8) + 0xd4 + (longlong)param_1);
      *puVar3 = *puVar3 | 0x400000;
    }
    return param_1;
  }
  puVar3 = (uint *)((longlong)*(int *)(*plVar1 + 8) + 0xd4 + (longlong)param_1);
  *puVar3 = *puVar3 | 0x2000000;
  return param_1;
}


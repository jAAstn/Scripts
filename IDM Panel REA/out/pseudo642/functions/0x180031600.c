// rea decompile_all
// name: FUN_180031600
// address: 0x180031600
// body: available
// range: 0x180031600-0x180031a93 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8
FUN_180031600(longlong param_1,undefined2 **param_2,undefined8 *param_3,byte param_4,uint param_5,
             int param_6,undefined4 param_7,int param_8,char param_9,undefined8 *param_10)

{
  longlong *plVar1;
  void *_Dst;
  int iVar2;
  longlong lVar3;
  void *pvVar4;
  uint uVar5;
  uint uVar6;
  longlong *plVar7;
  ulonglong *puVar8;
  undefined2 *_Dst_00;
  size_t sVar9;
  ulonglong uVar10;
  longlong *plVar11;
  uint uVar12;
  undefined8 uVar13;
  undefined2 *_Dst_01;
  ulonglong _Size;
  undefined *puVar14;
  int local_78 [2];
  undefined2 *local_70;
  uint local_68;
  uint local_64;
  undefined1 local_60;
  undefined1 local_5f;
  undefined2 *local_58 [4];
  
  plVar7 = FUN_18000c730(local_58,(int *)param_2);
  puVar8 = (ulonglong *)FUN_18000c1c0(local_78,plVar7,0);
  lVar3 = *plVar7;
  local_60 = (undefined1)plVar7[2];
  uVar10 = *puVar8;
  _Size = uVar10 >> 0x20;
  uVar6 = (uint)(uVar10 >> 0x20);
  if (0 < (int)uVar6) {
    uVar12 = uVar6 + 0x10;
    _Dst_00 = malloc((ulonglong)uVar12);
    if (_Dst_00 != (undefined2 *)0x0) {
      *(undefined1 *)((longlong)_Dst_00 + _Size) = 0;
      memcpy(_Dst_00,(void *)((uVar10 & 0xffffffff) + lVar3),_Size);
      local_5f = 1;
      _Dst_01 = _Dst_00;
      local_70 = _Dst_00;
      local_68 = uVar6;
      local_64 = uVar12;
      if (uVar12 == 0) {
        uVar12 = 0;
        local_68 = 0;
        local_70 = &DAT_1800847c4;
        local_64 = 0;
        _Dst_01 = &DAT_1800847c4;
        _Size = 0;
        uVar6 = uVar12;
        if (_Dst_00 != &DAT_1800847c4) {
          free(_Dst_00);
          _Size = 0;
        }
      }
      goto LAB_18003170b;
    }
  }
  uVar6 = 0;
  uVar12 = 0;
  local_5f = 1;
  local_64 = 0;
  local_70 = &DAT_1800847c4;
  _Size = 0;
  local_68 = 0;
  _Dst_01 = &DAT_1800847c4;
LAB_18003170b:
  if (local_58[0] != &DAT_1800847c4) {
    free(local_58[0]);
  }
  uVar5 = (uint)_Size;
  if (uVar6 == 0) {
    sVar9 = strlen("MP4");
    local_60 = 0;
    uVar5 = (uint)sVar9;
    if (((int)uVar5 < 1) ||
       ((uVar12 < uVar5 + 1 &&
        (uVar6 = FUN_180005e30(&local_70,uVar5 + 1), _Dst_01 = local_70, uVar6 == 0)))) {
      local_68 = 0;
      *(undefined1 *)_Dst_01 = 0;
      uVar5 = 0;
    }
    else {
      *(undefined1 *)((longlong)_Dst_01 + (sVar9 & 0xffffffff)) = 0;
      local_68 = uVar5;
      memcpy(_Dst_01,&DAT_1800725dc,sVar9 & 0xffffffff);
    }
  }
  uVar10 = FUN_18000f0d0((ulonglong *)&local_70,(longlong *)(DAT_180084840 + 0x11e8));
  if (((char)uVar10 == '\0') ||
     (plVar7 = FUN_1800499a0(*(longlong *)(*(longlong *)(param_1 + 0x10) + 0x20),
                             *(longlong *)(param_1 + 0x10),param_2,param_8,0,'\x01',(longlong *)0x0)
     , plVar7 == (longlong *)0x0)) {
    uVar13 = 0;
  }
  else {
    plVar1 = plVar7 + 0x14;
    *(undefined4 *)(plVar7 + 7) = param_7;
    *(undefined1 *)(plVar7 + 0x16) = local_60;
    if (((int)uVar5 < 1) ||
       ((*(uint *)((longlong)plVar7 + 0xac) < uVar5 + 1 &&
        (uVar6 = FUN_180005e30(plVar1,uVar5 + 1), uVar6 == 0)))) {
      *(undefined4 *)(plVar7 + 0x15) = 0;
      *(undefined1 *)*plVar1 = 0;
    }
    else {
      pvVar4 = (void *)*plVar1;
      *(uint *)(plVar7 + 0x15) = uVar5;
      *(undefined1 *)((longlong)pvVar4 + (ulonglong)uVar5) = 0;
      memcpy(pvVar4,_Dst_01,(ulonglong)uVar5);
    }
    *(undefined4 *)((longlong)plVar7 + 0x4c) = 1;
    if ((*(int *)(param_3 + 1) != 0) &&
       ((*(byte *)((longlong)plVar7 + 0x51) < param_4 || ((int)plVar7[0x1b] == 0)))) {
      *(byte *)((longlong)plVar7 + 0x51) = param_4;
      FUN_180007870(plVar7 + 0x1a,(LPCWSTR)*param_3,*(uint *)(param_3 + 1),*(byte *)(param_3 + 2),0)
      ;
    }
    uVar6 = *(int *)(param_10 + 1) + (-(uint)(param_6 != 0) & 0x19);
    plVar11 = FUN_18004a2b0((longlong *)local_58,param_5,uVar6);
    plVar1 = plVar7 + 0x17;
    if ((undefined2 *)*plVar1 != &DAT_1800847c4) {
      free((undefined2 *)*plVar1 + -2);
    }
    *(char *)(plVar7 + 0x19) = (char)plVar11[2];
    iVar2 = *(int *)((longlong)plVar11 + 0xc);
    *(int *)((longlong)plVar7 + 0xc4) = iVar2;
    if (iVar2 == 0) {
      *plVar1 = (longlong)&DAT_1800847c4;
      plVar7[0x18] = 0;
    }
    else {
      *plVar1 = *plVar11;
      *(int *)(plVar7 + 0x18) = (int)plVar11[1];
      plVar11[1] = 0;
      *plVar11 = (longlong)&DAT_1800847c4;
    }
    if (local_58[0] != &DAT_1800847c4) {
      free(local_58[0] + -2);
    }
    if (param_6 < 1) {
      if (param_6 < 0) {
        FUN_1800084f0(0x51ce);
        puVar14 = &DAT_180069de8;
        if ((int)plVar7[0x18] != 0) {
          puVar14 = &DAT_180072248;
        }
        FUN_180012450(plVar1,L"%s%s HD",(ulonglong)uVar6,puVar14);
      }
    }
    else {
      FUN_1800084f0(0x51ce);
      puVar14 = &DAT_180069de8;
      if ((int)plVar7[0x18] != 0) {
        puVar14 = &DAT_180072248;
      }
      FUN_180012450(plVar1,L"%s%s %up%s",(ulonglong)uVar6,puVar14);
    }
    if (*(int *)(param_10 + 1) != 0) {
      if (((int)plVar7[0x18] != 0) &&
         ((uVar6 = (int)plVar7[0x18] * 2 + 4, uVar6 <= *(uint *)((longlong)plVar7 + 0xc4) ||
          (uVar6 = FUN_1800077f0(plVar1,uVar6), uVar6 != 0)))) {
        *(undefined2 *)(*plVar1 + (ulonglong)*(uint *)(plVar7 + 0x18) * 2) = 0x20;
        uVar6 = (int)plVar7[0x18] + 1;
        *(uint *)(plVar7 + 0x18) = uVar6;
        *(undefined2 *)(*plVar1 + (ulonglong)uVar6 * 2) = 0;
      }
      uVar6 = *(uint *)(param_10 + 1);
      pvVar4 = (void *)*param_10;
      if (0 < (int)uVar6) {
        uVar12 = uVar6 * 2 + ((int)plVar7[0x18] + 1) * 2;
        if ((uVar12 <= *(uint *)((longlong)plVar7 + 0xc4)) ||
           (uVar12 = FUN_1800077f0(plVar1,uVar12), uVar12 != 0)) {
          _Dst = (void *)(*plVar1 + (ulonglong)*(uint *)(plVar7 + 0x18) * 2);
          *(uint *)(plVar7 + 0x18) = uVar6 + *(uint *)(plVar7 + 0x18);
          *(undefined2 *)((longlong)_Dst + (ulonglong)uVar6 * 2) = 0;
          memcpy(_Dst,pvVar4,(ulonglong)(uVar6 * 2));
        }
      }
    }
    if (param_9 == '\0') {
      FUN_18001c500(DAT_180084840,plVar7);
    }
    uVar13 = 1;
  }
  if (_Dst_01 != &DAT_1800847c4) {
    free(_Dst_01);
  }
  return uVar13;
}


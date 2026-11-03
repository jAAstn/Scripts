// rea decompile_all
// name: FUN_180032540
// address: 0x180032540
// body: available
// range: 0x180032540-0x180032999 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8
FUN_180032540(longlong param_1,undefined8 **param_2,undefined8 *param_3,byte param_4,uint param_5,
             int param_6,undefined4 param_7,int param_8,char param_9,undefined8 *param_10)

{
  longlong *plVar1;
  void *_Dst;
  int iVar2;
  longlong lVar3;
  void *pvVar4;
  uint uVar5;
  longlong *plVar6;
  ulonglong *puVar7;
  undefined8 *_Dst_00;
  size_t sVar8;
  ulonglong uVar9;
  longlong *plVar10;
  uint uVar11;
  undefined8 uVar12;
  ulonglong _Size;
  undefined *puVar13;
  int local_68 [2];
  undefined8 *local_60;
  uint local_58;
  uint local_54;
  undefined1 local_50;
  undefined1 local_4f;
  undefined8 *local_48 [4];
  
  plVar6 = FUN_18000c840(local_48,(int *)param_2);
  puVar7 = (ulonglong *)FUN_18000c2d0(local_68,plVar6,0);
  lVar3 = *plVar6;
  local_4f = 1;
  uVar9 = *puVar7;
  local_50 = (undefined1)plVar6[2];
  _Size = uVar9 >> 0x20;
  local_58 = (uint)(uVar9 >> 0x20);
  if (0 < (int)local_58) {
    uVar11 = local_58 + 0x10;
    local_54 = uVar11;
    _Dst_00 = malloc((ulonglong)uVar11);
    if (_Dst_00 != (undefined8 *)0x0) {
      *(undefined1 *)((longlong)_Dst_00 + _Size) = 0;
      local_60 = _Dst_00;
      memcpy(_Dst_00,(void *)((uVar9 & 0xffffffff) + lVar3),_Size);
      goto LAB_18003260a;
    }
  }
  _Size = 0;
  uVar11 = 0;
  local_60 = &DAT_180089844;
  local_54 = 0;
  _Dst_00 = &DAT_180089844;
  local_58 = 0;
LAB_18003260a:
  uVar5 = (uint)_Size;
  if (local_48[0] != &DAT_180089844) {
    free(local_48[0]);
  }
  if (uVar5 == 0) {
    sVar8 = strlen("MP4");
    local_50 = (undefined1)_Size;
    uVar5 = (uint)sVar8;
    if (((int)uVar5 < 1) ||
       ((uVar11 < uVar5 + 1 &&
        (uVar11 = FUN_180006060(&local_60,uVar5 + 1), _Dst_00 = local_60, uVar11 == 0)))) {
      uVar5 = 0;
      local_58 = 0;
      *(undefined1 *)_Dst_00 = 0;
    }
    else {
      *(undefined1 *)((longlong)_Dst_00 + (sVar8 & 0xffffffff)) = 0;
      local_58 = uVar5;
      memcpy(_Dst_00,&DAT_18007687c,sVar8 & 0xffffffff);
    }
  }
  uVar9 = FUN_18000f460((ulonglong *)&local_60,(longlong *)(DAT_1800898c0 + 0x11f8));
  if (((char)uVar9 == '\0') ||
     (plVar6 = FUN_18004b480(*(longlong *)(*(longlong *)(param_1 + 0x10) + 0x20),
                             *(longlong *)(param_1 + 0x10),param_2,param_8,0,'\x01',(longlong *)0x0)
     , plVar6 == (longlong *)0x0)) {
    uVar12 = 0;
  }
  else {
    plVar1 = plVar6 + 0x14;
    *(undefined4 *)(plVar6 + 7) = param_7;
    *(undefined1 *)(plVar6 + 0x16) = local_50;
    if (((int)uVar5 < 1) ||
       ((*(uint *)((longlong)plVar6 + 0xac) < uVar5 + 1 &&
        (uVar11 = FUN_180006060(plVar1,uVar5 + 1), uVar11 == 0)))) {
      *(undefined4 *)(plVar6 + 0x15) = 0;
      *(undefined1 *)*plVar1 = 0;
    }
    else {
      pvVar4 = (void *)*plVar1;
      *(uint *)(plVar6 + 0x15) = uVar5;
      *(undefined1 *)((longlong)pvVar4 + (ulonglong)uVar5) = 0;
      memcpy(pvVar4,_Dst_00,(ulonglong)uVar5);
    }
    *(undefined4 *)((longlong)plVar6 + 0x4c) = 1;
    if ((*(int *)(param_3 + 1) != 0) &&
       ((*(byte *)((longlong)plVar6 + 0x51) < param_4 || ((int)plVar6[0x1b] == 0)))) {
      *(byte *)((longlong)plVar6 + 0x51) = param_4;
      FUN_180007aa0(plVar6 + 0x1a,(LPCWSTR)*param_3,*(uint *)(param_3 + 1),*(byte *)(param_3 + 2),0)
      ;
    }
    uVar11 = *(int *)(param_10 + 1) + (-(uint)(param_6 != 0) & 0x19);
    plVar10 = FUN_18004bd90((longlong *)local_48,param_5,uVar11);
    plVar1 = plVar6 + 0x17;
    if ((undefined8 *)*plVar1 != &DAT_180089844) {
      free((void *)(*plVar1 + -4));
    }
    *(char *)(plVar6 + 0x19) = (char)plVar10[2];
    iVar2 = *(int *)((longlong)plVar10 + 0xc);
    *(int *)((longlong)plVar6 + 0xc4) = iVar2;
    if (iVar2 == 0) {
      *plVar1 = (longlong)&DAT_180089844;
      plVar6[0x18] = 0;
    }
    else {
      *plVar1 = *plVar10;
      *(int *)(plVar6 + 0x18) = (int)plVar10[1];
      *plVar10 = (longlong)&DAT_180089844;
      plVar10[1] = 0;
    }
    if (local_48[0] != &DAT_180089844) {
      free((void *)((longlong)local_48[0] + -4));
    }
    if (param_6 < 1) {
      if (param_6 < 0) {
        FUN_180008730(0x51ce);
        puVar13 = &DAT_18006de68;
        if ((int)plVar6[0x18] != 0) {
          puVar13 = &DAT_1800764e8;
        }
        FUN_1800125d0(plVar1,L"%s%s HD",(ulonglong)uVar11,puVar13);
      }
    }
    else {
      FUN_180008730(0x51ce);
      puVar13 = &DAT_18006de68;
      if ((int)plVar6[0x18] != 0) {
        puVar13 = &DAT_1800764e8;
      }
      FUN_1800125d0(plVar1,L"%s%s %up%s",(ulonglong)uVar11,puVar13);
    }
    if (*(int *)(param_10 + 1) != 0) {
      if (((int)plVar6[0x18] != 0) &&
         ((uVar11 = (int)plVar6[0x18] * 2 + 4, uVar11 <= *(uint *)((longlong)plVar6 + 0xc4) ||
          (uVar11 = FUN_180007a20(plVar1,uVar11), uVar11 != 0)))) {
        *(undefined2 *)(*plVar1 + (ulonglong)*(uint *)(plVar6 + 0x18) * 2) = 0x20;
        uVar11 = (int)plVar6[0x18] + 1;
        *(uint *)(plVar6 + 0x18) = uVar11;
        *(undefined2 *)(*plVar1 + (ulonglong)uVar11 * 2) = 0;
      }
      uVar11 = *(uint *)(param_10 + 1);
      pvVar4 = (void *)*param_10;
      if (0 < (int)uVar11) {
        uVar5 = uVar11 * 2 + ((int)plVar6[0x18] + 1) * 2;
        if ((uVar5 <= *(uint *)((longlong)plVar6 + 0xc4)) ||
           (uVar5 = FUN_180007a20(plVar1,uVar5), uVar5 != 0)) {
          _Dst = (void *)(*plVar1 + (ulonglong)*(uint *)(plVar6 + 0x18) * 2);
          *(uint *)(plVar6 + 0x18) = *(uint *)(plVar6 + 0x18) + uVar11;
          *(undefined2 *)((longlong)_Dst + (ulonglong)uVar11 * 2) = 0;
          memcpy(_Dst,pvVar4,(ulonglong)(uVar11 * 2));
        }
      }
    }
    if (param_9 == '\0') {
      FUN_18001cc70(DAT_1800898c0,plVar6);
    }
    uVar12 = 1;
  }
  if (_Dst_00 != &DAT_180089844) {
    free(_Dst_00);
  }
  return uVar12;
}


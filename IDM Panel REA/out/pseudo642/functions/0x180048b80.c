// rea decompile_all
// name: FUN_180048b80
// address: 0x180048b80
// body: available
// range: 0x180048b80-0x180048ed7 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_180048b80(longlong param_1)

{
  byte bVar1;
  longlong lVar2;
  bool bVar3;
  int iVar4;
  ulonglong *puVar5;
  undefined2 *_Dst;
  char *_Str1;
  char *_Str1_00;
  longlong lVar6;
  char *_Memory;
  ulonglong uVar7;
  undefined8 uVar8;
  ulonglong uVar9;
  ulonglong _Size;
  uint local_res10 [2];
  ulonglong local_res18;
  int local_res20 [2];
  undefined8 in_stack_ffffffffffffff78;
  undefined2 *local_78;
  undefined8 local_70;
  byte local_68;
  undefined1 local_67;
  char *local_60;
  undefined8 local_58;
  ushort local_50;
  
  uVar7 = 0;
  local_res10[0] = 0;
  lVar6 = *(int *)(*(longlong *)(param_1 + 8) + 8) + param_1;
  puVar5 = (ulonglong *)FUN_18000c650(local_res10,(longlong *)(lVar6 + 0x70));
  lVar2 = *(longlong *)(lVar6 + 0x70);
  bVar1 = *(byte *)(lVar6 + 0x80);
  uVar9 = *puVar5;
  local_67 = 0;
  iVar4 = (int)(uVar9 >> 0x20);
  local_68 = bVar1;
  if (iVar4 < 1) {
LAB_180048c10:
    _Dst = &DAT_1800847c4;
    local_78 = &DAT_1800847c4;
    local_70 = 0;
  }
  else {
    local_70._4_4_ = iVar4 + 0x10;
    _Dst = malloc((ulonglong)local_70._4_4_);
    if (_Dst == (undefined2 *)0x0) goto LAB_180048c10;
    local_70 = CONCAT44(local_70._4_4_,iVar4);
    *(undefined1 *)((longlong)_Dst + (uVar9 >> 0x20)) = 0;
    local_78 = _Dst;
    memcpy(_Dst,(void *)((uVar9 & 0xffffffff) + lVar2),uVar9 >> 0x20);
  }
  puVar5 = (ulonglong *)FUN_18000edf0(local_res10,(int *)&local_78,'\x01');
  local_50 = (ushort)bVar1;
  uVar9 = *puVar5;
  _Size = uVar9 >> 0x20;
  iVar4 = (int)(uVar9 >> 0x20);
  if (iVar4 < 1) {
LAB_180048c76:
    _Str1 = (char *)&DAT_1800847c4;
    local_58 = 0;
    local_60 = (char *)&DAT_1800847c4;
    _Size = uVar7;
  }
  else {
    local_58._4_4_ = iVar4 + 0x10;
    _Str1 = malloc((ulonglong)local_58._4_4_);
    if (_Str1 == (char *)0x0) goto LAB_180048c76;
    local_58 = CONCAT44(local_58._4_4_,iVar4);
    _Str1[_Size] = '\0';
    local_60 = _Str1;
    memcpy(_Str1,(void *)((uVar9 & 0xffffffff) + (longlong)_Dst),_Size);
  }
  puVar5 = (ulonglong *)FUN_18000c1c0(local_res20,(longlong *)&local_60,0);
  local_res18 = *puVar5;
  uVar9 = local_res18 >> 0x20;
  iVar4 = (int)(local_res18 >> 0x20);
  if (iVar4 < 1) {
LAB_180048ce3:
    _Memory = (char *)&DAT_1800847c4;
LAB_180048cf7:
    _Str1_00 = (char *)&DAT_1800847c4;
    uVar9 = 0;
    iVar4 = 0;
    if (_Memory != (char *)&DAT_1800847c4) {
      free(_Memory);
    }
  }
  else {
    _Str1_00 = malloc((ulonglong)(iVar4 + 0x10U));
    if (_Str1_00 == (char *)0x0) goto LAB_180048ce3;
    _Str1_00[uVar9] = '\0';
    memcpy(_Str1_00,_Str1 + (local_res18 & 0xffffffff),uVar9);
    _Memory = _Str1_00;
    if (iVar4 + 0x10U == 0) goto LAB_180048cf7;
  }
  if ((((iVar4 != 3) || (iVar4 = _strnicmp(_Str1_00,"M4S",3), iVar4 != 0)) ||
      ((iVar4 = FUN_180006bd0((longlong *)&local_78,(byte *)"/avf/",0,0xffffffff,
                              in_stack_ffffffffffffff78,'\0'), iVar4 < 0 &&
       (iVar4 = FUN_180006bd0((longlong *)&local_78,(byte *)"/sep/",0,0xffffffff,
                              in_stack_ffffffffffffff78,'\0'), iVar4 < 0)))) ||
     (((uint)_Size < 8 || (iVar4 = strncmp(_Str1,"segment-",8), iVar4 != 0)))) {
    if (((int)uVar9 == 3) &&
       ((iVar4 = _strnicmp(_Str1_00,"MP4",3), iVar4 == 0 &&
        ((iVar4 = FUN_180006bd0((longlong *)&local_78,(byte *)"/avf/",0,0xffffffff,
                                in_stack_ffffffffffffff78,'\0'), -1 < iVar4 ||
         (iVar4 = FUN_180006bd0((longlong *)&local_78,(byte *)"/parcel/",0,0xffffffff,
                                in_stack_ffffffffffffff78,'\0'), -1 < iVar4)))))) {
      local_60 = (char *)&DAT_1800847c4;
      local_58 = 0;
      local_50 = 0;
      FUN_18000ce10(&local_60,
                    (longlong *)
                    (param_1 + 0x70 + (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8)),"range");
      uVar7 = 1;
      if ((int)local_58 == 0) goto LAB_180048e6d;
      bVar3 = true;
    }
    else {
LAB_180048e6d:
      bVar3 = false;
    }
    if ((uVar7 != 0) && (local_60 != (char *)&DAT_1800847c4)) {
      free(local_60);
    }
    if (!bVar3) {
      uVar8 = 6;
      goto LAB_180048e92;
    }
  }
  uVar8 = 1;
LAB_180048e92:
  if (_Str1_00 != (char *)&DAT_1800847c4) {
    free(_Str1_00);
  }
  if (_Str1 != (char *)&DAT_1800847c4) {
    free(_Str1);
  }
  if (_Dst != &DAT_1800847c4) {
    free(_Dst);
  }
  return uVar8;
}


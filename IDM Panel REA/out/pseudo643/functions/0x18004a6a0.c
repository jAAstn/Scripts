// rea decompile_all
// name: FUN_18004a6a0
// address: 0x18004a6a0
// body: available
// range: 0x18004a6a0-0x18004a9cc inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_18004a6a0(longlong param_1)

{
  byte bVar1;
  longlong lVar2;
  ulonglong uVar3;
  bool bVar4;
  int iVar5;
  ulonglong *puVar6;
  undefined8 *_Dst;
  char *_Str1;
  char *_Str1_00;
  longlong lVar7;
  ulonglong uVar8;
  undefined8 uVar9;
  ulonglong _Size;
  ulonglong _Size_00;
  uint local_res10 [2];
  undefined8 in_stack_ffffffffffffff88;
  undefined8 *local_68;
  undefined8 local_60;
  byte local_58;
  undefined1 local_57;
  char *local_50;
  undefined8 local_48;
  ushort local_40;
  
  uVar8 = 0;
  local_res10[0] = 0;
  lVar7 = *(int *)(*(longlong *)(param_1 + 8) + 8) + param_1;
  puVar6 = (ulonglong *)FUN_18000c760(local_res10,(longlong *)(lVar7 + 0x70));
  lVar2 = *(longlong *)(lVar7 + 0x70);
  bVar1 = *(byte *)(lVar7 + 0x80);
  uVar3 = *puVar6;
  local_57 = 0;
  iVar5 = (int)(uVar3 >> 0x20);
  local_58 = bVar1;
  if (iVar5 < 1) {
LAB_18004a737:
    _Dst = &DAT_180089844;
    local_68 = &DAT_180089844;
    local_60 = 0;
  }
  else {
    local_60._4_4_ = iVar5 + 0x10;
    _Dst = malloc((ulonglong)local_60._4_4_);
    if (_Dst == (undefined8 *)0x0) goto LAB_18004a737;
    local_60 = CONCAT44(local_60._4_4_,iVar5);
    *(undefined1 *)((longlong)_Dst + (uVar3 >> 0x20)) = 0;
    local_68 = _Dst;
    memcpy(_Dst,(void *)((uVar3 & 0xffffffff) + lVar2),uVar3 >> 0x20);
  }
  puVar6 = (ulonglong *)FUN_18000ef10(local_res10,(int *)&local_68,'\x01');
  local_40 = (ushort)bVar1;
  uVar3 = *puVar6;
  _Size_00 = uVar3 >> 0x20;
  iVar5 = (int)(uVar3 >> 0x20);
  if (iVar5 < 1) {
LAB_18004a79e:
    _Str1 = (char *)&DAT_180089844;
    local_48 = 0;
    local_50 = (char *)&DAT_180089844;
    _Size_00 = uVar8;
  }
  else {
    local_48._4_4_ = iVar5 + 0x10;
    _Str1 = malloc((ulonglong)local_48._4_4_);
    if (_Str1 == (char *)0x0) goto LAB_18004a79e;
    local_48 = CONCAT44(local_48._4_4_,iVar5);
    _Str1[_Size_00] = '\0';
    local_50 = _Str1;
    memcpy(_Str1,(void *)((uVar3 & 0xffffffff) + (longlong)_Dst),_Size_00);
  }
  puVar6 = (ulonglong *)FUN_18000c2d0((int *)local_res10,(longlong *)&local_50,0);
  uVar3 = *puVar6;
  _Size = uVar3 >> 0x20;
  iVar5 = (int)(uVar3 >> 0x20);
  if ((iVar5 < 1) || (_Str1_00 = malloc((ulonglong)(iVar5 + 0x10)), _Str1_00 == (char *)0x0)) {
    _Str1_00 = (char *)&DAT_180089844;
    _Size = uVar8;
LAB_18004a8b0:
    if (((int)_Size == 3) &&
       ((iVar5 = _strnicmp(_Str1_00,"MP4",3), iVar5 == 0 &&
        ((iVar5 = FUN_180006e00((longlong *)&local_68,(byte *)"/avf/",0,0xffffffff,
                                in_stack_ffffffffffffff88,'\0'), -1 < iVar5 ||
         (iVar5 = FUN_180006e00((longlong *)&local_68,(byte *)"/parcel/",0,0xffffffff,
                                in_stack_ffffffffffffff88,'\0'), -1 < iVar5)))))) {
      local_50 = (char *)&DAT_180089844;
      local_48 = 0;
      local_40 = 0;
      FUN_18000cf30(&local_50,
                    (longlong *)
                    (param_1 + 0x70 + (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8)),"range");
      uVar8 = 1;
      if ((int)local_48 == 0) goto LAB_18004a962;
      bVar4 = true;
    }
    else {
LAB_18004a962:
      bVar4 = false;
    }
    if ((uVar8 != 0) && (local_50 != (char *)&DAT_180089844)) {
      free(local_50);
    }
    if (!bVar4) {
      uVar9 = 6;
      goto LAB_18004a987;
    }
  }
  else {
    _Str1_00[_Size] = '\0';
    memcpy(_Str1_00,_Str1 + (uVar3 & 0xffffffff),_Size);
    if ((((iVar5 != 3) || (iVar5 = _strnicmp(_Str1_00,"M4S",3), iVar5 != 0)) ||
        ((iVar5 = FUN_180006e00((longlong *)&local_68,(byte *)"/avf/",0,0xffffffff,
                                in_stack_ffffffffffffff88,'\0'), iVar5 < 0 &&
         (iVar5 = FUN_180006e00((longlong *)&local_68,(byte *)"/sep/",0,0xffffffff,
                                in_stack_ffffffffffffff88,'\0'), iVar5 < 0)))) ||
       (((uint)_Size_00 < 8 || (iVar5 = strncmp(_Str1,"segment-",8), iVar5 != 0))))
    goto LAB_18004a8b0;
  }
  uVar9 = 1;
LAB_18004a987:
  if (_Str1_00 != (char *)&DAT_180089844) {
    free(_Str1_00);
  }
  if (_Str1 != (char *)&DAT_180089844) {
    free(_Str1);
  }
  if (_Dst != &DAT_180089844) {
    free(_Dst);
  }
  return uVar9;
}


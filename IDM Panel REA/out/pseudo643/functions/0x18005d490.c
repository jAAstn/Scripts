// rea decompile_all
// name: FUN_18005d490
// address: 0x18005d490
// body: available
// range: 0x18005d490-0x18005d977 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


/* WARNING: Type propagation algorithm not settling */

int FUN_18005d490(byte *param_1,longlong param_2)

{
  char cVar1;
  void *pvVar2;
  int iVar3;
  uint uVar4;
  uint uVar5;
  int *piVar6;
  byte *pbVar7;
  byte *_Memory;
  byte *_Str1;
  ulonglong uVar8;
  int unaff_EBX;
  char *pcVar9;
  undefined8 *_Src;
  undefined8 *_Src_00;
  uint uVar10;
  int local_res18 [2];
  byte *local_98;
  undefined8 local_90;
  undefined2 local_88;
  byte *local_80;
  undefined8 local_78;
  undefined2 local_70;
  undefined8 *local_68;
  undefined8 local_60;
  undefined2 local_58;
  undefined8 *local_50;
  undefined8 local_48;
  undefined2 local_40;
  
  pcVar9 = (char *)(param_2 + 0xe);
  pbVar7 = param_1;
  if (pcVar9 != (char *)0x0) {
    while (cVar1 = *pcVar9, cVar1 != '\0') {
      pbVar7 = (byte *)(ulonglong)(uint)(int)cVar1;
      iVar3 = isspace((int)cVar1);
      if ((((iVar3 == 0) && (*pcVar9 != '\n')) && (*pcVar9 != '\r')) ||
         (pcVar9 = pcVar9 + 1, pcVar9 == (char *)0x0)) break;
    }
  }
  local_70 = 0x100;
  local_res18[0] = 0;
  local_68 = &DAT_180089844;
  local_60 = 0;
  local_58 = 0;
  local_50 = &DAT_180089844;
  local_48 = 0;
  local_40 = 0;
  local_80 = (byte *)&DAT_180089844;
  local_78 = 0;
  local_98 = (byte *)&DAT_180089844;
  local_90 = 0;
  local_88 = 0;
  pcVar9 = FUN_18005d160(pbVar7,pcVar9,&local_80,&local_98);
  _Memory = local_98;
  _Str1 = local_80;
  do {
    local_98 = _Memory;
    local_80 = _Str1;
    if (pcVar9 == (char *)0x0) {
      if (_Memory != (byte *)&DAT_180089844) {
        free(_Memory);
      }
      if (local_80 == (byte *)&DAT_180089844) {
        return unaff_EBX;
      }
      free(local_80);
      return unaff_EBX;
    }
    if (((int)local_78 == 2) &&
       (pbVar7 = _Str1, iVar3 = _strnicmp((char *)_Str1,"id",2), iVar3 == 0)) {
      local_res18[0] = 0;
      if (((uint)local_90 == 0) ||
         (pbVar7 = _Memory, iVar3 = FUN_18000f940(_Memory,local_res18,(uint)local_90), iVar3 == 0))
      {
        local_res18[0] = 0;
      }
    }
    if (pcVar9 != (char *)0x0) {
      while (cVar1 = *pcVar9, cVar1 != '\0') {
        pbVar7 = (byte *)(ulonglong)(uint)(int)cVar1;
        iVar3 = isspace((int)cVar1);
        if ((((iVar3 == 0) && (*pcVar9 != '\n')) && (*pcVar9 != '\r')) ||
           (pcVar9 = pcVar9 + 1, pcVar9 == (char *)0x0)) break;
      }
    }
    if (*pcVar9 == '>') {
      if (_Memory != (byte *)&DAT_180089844) {
        free(_Memory);
      }
      if (_Str1 != (byte *)&DAT_180089844) {
        free(_Str1);
      }
      goto joined_r0x00018005d69a;
    }
    if (_Memory != (byte *)&DAT_180089844) {
      free(_Memory);
      pbVar7 = _Memory;
    }
    if (_Str1 != (byte *)&DAT_180089844) {
      free(_Str1);
      pbVar7 = _Str1;
    }
    local_80 = (byte *)&DAT_180089844;
    local_78 = 0;
    local_90 = 0;
    local_88 = 0;
    local_70 = 0x100;
    local_98 = (byte *)&DAT_180089844;
    pcVar9 = FUN_18005d160(pbVar7,pcVar9,&local_80,&local_98);
    _Memory = local_98;
    _Str1 = local_80;
  } while( true );
LAB_18005d82b:
  _Src = local_68;
  _Src_00 = local_50;
  uVar5 = (uint)local_60;
  uVar10 = (uint)local_48;
  goto LAB_18005d83b;
  while ((iVar3 = isspace((int)*pcVar9), iVar3 != 0 || ((*pcVar9 == '\n' || (*pcVar9 == '\r'))))) {
joined_r0x00018005d69a:
    pcVar9 = pcVar9 + 1;
    if ((pcVar9 == (char *)0x0) || (*pcVar9 == '\0')) break;
  }
  pcVar9 = strchr(pcVar9,0x3c);
  _Src = &DAT_180089844;
  _Src_00 = &DAT_180089844;
  uVar5 = 0;
  uVar10 = 0;
  if (pcVar9 != (char *)0x0) {
joined_r0x00018005d6e7:
    do {
      pcVar9 = pcVar9 + 1;
      if ((pcVar9 != (char *)0x0) && (*pcVar9 != '\0')) {
        iVar3 = isspace((int)*pcVar9);
        if ((iVar3 != 0) || ((*pcVar9 == '\n' || (*pcVar9 == '\r')))) goto joined_r0x00018005d6e7;
      }
      if (*pcVar9 == '/') {
        do {
          pcVar9 = (char *)((longlong)pcVar9 + 1);
          if ((pcVar9 == (char *)0x0) || (*pcVar9 == '\0')) break;
          iVar3 = isspace((int)*pcVar9);
        } while ((iVar3 != 0) || ((*pcVar9 == '\n' || (*pcVar9 == '\r'))));
        iVar3 = _strnicmp(pcVar9,"Representation",0xe);
        if ((iVar3 == 0) &&
           ((iVar3 = isspace((int)pcVar9[0xe]), iVar3 != 0 || (pcVar9[0xe] == '>'))))
        goto LAB_18005d82b;
      }
      iVar3 = _strnicmp(pcVar9,"BaseURL",7);
      if (iVar3 == 0) {
        uVar8 = (ulonglong)(uint)(int)pcVar9[7];
        iVar3 = isspace((int)pcVar9[7]);
        if ((iVar3 == 0) && (pcVar9[7] != '>')) goto LAB_18005d7c2;
        iVar3 = FUN_18005d2d0(uVar8,pcVar9 + 7,"BaseURL",&local_68);
        pcVar9 = pcVar9 + 7;
LAB_18005d808:
        pcVar9 = pcVar9 + iVar3;
      }
      else {
LAB_18005d7c2:
        iVar3 = _strnicmp(pcVar9,"SegmentList",0xb);
        if (iVar3 == 0) {
          uVar8 = (ulonglong)(uint)(int)pcVar9[0xb];
          iVar3 = isspace((int)pcVar9[0xb]);
          if ((iVar3 != 0) || (pcVar9[0xb] == '>')) {
            iVar3 = FUN_18005d2d0(uVar8,pcVar9 + 0xb,"SegmentList",&local_50);
            pcVar9 = pcVar9 + 10;
            goto LAB_18005d808;
          }
        }
      }
      pcVar9 = strchr(pcVar9,0x3c);
      if (pcVar9 == (char *)0x0) goto LAB_18005d82b;
    } while( true );
  }
LAB_18005d83b:
  iVar3 = local_res18[0];
  if (((local_res18[0] != 0) && (uVar5 != 0)) && (uVar10 != 0)) {
    piVar6 = malloc(0x48);
    if (piVar6 != (int *)0x0) {
      piVar6[1] = 0;
      *(undefined4 *)((longlong)piVar6 + 0x1a) = 0;
      *(undefined2 *)((longlong)piVar6 + 0x1e) = 0;
      *(undefined4 *)((longlong)piVar6 + 0x32) = 0;
      *(undefined2 *)((longlong)piVar6 + 0x36) = 0;
      piVar6[0x10] = 0;
      piVar6[0x11] = 0;
      *(undefined8 **)(piVar6 + 2) = &DAT_180089844;
      piVar6[4] = 0;
      piVar6[5] = 0;
      *(undefined1 *)((longlong)piVar6 + 0x19) = 0;
      *(undefined8 **)(piVar6 + 8) = &DAT_180089844;
      piVar6[10] = 0;
      piVar6[0xb] = 0;
      *(undefined2 *)(piVar6 + 0xc) = 0;
    }
    piVar6[0xe] = 0;
    piVar6[0xf] = 0;
    *(undefined1 *)(piVar6 + 6) = (undefined1)local_58;
    *piVar6 = iVar3;
    if (((int)uVar5 < 1) ||
       (((uint)piVar6[5] < uVar5 + 1 &&
        (uVar4 = FUN_180006060((undefined8 *)(piVar6 + 2),uVar5 + 1), uVar4 == 0)))) {
      piVar6[4] = 0;
      **(undefined1 **)(piVar6 + 2) = 0;
    }
    else {
      pvVar2 = *(void **)(piVar6 + 2);
      piVar6[4] = uVar5;
      *(undefined1 *)((ulonglong)uVar5 + (longlong)pvVar2) = 0;
      memcpy(pvVar2,_Src,(ulonglong)uVar5);
    }
    *(undefined1 *)(piVar6 + 0xc) = (undefined1)local_40;
    if (((int)uVar10 < 1) ||
       (((uint)piVar6[0xb] < uVar10 + 1 &&
        (uVar5 = FUN_180006060((undefined8 *)(piVar6 + 8),uVar10 + 1), uVar5 == 0)))) {
      piVar6[10] = 0;
      **(undefined1 **)(piVar6 + 8) = 0;
    }
    else {
      pvVar2 = *(void **)(piVar6 + 8);
      piVar6[10] = uVar10;
      *(undefined1 *)((ulonglong)uVar10 + (longlong)pvVar2) = 0;
      memcpy(pvVar2,_Src_00,(ulonglong)uVar10);
    }
    FUN_18005d030((longlong *)param_1,(longlong)piVar6);
  }
  if (_Src_00 != &DAT_180089844) {
    free(_Src_00);
  }
  if (_Src != &DAT_180089844) {
    free(_Src);
  }
  return unaff_EBX;
}


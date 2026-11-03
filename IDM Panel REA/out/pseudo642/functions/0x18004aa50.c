// rea decompile_all
// name: FUN_18004aa50
// address: 0x18004aa50
// body: available
// range: 0x18004aa50-0x18004b2a4 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 * FUN_18004aa50(char *param_1)

{
  byte bVar1;
  char cVar2;
  ulonglong uVar3;
  bool bVar4;
  int iVar5;
  uint uVar6;
  int iVar7;
  ulonglong *puVar8;
  char *_Str1;
  char *pcVar9;
  undefined8 *puVar10;
  undefined8 *puVar11;
  longlong lVar12;
  uint uVar13;
  undefined8 *puVar14;
  undefined1 uVar15;
  longlong *plVar16;
  char *pcVar17;
  undefined8 *local_res10;
  longlong *local_res18;
  char *local_res20;
  int local_88 [2];
  char *local_80;
  undefined8 local_78;
  ushort local_70;
  char *local_68;
  undefined8 local_60;
  ushort local_58;
  
  puVar10 = (undefined8 *)0x0;
  local_res10 = (undefined8 *)((ulonglong)local_res10 & 0xffffffff00000000);
  plVar16 = (longlong *)(param_1 + (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0x70);
  local_res20 = param_1 + (longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) + 0xd8;
  local_res18 = plVar16;
  puVar8 = (ulonglong *)FUN_18000c650((uint *)&local_res10,plVar16);
  lVar12 = *plVar16;
  bVar1 = *(byte *)(plVar16 + 2);
  uVar3 = *puVar8;
  local_58 = (ushort)bVar1;
  iVar7 = (int)(uVar3 >> 0x20);
  if (iVar7 < 1) {
LAB_18004ab02:
    local_68 = (char *)&DAT_1800847c4;
    local_60 = 0;
  }
  else {
    local_60._4_4_ = iVar7 + 0x10;
    local_68 = malloc((ulonglong)local_60._4_4_);
    if (local_68 == (char *)0x0) goto LAB_18004ab02;
    local_60 = CONCAT44(local_60._4_4_,iVar7);
    local_68[uVar3 >> 0x20] = '\0';
    memcpy(local_68,(void *)((uVar3 & 0xffffffff) + lVar12),uVar3 >> 0x20);
  }
  puVar8 = (ulonglong *)FUN_180006d30(&local_68,(int *)&local_res10,0,'/');
  local_70 = (ushort)bVar1;
  uVar3 = *puVar8;
  puVar14 = (undefined8 *)(uVar3 >> 0x20);
  iVar7 = (int)(uVar3 >> 0x20);
  if (iVar7 < 1) {
LAB_18004ab6a:
    _Str1 = (char *)&DAT_1800847c4;
    local_80 = (char *)&DAT_1800847c4;
    local_78 = 0;
    puVar14 = puVar10;
  }
  else {
    local_78._4_4_ = iVar7 + 0x10;
    _Str1 = malloc((ulonglong)local_78._4_4_);
    if (_Str1 == (char *)0x0) goto LAB_18004ab6a;
    local_78 = CONCAT44(local_78._4_4_,iVar7);
    *(char *)((longlong)puVar14 + (longlong)_Str1) = '\0';
    local_80 = _Str1;
    memcpy(_Str1,local_68 + (uVar3 & 0xffffffff),(size_t)puVar14);
  }
  iVar7 = (int)puVar14;
  if ((iVar7 == 3) && (iVar5 = strncmp(_Str1,"api",3), iVar5 == 0)) {
    uVar6 = 1;
LAB_18004ad56:
    puVar8 = (ulonglong *)FUN_180006d30(&local_68,(int *)&local_res10,uVar6,'/');
    pcVar9 = local_68;
    uVar3 = *puVar8;
    pcVar17 = local_68 + (uVar3 & 0xffffffff);
    iVar7 = (int)(uVar3 >> 0x20);
    if (0 < iVar7) {
      if ((iVar7 + 1U <= local_78._4_4_) ||
         (uVar6 = FUN_180005e30(&local_80,iVar7 + 1U), _Str1 = local_80, uVar6 != 0)) {
        _Str1[uVar3 >> 0x20] = '\0';
        memcpy(_Str1,pcVar17,uVar3 >> 0x20);
        goto LAB_18004adb9;
      }
    }
    *_Str1 = '\0';
    iVar7 = 0;
  }
  else {
    if ((iVar7 == 8) && (iVar5 = strncmp(_Str1,&DAT_180086de0,8), iVar5 == 0)) {
LAB_18004ad50:
      uVar6 = 2;
      goto LAB_18004ad56;
    }
    puVar14 = puVar10;
    pcVar9 = param_1;
    if ((iVar7 == 1) && (iVar5 = strncmp(_Str1,"u",1), iVar5 == 0)) {
      puVar8 = (ulonglong *)FUN_180006d30(&local_68,local_88,1,'/');
      uVar3 = *puVar8;
      puVar14 = (undefined8 *)(uVar3 >> 0x20);
      iVar5 = (int)(uVar3 >> 0x20);
      if ((iVar5 < 1) ||
         (local_res10 = puVar14, pcVar9 = malloc((ulonglong)(iVar5 + 0x10)), pcVar9 == (char *)0x0))
      {
        pcVar9 = (char *)&DAT_1800847c4;
        local_res10 = (undefined8 *)0x0;
        puVar14 = puVar10;
      }
      else {
        pcVar9[(longlong)puVar14] = '\0';
        memcpy(pcVar9,local_68 + (uVar3 & 0xffffffff),(size_t)puVar14);
      }
      for (pcVar17 = pcVar9; pcVar17 < (char *)((longlong)puVar14 + (longlong)pcVar9);
          pcVar17 = pcVar17 + 1) {
        cVar2 = *pcVar17;
        iVar5 = 0;
        if (cVar2 != '0') {
          if (cVar2 == '1') {
            iVar5 = 1;
          }
          else if (cVar2 == '2') {
            iVar5 = 2;
          }
          else if (cVar2 == '3') {
            iVar5 = 3;
          }
          else if (cVar2 == '4') {
            iVar5 = 4;
          }
          else if (cVar2 == '5') {
            iVar5 = 5;
          }
          else if (cVar2 == '6') {
            iVar5 = 6;
          }
          else if (cVar2 == '7') {
            iVar5 = 7;
          }
          else if (cVar2 == '8') {
            iVar5 = 8;
          }
          else {
            iVar5 = 9;
            if (cVar2 != '9') {
              iVar5 = -1;
            }
          }
        }
        if (iVar5 < 0) break;
      }
      uVar13 = (int)pcVar17 - (int)pcVar9;
      puVar14 = (undefined8 *)0x1;
      uVar6 = 0xffffffff;
      if (uVar13 < (uint)local_res10) {
        uVar6 = uVar13;
      }
      if (-1 < (int)uVar6) goto LAB_18004ad2d;
      bVar4 = true;
    }
    else {
LAB_18004ad2d:
      bVar4 = false;
    }
    if ((puVar14 != (undefined8 *)0x0) && (pcVar9 != (char *)&DAT_1800847c4)) {
      free(pcVar9);
    }
    pcVar9 = local_68;
    if (bVar4) goto LAB_18004ad50;
  }
LAB_18004adb9:
  puVar14 = puVar10;
  if ((iVar7 == 5) && (iVar5 = strncmp(_Str1,"watch",5), plVar16 = local_res18, iVar5 == 0)) {
    local_68 = (char *)&DAT_1800847c4;
    local_60 = 0;
    local_58 = 0;
    FUN_18000ce10(&local_68,local_res18,"spf");
    if ((uint)local_60 == 0) {
      local_80 = (char *)&DAT_1800847c4;
      local_78 = 0;
      local_70 = 0;
      FUN_18000ce10(&local_80,plVar16,"pbj");
      uVar6 = 2;
      if ((int)local_78 != 0) {
        uVar6 = 8;
      }
      if (local_80 != (char *)&DAT_1800847c4) {
        free(local_80);
      }
    }
    else {
      uVar6 = FUN_180006aa0((longlong *)&local_68,0x2d,0,0xffffffff,'\0');
      uVar13 = (uint)local_60;
      if (uVar6 < (uint)local_60) {
        local_60 = CONCAT44(local_60._4_4_,uVar6);
        local_68[uVar6] = '\0';
        uVar13 = uVar6;
      }
      uVar6 = 0;
      if (uVar13 == 8) {
        iVar7 = strncmp(local_68,"navigate",8);
        if (iVar7 == 0) {
          uVar6 = 6;
        }
        else {
          uVar6 = 0;
          if (((uint)local_60 == 8) && (iVar7 = strncmp(local_68,"prefetch",8), iVar7 == 0)) {
            uVar6 = 7;
          }
        }
      }
    }
    if (local_68 != (char *)&DAT_1800847c4) {
      free(local_68);
    }
LAB_18004b1c3:
    if (uVar6 < 0x11) goto LAB_18004af24;
    puVar11 = malloc(0x3c0);
    if ((puVar11 == (undefined8 *)0x0) ||
       (puVar11 = FUN_180010d40(puVar11,(longlong)param_1,0), puVar11 == (undefined8 *)0x0))
    goto LAB_18004b26e;
    puVar14 = puVar11 + 0x11;
  }
  else {
    if ((iVar7 == 6) && (iVar5 = strncmp(_Str1,"shorts",6), iVar5 == 0)) {
      uVar6 = 3;
LAB_18004af24:
      uVar15 = 1;
    }
    else {
      if ((iVar7 == 5) && (iVar5 = strncmp(_Str1,"embed",5), iVar5 == 0)) {
        uVar6 = 0xb;
        goto LAB_18004af24;
      }
      if (iVar7 == 4) {
        iVar5 = strncmp(_Str1,"user",4);
        if (iVar5 == 0) {
          uVar6 = 4;
        }
        else {
          iVar5 = strncmp(_Str1,"file",4);
          if (iVar5 != 0) goto LAB_18004b05e;
          uVar6 = 0xc;
        }
        goto LAB_18004af24;
      }
LAB_18004b05e:
      if (((iVar7 == 6) && (iVar5 = strncmp(_Str1,"player",6), iVar5 == 0)) ||
         ((iVar7 == 9 && (iVar5 = strncmp(_Str1,&DAT_180086df0,9), iVar5 == 0)))) {
        uVar6 = 9;
        goto LAB_18004af24;
      }
      if ((iVar7 == 7) && (iVar5 = strncmp(_Str1,"account",7), iVar5 == 0)) {
        uVar6 = 10;
        goto LAB_18004af24;
      }
      if ((iVar7 == 0xe) &&
         ((iVar5 = strncmp(_Str1,&DAT_180086e00,0xe), iVar5 == 0 ||
          (iVar5 = strncmp(_Str1,&DAT_180086e10,0xe), iVar5 == 0)))) {
        uVar6 = 0xe;
        goto LAB_18004af24;
      }
      if ((iVar7 == 8) && (iVar5 = strncmp(_Str1,"manifest",8), iVar5 == 0)) {
        uVar6 = 0xf;
        goto LAB_18004af24;
      }
      if ((iVar7 == 9) && (iVar5 = strncmp(_Str1,"timedtext",9), iVar5 == 0)) {
        uVar15 = 0;
        uVar6 = 0x10;
      }
      else {
        if ((iVar7 == 0xd) && (iVar5 = strncmp(_Str1,&DAT_180086da0,0xd), iVar5 == 0)) {
          if (*(int *)(local_res20 + 8) == 10) {
            iVar7 = _strnicmp(*(char **)local_res20,"text/plain",10);
            uVar6 = 0x11;
            if (iVar7 == 0) goto LAB_18004b1c3;
          }
          uVar6 = 0x12;
          goto LAB_18004b1c3;
        }
        uVar15 = 1;
        uVar6 = (uint)(iVar7 == 0);
      }
    }
    puVar11 = malloc(0x2c8);
    if (puVar11 == (undefined8 *)0x0) goto LAB_18004b26e;
    puVar14 = FUN_180010290(puVar11,(longlong)param_1,uVar15,1);
  }
  if ((puVar14 != (undefined8 *)0x0) && (uVar6 != 0)) {
    if (*(char *)((longlong)puVar14 + 0x2c) != '\0') {
      puVar11 = malloc(0x128);
      if (puVar11 != (undefined8 *)0x0) {
        puVar10 = FUN_18004b950(puVar11,(longlong)puVar14,uVar6);
      }
      puVar14[0xc] = puVar10;
    }
    if (uVar6 == 0xf) {
      plVar16 = (longlong *)(param_1 + (longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) + 8);
      lVar12 = *(longlong *)((longlong)*(int *)(*plVar16 + 8) + 0xd8 + (longlong)plVar16);
      if ((lVar12 != 0) ||
         (lVar12 = *(longlong *)((longlong)*(int *)(*plVar16 + 8) + 0xd0 + (longlong)plVar16),
         lVar12 != 0)) {
        FUN_1800281e0(lVar12,plVar16,0,0);
      }
    }
    else if (uVar6 == 0x10) {
      lVar12 = *(longlong *)(param_1 + (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xe0);
      if ((lVar12 == 0) || (*(char *)(lVar12 + 0x2e) == '\0')) {
        lVar12 = *(longlong *)(param_1 + (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xd8);
      }
      FUN_18004b2b0(lVar12,(longlong *)
                           ((longlong)*(int *)(puVar14[3] + 8) + 0x80 + (longlong)puVar14),
                    &PTR_DAT_180083030,0,0,(longlong)puVar14);
    }
  }
LAB_18004b26e:
  if (_Str1 != (char *)&DAT_1800847c4) {
    free(_Str1);
  }
  if (pcVar9 != (char *)&DAT_1800847c4) {
    free(pcVar9);
  }
  return puVar14;
}


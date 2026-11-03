// rea decompile_all
// name: FUN_18004c550
// address: 0x18004c550
// body: available
// range: 0x18004c550-0x18004cff3 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 * FUN_18004c550(char *param_1)

{
  char cVar1;
  ulonglong uVar2;
  bool bVar3;
  byte bVar4;
  bool bVar5;
  int iVar6;
  uint uVar7;
  int iVar8;
  ulonglong *puVar9;
  char *_Str1;
  char *pcVar10;
  undefined8 *puVar11;
  undefined8 *puVar12;
  undefined8 *puVar13;
  longlong lVar14;
  uint uVar15;
  char *pcVar16;
  ulonglong uVar17;
  void *pvVar18;
  undefined1 uVar19;
  ulonglong uVar20;
  longlong *plVar21;
  int local_res10 [2];
  uint local_res18 [2];
  ulonglong local_res20;
  char *local_a8;
  undefined8 local_a0;
  ushort local_98;
  undefined8 *local_90;
  undefined8 local_88;
  undefined1 local_80;
  undefined1 local_7f;
  undefined8 *local_78;
  undefined8 local_70;
  undefined2 local_68;
  longlong *local_60;
  char *local_58;
  int local_50 [4];
  
  uVar20 = 0;
  local_res10[0] = 0;
  plVar21 = (longlong *)(param_1 + (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0x70);
  local_58 = param_1 + (longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) + 0xf0;
  local_60 = plVar21;
  puVar9 = (ulonglong *)FUN_18000c760(local_res18,plVar21);
  lVar14 = *plVar21;
  local_7f = 0;
  uVar2 = *puVar9;
  local_80 = (undefined1)plVar21[2];
  local_res10[0] = CONCAT31(local_res10[0]._1_3_,local_80);
  iVar8 = (int)(uVar2 >> 0x20);
  if (iVar8 < 1) {
LAB_18004c60d:
    local_90 = &DAT_180089844;
    local_88 = 0;
  }
  else {
    local_88._4_4_ = iVar8 + 0x10;
    local_90 = malloc((ulonglong)local_88._4_4_);
    if (local_90 == (undefined8 *)0x0) goto LAB_18004c60d;
    local_88 = CONCAT44(local_88._4_4_,iVar8);
    *(undefined1 *)((uVar2 >> 0x20) + (longlong)local_90) = 0;
    memcpy(local_90,(void *)((uVar2 & 0xffffffff) + lVar14),uVar2 >> 0x20);
  }
  puVar11 = local_90;
  puVar9 = (ulonglong *)FUN_180006f60(&local_90,(int *)local_res18,0,'/');
  uVar2 = *puVar9;
  uVar17 = uVar2 >> 0x20;
  local_98 = (ushort)(byte)local_res10[0];
  iVar8 = (int)(uVar2 >> 0x20);
  if (iVar8 < 1) {
LAB_18004c677:
    _Str1 = (char *)&DAT_180089844;
    local_a8 = (char *)&DAT_180089844;
    local_a0 = 0;
    uVar17 = uVar20;
  }
  else {
    local_a0._4_4_ = iVar8 + 0x10;
    _Str1 = malloc((ulonglong)local_a0._4_4_);
    if (_Str1 == (char *)0x0) goto LAB_18004c677;
    local_a0 = CONCAT44(local_a0._4_4_,iVar8);
    _Str1[uVar17] = '\0';
    local_a8 = _Str1;
    memcpy(_Str1,(void *)((uVar2 & 0xffffffff) + (longlong)puVar11),uVar17);
  }
  local_res18[0] = 0;
  iVar8 = (int)uVar17;
  pcVar10 = param_1;
  if ((iVar8 == 1) && (iVar6 = strncmp(_Str1,"u",1), iVar6 == 0)) {
    puVar9 = (ulonglong *)FUN_180006f60(&local_90,local_50,1,'/');
    uVar2 = *puVar9;
    uVar17 = uVar2 >> 0x20;
    iVar6 = (int)(uVar2 >> 0x20);
    if ((iVar6 < 1) ||
       (local_res20 = uVar17, pcVar10 = malloc((ulonglong)(iVar6 + 0x10)), pcVar10 == (char *)0x0))
    {
      pcVar10 = (char *)&DAT_180089844;
      local_res20 = 0;
    }
    else {
      pcVar10[uVar17] = '\0';
      memcpy(pcVar10,(void *)((uVar2 & 0xffffffff) + (longlong)local_90),uVar17);
      uVar20 = uVar17;
    }
    for (pcVar16 = pcVar10; pcVar16 < pcVar10 + uVar20; pcVar16 = pcVar16 + 1) {
      cVar1 = *pcVar16;
      iVar6 = 0;
      if (cVar1 != '0') {
        if (cVar1 == '1') {
          iVar6 = 1;
        }
        else if (cVar1 == '2') {
          iVar6 = 2;
        }
        else if (cVar1 == '3') {
          iVar6 = 3;
        }
        else if (cVar1 == '4') {
          iVar6 = 4;
        }
        else if (cVar1 == '5') {
          iVar6 = 5;
        }
        else if (cVar1 == '6') {
          iVar6 = 6;
        }
        else if (cVar1 == '7') {
          iVar6 = 7;
        }
        else if (cVar1 == '8') {
          iVar6 = 8;
        }
        else {
          iVar6 = 9;
          if (cVar1 != '9') {
            iVar6 = -1;
          }
        }
      }
      if (iVar6 < 0) break;
    }
    uVar15 = (int)pcVar16 - (int)pcVar10;
    uVar20 = 1;
    uVar7 = 0xffffffff;
    if (uVar15 < (uint)local_res20) {
      uVar7 = uVar15;
    }
    if (-1 < (int)uVar7) goto LAB_18004c7df;
    bVar3 = true;
  }
  else {
LAB_18004c7df:
    bVar3 = false;
  }
  if ((uVar20 != 0) && (pcVar10 != (char *)&DAT_180089844)) {
    free(pcVar10);
  }
  bVar5 = false;
  if (bVar3) {
    local_res18[0] = 2;
    puVar9 = (ulonglong *)FUN_180006f60(&local_90,(int *)&local_res20,2,'/');
    uVar2 = *puVar9;
    pvVar18 = (void *)((uVar2 & 0xffffffff) + (longlong)local_90);
    iVar8 = (int)(uVar2 >> 0x20);
    if (0 < iVar8) {
      if ((iVar8 + 1U <= local_a0._4_4_) ||
         (uVar7 = FUN_180006060(&local_a8,iVar8 + 1U), _Str1 = local_a8, uVar7 != 0)) {
        _Str1[uVar2 >> 0x20] = '\0';
        local_a0 = CONCAT44(local_a0._4_4_,iVar8);
        memcpy(_Str1,pvVar18,uVar2 >> 0x20);
        goto LAB_18004c86f;
      }
    }
LAB_18004c8fb:
    iVar8 = 0;
    *_Str1 = '\0';
    local_a0 = local_a0 & 0xffffffff00000000;
  }
  else {
LAB_18004c86f:
    if ((iVar8 == 8) && (iVar6 = strncmp(_Str1,&DAT_18008af40,8), iVar6 == 0)) {
      local_res18[0] = local_res18[0] + 2;
      puVar9 = (ulonglong *)FUN_180006f60(&local_90,(int *)&local_res20,local_res18[0],'/');
      uVar2 = *puVar9;
      pvVar18 = (void *)((uVar2 & 0xffffffff) + (longlong)local_90);
      local_98 = CONCAT11(local_98._1_1_,(byte)local_res10[0]);
      iVar8 = (int)(uVar2 >> 0x20);
      if (0 < iVar8) {
        if ((iVar8 + 1U <= local_a0._4_4_) ||
           (uVar7 = FUN_180006060(&local_a8,iVar8 + 1U), _Str1 = local_a8, uVar7 != 0)) {
          _Str1[uVar2 >> 0x20] = '\0';
          local_a0 = CONCAT44(local_a0._4_4_,iVar8);
          memcpy(_Str1,pvVar18,uVar2 >> 0x20);
          goto LAB_18004c904;
        }
      }
      goto LAB_18004c8fb;
    }
  }
LAB_18004c904:
  if (((iVar8 == 3) && (iVar6 = strncmp(_Str1,"api",3), iVar6 == 0)) ||
     ((iVar8 == 2 && (iVar6 = strncmp(_Str1,"v1",2), iVar6 == 0)))) {
    local_res18[0] = local_res18[0] + 1;
    puVar9 = (ulonglong *)FUN_180006f60(&local_90,(int *)&local_res20,local_res18[0],'/');
    uVar2 = *puVar9;
    pvVar18 = (void *)((uVar2 & 0xffffffff) + (longlong)local_90);
    local_98 = CONCAT11(local_98._1_1_,(byte)local_res10[0]);
    iVar8 = (int)(uVar2 >> 0x20);
    if (0 < iVar8) {
      if ((iVar8 + 1U <= local_a0._4_4_) ||
         (uVar7 = FUN_180006060(&local_a8,iVar8 + 1U), _Str1 = local_a8, uVar7 != 0)) {
        _Str1[uVar2 >> 0x20] = '\0';
        memcpy(_Str1,pvVar18,uVar2 >> 0x20);
        goto LAB_18004c9b1;
      }
    }
    *_Str1 = '\0';
    iVar8 = 0;
  }
LAB_18004c9b1:
  if ((iVar8 == 5) && (iVar6 = strncmp(_Str1,"watch",5), plVar21 = local_60, iVar6 == 0)) {
    local_a8 = (char *)&DAT_180089844;
    local_a0 = 0;
    local_98 = 0;
    FUN_18000cf30(&local_a8,local_60,"spf");
    if ((uint)local_a0 == 0) {
      local_78 = &DAT_180089844;
      local_70 = 0;
      local_68 = 0;
      FUN_18000cf30(&local_78,plVar21,"pbj");
      uVar7 = 2;
      if ((int)local_70 != 0) {
        uVar7 = 8;
      }
      if (local_78 != &DAT_180089844) {
        free(local_78);
      }
    }
    else {
      uVar7 = FUN_180006cd0((longlong *)&local_a8,0x2d,0,0xffffffff,'\0');
      uVar15 = (uint)local_a0;
      if (uVar7 < (uint)local_a0) {
        local_a0 = CONCAT44(local_a0._4_4_,uVar7);
        local_a8[uVar7] = '\0';
        uVar15 = uVar7;
      }
      uVar7 = 0;
      if (uVar15 == 8) {
        iVar8 = strncmp(local_a8,"navigate",8);
        if (iVar8 == 0) {
          uVar7 = 6;
        }
        else {
          uVar7 = 0;
          if (((uint)local_a0 == 8) && (iVar8 = strncmp(local_a8,"prefetch",8), iVar8 == 0)) {
            uVar7 = 7;
          }
        }
      }
    }
    if (local_a8 != (char *)&DAT_180089844) {
      free(local_a8);
    }
LAB_18004cf0a:
    puVar11 = (undefined8 *)0x0;
    if (uVar7 < 0x12) goto LAB_18004cb1c;
    puVar13 = malloc(0x3e0);
    if ((puVar13 == (undefined8 *)0x0) ||
       (puVar13 = FUN_180010ec0(puVar13,(longlong)param_1,0), puVar13 == (undefined8 *)0x0))
    goto LAB_18004cfb6;
    puVar11 = puVar13 + 0x11;
  }
  else {
    if ((iVar8 == 6) && (iVar6 = strncmp(_Str1,"shorts",6), iVar6 == 0)) {
      uVar7 = 3;
LAB_18004cb1c:
      uVar19 = 1;
    }
    else {
      if ((iVar8 == 5) && (iVar6 = strncmp(_Str1,"embed",5), iVar6 == 0)) {
        uVar7 = 0xb;
        goto LAB_18004cb1c;
      }
      if (iVar8 == 4) {
        iVar6 = strncmp(_Str1,"user",4);
        if (iVar6 == 0) {
          uVar7 = 4;
        }
        else {
          iVar6 = strncmp(_Str1,"file",4);
          if (iVar6 != 0) goto LAB_18004cc53;
          uVar7 = 0xc;
        }
        goto LAB_18004cb1c;
      }
LAB_18004cc53:
      if ((iVar8 == 5) && (iVar6 = strncmp(_Str1,"drive",5), iVar6 == 0)) {
        uVar7 = 0x10;
        goto LAB_18004cb1c;
      }
      pcVar10 = param_1;
      if ((iVar8 == 6) && (iVar6 = strncmp(_Str1,"player",6), iVar6 == 0)) {
        bVar5 = true;
        puVar9 = (ulonglong *)FUN_180006f60(&local_90,local_res10,local_res18[0] + 1,'/');
        uVar2 = *puVar9;
        iVar6 = (int)(uVar2 >> 0x20);
        if ((0 < iVar6) && (pcVar10 = malloc((ulonglong)(iVar6 + 0x10)), pcVar10 != (char *)0x0)) {
          pcVar10[uVar2 >> 0x20] = '\0';
          memcpy(pcVar10,(void *)((uVar2 & 0xffffffff) + (longlong)local_90),uVar2 >> 0x20);
          goto LAB_18004ccfe;
        }
        pcVar10 = (char *)&DAT_180089844;
        bVar3 = true;
      }
      else {
LAB_18004ccfe:
        if ((iVar8 == 9) && (iVar6 = strncmp(_Str1,&DAT_18008af50,9), iVar6 == 0)) {
          bVar3 = true;
        }
        else {
          bVar3 = false;
        }
      }
      if ((bVar5) && (pcVar10 != (char *)&DAT_180089844)) {
        free(pcVar10);
      }
      if (bVar3) {
        uVar7 = 9;
        goto LAB_18004cb1c;
      }
      if ((iVar8 == 7) && (iVar6 = strncmp(_Str1,"account",7), iVar6 == 0)) {
        uVar7 = 10;
        goto LAB_18004cb1c;
      }
      if ((iVar8 == 0xe) &&
         ((iVar6 = strncmp(_Str1,&DAT_18008af60,0xe), iVar6 == 0 ||
          (iVar6 = strncmp(_Str1,&DAT_18008af70,0xe), iVar6 == 0)))) {
        uVar7 = 0xe;
        goto LAB_18004cb1c;
      }
      if ((iVar8 == 8) && (iVar6 = strncmp(_Str1,"manifest",8), iVar6 == 0)) {
        puVar9 = (ulonglong *)FUN_180006f60(&local_90,local_res10,local_res18[0] + 1,'/');
        uVar2 = *puVar9;
        iVar8 = (int)(uVar2 >> 0x20);
        if ((iVar8 < 1) || (pcVar10 = malloc((ulonglong)(iVar8 + 0x10)), pcVar10 == (char *)0x0)) {
          pcVar10 = (char *)&DAT_180089844;
LAB_18004ce60:
          bVar4 = 0;
        }
        else {
          pcVar10[uVar2 >> 0x20] = '\0';
          memcpy(pcVar10,(void *)((uVar2 & 0xffffffff) + (longlong)local_90),uVar2 >> 0x20);
          if ((iVar8 != 4) || (iVar8 = strncmp(pcVar10,"dash",4), iVar8 != 0)) goto LAB_18004ce60;
          bVar4 = 1;
        }
        uVar7 = -(uint)bVar4 & 0xf;
        if (pcVar10 != (char *)&DAT_180089844) {
          free(pcVar10);
        }
        goto LAB_18004cf0a;
      }
      if ((iVar8 == 9) && (iVar6 = strncmp(_Str1,"timedtext",9), iVar6 == 0)) {
        uVar19 = 0;
        uVar7 = 0x11;
      }
      else {
        if ((iVar8 == 0xd) && (iVar6 = strncmp(_Str1,&DAT_18008af00,0xd), iVar6 == 0)) {
          if (*(int *)(local_58 + 8) == 10) {
            iVar8 = _strnicmp(*(char **)local_58,"text/plain",10);
            uVar7 = 0x12;
            if (iVar8 == 0) goto LAB_18004cf0a;
          }
          uVar7 = 0x13;
          goto LAB_18004cf0a;
        }
        uVar19 = 1;
        uVar7 = (uint)(iVar8 == 0);
      }
    }
    puVar11 = malloc(0x2e8);
    if (puVar11 == (undefined8 *)0x0) {
      puVar11 = (undefined8 *)0x0;
      goto LAB_18004cfb6;
    }
    puVar11 = FUN_1800103a0(puVar11,(longlong)param_1,uVar19,1);
  }
  if ((puVar11 != (undefined8 *)0x0) && (uVar7 != 0)) {
    if (*(char *)((longlong)puVar11 + 0x2c) != '\0') {
      puVar12 = malloc(0x238);
      puVar13 = (undefined8 *)0x0;
      if (puVar12 != (undefined8 *)0x0) {
        puVar13 = FUN_18004d710(puVar12,(longlong)puVar11,uVar7);
      }
      puVar11[0xc] = puVar13;
    }
    if (uVar7 == 0xf) {
      plVar21 = (longlong *)(param_1 + (longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) + 8);
      lVar14 = *(longlong *)((longlong)*(int *)(*plVar21 + 8) + 0xd8 + (longlong)plVar21);
      if ((lVar14 != 0) ||
         (lVar14 = *(longlong *)((longlong)*(int *)(*plVar21 + 8) + 0xd0 + (longlong)plVar21),
         lVar14 != 0)) {
        FUN_180028b70(lVar14,plVar21,0,0);
      }
    }
    else if (uVar7 == 0x11) {
      lVar14 = *(longlong *)(param_1 + (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xe0);
      if ((lVar14 == 0) || (*(char *)(lVar14 + 0x2e) == '\0')) {
        lVar14 = *(longlong *)(param_1 + (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xd8);
      }
      FUN_18004d000(lVar14,(longlong *)
                           ((longlong)*(int *)(puVar11[3] + 8) + 0x80 + (longlong)puVar11),
                    &PTR_DAT_180088028,0,0,(longlong)puVar11);
    }
  }
LAB_18004cfb6:
  if (_Str1 != (char *)&DAT_180089844) {
    free(_Str1);
  }
  if (local_90 != &DAT_180089844) {
    free(local_90);
  }
  return puVar11;
}


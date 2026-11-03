// rea decompile_all
// name: FUN_1800304d0
// address: 0x1800304d0
// body: available
// range: 0x1800304d0-0x1800315fd inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_1800304d0(longlong *param_1,longlong param_2,ulonglong param_3,char param_4,uint param_5)

{
  int *piVar1;
  bool bVar2;
  bool bVar3;
  bool bVar4;
  bool bVar5;
  undefined1 uVar6;
  LPCWSTR _Src;
  byte *pbVar7;
  char extraout_AL;
  int iVar8;
  int iVar9;
  int iVar10;
  uint uVar11;
  undefined4 uVar12;
  byte *_Dst;
  undefined8 *puVar13;
  ulonglong *puVar14;
  undefined2 *puVar15;
  ulonglong uVar16;
  longlong lVar17;
  ulonglong _Size;
  undefined8 uVar18;
  uint uVar19;
  char *pcVar20;
  longlong lVar21;
  LPCWSTR pWVar22;
  ulonglong uVar23;
  size_t _Size_00;
  undefined *puVar24;
  byte bVar25;
  byte bVar26;
  ulonglong uVar27;
  uint local_res10;
  uint uStackX_14;
  byte *local_res18;
  uint local_res20;
  char local_1c8;
  int local_1c4;
  LPCWSTR local_1c0;
  undefined8 local_1b8;
  undefined1 local_1b0;
  LPCWSTR local_1a8;
  uint local_1a0;
  int iStack_19c;
  byte bStack_198;
  int local_190;
  LPCWSTR local_188;
  undefined8 local_180;
  ushort local_178;
  LPCWSTR local_170;
  undefined8 local_168;
  byte local_160;
  int local_158;
  uint local_154;
  undefined4 local_150;
  LPCWSTR local_148;
  uint local_140;
  uint uStack_13c;
  undefined1 local_138;
  undefined1 uStack_137;
  ulonglong local_130;
  undefined2 *local_128;
  undefined8 local_120;
  undefined2 local_118;
  undefined2 *local_110;
  undefined8 local_108;
  undefined2 local_100;
  undefined8 local_f8;
  LPCWSTR local_f0;
  undefined8 local_e8;
  undefined1 local_e0;
  uint local_d8;
  uint uStack_d4;
  ulonglong local_d0;
  byte *local_c8;
  uint local_c0;
  undefined2 *local_b0 [3];
  int local_98 [2];
  byte *local_90 [3];
  undefined2 *local_78;
  int local_70;
  undefined2 *local_60;
  int local_58;
  
  bVar2 = false;
  uVar27 = param_3 >> 0x20;
  bVar25 = *(byte *)(param_1[2] + 0x33);
  local_res20 = (uint)bVar25;
  iVar9 = (int)(param_3 >> 0x20);
  if ((iVar9 < 1) ||
     (local_130 = uVar27, _Dst = malloc((ulonglong)(iVar9 + 0x10)), _Dst == (byte *)0x0)) {
    uVar27 = 0;
    local_res18 = (byte *)&DAT_1800847c4;
    local_130 = 0;
    _Dst = (byte *)&DAT_1800847c4;
  }
  else {
    _Dst[uVar27] = 0;
    local_res18 = _Dst;
    memcpy(_Dst,(void *)((param_3 & 0xffffffff) + param_2),uVar27);
  }
  local_110 = &DAT_1800847c4;
  local_128 = &DAT_1800847c4;
  local_108 = 0;
  local_100 = 0;
  local_120 = 0;
  local_118 = 0;
  local_150 = 0xbe;
  if (*(char *)(param_1[2] + 0x2e) != '\0') {
    local_150 = 0x8c;
  }
  FUN_18001f660(&local_f0,&DAT_180074aa0,_Dst,uVar27,bVar25,0,0);
  pWVar22 = local_1a8;
  if ((int)local_e8 == 0) {
    FUN_18001f660(&local_1a8,&DAT_18007393c,_Dst,uVar27,bVar25,0,0);
    if (local_f0 != &DAT_1800847c4) {
      free(local_f0);
    }
    local_e0 = bStack_198;
    if (iStack_19c == 0) {
      local_f0 = &DAT_1800847c4;
      local_e8 = 0;
      pWVar22 = local_1a8;
    }
    else {
      local_f0 = local_1a8;
      local_e8 = CONCAT44(iStack_19c,local_1a0);
      pWVar22 = &DAT_1800847c4;
      if (local_1a0 != 0) {
        bVar2 = true;
        goto LAB_18003067d;
      }
    }
    bVar3 = false;
    bVar2 = true;
  }
  else {
LAB_18003067d:
    bVar3 = true;
  }
  if ((bVar2) && (pWVar22 != &DAT_1800847c4)) {
    free(pWVar22);
  }
  bVar5 = false;
  bVar4 = false;
  bVar2 = false;
  if (bVar3) {
    puVar13 = (undefined8 *)(**(code **)(*param_1 + 0x30))(param_1,local_b0,&local_f0);
    if (local_110 != &DAT_1800847c4) {
      free(local_110);
    }
    local_100 = CONCAT11(local_100._1_1_,*(undefined1 *)(puVar13 + 2));
    if (*(int *)((longlong)puVar13 + 0xc) == 0) {
      local_108 = local_108 & 0xffffffff;
    }
    else {
      local_110 = (undefined2 *)*puVar13;
      local_108 = CONCAT44(*(int *)((longlong)puVar13 + 0xc),*(undefined4 *)(puVar13 + 1));
      puVar13[1] = 0;
      *puVar13 = &DAT_1800847c4;
    }
    if (local_b0[0] != &DAT_1800847c4) {
      free(local_b0[0]);
    }
  }
  pcVar20 = "shortcode";
  if (param_4 != '\0') {
    pcVar20 = &DAT_180074aa4;
  }
  FUN_18001f660(&local_60,(byte *)pcVar20,_Dst,uVar27,bVar25,0,0);
  if (local_58 != 0) {
    puVar13 = (undefined8 *)(**(code **)(*param_1 + 0x30))(param_1,local_b0,&local_60);
    if (local_128 != &DAT_1800847c4) {
      free(local_128);
    }
    local_118 = CONCAT11(local_118._1_1_,*(undefined1 *)(puVar13 + 2));
    if (*(int *)((longlong)puVar13 + 0xc) == 0) {
      local_120 = local_120 & 0xffffffff;
    }
    else {
      local_128 = (undefined2 *)*puVar13;
      local_120 = CONCAT44(*(int *)((longlong)puVar13 + 0xc),*(undefined4 *)(puVar13 + 1));
      *puVar13 = &DAT_1800847c4;
      puVar13[1] = 0;
    }
    if (local_b0[0] != &DAT_1800847c4) {
      free(local_b0[0]);
    }
  }
  FUN_18001f660(&local_170,(byte *)"display_url",_Dst,uVar27,bVar25,0,1);
  if ((int)local_168 == 0) {
    FUN_18000a620((int *)&local_res10,"image_versions2",(char *)_Dst,uVar27,0);
    if ((int)uStackX_14 < 1) {
LAB_18003090b:
      if ((int)local_168 != 0) goto LAB_180030915;
    }
    else {
      puVar14 = (ulonglong *)
                FUN_18000a620((int *)&local_res10,"candidates",(char *)(_Dst + local_res10),
                              (ulonglong)uStackX_14,1);
      *(uint *)puVar14 = (int)*puVar14 + local_res10;
      uVar16 = *puVar14;
      if ((int)(uVar16 >> 0x20) < 1) goto LAB_18003090b;
      puVar14 = (ulonglong *)
                FUN_18000a800((int *)&local_res10,_Dst + (uVar16 & 0xffffffff),uVar16 >> 0x20,0,'\0'
                             );
      *(int *)puVar14 = (int)*puVar14 + (int)uVar16;
      uVar16 = *puVar14;
      if ((int)(uVar16 >> 0x20) < 1) goto LAB_18003090b;
      FUN_18001f660(&local_1a8,&DAT_180073960,_Dst + (uVar16 & 0xffffffff),uVar16 >> 0x20,bVar25,0,
                    0x7fffffff);
      if (local_170 != &DAT_1800847c4) {
        free(local_170);
      }
      local_160 = bStack_198;
      if (iStack_19c != 0) {
        local_170 = local_1a8;
        local_168 = CONCAT44(iStack_19c,local_1a0);
        goto LAB_18003090b;
      }
      local_170 = &DAT_1800847c4;
      local_168 = 0;
      if (local_1a8 != &DAT_1800847c4) {
        free(local_1a8);
        goto LAB_18003090b;
      }
    }
  }
  else {
LAB_180030915:
    FUN_18000d3d0((longlong *)&local_170,(byte *)0x0);
    puVar14 = (ulonglong *)FUN_18000edf0(&local_res10,(int *)&local_170,'\x01');
    bVar25 = local_160;
    uVar27 = *puVar14;
    pcVar20 = (char *)((uVar27 & 0xffffffff) + (longlong)local_170);
    _Size_00 = uVar27 >> 0x20;
    iVar9 = (int)(uVar27 >> 0x20);
    if ((iVar9 < 1) || (puVar15 = malloc((ulonglong)(iVar9 + 0x10)), puVar15 == (undefined2 *)0x0))
    {
      _Size_00 = 0;
      puVar15 = &DAT_1800847c4;
      uVar19 = 0x1a;
LAB_1800309bb:
      local_178 = (ushort)bVar25;
      local_180 = 0;
      local_188 = &DAT_1800847c4;
      uVar19 = FUN_180005e30(&local_188,uVar19);
      iVar9 = local_180._4_4_;
      if (uVar19 != 0) goto LAB_1800309d0;
      pWVar22 = local_188;
      bVar25 = (byte)local_178;
      iVar8 = (int)local_180;
    }
    else {
      *(undefined1 *)(_Size_00 + (longlong)puVar15) = 0;
      memcpy(puVar15,pcVar20,_Size_00);
      local_188 = &DAT_1800847c4;
      uVar19 = iVar9 + 0x1a;
      local_180 = 0;
      local_178 = (ushort)bVar25;
      iVar9 = 0;
      if (uVar19 != 0) goto LAB_1800309bb;
LAB_1800309d0:
      pWVar22 = local_188;
      *(char *)((longlong)local_188 + 0x19) = '\0';
      *(undefined8 *)local_188 = 0x2f2f3a73726d6469;
      *(undefined8 *)(local_188 + 4) = 0x6172676174736e69;
      local_188[8] = L'⽭';
      local_188[9] = L'潰';
      local_188[10] = L'瑳';
      local_188[0xb] = L'牥';
      *(char *)(local_188 + 0xc) = '/';
      ((char *)((longlong)local_188 + 0x19))[_Size_00] = '\0';
      memcpy((char *)((longlong)local_188 + 0x19),puVar15,_Size_00);
      iVar8 = (int)_Size_00 + 0x19;
    }
    if (local_170 != &DAT_1800847c4) {
      free(local_170);
    }
    local_160 = bVar25;
    if (iVar9 == 0) {
      local_170 = &DAT_1800847c4;
      local_168 = 0;
      if (pWVar22 != &DAT_1800847c4) {
        free(pWVar22);
      }
    }
    else {
      local_168 = CONCAT44(iVar9,iVar8);
      local_170 = pWVar22;
    }
    if (puVar15 != &DAT_1800847c4) {
      free(puVar15);
    }
    _Dst = local_res18;
    uVar27 = local_130;
    bVar25 = (byte)local_res20;
  }
  iVar9 = 0;
  FUN_18001f660(&local_c8,(byte *)"video_duration",_Dst,uVar27 & 0xffffffff,bVar25,0,0);
  pbVar7 = local_c8;
  local_res10 = 0;
  if ((local_c0 == 0) ||
     (iVar8 = FUN_18000f650(local_c8,(int *)&local_res10,local_c0,10), iVar8 == 0)) {
    local_154 = 0;
  }
  else {
    local_154 = local_res10;
  }
  if (pbVar7 != (byte *)&DAT_1800847c4) {
    free(pbVar7);
  }
  FUN_18001f660(&local_1c0,(byte *)"title",_Dst,uVar27 & 0xffffffff,bVar25,0,0);
  pWVar22 = local_1a8;
  if ((int)local_1b8 == 0) {
    FUN_18000a620((int *)&local_res10,"caption",(char *)_Dst,uVar27 & 0xffffffff,0);
    uVar16 = CONCAT44(uStackX_14,local_res10);
    if ((int)uStackX_14 < 1) {
      FUN_18000a620((int *)&local_res10,"edge_media_to_caption",(char *)_Dst,uVar27 & 0xffffffff,0);
      uVar16 = CONCAT44(uStackX_14,local_res10);
      pWVar22 = local_1a8;
      bVar3 = false;
      if (0 < (int)uStackX_14) goto LAB_180030b90;
    }
    else {
LAB_180030b90:
      bVar5 = true;
      bVar4 = false;
      bVar2 = false;
      FUN_18001f660(&local_1a8,&DAT_180073c5c,_Dst + (uVar16 & 0xffffffff),uVar16 >> 0x20,bVar25,0,
                    0x7fffffff);
      if (local_1c0 != &DAT_1800847c4) {
        free(local_1c0);
      }
      local_1b0 = bStack_198;
      bVar3 = true;
      if (iStack_19c == 0) {
        local_1c0 = &DAT_1800847c4;
        local_1b8 = 0;
        pWVar22 = local_1a8;
      }
      else {
        pWVar22 = &DAT_1800847c4;
        local_1c0 = local_1a8;
        local_1b8 = CONCAT44(iStack_19c,local_1a0);
        if (local_1a0 != 0) goto LAB_180030d78;
      }
    }
    bVar5 = bVar3;
    FUN_18000a620((int *)&local_res10,"highlights_info",(char *)_Dst,uVar27 & 0xffffffff,0);
    bVar3 = false;
    if (0 < (int)uStackX_14) {
      bVar2 = false;
      bVar4 = true;
      FUN_18001f660(&local_148,(byte *)"title",_Dst + local_res10,(ulonglong)uStackX_14,bVar25,0,
                    0x7fffffff);
      if (local_1c0 != &DAT_1800847c4) {
        free(local_1c0);
      }
      local_1b0 = local_138;
      bVar3 = true;
      if (uStack_13c == 0) {
        local_1c0 = &DAT_1800847c4;
        local_1b8 = 0;
      }
      else {
        local_1c0 = local_148;
        local_1b8 = CONCAT44(uStack_13c,local_140);
        local_148 = &DAT_1800847c4;
        if (local_140 != 0) goto LAB_180030d78;
      }
    }
    bVar4 = bVar3;
    bVar2 = true;
    FUN_18001f660(&local_1a8,(byte *)"song_name",_Dst,uVar27 & 0xffffffff,bVar25,0,1);
    if (local_1c0 != &DAT_1800847c4) {
      free(local_1c0);
    }
    local_1b0 = bStack_198;
    if (iStack_19c == 0) {
      local_1c0 = &DAT_1800847c4;
      local_1b8 = 0;
    }
    else {
      local_1c0 = local_1a8;
      local_1b8 = CONCAT44(iStack_19c,local_1a0);
      local_1a8 = &DAT_1800847c4;
    }
  }
LAB_180030d78:
  if ((bVar2) && (local_1a8 != &DAT_1800847c4)) {
    free(local_1a8);
  }
  if ((bVar4) && (local_148 != &DAT_1800847c4)) {
    free(local_148);
  }
  if ((bVar5) && (pWVar22 != &DAT_1800847c4)) {
    free(pWVar22);
  }
  if ((int)local_1b8 != 0) {
    FUN_18000f4c0((longlong *)&local_1c0);
    FUN_180006500((longlong *)&local_1c0,10,0x20);
    FUN_180006fb0((longlong *)&local_1c0);
    if (((int)local_1b8 == 5) && (iVar8 = strncmp((char *)local_1c0,"title",5), iVar8 == 0)) {
      local_1b8 = local_1b8 & 0xffffffff00000000;
      *(char *)local_1c0 = '\0';
    }
    if (((int)local_1b8 != 0) && (param_5 != 0)) {
      FUN_180029ca0((longlong *)&local_1c0," (%u)",0xf,(ulonglong)param_5);
    }
  }
  local_158 = 0;
  bVar26 = 0;
  local_res18 = (byte *)CONCAT71(local_res18._1_7_,1);
  local_res10 = local_res10 & 0xffffff00;
  local_1c8 = '\0';
  if ((int)local_108 == 0) {
LAB_180030ea8:
    if ((int)local_120 != 0) {
      lVar17 = param_1[2];
      lVar21 = (longlong)*(int *)(*(longlong *)(lVar17 + 0x18) + 8);
      lVar17 = FUN_180049f60(*(longlong *)(lVar17 + 0x20),*(int *)(lVar21 + 0x44 + lVar17),
                             (longlong *)&local_128,*(int *)(lVar21 + 0x70 + lVar17),0x10);
      if (lVar17 != 0) goto LAB_180030f0c;
    }
    if ((int)local_168 != 0) {
      lVar17 = param_1[2];
      lVar21 = (longlong)*(int *)(*(longlong *)(lVar17 + 0x18) + 8);
      lVar17 = FUN_180049f60(*(longlong *)(lVar17 + 0x20),*(int *)(lVar21 + 0x44 + lVar17),
                             (longlong *)&local_170,*(int *)(lVar21 + 0x70 + lVar17),0x10);
      if (lVar17 != 0) goto LAB_180030f0c;
    }
    lVar17 = *(longlong *)(param_1[2] + 0x20);
    piVar1 = (int *)(lVar17 + 0x20);
    *piVar1 = *piVar1 + 1;
    iVar8 = *(int *)(lVar17 + 0x20);
  }
  else {
    lVar17 = param_1[2];
    lVar21 = (longlong)*(int *)(*(longlong *)(lVar17 + 0x18) + 8);
    lVar17 = FUN_180049f60(*(longlong *)(lVar17 + 0x20),*(int *)(lVar21 + 0x44 + lVar17),
                           (longlong *)&local_110,*(int *)(lVar21 + 0x70 + lVar17),0x10);
    if (lVar17 == 0) goto LAB_180030ea8;
LAB_180030f0c:
    iVar9 = *(int *)(lVar17 + 0x38);
    iVar8 = *(int *)(lVar17 + 0x34);
    local_res18 = (byte *)CONCAT71(local_res18._1_7_,iVar9 == 0);
    local_158 = iVar9;
  }
  local_190 = iVar8;
  FUN_18001f660(&local_c8,(byte *)"video_dash_manifest",_Dst,uVar27 & 0xffffffff,bVar25,0,0x7fffffff
               );
  if (local_c0 != 0) {
    FUN_180045010(param_1,(undefined8 *)
                          (param_1[2] +
                          (longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 8) + 0x80),
                  (char *)local_c8,&local_1c0,(byte)local_150,iVar8,iVar9,(char)local_res18,'\x01');
    local_1c8 = extraout_AL;
  }
  FUN_18000a620((int *)&local_f8,"video_versions",(char *)_Dst,uVar27 & 0xffffffff,1);
  uVar16 = local_f8;
  if (0 < local_f8._4_4_) {
    pWVar22 = &DAT_1800847c4;
    local_148 = &DAT_1800847c4;
    _Size = 0;
    iVar9 = (int)local_f8;
    local_140 = 0;
    uStack_13c = 0;
    local_138 = 0;
    uStack_137 = 0;
    puVar14 = (ulonglong *)
              FUN_18000a800(local_98,_Dst + (local_f8 & 0xffffffff),local_f8 >> 0x20,0,'\0');
    *(int *)puVar14 = (int)*puVar14 + iVar9;
    uVar23 = *puVar14;
    if (0 < (int)(uVar23 >> 0x20)) {
      local_d0 = uVar23 >> 0x20;
      do {
        FUN_18001f660(&local_1a8,&DAT_180073960,_Dst + (uVar23 & 0xffffffff),uVar23 >> 0x20,
                      (byte)local_res20,0,0x7fffffff);
        if ((local_1a0 != (uint)_Size) ||
           (iVar9 = strncmp((char *)local_1a8,(char *)pWVar22,(ulonglong)local_1a0), iVar9 != 0)) {
          FUN_18001f660(local_90,&DAT_180074b90,_Dst + (uVar23 & 0xffffffff),uVar23 >> 0x20,
                        (byte)local_res20,0,0x7fffffff);
          pbVar7 = local_90[0];
          local_1c4 = 0;
          if (((uint)local_90[1] == 0) ||
             (iVar8 = FUN_18000f840(local_90[0],&local_1c4,(uint)local_90[1]), iVar9 = local_1c4,
             iVar8 == 0)) {
            iVar9 = 0;
          }
          if (pbVar7 != (byte *)&DAT_1800847c4) {
            free(pbVar7);
          }
          uVar6 = (byte)local_res20;
          FUN_18001f660(local_b0,&DAT_18007393c,_Dst + (uVar23 & 0xffffffff),uVar23 >> 0x20,
                        (byte)local_res20,0,0x7fffffff);
          local_188 = &DAT_1800847c4;
          local_180 = 0;
          local_178 = 0xff;
          FUN_18001f660(local_90,(byte *)"height",_Dst + (uVar23 & 0xffffffff),uVar23 >> 0x20,uVar6,
                        0,0x7fffffff);
          pbVar7 = local_90[0];
          local_1c4 = 0;
          if (((uint)local_90[1] == 0) ||
             (iVar10 = FUN_18000f840(local_90[0],&local_1c4,(uint)local_90[1]), iVar8 = local_1c4,
             iVar10 == 0)) {
            iVar8 = 0;
          }
          local_1c4 = iVar8;
          if (pbVar7 != (byte *)&DAT_1800847c4) {
            free(pbVar7);
          }
          if (iVar8 == 0) {
            if (iVar9 == 0x65) {
              puVar15 = &DAT_180073ad4;
            }
            else {
              puVar15 = &DAT_180073b24;
              if (iVar9 == 0x67) {
                puVar15 = &DAT_180074b98;
              }
            }
            uVar27 = 0xffffffffffffffff;
            do {
              uVar27 = uVar27 + 1;
            } while (puVar15[uVar27] != 0);
            iVar9 = (int)uVar27;
            if (0 < iVar9) {
              uVar19 = iVar9 * 2 + 2;
              if ((uVar19 <= local_180._4_4_) ||
                 (uVar19 = FUN_1800077f0(&local_188,uVar19), uVar19 != 0)) {
                local_180 = CONCAT44(local_180._4_4_,iVar9);
                local_188[uVar27 & 0xffffffff] = L'\0';
                memcpy(local_188,puVar15,(ulonglong)(uint)(iVar9 * 2));
                goto LAB_180031263;
              }
            }
            local_180 = local_180 & 0xffffffff00000000;
            *local_188 = L'\0';
          }
LAB_180031263:
          puVar15 = local_b0[0];
          if ((*(byte *)(DAT_180084840 + 0x119c) & 4) != 0) {
            puVar24 = &DAT_180069de8;
            if ((int)local_180 != 0) {
              puVar24 = &DAT_180072164;
            }
            FUN_180012450((longlong *)&local_188,L"%s#%hs%s%d",0x19,puVar24);
          }
          uVar18 = FUN_180031600((longlong)param_1,&local_1a8,&local_1c0,(byte)local_150,local_154,
                                 local_1c4,local_158,local_190,(char)local_res18,&local_188);
          uVar19 = local_1a0;
          _Src = local_1a8;
          local_res10 = CONCAT31(local_res10._1_3_,(byte)local_res10 | (byte)uVar18);
          _Size = (ulonglong)local_1a0;
          local_138 = bStack_198;
          if (((int)local_1a0 < 1) ||
             ((uStack_13c < local_1a0 + 1 &&
              (uVar11 = FUN_180005e30(&local_148,local_1a0 + 1), uVar11 == 0)))) {
            _Size = 0;
            local_140 = 0;
            *(char *)local_148 = '\0';
            pWVar22 = local_148;
          }
          else {
            pWVar22 = local_148;
            local_140 = uVar19;
            *(char *)(_Size + (longlong)local_148) = '\0';
            memcpy(local_148,_Src,_Size);
          }
          if (local_188 != &DAT_1800847c4) {
            free(local_188 + -2);
          }
          if (puVar15 != &DAT_1800847c4) {
            free(puVar15);
          }
        }
        if (local_1a8 != &DAT_1800847c4) {
          free(local_1a8);
        }
        uStack_d4 = local_f8._4_4_ + (((int)uVar16 - (int)(uVar23 >> 0x20)) - (int)uVar23);
        uVar19 = (int)uVar23 + (int)local_d0;
        uVar16 = CONCAT44(uStack_d4,uVar19);
        local_f8 = uVar16;
        local_d8 = uVar19;
        puVar14 = (ulonglong *)FUN_18000a800(local_98,_Dst + uVar19,(ulonglong)uStack_d4,0,'\0');
        *(uint *)puVar14 = (int)*puVar14 + uVar19;
        uVar23 = *puVar14;
        local_d0 = uVar23 >> 0x20;
      } while (0 < (int)(uVar23 >> 0x20));
      if (pWVar22 != &DAT_1800847c4) {
        free(pWVar22);
      }
      uVar27 = local_130;
      bVar26 = (byte)local_res10;
    }
    bVar25 = (byte)local_res20;
  }
  FUN_18001f660(&local_78,(byte *)"video_url",_Dst,uVar27 & 0xffffffff,bVar25,0,0x7fffffff);
  iVar9 = local_190;
  if ((local_70 != 0) &&
     (uVar12 = FUN_180042b30(&local_78), iVar9 = local_190, (char)uVar12 != '\0')) {
    uVar18 = FUN_180031600((longlong)param_1,&local_78,&local_1c0,(byte)local_150,local_154,0,
                           local_158,local_190,(char)local_res18,&PTR_DAT_180083048);
    bVar26 = bVar26 | (byte)uVar18;
  }
  if ((bVar26 != 0) || (local_1c8 != '\0')) {
    if ((int)local_108 != 0) {
      FUN_1800499a0(*(longlong *)(param_1[2] + 0x20),param_1[2],&local_110,iVar9,0x400,'@',
                    (longlong *)0x0);
    }
    if ((int)local_120 != 0) {
      FUN_1800499a0(*(longlong *)(param_1[2] + 0x20),param_1[2],&local_128,iVar9,0x400,'@',
                    (longlong *)0x0);
    }
    if ((int)local_168 != 0) {
      FUN_1800499a0(*(longlong *)(param_1[2] + 0x20),param_1[2],&local_170,iVar9,0x400,'@',
                    (longlong *)0x0);
    }
  }
  if (local_78 != &DAT_1800847c4) {
    free(local_78);
  }
  if (local_c8 != (byte *)&DAT_1800847c4) {
    free(local_c8);
  }
  if (local_1c0 != &DAT_1800847c4) {
    free(local_1c0);
  }
  if (local_170 != &DAT_1800847c4) {
    free(local_170);
  }
  if (local_60 != &DAT_1800847c4) {
    free(local_60);
  }
  if (local_f0 != &DAT_1800847c4) {
    free(local_f0);
  }
  if (local_128 != &DAT_1800847c4) {
    free(local_128);
  }
  if (local_110 != &DAT_1800847c4) {
    free(local_110);
  }
  if (_Dst != (byte *)&DAT_1800847c4) {
    free(_Dst);
  }
  return;
}


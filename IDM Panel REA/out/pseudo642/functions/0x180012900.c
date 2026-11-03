// rea decompile_all
// name: FUN_180012900
// address: 0x180012900
// body: available
// range: 0x180012900-0x180013a09 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


/* WARNING: Removing unreachable block (ram,0x000180013588) */

void FUN_180012900(char *param_1,undefined8 param_2,char param_3)

{
  int *piVar1;
  longlong lVar2;
  void *pvVar3;
  char cVar4;
  ushort uVar5;
  LPWSTR pWVar6;
  char cVar7;
  uint uVar8;
  int iVar9;
  uint uVar10;
  ulonglong uVar11;
  ulonglong *puVar12;
  char *_Dst;
  size_t sVar13;
  undefined2 *puVar14;
  undefined8 *puVar15;
  longlong *plVar16;
  longlong *plVar17;
  LPWSTR pWVar18;
  char cVar19;
  uint uVar20;
  longlong *plVar21;
  undefined2 **ppuVar22;
  undefined2 **ppuVar23;
  LPWSTR pWVar24;
  undefined *puVar25;
  char *pcVar26;
  uint uVar27;
  size_t _Size;
  longlong *plVar28;
  ulonglong _Size_00;
  bool bVar29;
  char local_res10;
  int local_res20;
  char local_258;
  char local_257 [3];
  uint local_254;
  char local_250;
  undefined4 local_24c;
  char *local_248;
  int local_240;
  uint local_23c;
  ushort local_238;
  undefined2 *local_230;
  undefined8 local_228;
  undefined2 local_220;
  ulonglong local_218;
  char *local_210;
  undefined8 local_208;
  undefined2 local_200;
  LPCWSTR local_1f8;
  undefined8 local_1f0;
  undefined2 local_1e8;
  ulonglong local_1e0;
  longlong local_1d8;
  LPWSTR local_1d0;
  undefined8 local_1c8;
  undefined2 local_1c0;
  undefined2 *local_1b8;
  ulonglong local_1b0;
  undefined2 local_1a8;
  longlong local_1a0;
  longlong *local_198;
  byte *local_190;
  undefined8 local_188;
  undefined2 local_180;
  byte *local_178;
  undefined8 local_170;
  undefined2 local_168;
  byte *local_160;
  undefined8 local_158;
  undefined2 local_150;
  longlong local_148;
  ulonglong local_140;
  int local_138 [4];
  undefined8 local_128 [16];
  longlong local_a8;
  int local_58;
  
  local_254 = 0;
  uVar27 = 0;
  FUN_180032d10(local_128);
  puVar25 = &DAT_1800847b0;
  if (*(undefined **)(param_1 + 0x38) != (undefined *)0x0) {
    puVar25 = *(undefined **)(param_1 + 0x38);
  }
  uVar11 = FUN_180034b00((longlong)local_128,puVar25,*(int *)(param_1 + 0x40));
  if ((int)uVar11 == 0) goto LAB_1800139f0;
  lVar2 = *(longlong *)(param_1 + 0x20);
  local_1a0 = *(longlong *)(lVar2 + 0x18);
  plVar28 = (longlong *)(param_1 + (longlong)*(int *)(*(longlong *)(param_1 + 0x18) + 8) + 0x80);
  if ((*(longlong *)(param_1 + (longlong)*(int *)(*(longlong *)(param_1 + 0x18) + 8) + 0xf8) == 0)
     || (local_258 = '\x01',
        *(short *)(*(longlong *)
                    (param_1 + (longlong)*(int *)(*(longlong *)(param_1 + 0x18) + 8) + 0xf8) + 0x40)
        == 0)) {
    local_258 = '\0';
  }
  local_250 = local_58 == 1;
  pcVar26 = (char *)&DAT_1800847c4;
  local_248 = (char *)&DAT_1800847c4;
  local_23c = 0;
  local_238 = 0x100;
  iVar9 = 0;
  local_240 = 0;
  cVar19 = '\0';
  local_198 = plVar28;
  local_res10 = '\0';
  if (local_58 == 1) {
LAB_180013146:
    if (iVar9 == 0) goto LAB_180012f82;
    if ((iVar9 == 2) && (iVar9 = _strnicmp(pcVar26,"TS",2), iVar9 == 0)) {
      bVar29 = true;
    }
    else {
LAB_180012feb:
      bVar29 = false;
    }
  }
  else {
    if (local_a8 == 0) {
      pcVar26 = (char *)&DAT_1800847c4;
      goto LAB_180013146;
    }
    *(int *)(lVar2 + 0x20) = *(int *)(lVar2 + 0x20) + 1;
    ppuVar22 = (undefined2 **)(local_a8 + 0x28);
    local_24c = *(uint *)(lVar2 + 0x20);
    local_res20 = 0;
    uVar8 = FUN_180006aa0((longlong *)ppuVar22,0x3f,0,0xffffffff,'\0');
    iVar9 = FUN_180006c60(ppuVar22,0x2f,uVar8);
    cVar7 = '\x02';
    sVar13 = (size_t)(iVar9 + 1);
    if (iVar9 < 0) {
      sVar13 = 0;
    }
    plVar28 = FUN_18000c730(&local_230,(int *)ppuVar22);
    puVar12 = (ulonglong *)FUN_18000c1c0((int *)&local_148,plVar28,0);
    uVar11 = *puVar12;
    local_1d8 = *plVar28;
    local_1e0 = uVar11 & 0xffffffff;
    _Size_00 = uVar11 >> 0x20;
    local_238 = CONCAT11(local_238._1_1_,(char)plVar28[2]);
    iVar9 = (int)(uVar11 >> 0x20);
    if ((iVar9 < 1) ||
       ((local_218 = _Size_00, iVar9 + 1U != 0 &&
        (uVar8 = FUN_180005e30(&local_248,iVar9 + 1U), uVar8 == 0)))) {
      local_218 = 0;
      local_240 = 0;
      *local_248 = '\0';
    }
    else {
      local_248[_Size_00] = '\0';
      local_240 = iVar9;
      memcpy(local_248,(void *)(local_1e0 + local_1d8),_Size_00);
    }
    if (local_230 != &DAT_1800847c4) {
      free(local_230);
    }
    local_1d8 = *(longlong *)(local_a8 + 0x68);
    ppuVar23 = ppuVar22;
    pcVar26 = param_1;
    if (local_1d8 != 0) {
      do {
        ppuVar23 = (undefined2 **)(local_1d8 + 0x28);
        uVar8 = *(uint *)(local_1d8 + 0x30);
        local_1e0 = CONCAT44(local_1e0._4_4_,local_res20);
        if ((int)local_218 == 0) {
LAB_180012c28:
          bVar29 = false;
        }
        else {
          local_254 = uVar27 | 3;
          plVar28 = FUN_18000c730(&local_230,(int *)ppuVar23);
          puVar12 = (ulonglong *)FUN_18000c1c0(local_138,plVar28,0);
          local_140 = *puVar12;
          local_148 = *plVar28;
          _Size = local_140 >> 0x20;
          iVar9 = (int)(local_140 >> 0x20);
          if (iVar9 < 1) {
LAB_180012c0f:
            _Dst = (char *)&DAT_1800847c4;
LAB_180012bd2:
            pcVar26 = (char *)&DAT_1800847c4;
            _Size = 0;
            if (_Dst != (char *)&DAT_1800847c4) {
              free(_Dst);
            }
          }
          else {
            uVar27 = iVar9 + 0x10;
            _Dst = malloc((ulonglong)uVar27);
            if (_Dst == (char *)0x0) goto LAB_180012c0f;
            _Dst[_Size] = '\0';
            memcpy(_Dst,(void *)((local_140 & 0xffffffff) + local_148),_Size);
            pcVar26 = _Dst;
            if (uVar27 == 0) goto LAB_180012bd2;
          }
          if (((int)_Size == (int)local_218) &&
             (iVar9 = _strnicmp(pcVar26,local_248,_Size), uVar27 = local_254, iVar9 == 0))
          goto LAB_180012c28;
          bVar29 = true;
          uVar27 = local_254;
        }
        if (((uVar27 & 2) != 0) && (uVar27 = uVar27 & 0xfffffffd, pcVar26 != (char *)&DAT_1800847c4)
           ) {
          free(pcVar26);
        }
        if (((uVar27 & 1) != 0) && (uVar27 = uVar27 & 0xfffffffe, local_230 != &DAT_1800847c4)) {
          free(local_230);
        }
        if (bVar29) {
          local_218 = 0;
          local_240 = 0;
          *local_248 = '\0';
        }
        uVar20 = (uint)sVar13;
        if ((uVar8 < uVar20) ||
           (iVar9 = strncmp((char *)*ppuVar22,(char *)*ppuVar23,sVar13), iVar9 != 0)) {
LAB_180012d4e:
          if (local_res20 != 0) {
            if (uVar20 < *(uint *)(ppuVar22 + 1)) {
              *(undefined1 *)(sVar13 + (longlong)*ppuVar22) = 0x2a;
            }
            uVar20 = uVar20 + 1;
            if (uVar20 < *(uint *)(ppuVar22 + 1)) {
              *(uint *)(ppuVar22 + 1) = uVar20;
              *(undefined1 *)((ulonglong)uVar20 + (longlong)*ppuVar22) = 0;
            }
          }
          uVar11 = FUN_18000c2b0((longlong *)ppuVar22,local_198);
          if ((char)uVar11 != '\0') {
            FUN_1800499a0(*(longlong *)(param_1 + 0x20),(longlong)param_1,ppuVar22,local_24c,0x200,
                          '\x02',(longlong *)0x0);
          }
          local_res20 = 0;
          uVar8 = FUN_180006aa0((longlong *)ppuVar23,0x3f,0,0xffffffff,'\0');
          iVar9 = FUN_180006c60(ppuVar23,0x2f,uVar8);
          if (iVar9 < 0) {
            sVar13 = 0;
          }
          else {
            sVar13 = (size_t)(iVar9 + 1);
          }
        }
        else {
          uVar10 = FUN_180006aa0((longlong *)ppuVar23,0x3f,uVar20,0xffffffff,'\0');
          iVar9 = FUN_180006aa0((longlong *)ppuVar23,0x2f,uVar20,uVar10,'\0');
          if (-1 < iVar9) goto LAB_180012d4e;
          iVar9 = local_res20 + 1;
          if (local_res20 == 0) {
            if (uVar20 < uVar8) {
              puVar14 = *ppuVar23;
              do {
                if ((uint)sVar13 < *(uint *)(ppuVar22 + 1)) {
                  cVar19 = *(char *)(sVar13 + (longlong)*ppuVar22);
                }
                else {
                  cVar19 = '\0';
                }
                ppuVar23 = ppuVar22;
                local_res20 = iVar9;
                if (*(char *)((longlong)puVar14 + sVar13) != cVar19) goto LAB_180012df9;
                uVar20 = (uint)sVar13 + 1;
                sVar13 = (size_t)uVar20;
              } while (uVar20 < uVar8);
              goto LAB_180012d2b;
            }
          }
          else {
LAB_180012d2b:
            uVar20 = (uint)sVar13;
          }
          ppuVar23 = ppuVar22;
          local_res20 = iVar9;
          if ((uVar20 == uVar8) && (uVar8 == *(uint *)(ppuVar22 + 1))) {
            local_res20 = (int)local_1e0;
          }
        }
LAB_180012df9:
        local_1d8 = *(longlong *)(local_1d8 + 0x68);
        ppuVar22 = ppuVar23;
      } while (local_1d8 != 0);
      local_1d8 = 0;
      if (local_res20 != 0) {
        if ((uint)sVar13 < *(uint *)(ppuVar23 + 1)) {
          *(undefined1 *)(sVar13 + (longlong)*ppuVar23) = 0x2a;
        }
        uVar27 = (uint)sVar13 + 1;
        if (uVar27 < *(uint *)(ppuVar23 + 1)) {
          *(uint *)(ppuVar23 + 1) = uVar27;
          *(undefined1 *)((ulonglong)uVar27 + (longlong)*ppuVar23) = 0;
        }
      }
    }
    plVar28 = local_198;
    uVar11 = FUN_18000c2b0((longlong *)ppuVar23,local_198);
    if ((char)uVar11 != '\0') {
      FUN_1800499a0(*(longlong *)(param_1 + 0x20),(longlong)param_1,ppuVar23,local_24c,0x200,'\x02',
                    (longlong *)0x0);
    }
    sVar13 = strlen("TS|MP4|M4V|M4S|M4A|AAC|MP3|AC3|EAC3|VTT|IMSC");
    local_220 = 0x100;
    iVar9 = (int)sVar13;
    if (iVar9 < 1) {
LAB_180012ed4:
      local_228 = 0;
      puVar14 = &DAT_1800847c4;
      local_230 = &DAT_1800847c4;
    }
    else {
      local_228._4_4_ = iVar9 + 0x10;
      puVar14 = malloc((ulonglong)local_228._4_4_);
      if (puVar14 == (undefined2 *)0x0) goto LAB_180012ed4;
      local_228 = CONCAT44(local_228._4_4_,iVar9);
      *(undefined1 *)((longlong)puVar14 + (sVar13 & 0xffffffff)) = 0;
      local_230 = puVar14;
      memcpy(puVar14,"TS|MP4|M4V|M4S|M4A|AAC|MP3|AC3|EAC3|VTT|IMSC",sVar13 & 0xffffffff);
    }
    uVar11 = FUN_18000f0d0((ulonglong *)&local_248,(longlong *)&local_230);
    if (puVar14 != &DAT_1800847c4) {
      free(puVar14);
    }
    pcVar26 = local_248;
    local_res10 = '\x02';
    if ((char)uVar11 == '\0') {
      iVar9 = 0;
      local_240 = 0;
      *local_248 = '\0';
      cVar19 = '\x02';
      local_res10 = cVar7;
      goto LAB_180013146;
    }
    _strupr(local_248);
    if (((int)local_218 != 3) || (iVar9 = _strnicmp(pcVar26,"M4S",3), iVar9 != 0)) {
      sVar13 = strlen("M4A|AAC|MP3|AC3|EAC3");
      local_220 = 0x100;
      iVar9 = (int)sVar13;
      if (iVar9 < 1) {
LAB_180013041:
        puVar14 = &DAT_1800847c4;
        local_228 = 0;
        local_230 = &DAT_1800847c4;
      }
      else {
        local_228._4_4_ = iVar9 + 0x10U;
        puVar14 = malloc((ulonglong)(iVar9 + 0x10U));
        if (puVar14 == (undefined2 *)0x0) goto LAB_180013041;
        local_228 = CONCAT44(local_228._4_4_,iVar9);
        *(undefined1 *)((sVar13 & 0xffffffff) + (longlong)puVar14) = 0;
        local_230 = puVar14;
        memcpy(puVar14,"M4A|AAC|MP3|AC3|EAC3",sVar13 & 0xffffffff);
      }
      uVar11 = FUN_18000f0d0((ulonglong *)&local_248,(longlong *)&local_230);
      if (puVar14 != &DAT_1800847c4) {
        free(puVar14);
      }
      if ((char)uVar11 != '\0') {
        iVar9 = (int)local_218;
        cVar19 = '\x01';
        local_res10 = '\x01';
        goto LAB_180013146;
      }
      sVar13 = strlen("VTT|IMSC");
      local_220 = 0x100;
      iVar9 = (int)sVar13;
      if (iVar9 < 1) {
LAB_1800130da:
        puVar14 = &DAT_1800847c4;
        local_228 = 0;
        local_230 = &DAT_1800847c4;
      }
      else {
        local_228._4_4_ = iVar9 + 0x10U;
        puVar14 = malloc((ulonglong)(iVar9 + 0x10U));
        if (puVar14 == (undefined2 *)0x0) goto LAB_1800130da;
        local_228 = CONCAT44(local_228._4_4_,iVar9);
        *(undefined1 *)((sVar13 & 0xffffffff) + (longlong)puVar14) = 0;
        local_230 = puVar14;
        memcpy(puVar14,"VTT|IMSC",sVar13 & 0xffffffff);
      }
      uVar11 = FUN_18000f0d0((ulonglong *)&local_248,(longlong *)&local_230);
      if (puVar14 != &DAT_1800847c4) {
        free(puVar14);
      }
      iVar9 = (int)local_218;
      cVar19 = local_res10;
      local_res10 = cVar7;
      if ((char)uVar11 != '\0') {
        cVar19 = '\x03';
        local_res10 = '\x03';
      }
      goto LAB_180013146;
    }
    local_238 = local_238 & 0xff00;
    if ((3 < local_23c) || (uVar27 = FUN_180005e30(&local_248,4), pcVar26 = local_248, uVar27 != 0))
    {
      builtin_strncpy(pcVar26,"MP4",4);
      cVar19 = '\x02';
      local_240 = 3;
      local_res10 = cVar7;
      goto LAB_180012feb;
    }
    local_240 = 0;
    cVar19 = '\x02';
    *local_248 = '\0';
    local_res10 = cVar7;
LAB_180012f82:
    local_238 = local_238 & 0xff00;
    if ((local_23c < 3) && (uVar27 = FUN_180005e30(&local_248,3), pcVar26 = local_248, uVar27 == 0))
    {
      local_240 = 0;
      *local_248 = '\0';
    }
    else {
      pcVar26[2] = '\0';
      pcVar26[0] = 'T';
      pcVar26[1] = 'S';
      local_240 = 2;
    }
    bVar29 = pcVar26 != (char *)0x0;
  }
  if (((param_3 == '\0') || (!bVar29)) &&
     (uVar11 = FUN_18000f0d0((ulonglong *)&local_248,(longlong *)(local_1a0 + 0x11e8)),
     (char)uVar11 != '\0')) {
    local_208 = 0;
    local_210 = (char *)&DAT_1800847c4;
    local_1b8 = &DAT_1800847c4;
    local_1f8 = &DAT_1800847c4;
    local_1d0 = &DAT_1800847c4;
    local_160 = (byte *)&DAT_1800847c4;
    local_178 = (byte *)&DAT_1800847c4;
    local_190 = (byte *)&DAT_1800847c4;
    lVar2 = *(longlong *)(param_1 + 0x20);
    local_200 = 0;
    local_1b0 = 0;
    local_1a8 = 0;
    local_1f0 = 0;
    local_1e8 = 0;
    local_1c8 = 0;
    local_1c0 = 0;
    local_158 = 0;
    local_150 = 0;
    local_170 = 0;
    local_168 = 0;
    local_188 = 0;
    local_180 = 0;
    piVar1 = (int *)(lVar2 + 0x20);
    *piVar1 = *piVar1 + 1;
    uVar27 = *(uint *)(lVar2 + 0x20);
    local_254 = uVar27;
    cVar7 = FUN_180032e70((longlong)local_128,&local_210,&local_1b8,&local_1f8,&local_1d0,&local_160
                          ,&local_178,&local_190,local_257);
    cVar4 = cVar19;
    while (cVar7 != '\0') {
      if ((cVar7 == -1) && (cVar19 != '\0')) {
        cVar7 = cVar4;
      }
      if (local_250 == '\0') {
        uVar8 = *(uint *)(plVar28 + 1);
        pvVar3 = (void *)*plVar28;
        uVar5 = (ushort)local_200 >> 8;
        local_200 = CONCAT11((char)uVar5,(char)plVar28[2]);
        if ((int)uVar8 < 1) {
LAB_1800133c7:
          local_208 = local_208 & 0xffffffff00000000;
          *local_210 = '\0';
        }
        else {
          local_208._4_4_ = (uint)(local_208 >> 0x20);
          bVar29 = local_208._4_4_ < uVar8 + 1;
          if ((bVar29) && (uVar20 = FUN_180005e30(&local_210,uVar8 + 1), uVar20 == 0))
          goto LAB_1800133c7;
          local_208 = CONCAT44(local_208._4_4_,uVar8);
          local_210[uVar8] = '\0';
          memcpy(local_210,pvVar3,(ulonglong)uVar8);
        }
        if ((0x16 < (uint)local_208) &&
           (iVar9 = strncmp(local_210,"https://strm.yandex.ru/",0x17), iVar9 == 0)) {
          FUN_18000d3d0((longlong *)&local_210,(byte *)"t|redundant");
        }
        iVar9 = *(int *)(*(longlong *)(param_1 + 0x18) + 8);
        if (((uint)local_1f0 != 0) &&
           (((byte)param_1[(longlong)iVar9 + 0xe0] < 0x6f ||
            (*(int *)(param_1 + (longlong)iVar9 + 0xd0) == 0)))) {
          param_1[(longlong)iVar9 + 0xe0] = 'n';
          FUN_180007870((longlong *)(param_1 + (longlong)iVar9 + 200),local_1f8,(uint)local_1f0,
                        (byte)local_1e8,0);
        }
LAB_18001344a:
        uVar8 = (uint)(-(ushort)(local_257[0] != '\0') & 0x100);
        local_24c = CONCAT22(local_24c._2_2_,-(ushort)(local_257[0] != '\0')) & 0xffff0100;
        if ((cVar7 == '\x01') && (*(char *)(local_1a0 + 0x11aa) == '\0')) {
          uVar8 = local_24c | 1;
          local_24c = uVar8;
        }
        puVar15 = malloc(0x70);
        if ((puVar15 != (undefined8 *)0x0) &&
           (plVar28 = FUN_180012490(puVar15), plVar28 != (longlong *)0x0)) {
          if ((char)plVar28[6] < cVar7) {
            *(char *)(plVar28 + 6) = cVar7;
          }
          if ((int)local_1b0 != 0) {
            *(undefined1 *)(plVar28 + 5) = 0;
            if ((*(uint *)((longlong)plVar28 + 0x24) < 10) &&
               (uVar20 = FUN_180005e30(plVar28 + 3,10), uVar20 == 0)) {
              *(undefined4 *)(plVar28 + 4) = 0;
              *(undefined1 *)plVar28[3] = 0;
            }
            else {
              puVar15 = (undefined8 *)plVar28[3];
              *(undefined4 *)(plVar28 + 4) = 9;
              *(undefined1 *)((longlong)puVar15 + 9) = 0;
              *puVar15 = 0x64696f7432736c68;
              *(undefined1 *)(puVar15 + 1) = 0x6d;
            }
          }
          plVar21 = plVar28;
          if (plVar28 == (longlong *)0xfffffffffffffff8) {
            plVar21 = (longlong *)0x0;
          }
          plVar16 = FUN_1800499a0(*(longlong *)(param_1 + 0x20),(longlong)param_1,
                                  (undefined2 **)&local_210,uVar27,(short)uVar8,'\x01',plVar21);
          if (plVar21 != (longlong *)0x0) {
            piVar1 = (int *)((longlong)*(int *)(plVar21[1] + 4) + 8 + (longlong)plVar21);
            *piVar1 = *piVar1 + -1;
            if (*piVar1 == 0) {
              (**(code **)*plVar21)(plVar21);
            }
          }
          uVar27 = local_254;
          if (plVar16 != (longlong *)0x0) {
            plVar21 = plVar16 + 0x14;
            if (pcVar26 == (char *)0x0) {
              *(undefined1 *)(plVar16 + 0x16) = 0;
LAB_1800135df:
              *(undefined4 *)(plVar16 + 0x15) = 0;
              *(undefined1 *)*plVar21 = 0;
            }
            else {
              sVar13 = strlen(pcVar26);
              *(undefined1 *)(plVar16 + 0x16) = 0;
              iVar9 = (int)sVar13;
              if ((iVar9 < 1) ||
                 ((*(uint *)((longlong)plVar16 + 0xac) < iVar9 + 1U &&
                  (uVar27 = FUN_180005e30(plVar21,iVar9 + 1U), uVar27 == 0)))) goto LAB_1800135df;
              pvVar3 = (void *)*plVar21;
              *(int *)(plVar16 + 0x15) = iVar9;
              *(undefined1 *)((sVar13 & 0xffffffff) + (longlong)pvVar3) = 0;
              memcpy(pvVar3,pcVar26,sVar13 & 0xffffffff);
            }
            if (((uint)local_1f0 != 0) &&
               ((*(byte *)((longlong)plVar16 + 0x51) < 0x6e || ((int)plVar16[0x1b] == 0)))) {
              *(undefined1 *)((longlong)plVar16 + 0x51) = 0x6e;
              FUN_180007870(plVar16 + 0x1a,local_1f8,(uint)local_1f0,(byte)local_1e8,0);
            }
            puVar14 = local_1b8;
            iVar9 = (int)local_1b0;
            uVar11 = local_1b0 & 0xffffffff;
            if ((int)local_1b0 != 0) {
              *(undefined1 *)(plVar28 + 10) = (undefined1)local_1a8;
              if (((int)local_1b0 < 1) ||
                 ((*(uint *)((longlong)plVar28 + 0x4c) < (int)local_1b0 + 1U &&
                  (uVar27 = FUN_180005e30(plVar28 + 8,(int)local_1b0 + 1U), uVar27 == 0)))) {
                *(undefined4 *)(plVar28 + 9) = 0;
                *(undefined1 *)plVar28[8] = 0;
              }
              else {
                pvVar3 = (void *)plVar28[8];
                *(int *)(plVar28 + 9) = iVar9;
                *(undefined1 *)(uVar11 + (longlong)pvVar3) = 0;
                memcpy(pvVar3,puVar14,uVar11);
              }
            }
            if ((uint)local_170 != 0) {
              FUN_18000f650(local_178,(int *)((longlong)plVar28 + 0x34),(uint)local_170,10);
            }
            if ((uint)local_158 != 0) {
              FUN_18000f650(local_160,(int *)(plVar28 + 7),(uint)local_158,10);
            }
            if ((uint)local_188 != 0) {
              FUN_18000f650(local_190,(int *)((longlong)plVar28 + 0x3c),(uint)local_188,10);
            }
            uVar27 = local_254;
            if (((short)uVar8 == 0) && (local_258 == (char)uVar8)) {
              plVar21 = plVar16 + 0x17;
              *(undefined4 *)(plVar16 + 0x18) = 0;
              *(undefined2 *)*plVar21 = 0;
              if (*(uint *)((longlong)plVar28 + 0x34) != 0) {
                plVar17 = FUN_18004a2b0((longlong *)&local_230,*(uint *)((longlong)plVar28 + 0x34),
                                        (int)local_1c8 + 0x23);
                if ((undefined2 *)*plVar21 != &DAT_1800847c4) {
                  free((undefined2 *)*plVar21 + -2);
                }
                *(char *)(plVar16 + 0x19) = (char)plVar17[2];
                iVar9 = *(int *)((longlong)plVar17 + 0xc);
                *(int *)((longlong)plVar16 + 0xc4) = iVar9;
                if (iVar9 == 0) {
                  *plVar21 = (longlong)&DAT_1800847c4;
                  plVar16[0x18] = 0;
                }
                else {
                  *plVar21 = *plVar17;
                  *(int *)(plVar16 + 0x18) = (int)plVar17[1];
                  *plVar17 = (longlong)&DAT_1800847c4;
                  plVar17[1] = 0;
                }
                if (local_230 != &DAT_1800847c4) {
                  free(local_230 + -2);
                }
              }
              if ((int)local_1c8 != 0) {
                lVar2 = plVar16[0x18];
                _strupr((char *)local_1d0);
                pWVar6 = local_1d0;
                pWVar18 = FUN_180007380(&local_1d0);
                puVar25 = &DAT_180069de8;
                pWVar24 = pWVar6;
                if (pWVar18 != pWVar6) {
                  pWVar24 = pWVar18;
                }
                if ((int)lVar2 != 0) {
                  puVar25 = &DAT_180072248;
                }
                FUN_180012450(plVar21,L"%s%s",(ulonglong)((int)local_1c8 + 0x23),puVar25);
                pWVar18 = (LPWSTR)0x0;
                if (pWVar24 != pWVar6) {
                  pWVar18 = pWVar24;
                }
                if (pWVar18 != (LPWSTR)0x0) {
                  free(pWVar18);
                }
              }
              if ((int)plVar28[7] != 0) {
                FUN_1800084f0(0x51ce);
                puVar25 = &DAT_180069de8;
                if ((int)plVar16[0x18] != 0) {
                  puVar25 = &DAT_180072248;
                }
                FUN_180012450(plVar21,L"%s%s %up%s",0x23,puVar25);
              }
              if (*(int *)((longlong)plVar28 + 0x3c) != 0) {
                puVar25 = &DAT_180069de8;
                if ((int)plVar16[0x18] != 0) {
                  puVar25 = &DAT_180072248;
                }
                FUN_180012450(plVar21,L"%s%u kbps",0xf,puVar25);
              }
              if ((char)plVar28[6] == '\x01') {
                FUN_1800084f0(0x520d);
                puVar25 = &DAT_180069de8;
                if ((int)plVar16[0x18] != 0) {
                  puVar25 = &DAT_180072164;
                }
                FUN_180012450(plVar21,L"%s(%s)",0xf,puVar25);
              }
              FUN_18001c500(local_1a0,plVar16);
              uVar27 = local_254;
            }
          }
        }
      }
      else {
        bVar29 = (uint)local_208 != 0;
        if ((((bVar29) &&
             (uVar11 = FUN_18000c2b0((longlong *)&local_210,plVar28), (char)uVar11 != '\0')) &&
            (((int)local_1b0 == 0 ||
             (uVar11 = FUN_18000c2b0((longlong *)&local_1b8,plVar28), (char)uVar11 != '\0')))) &&
           (((((uint)local_208 < 0x17 ||
              (iVar9 = strncmp(local_210,"https://strm.yandex.ru/",0x17), iVar9 != 0)) ||
             (iVar9 = FUN_180006c60(&local_210,0x26,0xffffffff), iVar9 < 0)) ||
            (((uint)local_208 < iVar9 + 0xbU ||
             (iVar9 = strncmp(local_210 + iVar9,"&redundant=",0xb), iVar9 != 0))))))
        goto LAB_18001344a;
      }
      cVar7 = FUN_180032e70((longlong)local_128,&local_210,&local_1b8,&local_1f8,&local_1d0,
                            &local_160,&local_178,&local_190,local_257);
      plVar28 = local_198;
      cVar4 = local_res10;
    }
    if (local_190 != (byte *)&DAT_1800847c4) {
      free(local_190);
    }
    if (local_178 != (byte *)&DAT_1800847c4) {
      free(local_178);
    }
    if (local_160 != (byte *)&DAT_1800847c4) {
      free(local_160);
    }
    if (local_1d0 != &DAT_1800847c4) {
      free(local_1d0);
    }
    if (local_1f8 != &DAT_1800847c4) {
      free(local_1f8);
    }
    if (local_1b8 != &DAT_1800847c4) {
      free(local_1b8);
    }
    if (local_210 != (char *)&DAT_1800847c4) {
      free(local_210);
    }
  }
  if (pcVar26 != (char *)&DAT_1800847c4) {
    free(pcVar26);
  }
LAB_1800139f0:
  FUN_180032df0(local_128);
  return;
}


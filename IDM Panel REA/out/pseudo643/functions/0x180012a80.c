// rea decompile_all
// name: FUN_180012a80
// address: 0x180012a80
// body: available
// range: 0x180012a80-0x180012cbd inclusive
// range: 0x180012cc0-0x180014354 inclusive
// non_contiguous: true
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_180012a80(longlong param_1,char *param_2,char param_3)

{
  undefined8 **ppuVar1;
  byte bVar2;
  byte *pbVar3;
  longlong lVar4;
  void *pvVar5;
  bool bVar6;
  ushort uVar7;
  LPWSTR pWVar8;
  char cVar9;
  byte bVar10;
  uint uVar11;
  int iVar12;
  uint uVar13;
  uint uVar14;
  ulonglong uVar15;
  ulonglong *puVar16;
  ulonglong uVar17;
  int *piVar18;
  char *pcVar19;
  ulonglong uVar20;
  undefined8 *puVar21;
  longlong *plVar22;
  longlong *plVar23;
  LPWSTR pWVar24;
  longlong lVar25;
  longlong *plVar26;
  LPWSTR pWVar27;
  uint uVar28;
  undefined *puVar29;
  longlong *plVar30;
  size_t sVar31;
  ulonglong uVar32;
  undefined8 **ppuVar33;
  bool bVar34;
  bool bVar35;
  byte local_2f8;
  byte local_2f7;
  undefined8 *local_2f0;
  undefined8 local_2e8;
  undefined2 local_2e0;
  char local_2d8;
  char local_2d7;
  char local_2d6 [2];
  uint local_2d4;
  undefined8 local_2d0;
  uint local_2c8;
  char local_2c4;
  char *local_2c0;
  int local_2b8;
  uint local_2b4;
  ushort local_2b0;
  ulonglong local_2a8;
  char *local_2a0;
  undefined8 local_298;
  undefined2 local_290;
  uint local_288;
  undefined8 *local_280;
  ulonglong local_278;
  undefined2 local_270;
  undefined8 local_268;
  undefined8 local_260;
  undefined8 local_258;
  undefined8 local_250;
  undefined8 local_248;
  longlong *local_240;
  undefined8 *local_238;
  LPCWSTR local_230;
  undefined8 local_228;
  undefined2 local_220;
  longlong local_218;
  undefined8 *local_210;
  LPWSTR local_208;
  undefined8 local_200;
  undefined2 local_1f8;
  undefined8 *local_1f0;
  byte *local_1e8;
  undefined8 local_1e0;
  undefined2 local_1d8;
  byte *local_1d0;
  undefined8 local_1c8;
  undefined2 local_1c0;
  byte *local_1b8;
  undefined8 local_1b0;
  undefined2 local_1a8;
  undefined8 *local_198;
  undefined4 local_190;
  int local_18c;
  undefined1 local_188;
  undefined1 local_187;
  undefined8 *local_180;
  undefined4 local_178;
  int local_174;
  undefined1 local_170;
  undefined1 local_16f;
  undefined8 *local_168;
  undefined8 local_160;
  undefined1 local_158;
  undefined1 local_157;
  undefined8 *local_150;
  ulonglong local_148;
  undefined1 local_140;
  undefined1 local_13f;
  undefined8 *local_138;
  undefined8 local_128 [16];
  longlong local_a8;
  int local_58;
  
  uVar20 = 0;
  pbVar3 = *(byte **)(param_1 + 0x38);
  local_2d4 = 0;
  if ((*pbVar3 != 0x23) && (*pbVar3 != 0x20)) {
    FUN_18000e6c0(pbVar3,(ulonglong)*(uint *)(param_1 + 0x40),pbVar3,
                  (ulonglong)*(uint *)(param_1 + 0x40));
  }
  FUN_180033b70(local_128);
  puVar29 = &DAT_180089830;
  if (*(undefined **)(param_1 + 0x38) != (undefined *)0x0) {
    puVar29 = *(undefined **)(param_1 + 0x38);
  }
  uVar15 = FUN_180035960((longlong)local_128,puVar29,*(int *)(param_1 + 0x40));
  if ((int)uVar15 == 0) goto LAB_18001433a;
  lVar4 = *(longlong *)(param_1 + 0x20);
  local_218 = *(longlong *)(lVar4 + 0x18);
  lVar25 = (longlong)*(int *)(*(longlong *)(param_1 + 0x18) + 8);
  plVar30 = (longlong *)(param_1 + 0x80 + lVar25);
  lVar25 = *(longlong *)(lVar25 + 0xf8 + param_1);
  if ((lVar25 == 0) || (bVar6 = true, *(short *)(lVar25 + 0x40) == 0)) {
    bVar6 = false;
  }
  local_2c4 = local_58 == 1;
  local_2f8 = 0;
  local_2c0 = (char *)&DAT_180089844;
  local_2b8 = 0;
  local_2b4 = 0;
  local_2b0 = 0x100;
  iVar12 = 0;
  local_240 = plVar30;
  if (((bool)local_2c4) || (iVar12 = 0, local_a8 == 0)) {
LAB_18001339a:
    local_2f7 = local_2f8;
    if (iVar12 == 0) goto LAB_1800132a9;
    if ((iVar12 == 2) && (iVar12 = _strnicmp(local_2c0,"TS",2), iVar12 == 0)) {
      bVar34 = true;
    }
    else {
LAB_1800132ff:
      bVar34 = false;
    }
  }
  else {
    *(int *)(lVar4 + 0x20) = *(int *)(lVar4 + 0x20) + 1;
    ppuVar33 = (undefined8 **)(local_a8 + 0x28);
    uVar14 = *(uint *)(lVar4 + 0x20);
    bVar34 = false;
    local_2d0 = 0;
    local_2c8 = uVar14;
    uVar11 = FUN_180006cd0((longlong *)ppuVar33,0x3f,0,0xffffffff,'\0');
    iVar12 = FUN_180006e90(ppuVar33,0x2f,uVar11);
    local_2f8 = 2;
    uVar20 = (ulonglong)(iVar12 + 1);
    if (iVar12 < 0) {
      uVar20 = 0;
    }
    plVar30 = FUN_18000c840(&local_2f0,(int *)ppuVar33);
    puVar16 = (ulonglong *)FUN_18000c2d0((int *)&local_238,plVar30,0);
    lVar4 = *plVar30;
    uVar15 = *puVar16;
    uVar17 = uVar15 >> 0x20;
    local_2b0 = CONCAT11(local_2b0._1_1_,(char)plVar30[2]);
    iVar12 = (int)(uVar15 >> 0x20);
    if ((iVar12 < 1) ||
       ((local_2a8 = uVar17, iVar12 + 1U != 0 &&
        (uVar11 = FUN_180006060(&local_2c0,iVar12 + 1U), uVar11 == 0)))) {
      uVar17 = 0;
      local_2a8 = 0;
      local_2b8 = 0;
      *local_2c0 = '\0';
    }
    else {
      local_2c0[uVar17] = '\0';
      local_2b8 = iVar12;
      memcpy(local_2c0,(void *)(lVar4 + (uVar15 & 0xffffffff)),uVar17);
    }
    if (local_2f0 != &DAT_180089844) {
      free(local_2f0);
    }
    local_258 = *(longlong *)(local_a8 + 0x68);
    uVar15 = local_250;
    uVar32 = local_268;
    if (local_258 != 0) {
      do {
        uVar14 = (uint)uVar20;
        local_288 = *(uint *)(local_258 + 0x30);
        ppuVar1 = (undefined8 **)(local_258 + 0x28);
        if ((int)uVar17 == 0) {
LAB_180012d79:
          bVar35 = false;
        }
        else {
          local_2d4 = local_2d4 | 3;
          plVar30 = FUN_18000c840(&local_2f0,(int *)ppuVar1);
          piVar18 = FUN_18000c2d0((int *)&local_1f0,plVar30,0);
          local_238 = *(undefined8 **)piVar18;
          local_210 = (undefined8 *)*plVar30;
          sVar31 = (ulonglong)local_238 >> 0x20;
          iVar12 = (int)((ulonglong)local_238 >> 0x20);
          if ((iVar12 < 1) || (pcVar19 = malloc((ulonglong)(iVar12 + 0x10)), pcVar19 == (char *)0x0)
             ) {
            pcVar19 = (char *)&DAT_180089844;
            sVar31 = 0;
            local_260 = (char *)&DAT_180089844;
          }
          else {
            pcVar19[sVar31] = '\0';
            local_260 = pcVar19;
            memcpy(pcVar19,(void *)(((ulonglong)local_238 & 0xffffffff) + (longlong)local_210),
                   sVar31);
          }
          if (((int)sVar31 == (int)local_2a8) &&
             (iVar12 = _strnicmp(pcVar19,local_2c0,sVar31), iVar12 == 0)) goto LAB_180012d79;
          bVar35 = true;
        }
        uVar11 = local_2d4;
        if (((local_2d4 & 2) != 0) &&
           (uVar11 = local_2d4 & 0xfffffffd, local_2d4 = uVar11, local_260 != (char *)&DAT_180089844
           )) {
          free(local_260);
        }
        if (((uVar11 & 1) != 0) && (local_2d4 = uVar11 & 0xfffffffe, local_2f0 != &DAT_180089844)) {
          free(local_2f0);
        }
        uVar11 = local_288;
        if (bVar35) {
          local_2a8 = 0;
          local_2b8 = 0;
          *local_2c0 = '\0';
        }
        if ((local_288 < uVar14) ||
           (iVar12 = strncmp((char *)*ppuVar33,(char *)*ppuVar1,uVar20), iVar12 != 0)) {
LAB_180012fa5:
          if (bVar34) {
            uVar13 = local_2d0._4_4_;
LAB_180012fb7:
            if (0 < (int)uVar13) {
              uVar14 = uVar14 + uVar13;
              while (uVar15 != 0) {
                if (uVar32 != uVar15) {
                  uVar14 = uVar14 - 1;
                }
                uVar32 = (longlong)uVar32 / 10;
                uVar15 = (longlong)uVar15 / 10;
                local_268 = uVar32;
                local_250 = uVar15;
              }
            }
            if (uVar14 < *(uint *)(ppuVar33 + 1)) {
              *(undefined1 *)((ulonglong)uVar14 + (longlong)*ppuVar33) = 0x2a;
            }
            uVar14 = uVar14 + 1;
            if (uVar14 < *(uint *)(ppuVar33 + 1)) {
              *(uint *)(ppuVar33 + 1) = uVar14;
              *(undefined1 *)((ulonglong)uVar14 + (longlong)*ppuVar33) = 0;
            }
          }
          uVar17 = FUN_18000c3c0((longlong *)ppuVar33,local_240);
          uVar20 = 0;
          if ((char)uVar17 != '\0') {
            FUN_18004b480(*(longlong *)(param_1 + 0x20),param_1,ppuVar33,local_2c8,0x200,'\x02',
                          (longlong *)0x0);
          }
          local_2d0 = 0;
          bVar34 = false;
          uVar13 = 0;
          uVar14 = FUN_180006cd0((longlong *)ppuVar1,0x3f,0,0xffffffff,'\0');
          iVar12 = FUN_180006e90(ppuVar1,0x2f,uVar14);
          ppuVar33 = ppuVar1;
          if (-1 < iVar12) {
            uVar20 = (ulonglong)(iVar12 + 1);
          }
        }
        else {
          uVar13 = FUN_180006cd0((longlong *)ppuVar1,0x3f,uVar14,0xffffffff,'\0');
          iVar12 = FUN_180006cd0((longlong *)ppuVar1,0x2f,uVar14,uVar13,'\0');
          if (-1 < iVar12) goto LAB_180012fa5;
          uVar13 = local_2d0._4_4_;
          if (bVar34) {
            if ((int)local_2d0._4_4_ < 1) goto LAB_1800130cf;
            iVar12 = FUN_18000f3d0((byte *)((longlong)(int)local_2d0 + (longlong)*ppuVar1),
                                   &local_268,local_2d0._4_4_);
            uVar32 = local_268;
            if ((iVar12 != 0) && ((longlong)local_248 <= (longlong)local_268)) {
              local_248 = local_268;
              goto LAB_1800130cf;
            }
            goto LAB_180012fb7;
          }
          if (uVar14 < uVar11) {
            do {
              if ((uint)uVar20 < *(uint *)(ppuVar33 + 1)) {
                cVar9 = *(char *)(uVar20 + (longlong)*ppuVar33);
              }
              else {
                cVar9 = '\0';
              }
              if (*(char *)(uVar20 + (longlong)*ppuVar1) != cVar9) goto LAB_180012ecb;
              uVar14 = (uint)uVar20 + 1;
              uVar20 = (ulonglong)uVar14;
            } while (uVar14 < uVar11);
          }
          if ((uVar14 != uVar11) || ((int)uVar20 != *(int *)(ppuVar33 + 1))) {
LAB_180012ecb:
            uVar14 = (uint)uVar20;
            if (uVar14 < *(uint *)(ppuVar33 + 1)) {
              bVar10 = *(byte *)(uVar20 + (longlong)*ppuVar33);
            }
            else {
              bVar10 = 0;
            }
            if ((*(byte *)(&DAT_18006e420 + bVar10) & 0x10) != 0) {
              bVar2 = *(byte *)(uVar20 + (longlong)*ppuVar1);
              if ((((*(byte *)(&DAT_18006e420 + bVar2) & 0x10) != 0) && ((char)bVar10 < (char)bVar2)
                  ) && (uVar17 = uVar20, uVar14 != 0)) {
                do {
                  uVar11 = (uint)uVar17;
                  uVar28 = uVar11 - 1;
                  if ((*(byte *)(&DAT_18006e420 + *(byte *)((ulonglong)uVar28 + (longlong)*ppuVar1))
                      & 0x10) == 0) break;
                  uVar11 = 0;
                  uVar17 = (ulonglong)uVar28;
                } while (uVar28 != 0);
                if (uVar11 < uVar14) {
                  uVar13 = uVar14 - uVar11;
                  uVar20 = (ulonglong)uVar11;
                  local_2d0 = CONCAT44(uVar13,uVar11);
                  FUN_18000f3d0((byte *)((longlong)*ppuVar33 + (longlong)(int)uVar11),&local_250,
                                uVar13);
                  FUN_18000f3d0((byte *)((longlong)*ppuVar1 + (longlong)(int)uVar11),&local_248,
                                uVar13);
                  bVar34 = true;
                  uVar15 = local_250;
                  goto LAB_1800130cf;
                }
              }
            }
            bVar34 = true;
          }
        }
LAB_1800130cf:
        uVar11 = (uint)uVar20;
        local_258 = *(longlong *)(local_258 + 0x68);
        uVar17 = local_2a8;
      } while (local_258 != 0);
      local_258 = 0;
      uVar14 = local_2c8;
      if (bVar34) {
        if (0 < (int)uVar13) {
          uVar11 = uVar11 + uVar13;
          for (; uVar15 != 0; uVar15 = (longlong)uVar15 / 10) {
            if (uVar32 != uVar15) {
              uVar11 = uVar11 - 1;
            }
            uVar32 = (longlong)uVar32 / 10;
          }
        }
        if (uVar11 < *(uint *)(ppuVar33 + 1)) {
          *(undefined1 *)((ulonglong)uVar11 + (longlong)*ppuVar33) = 0x2a;
        }
        uVar11 = uVar11 + 1;
        if (uVar11 < *(uint *)(ppuVar33 + 1)) {
          *(uint *)(ppuVar33 + 1) = uVar11;
          *(undefined1 *)((ulonglong)uVar11 + (longlong)*ppuVar33) = 0;
        }
      }
    }
    plVar30 = local_240;
    uVar20 = FUN_18000c3c0((longlong *)ppuVar33,local_240);
    if ((char)uVar20 != '\0') {
      FUN_18004b480(*(longlong *)(param_1 + 0x20),param_1,ppuVar33,uVar14,0x200,'\x02',
                    (longlong *)0x0);
    }
    sVar31 = strlen("TS|MP4|M4V|M4S|M4A|AAC|MP3|AC3|EAC3|VTT|IMSC");
    local_2e0 = 0x100;
    iVar12 = (int)sVar31;
    if (iVar12 < 1) {
LAB_18001320b:
      puVar21 = &DAT_180089844;
      local_2e8 = 0;
      local_2f0 = &DAT_180089844;
    }
    else {
      local_2e8._4_4_ = iVar12 + 0x10;
      puVar21 = malloc((ulonglong)local_2e8._4_4_);
      if (puVar21 == (undefined8 *)0x0) goto LAB_18001320b;
      local_2e8 = CONCAT44(local_2e8._4_4_,iVar12);
      *(undefined1 *)((sVar31 & 0xffffffff) + (longlong)puVar21) = 0;
      local_2f0 = puVar21;
      memcpy(puVar21,"TS|MP4|M4V|M4S|M4A|AAC|MP3|AC3|EAC3|VTT|IMSC",sVar31 & 0xffffffff);
    }
    uVar20 = FUN_18000f460((ulonglong *)&local_2c0,(longlong *)&local_2f0);
    if (puVar21 != &DAT_180089844) {
      free(puVar21);
    }
    pcVar19 = local_2c0;
    iVar12 = 0;
    if ((char)uVar20 == '\0') {
      *local_2c0 = '\0';
      local_2b8 = 0;
      goto LAB_18001339a;
    }
    _strupr(local_2c0);
    if (((int)local_2a8 != 3) || (iVar12 = _strnicmp(pcVar19,"M4S",3), iVar12 != 0)) {
      sVar31 = strlen("M4A|AAC|MP3|AC3|EAC3");
      local_2e0 = 0x100;
      iVar12 = (int)sVar31;
      if (iVar12 < 1) {
LAB_180013358:
        puVar21 = &DAT_180089844;
        local_2e8 = 0;
        local_2f0 = &DAT_180089844;
      }
      else {
        local_2e8._4_4_ = iVar12 + 0x10U;
        puVar21 = malloc((ulonglong)(iVar12 + 0x10U));
        if (puVar21 == (undefined8 *)0x0) goto LAB_180013358;
        local_2e8 = CONCAT44(local_2e8._4_4_,iVar12);
        *(undefined1 *)((longlong)puVar21 + (sVar31 & 0xffffffff)) = 0;
        local_2f0 = puVar21;
        memcpy(puVar21,"M4A|AAC|MP3|AC3|EAC3",sVar31 & 0xffffffff);
      }
      uVar20 = FUN_18000f460((ulonglong *)&local_2c0,(longlong *)&local_2f0);
      if (puVar21 != &DAT_180089844) {
        free(puVar21);
      }
      if ((char)uVar20 == '\0') {
        sVar31 = strlen("VTT|IMSC");
        local_2e0 = 0x100;
        iVar12 = (int)sVar31;
        if (iVar12 < 1) {
LAB_18001342b:
          puVar21 = &DAT_180089844;
          local_2e8 = 0;
          local_2f0 = &DAT_180089844;
        }
        else {
          local_2e8._4_4_ = iVar12 + 0x10U;
          puVar21 = malloc((ulonglong)(iVar12 + 0x10U));
          if (puVar21 == (undefined8 *)0x0) goto LAB_18001342b;
          local_2e8 = CONCAT44(local_2e8._4_4_,iVar12);
          *(undefined1 *)((longlong)puVar21 + (sVar31 & 0xffffffff)) = 0;
          local_2f0 = puVar21;
          memcpy(puVar21,"VTT|IMSC",sVar31 & 0xffffffff);
        }
        uVar20 = FUN_18000f460((ulonglong *)&local_2c0,(longlong *)&local_2f0);
        if (puVar21 != &DAT_180089844) {
          free(puVar21);
        }
        if ((char)uVar20 != '\0') {
          local_2f8 = 3;
        }
      }
      else {
        local_2f8 = 1;
      }
      iVar12 = (int)local_2a8;
      goto LAB_18001339a;
    }
    local_2b0 = local_2b0 & 0xff00;
    if ((3 < local_2b4) || (uVar14 = FUN_180006060(&local_2c0,4), pcVar19 = local_2c0, uVar14 != 0))
    {
      builtin_strncpy(pcVar19,"MP4",4);
      local_2b8 = 3;
      local_2f7 = 2;
      goto LAB_1800132ff;
    }
    local_2b8 = 0;
    *local_2c0 = '\0';
    local_2f7 = 2;
LAB_1800132a9:
    local_2b0 = local_2b0 & 0xff00;
    if ((local_2b4 < 3) && (uVar14 = FUN_180006060(&local_2c0,3), uVar14 == 0)) {
      local_2b8 = 0;
      *local_2c0 = '\0';
    }
    else {
      local_2c0[2] = '\0';
      local_2c0[0] = 'T';
      local_2c0[1] = 'S';
      local_2b8 = 2;
    }
    bVar34 = local_2c0 != (char *)0x0;
  }
  lVar4 = local_218;
  uVar20 = 0;
  if ((param_3 == '\0') || (!bVar34)) {
    uVar15 = FUN_18000f460((ulonglong *)&local_2c0,(longlong *)(local_218 + 0x11f8));
    cVar9 = (char)uVar15;
  }
  else {
    cVar9 = '\0';
  }
  local_2d8 = cVar9;
  if (bVar34) {
    sVar31 = strlen("MP4");
    local_2e0 = 0x100;
    iVar12 = (int)sVar31;
    if (iVar12 < 1) {
LAB_18001351f:
      puVar21 = &DAT_180089844;
      local_2e8 = 0;
      local_2f0 = &DAT_180089844;
    }
    else {
      local_2e8._4_4_ = iVar12 + 0x10U;
      puVar21 = malloc((ulonglong)(iVar12 + 0x10U));
      if (puVar21 == (undefined8 *)0x0) goto LAB_18001351f;
      local_2e8 = CONCAT44(local_2e8._4_4_,iVar12);
      *(undefined1 *)((sVar31 & 0xffffffff) + (longlong)puVar21) = 0;
      local_2f0 = puVar21;
      memcpy(puVar21,&DAT_18007687c,sVar31 & 0xffffffff);
    }
    uVar15 = FUN_18000f460((ulonglong *)&local_2f0,(longlong *)(lVar4 + 0x11f8));
    if (puVar21 != &DAT_180089844) {
      free(puVar21);
    }
    if ((char)uVar15 == '\0') goto LAB_18001355c;
    bVar34 = true;
  }
  else {
LAB_18001355c:
    bVar34 = false;
  }
  if ((cVar9 != '\0') || (bVar34)) {
    local_2a0 = (char *)&DAT_180089844;
    local_298 = 0;
    uVar14 = 0;
    local_290 = 0;
    lVar4 = *(longlong *)(param_1 + 0x20);
    local_280 = &DAT_180089844;
    local_278 = 0;
    local_270 = 0;
    local_230 = (LPCWSTR)&DAT_180089844;
    local_228 = 0;
    local_220 = 0;
    local_208 = (LPWSTR)&DAT_180089844;
    local_200 = 0;
    local_1f8 = 0;
    local_1b8 = (byte *)&DAT_180089844;
    local_1b0 = 0;
    local_1a8 = 0;
    local_1d0 = (byte *)&DAT_180089844;
    local_1c8 = 0;
    local_1c0 = 0;
    local_1e8 = (byte *)&DAT_180089844;
    local_1e0 = 0;
    local_1d8 = 0;
    piVar18 = (int *)(lVar4 + 0x20);
    *piVar18 = *piVar18 + 1;
    local_2a8 = CONCAT44(local_2a8._4_4_,*(undefined4 *)(lVar4 + 0x20));
    local_2d4 = 0;
    local_187 = 0;
    local_16f = 0;
    local_157 = 0;
    local_13f = 0;
    local_2f0 = &DAT_180089844;
    local_2e8 = 0;
    local_2e0 = 0;
    FUN_18000cf30(&local_2f0,plVar30,"Policy");
    local_188 = (undefined1)local_2e0;
    local_18c = local_2e8._4_4_;
    if (local_2e8._4_4_ == 0) {
      local_238 = &DAT_180089844;
      local_198 = &DAT_180089844;
      local_248 = (ulonglong)local_248._4_4_ << 0x20;
      local_190 = 0;
      local_18c = 0;
      if (local_2f0 != &DAT_180089844) {
        free(local_2f0);
      }
    }
    else {
      local_238 = local_2f0;
      local_198 = local_2f0;
      local_248 = CONCAT44(local_248._4_4_,(uint)local_2e8);
      local_190 = (uint)local_2e8;
    }
    local_2f0 = &DAT_180089844;
    local_2e8 = 0;
    local_2e0 = 0;
    FUN_18000cf30(&local_2f0,plVar30,"Signature");
    local_170 = (undefined1)local_2e0;
    local_174 = local_2e8._4_4_;
    if (local_2e8._4_4_ == 0) {
      local_210 = &DAT_180089844;
      local_180 = &DAT_180089844;
      local_250 = (ulonglong)local_250._4_4_ << 0x20;
      local_178 = 0;
      local_174 = 0;
      if (local_2f0 != &DAT_180089844) {
        free(local_2f0);
      }
    }
    else {
      local_210 = local_2f0;
      local_180 = local_2f0;
      local_250 = CONCAT44(local_250._4_4_,(uint)local_2e8);
      local_178 = (uint)local_2e8;
    }
    local_2f0 = &DAT_180089844;
    local_2e8 = 0;
    local_2e0 = 0;
    FUN_18000cf30(&local_2f0,plVar30,"Key-Pair-Id");
    local_158 = (undefined1)local_2e0;
    if (local_2e8._4_4_ == 0) {
      local_160 = 0;
      local_1f0 = &DAT_180089844;
      local_168 = &DAT_180089844;
      local_288 = 0;
      uVar11 = uVar14;
      if (local_2f0 != &DAT_180089844) {
        free(local_2f0);
      }
    }
    else {
      local_1f0 = local_2f0;
      local_168 = local_2f0;
      local_288 = (uint)local_2e8;
      local_160 = local_2e8;
      uVar11 = (uint)local_2e8;
    }
    local_2f0 = &DAT_180089844;
    local_2e8 = 0;
    local_2e0 = 0;
    FUN_18000cf30(&local_2f0,plVar30,"player_session_id");
    local_140 = (undefined1)local_2e0;
    if (local_2e8._4_4_ == 0) {
      local_138 = &DAT_180089844;
      local_150 = &DAT_180089844;
      local_148 = 0;
      local_260 = (char *)((ulonglong)local_260._4_4_ << 0x20);
      uVar15 = uVar20;
      if (local_2f0 != &DAT_180089844) {
        free(local_2f0);
        uVar15 = 0;
      }
    }
    else {
      local_138 = local_2f0;
      local_150 = local_2f0;
      local_260 = (char *)CONCAT44(local_260._4_4_,(uint)local_2e8);
      local_148 = local_2e8;
      uVar15 = local_2e8 & 0xffffffff;
    }
    bVar10 = FUN_180033cd0((longlong)local_128,&local_2a0,&local_280,&local_230,&local_208,
                           &local_1b8,&local_1d0,&local_1e8,local_2d6);
    uVar13 = (uint)bVar10;
    local_258 = CONCAT44(local_258._4_4_,(uint)bVar10);
    while (bVar10 != 0) {
      if ((char)uVar13 == -1) {
        if (local_2f7 != 0) {
          uVar13 = (uint)local_2f7;
        }
        local_258._4_4_ = (undefined4)((ulonglong)local_258 >> 0x20);
        local_258 = CONCAT44(local_258._4_4_,uVar13);
      }
      if (local_2c4 == '\0') {
        uVar14 = *(uint *)(local_240 + 1);
        pvVar5 = (void *)*local_240;
        uVar7 = (ushort)local_290 >> 8;
        local_290 = CONCAT11((char)uVar7,(char)local_240[2]);
        if ((int)uVar14 < 1) {
LAB_180013bae:
          local_298 = local_298 & 0xffffffff00000000;
          *local_2a0 = '\0';
        }
        else {
          local_298._4_4_ = (uint)(local_298 >> 0x20);
          bVar35 = local_298._4_4_ < uVar14 + 1;
          if ((bVar35) && (uVar11 = FUN_180006060(&local_2a0,uVar14 + 1), uVar11 == 0))
          goto LAB_180013bae;
          local_298 = CONCAT44(local_298._4_4_,uVar14);
          local_2a0[uVar14] = '\0';
          memcpy(local_2a0,pvVar5,(ulonglong)uVar14);
        }
        if ((0x16 < (uint)local_298) &&
           (iVar12 = strncmp(local_2a0,"https://strm.yandex.ru/",0x17), iVar12 == 0)) {
          FUN_18000d4f0((longlong *)&local_2a0,(byte *)"t|redundant");
        }
        lVar25 = (longlong)*(int *)(*(longlong *)(param_1 + 0x18) + 8);
        lVar4 = lVar25 + param_1;
        if (((uint)local_228 != 0) &&
           ((*(byte *)(lVar4 + 0xe0) < 0x6f || (*(int *)(lVar4 + 0xd0) == 0)))) {
          *(undefined1 *)(lVar4 + 0xe0) = 0x6e;
          FUN_180007aa0((longlong *)(lVar25 + 200 + param_1),local_230,(uint)local_228,
                        (byte)local_220,0);
        }
LAB_180013c40:
        uVar20 = local_268;
        uVar15 = CONCAT62((int6)(uVar15 >> 0x10),-(ushort)(local_2d6[0] != '\0')) &
                 0xffffffffffff0100;
        local_2c8 = (uint)uVar15;
        local_268 = CONCAT62(local_268._2_6_,(short)uVar15);
        if ((char)uVar13 == '\x01') {
          if (*(char *)(local_218 + 0x11be) == '\0') {
            local_2c8 = (uint)local_268 | 1;
            uVar15 = (ulonglong)local_2c8;
            local_268._4_4_ = SUB84(uVar20,4);
            local_268 = CONCAT44(local_268._4_4_,(uint)local_268) | 1;
          }
LAB_180013c7d:
          local_2d7 = '\0';
LAB_180013c82:
          bVar35 = false;
        }
        else {
          if ((((char)uVar13 != '\x02') || ((short)uVar15 != 0)) || (bVar6)) goto LAB_180013c7d;
          local_2d7 = '\x01';
          if ((!bVar34) || (local_2d8 != '\0')) goto LAB_180013c82;
          bVar35 = true;
        }
        while( true ) {
          puVar21 = malloc(0x70);
          if ((puVar21 == (undefined8 *)0x0) ||
             (plVar30 = FUN_180012610(puVar21), plVar30 == (longlong *)0x0)) break;
          if ((char)plVar30[6] < (char)uVar13) {
            *(char *)(plVar30 + 6) = (char)uVar13;
          }
          if (bVar35) {
            plVar26 = plVar30 + 3;
            if ((int)local_278 == 0) {
              pcVar19 = "idmhlstomp4v2";
              if (param_3 != '\0') {
                pcVar19 = param_2;
              }
              if (pcVar19 != (char *)0x0) goto LAB_180013d1e;
              *(undefined1 *)(plVar30 + 5) = 0;
            }
            else {
              pcVar19 = "hls2toidmtomp4";
LAB_180013d1e:
              sVar31 = strlen(pcVar19);
              *(undefined1 *)(plVar30 + 5) = 0;
              iVar12 = (int)sVar31;
              if ((0 < iVar12) &&
                 ((iVar12 + 1U <= *(uint *)((longlong)plVar30 + 0x24) ||
                  (uVar14 = FUN_180006060(plVar26,iVar12 + 1U), uVar14 != 0)))) {
                pvVar5 = (void *)*plVar26;
                *(int *)(plVar30 + 4) = iVar12;
                *(undefined1 *)((sVar31 & 0xffffffff) + (longlong)pvVar5) = 0;
                memcpy(pvVar5,pcVar19,sVar31 & 0xffffffff);
                goto LAB_180013de0;
              }
            }
            *(undefined4 *)(plVar30 + 4) = 0;
            *(undefined1 *)*plVar26 = 0;
          }
          else if ((int)local_278 != 0) {
            *(undefined1 *)(plVar30 + 5) = 0;
            if ((*(uint *)((longlong)plVar30 + 0x24) < 10) &&
               (uVar14 = FUN_180006060(plVar30 + 3,10), uVar14 == 0)) {
              *(undefined4 *)(plVar30 + 4) = 0;
              *(undefined1 *)plVar30[3] = 0;
            }
            else {
              puVar21 = (undefined8 *)plVar30[3];
              *(undefined4 *)(plVar30 + 4) = 9;
              *(undefined1 *)((longlong)puVar21 + 9) = 0;
              *puVar21 = 0x64696f7432736c68;
              *(undefined1 *)(puVar21 + 1) = 0x6d;
            }
          }
LAB_180013de0:
          plVar26 = plVar30;
          if (plVar30 == (longlong *)0xfffffffffffffff8) {
            plVar26 = (longlong *)0x0;
          }
          plVar22 = FUN_18004b480(*(longlong *)(param_1 + 0x20),param_1,(undefined8 **)&local_2a0,
                                  (int)local_2a8,(short)uVar15,'\x01',plVar26);
          if (plVar26 != (longlong *)0x0) {
            piVar18 = (int *)((longlong)*(int *)(plVar26[1] + 4) + 8 + (longlong)plVar26);
            *piVar18 = *piVar18 + -1;
            if (*piVar18 == 0) {
              (**(code **)*plVar26)(plVar26,1);
            }
          }
          if (plVar22 == (longlong *)0x0) break;
          plVar26 = plVar22 + 0x14;
          if (bVar35) {
            pcVar19 = "MP4";
LAB_180013e62:
            sVar31 = strlen(pcVar19);
            *(undefined1 *)(plVar22 + 0x16) = 0;
            iVar12 = (int)sVar31;
            if ((iVar12 < 1) ||
               ((*(uint *)((longlong)plVar22 + 0xac) < iVar12 + 1U &&
                (uVar14 = FUN_180006060(plVar26,iVar12 + 1U), uVar14 == 0)))) goto LAB_180013ea7;
            pvVar5 = (void *)*plVar26;
            *(int *)(plVar22 + 0x15) = iVar12;
            *(undefined1 *)((sVar31 & 0xffffffff) + (longlong)pvVar5) = 0;
            memcpy(pvVar5,pcVar19,sVar31 & 0xffffffff);
          }
          else {
            pcVar19 = local_2c0;
            if (local_2c0 != (char *)0x0) goto LAB_180013e62;
            *(undefined1 *)(plVar22 + 0x16) = 0;
LAB_180013ea7:
            *(undefined4 *)(plVar22 + 0x15) = 0;
            *(undefined1 *)*plVar26 = 0;
          }
          if (((uint)local_228 != 0) &&
             ((*(byte *)((longlong)plVar22 + 0x51) < 0x6e || ((int)plVar22[0x1b] == 0)))) {
            *(undefined1 *)((longlong)plVar22 + 0x51) = 0x6e;
            FUN_180007aa0(plVar22 + 0x1a,local_230,(uint)local_228,(byte)local_220,0);
          }
          puVar21 = local_280;
          iVar12 = (int)local_278;
          uVar20 = local_278 & 0xffffffff;
          if ((int)local_278 != 0) {
            *(undefined1 *)(plVar30 + 10) = (undefined1)local_270;
            if (((int)local_278 < 1) ||
               ((*(uint *)((longlong)plVar30 + 0x4c) < (int)local_278 + 1U &&
                (uVar14 = FUN_180006060(plVar30 + 8,(int)local_278 + 1U), uVar14 == 0)))) {
              *(undefined4 *)(plVar30 + 9) = 0;
              *(undefined1 *)plVar30[8] = 0;
            }
            else {
              pvVar5 = (void *)plVar30[8];
              *(int *)(plVar30 + 9) = iVar12;
              *(undefined1 *)(uVar20 + (longlong)pvVar5) = 0;
              memcpy(pvVar5,puVar21,uVar20);
            }
          }
          if ((uint)local_1c8 != 0) {
            FUN_18000f360(local_1d0,(int *)((longlong)plVar30 + 0x34),(uint)local_1c8,10);
          }
          if ((uint)local_1b0 != 0) {
            FUN_18000f360(local_1b8,(int *)(plVar30 + 7),(uint)local_1b0,10);
          }
          if ((uint)local_1e0 != 0) {
            FUN_18000f360(local_1e8,(int *)((longlong)plVar30 + 0x3c),(uint)local_1e0,10);
          }
          if (((short)local_2c8 != 0) || (bVar6)) break;
          plVar26 = plVar22 + 0x17;
          *(undefined4 *)(plVar22 + 0x18) = 0;
          *(undefined2 *)*plVar26 = 0;
          if (*(uint *)((longlong)plVar30 + 0x34) != 0) {
            plVar23 = FUN_18004bd90((longlong *)&local_2f0,*(uint *)((longlong)plVar30 + 0x34),
                                    (int)local_200 + 0x23);
            if ((undefined8 *)*plVar26 != &DAT_180089844) {
              free((void *)(*plVar26 + -4));
            }
            *(char *)(plVar22 + 0x19) = (char)plVar23[2];
            iVar12 = *(int *)((longlong)plVar23 + 0xc);
            *(int *)((longlong)plVar22 + 0xc4) = iVar12;
            if (iVar12 == 0) {
              *plVar26 = (longlong)&DAT_180089844;
              plVar22[0x18] = 0;
            }
            else {
              *plVar26 = *plVar23;
              *(int *)(plVar22 + 0x18) = (int)plVar23[1];
              *plVar23 = (longlong)&DAT_180089844;
              plVar23[1] = 0;
            }
            if (local_2f0 != &DAT_180089844) {
              free((void *)((longlong)local_2f0 + -4));
            }
          }
          iVar12 = (int)local_200;
          if ((int)local_200 != 0) {
            lVar4 = plVar22[0x18];
            _strupr((char *)local_208);
            pWVar8 = local_208;
            pWVar24 = FUN_1800075b0(&local_208);
            puVar29 = &DAT_18006de68;
            pWVar27 = pWVar8;
            if (pWVar24 != pWVar8) {
              pWVar27 = pWVar24;
            }
            if ((int)lVar4 != 0) {
              puVar29 = &DAT_1800764e8;
            }
            FUN_1800125d0(plVar26,L"%s%s",(ulonglong)(iVar12 + 0x23),puVar29);
            pWVar24 = (LPWSTR)0x0;
            if (pWVar27 != pWVar8) {
              pWVar24 = pWVar27;
            }
            if (pWVar24 != (LPWSTR)0x0) {
              free(pWVar24);
            }
          }
          if ((int)plVar30[7] != 0) {
            FUN_180008730(0x51ce);
            puVar29 = &DAT_18006de68;
            if ((int)plVar22[0x18] != 0) {
              puVar29 = &DAT_1800764e8;
            }
            FUN_1800125d0(plVar26,L"%s%s %up%s",0x23,puVar29);
          }
          if (*(int *)((longlong)plVar30 + 0x3c) != 0) {
            puVar29 = &DAT_18006de68;
            if ((int)plVar22[0x18] != 0) {
              puVar29 = &DAT_1800764e8;
            }
            FUN_1800125d0(plVar26,L"%s%u kbps",0xf,puVar29);
          }
          if ((char)plVar30[6] == '\x01') {
            FUN_180008730(0x520d);
            puVar29 = &DAT_18006de68;
            if ((int)plVar22[0x18] != 0) {
              puVar29 = &DAT_18007640c;
            }
            FUN_1800125d0(plVar26,L"%s(%s)",0xf,puVar29);
          }
          FUN_18001cc70(local_218,plVar22);
          local_2d4 = local_2d4 + 1;
          if (((local_2d7 == '\0') || (!bVar34)) || (bVar35)) break;
          uVar15 = (ulonglong)local_2c8;
          bVar35 = true;
          uVar13 = (uint)local_258;
        }
        uVar20 = (ulonglong)local_2d4;
      }
      else {
        bVar35 = (uint)local_298 != 0;
        if ((((bVar35) &&
             (uVar17 = FUN_18000c3c0((longlong *)&local_2a0,local_240), (char)uVar17 != '\0')) &&
            (((int)local_278 == 0 ||
             (uVar17 = FUN_18000c3c0((longlong *)&local_280,local_240), (char)uVar17 != '\0')))) &&
           (((((uint)local_298 < 0x17 ||
              (iVar12 = strncmp(local_2a0,"https://strm.yandex.ru/",0x17), iVar12 != 0)) ||
             (iVar12 = FUN_180006e90(&local_2a0,0x26,0xffffffff), iVar12 < 0)) ||
            (((uint)local_298 < iVar12 + 0xbU ||
             (iVar12 = strncmp(local_2a0 + iVar12,"&redundant=",0xb), iVar12 != 0)))))) {
          if ((int)local_248 != 0) {
            uVar14 = FUN_18000c980((longlong *)&local_2a0,"Policy");
            if ((int)uVar14 < 0) {
              FUN_18000d110((longlong *)&local_2a0,(LPCWSTR)"Policy",(longlong *)&local_198);
            }
            if (((int)local_278 != 0) &&
               (uVar14 = FUN_18000c980((longlong *)&local_280,"Policy"), (int)uVar14 < 0)) {
              FUN_18000d110((longlong *)&local_280,(LPCWSTR)"Policy",(longlong *)&local_198);
            }
          }
          if ((int)local_250 != 0) {
            uVar14 = FUN_18000c980((longlong *)&local_2a0,"Signature");
            if ((int)uVar14 < 0) {
              FUN_18000d110((longlong *)&local_2a0,(LPCWSTR)"Signature",(longlong *)&local_180);
            }
            if (((int)local_278 != 0) &&
               (uVar14 = FUN_18000c980((longlong *)&local_280,"Signature"), (int)uVar14 < 0)) {
              FUN_18000d110((longlong *)&local_280,(LPCWSTR)"Signature",(longlong *)&local_180);
            }
          }
          if (uVar11 != 0) {
            uVar14 = FUN_18000c980((longlong *)&local_2a0,"Key-Pair-Id");
            if ((int)uVar14 < 0) {
              FUN_18000d110((longlong *)&local_2a0,(LPCWSTR)"Key-Pair-Id",(longlong *)&local_168);
            }
            if (((int)local_278 != 0) &&
               (uVar14 = FUN_18000c980((longlong *)&local_280,"Key-Pair-Id"), (int)uVar14 < 0)) {
              FUN_18000d110((longlong *)&local_280,(LPCWSTR)"Key-Pair-Id",(longlong *)&local_168);
            }
          }
          if ((int)uVar15 != 0) {
            uVar14 = FUN_18000c980((longlong *)&local_2a0,"player_session_id");
            if ((int)uVar14 < 0) {
              FUN_18000d110((longlong *)&local_2a0,(LPCWSTR)"player_session_id",
                            (longlong *)&local_150);
            }
            if (((int)local_278 != 0) &&
               (uVar14 = FUN_18000c980((longlong *)&local_280,"player_session_id"), (int)uVar14 < 0)
               ) {
              FUN_18000d110((longlong *)&local_280,(LPCWSTR)"player_session_id",
                            (longlong *)&local_150);
            }
          }
          goto LAB_180013c40;
        }
      }
      uVar14 = (uint)uVar20;
      bVar10 = FUN_180033cd0((longlong)local_128,&local_2a0,&local_280,&local_230,&local_208,
                             &local_1b8,&local_1d0,&local_1e8,local_2d6);
      uVar13 = (uint)bVar10;
      uVar15 = (ulonglong)local_260 & 0xffffffff;
      local_258 = CONCAT44(local_258._4_4_,uVar13);
      uVar11 = local_288;
    }
    uVar20 = (ulonglong)uVar14;
    if (local_138 != &DAT_180089844) {
      free(local_138);
    }
    if (local_1f0 != &DAT_180089844) {
      free(local_1f0);
    }
    if (local_210 != &DAT_180089844) {
      free(local_210);
    }
    if (local_238 != &DAT_180089844) {
      free(local_238);
    }
    if (local_1e8 != (byte *)&DAT_180089844) {
      free(local_1e8);
    }
    if (local_1d0 != (byte *)&DAT_180089844) {
      free(local_1d0);
    }
    if (local_1b8 != (byte *)&DAT_180089844) {
      free(local_1b8);
    }
    if (local_208 != (LPWSTR)&DAT_180089844) {
      free(local_208);
    }
    if (local_230 != (LPCWSTR)&DAT_180089844) {
      free(local_230);
    }
    if (local_280 != &DAT_180089844) {
      free(local_280);
    }
    if (local_2a0 != (char *)&DAT_180089844) {
      free(local_2a0);
    }
  }
  if (local_2c0 != (char *)&DAT_180089844) {
    free(local_2c0);
  }
LAB_18001433a:
  FUN_180033c50(local_128);
  return uVar20;
}


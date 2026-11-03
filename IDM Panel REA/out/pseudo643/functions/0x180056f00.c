// rea decompile_all
// name: FUN_180056f00
// address: 0x180056f00
// body: available
// range: 0x180056f00-0x180057e36 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


byte FUN_180056f00(undefined8 *param_1,ulonglong *param_2,undefined8 *param_3,int param_4,
                  byte param_5)

{
  longlong lVar1;
  char cVar2;
  byte bVar3;
  int iVar4;
  int iVar5;
  uint uVar6;
  uint uVar7;
  ulonglong uVar8;
  undefined8 uVar9;
  longlong *plVar10;
  ulonglong *puVar11;
  short *psVar12;
  LPCWSTR pWVar13;
  undefined8 *puVar14;
  uint uVar15;
  ulonglong uVar16;
  uint uVar17;
  char *pcVar18;
  char *_Str1;
  bool bVar19;
  byte local_1e8;
  char local_1e6;
  char local_1e5;
  ulonglong local_1e0;
  char local_1d8;
  uint local_1d4;
  uint local_1d0;
  undefined8 *local_1c8;
  undefined8 local_1c0;
  undefined2 local_1b8;
  uint local_1b0;
  uint local_1ac;
  char *local_1a8;
  undefined8 local_1a0;
  undefined2 local_198;
  uint local_190 [2];
  undefined8 *local_188;
  undefined8 *local_180;
  undefined8 local_178;
  undefined2 local_170;
  uint local_168;
  undefined4 local_164;
  char *local_160;
  undefined8 local_158;
  undefined2 local_150;
  undefined8 *local_148;
  int local_140;
  ulonglong local_138;
  LPCWSTR local_130;
  undefined8 *local_128;
  undefined8 local_120;
  undefined2 local_118;
  LPCWSTR local_110;
  int local_104 [3];
  undefined8 *local_f8 [3];
  undefined8 *local_e0 [3];
  undefined8 *local_c8 [3];
  undefined8 *local_b0 [3];
  undefined8 *local_98 [3];
  undefined8 *local_80 [3];
  undefined8 *local_68 [5];
  
  local_140 = *(int *)(param_1 + 0x31);
  uVar8 = 0;
  local_180 = &DAT_180089844;
  local_160 = (char *)&DAT_180089844;
  pcVar18 = (char *)&DAT_180089844;
  local_1c8 = &DAT_180089844;
  local_188 = &DAT_180089844;
  local_148 = &DAT_180089844;
  local_1a8 = (char *)&DAT_180089844;
  local_1e8 = 0;
  local_1d0 = 0;
  local_178 = 0;
  local_170 = 0;
  local_158 = 0;
  local_150 = 0;
  local_1c0 = 0;
  local_1b8 = 0;
  local_120 = 0;
  local_118 = 0;
  local_1a0 = 0;
  local_198 = 0x100;
  local_1e0 = 0;
  do {
    local_1d4 = (uint)uVar8;
    do {
      do {
        uVar16 = 0;
        while( true ) {
          uVar17 = (uint)uVar8;
          if (uVar17 < (uint)param_2[1]) {
            bVar3 = *(byte *)(uVar8 + *param_2);
          }
          else {
            bVar3 = 0;
          }
          if ((*(byte *)(&DAT_18006e420 + bVar3) & 1) == 0) break;
          local_1d4 = uVar17 + 1;
          uVar8 = (ulonglong)local_1d4;
        }
        if (bVar3 == 0x7b) {
          uVar17 = uVar17 + 1;
          local_1d4 = uVar17;
        }
        else {
          uVar17 = 0xffffffff;
        }
        if ((int)uVar17 < 0) {
          *(short *)((longlong)param_1 + 0x2c) =
               *(short *)((longlong)param_1 + 0x2c) + (ushort)local_1e8;
          if (local_1a8 != (char *)&DAT_180089844) {
            free(local_1a8);
          }
          if (local_148 != &DAT_180089844) {
            free(local_148);
          }
          if (local_188 != &DAT_180089844) {
            free(local_188);
          }
          if (local_1c8 != &DAT_180089844) {
            free(local_1c8);
          }
          if (pcVar18 != (char *)&DAT_180089844) {
            free(pcVar18);
          }
          if (local_180 != &DAT_180089844) {
            free(local_180);
          }
          return local_1e8;
        }
        uVar17 = 0;
        local_178 = local_178 & 0xffffffff00000000;
        local_1b0 = 0;
        local_158 = local_158 & 0xffffffff00000000;
        *(undefined1 *)local_180 = 0;
        *pcVar18 = '\0';
        local_1c0 = local_1c0 & 0xffffffff00000000;
        local_190[0] = 0;
        local_168 = 0;
        *(undefined1 *)local_1c8 = 0;
        local_1e6 = '\0';
        local_1d8 = '\0';
        local_1e5 = '\0';
        local_138 = 0;
        local_164 = 0;
        uVar9 = FUN_18000af00(param_2,&local_1d4,(longlong *)&local_1a8,(uint *)&local_1e0);
        cVar2 = (char)uVar9;
        uVar6 = uVar17;
        uVar15 = uVar17;
        uVar8 = uVar16;
        _Str1 = local_1a8;
        while (local_1a8 = _Str1, '\0' < cVar2) {
          iVar5 = (uint)local_1a0;
          if (((uint)local_1a0 == 3) && (iVar4 = _strnicmp(_Str1,"url",3), iVar4 == 0)) {
            plVar10 = FUN_18004c100((longlong *)local_f8,(longlong *)param_2,cVar2,local_1e0);
            if (local_180 != &DAT_180089844) {
              free(local_180);
            }
            local_170 = CONCAT11(local_170._1_1_,(char)plVar10[2]);
            if (*(int *)((longlong)plVar10 + 0xc) == 0) {
              local_180 = &DAT_180089844;
              local_178 = 0;
            }
            else {
              local_180 = (undefined8 *)*plVar10;
              local_178 = CONCAT44(*(int *)((longlong)plVar10 + 0xc),(int)plVar10[1]);
              plVar10[1] = 0;
              *plVar10 = (longlong)&DAT_180089844;
            }
            if (local_f8[0] != &DAT_180089844) {
              free(local_f8[0]);
            }
          }
          else if ((iVar5 == 4) && (iVar4 = _strnicmp(_Str1,"itag",4), iVar4 == 0)) {
            iVar5 = FUN_18000f940((byte *)((longlong)(int)(uint)local_1e0 + *param_2),
                                  (int *)local_190,(uint)(local_1e0 >> 0x20));
            if (iVar5 == 0) {
              local_190[0] = 0xffffffff;
            }
          }
          else if ((iVar5 == 5) && (iVar4 = _strnicmp(_Str1,"isDrc",5), iVar4 == 0)) {
            plVar10 = FUN_18004c100((longlong *)local_e0,(longlong *)param_2,cVar2,local_1e0);
            if ((int)plVar10[1] == 4) {
              iVar5 = strncmp((char *)*plVar10,"true",4);
              local_1e5 = '\x01';
              if (iVar5 != 0) goto LAB_1800571ba;
            }
            else {
LAB_1800571ba:
              local_1e5 = '\0';
            }
            if (local_e0[0] != &DAT_180089844) {
              free(local_e0[0]);
            }
          }
          else if ((iVar5 == 8) && (iVar4 = _strnicmp(_Str1,"mimeType",8), iVar4 == 0)) {
            plVar10 = FUN_18004c100((longlong *)local_c8,(longlong *)param_2,cVar2,local_1e0);
            if (local_148 != &DAT_180089844) {
              free(local_148);
            }
            if (*(int *)((longlong)plVar10 + 0xc) == 0) {
              local_148 = &DAT_180089844;
            }
            else {
              local_148 = (undefined8 *)*plVar10;
              plVar10[1] = 0;
              *plVar10 = (longlong)&DAT_180089844;
            }
            if (local_c8[0] != &DAT_180089844) {
              free(local_c8[0]);
            }
          }
          else if ((iVar5 == 3) && (iVar4 = _strnicmp(_Str1,"fps",3), iVar4 == 0)) {
            FUN_18000f940((byte *)((longlong)(int)(uint)local_1e0 + *param_2),(int *)&local_168,
                          (uint)(local_1e0 >> 0x20));
          }
          else if ((iVar5 != 0x11) ||
                  (iVar4 = _strnicmp(_Str1,"targetDurationSec",0x11), iVar4 != 0)) {
            if ((iVar5 == 0xd) && (iVar4 = _strnicmp(_Str1,"contentLength",0xd), iVar4 == 0)) {
              FUN_18000f3d0((byte *)((longlong)(int)(uint)local_1e0 + *param_2),
                            (longlong *)&local_138,(uint)(local_1e0 >> 0x20));
            }
            else if ((iVar5 == 9) &&
                    ((iVar4 = _strnicmp(_Str1,"initRange",9), iVar4 == 0 && (cVar2 == '\x06')))) {
              local_1ac = (uint)local_1e0;
              uVar9 = FUN_18000af00(param_2,&local_1ac,(longlong *)&local_1a8,(uint *)&local_1e0);
              cVar2 = (char)uVar9;
              pcVar18 = local_1a8;
              while ((local_1a8 = pcVar18, '\0' < cVar2 && ((byte)uVar9 < 4))) {
                iVar5 = (uint)local_1a0;
                if (((uint)local_1a0 == 5) && (iVar4 = _strnicmp(pcVar18,"start",5), iVar4 == 0)) {
                  psVar12 = (short *)&local_164;
LAB_1800573b9:
                  FUN_18000f8d0((byte *)((longlong)(int)local_1e0 + *param_2),psVar12,
                                (uint)(local_1e0 >> 0x20));
                }
                else if ((iVar5 == 3) && (iVar5 = _strnicmp(pcVar18,"end",3), iVar5 == 0)) {
                  psVar12 = (short *)((longlong)&local_164 + 2);
                  goto LAB_1800573b9;
                }
                uVar9 = FUN_18000af00(param_2,&local_1ac,(longlong *)&local_1a8,(uint *)&local_1e0);
                cVar2 = (char)uVar9;
                pcVar18 = local_1a8;
              }
            }
            else if ((iVar5 == 2) && (iVar4 = _strnicmp(_Str1,"sp",2), iVar4 == 0)) {
              plVar10 = FUN_18004c100((longlong *)local_b0,(longlong *)param_2,cVar2,local_1e0);
              if (local_160 != (char *)&DAT_180089844) {
                free(local_160);
              }
              local_150 = CONCAT11(local_150._1_1_,(char)plVar10[2]);
              if (*(int *)((longlong)plVar10 + 0xc) == 0) {
                local_160 = (char *)&DAT_180089844;
                uVar16 = 0;
                local_158 = 0;
              }
              else {
                local_160 = (char *)*plVar10;
                uVar17 = *(uint *)(plVar10 + 1);
                uVar16 = (ulonglong)uVar17;
                plVar10[1] = 0;
                local_158 = CONCAT44(*(int *)((longlong)plVar10 + 0xc),uVar17);
                *plVar10 = (longlong)&DAT_180089844;
              }
              local_1b0 = (uint)uVar16;
              if (local_b0[0] != &DAT_180089844) {
                free(local_b0[0]);
              }
            }
            else if ((iVar5 == 3) && (iVar4 = _strnicmp(_Str1,&DAT_18008ad14,3), iVar4 == 0)) {
              plVar10 = FUN_18004c100((longlong *)local_98,(longlong *)param_2,cVar2,local_1e0);
              if (local_1c8 != &DAT_180089844) {
                free(local_1c8);
              }
              local_1b8 = CONCAT11(local_1b8._1_1_,(char)plVar10[2]);
              if (*(int *)((longlong)plVar10 + 0xc) == 0) {
                local_1c8 = &DAT_180089844;
                local_1c0 = 0;
              }
              else {
                local_1c8 = (undefined8 *)*plVar10;
                local_1c0 = CONCAT44(*(int *)((longlong)plVar10 + 0xc),(int)plVar10[1]);
                plVar10[1] = 0;
                *plVar10 = (longlong)&DAT_180089844;
              }
              if (local_98[0] != &DAT_180089844) {
                free(local_98[0]);
              }
            }
            else if ((iVar5 == 1) && (iVar4 = _strnicmp(_Str1,"s",1), iVar4 == 0)) {
              plVar10 = FUN_18004c100((longlong *)local_80,(longlong *)param_2,cVar2,local_1e0);
              if (local_1c8 != &DAT_180089844) {
                free(local_1c8);
              }
              local_1b8 = CONCAT11(local_1b8._1_1_,(char)plVar10[2]);
              if (*(int *)((longlong)plVar10 + 0xc) == 0) {
                local_1c8 = &DAT_180089844;
                local_1c0 = 0;
              }
              else {
                local_1c8 = (undefined8 *)*plVar10;
                local_1c0 = CONCAT44(*(int *)((longlong)plVar10 + 0xc),(int)plVar10[1]);
                *plVar10 = (longlong)&DAT_180089844;
                plVar10[1] = 0;
              }
              local_1e6 = '\x01';
              if (local_80[0] != &DAT_180089844) {
                free(local_80[0]);
              }
            }
            else if (((iVar5 == 6) && (iVar4 = _strnicmp(_Str1,&DAT_18008ad44,6), iVar4 == 0)) ||
                    ((iVar5 == 0xf && (iVar4 = _strnicmp(_Str1,&DAT_18008ad50,0xf), iVar4 == 0)))) {
              plVar10 = FUN_18004c100((longlong *)local_68,(longlong *)param_2,cVar2,local_1e0);
              if (local_188 != &DAT_180089844) {
                free(local_188);
              }
              lVar1 = plVar10[2];
              local_118 = CONCAT11(local_118._1_1_,(char)lVar1);
              if (*(int *)((longlong)plVar10 + 0xc) == 0) {
                local_128 = &DAT_180089844;
                local_120 = 0;
              }
              else {
                local_128 = (undefined8 *)*plVar10;
                local_120 = CONCAT44(*(int *)((longlong)plVar10 + 0xc),(int)plVar10[1]);
                *plVar10 = (longlong)&DAT_180089844;
                plVar10[1] = 0;
              }
              puVar14 = local_128;
              local_188 = local_128;
              if (local_68[0] != &DAT_180089844) {
                free(local_68[0]);
              }
              uVar17 = 0;
LAB_1800576d0:
              puVar11 = (ulonglong *)FUN_180006f60(&local_128,local_104,uVar17,'&');
              local_198 = CONCAT11(local_198._1_1_,(char)lVar1);
              uVar8 = *puVar11;
              iVar5 = (int)(uVar8 >> 0x20);
              if (0 < iVar5) {
                if ((local_1a0._4_4_ < iVar5 + 1U) &&
                   (uVar6 = FUN_180006060(&local_1a8,iVar5 + 1U), _Str1 = local_1a8, uVar6 == 0))
                goto LAB_180057995;
                local_1a0 = CONCAT44(local_1a0._4_4_,iVar5);
                _Str1[uVar8 >> 0x20] = '\0';
                memcpy(_Str1,(void *)((uVar8 & 0xffffffff) + (longlong)puVar14),uVar8 >> 0x20);
                FUN_18000e980(&local_1a8,'\0');
                _Str1 = local_1a8;
                uVar6 = (uint)local_1a0;
                if ((3 < (uint)local_1a0) && (iVar5 = _strnicmp(local_1a8,"url=",4), iVar5 == 0)) {
                  uVar15 = uVar6 - 4;
                  local_170 = CONCAT11(local_170._1_1_,(undefined1)local_198);
                  if (0 < (int)uVar15) {
                    if ((uVar6 - 3 <= local_178._4_4_) ||
                       (uVar6 = FUN_180006060(&local_180,uVar6 - 3), uVar6 != 0)) {
                      local_178 = CONCAT44(local_178._4_4_,uVar15);
                      *(undefined1 *)((longlong)local_180 + (ulonglong)uVar15) = 0;
                      memcpy(local_180,_Str1 + 4,(ulonglong)uVar15);
                      uVar17 = uVar17 + 1;
                      goto LAB_1800576d0;
                    }
                  }
                  uVar17 = uVar17 + 1;
                  local_178 = local_178 & 0xffffffff00000000;
                  *(undefined1 *)local_180 = 0;
                  goto LAB_1800576d0;
                }
                if ((2 < uVar6) && (iVar5 = _strnicmp(_Str1,"sp=",3), iVar5 == 0)) {
                  uVar15 = uVar6 - 3;
                  local_150 = CONCAT11(local_150._1_1_,(undefined1)local_198);
                  if (0 < (int)uVar15) {
                    local_1b0 = uVar15;
                    if ((uVar6 - 2 <= local_158._4_4_) ||
                       (uVar6 = FUN_180006060(&local_160,uVar6 - 2), uVar6 != 0)) {
                      local_158 = CONCAT44(local_158._4_4_,uVar15);
                      local_160[uVar15] = '\0';
                      memcpy(local_160,_Str1 + 3,(ulonglong)uVar15);
                      uVar17 = uVar17 + 1;
                      goto LAB_1800576d0;
                    }
                  }
                  local_1b0 = 0;
                  uVar17 = uVar17 + 1;
                  local_158 = local_158 & 0xffffffff00000000;
                  *local_160 = '\0';
                  goto LAB_1800576d0;
                }
                bVar19 = DAT_18008ad1b == '\b';
                uVar15 = 4;
                if (bVar19) {
                  uVar15 = 2;
                }
                if (uVar6 < uVar15) {
LAB_18005790c:
                  if ((1 < uVar6) && (iVar5 = _strnicmp(_Str1,&DAT_18008ad10,2), iVar5 == 0)) {
                    uVar15 = uVar6 - 2;
                    local_1b8 = CONCAT11(local_1b8._1_1_,(undefined1)local_198);
                    if (0 < (int)uVar15) {
                      if ((uVar6 - 1 <= local_1c0._4_4_) ||
                         (uVar6 = FUN_180006060(&local_1c8,uVar6 - 1), uVar6 != 0)) {
                        local_1c0 = CONCAT44(local_1c0._4_4_,uVar15);
                        *(undefined1 *)((longlong)local_1c8 + (ulonglong)uVar15) = 0;
                        memcpy(local_1c8,_Str1 + 2,(ulonglong)uVar15);
                        uVar17 = uVar17 + 1;
                        local_1e6 = '\x01';
                        puVar14 = local_188;
                        goto LAB_1800576d0;
                      }
                    }
                    local_1c0 = local_1c0 & 0xffffffff00000000;
                    local_1e6 = '\x01';
                    *(undefined1 *)local_1c8 = 0;
                  }
                  uVar17 = uVar17 + 1;
                  puVar14 = local_188;
                  goto LAB_1800576d0;
                }
                iVar5 = _strnicmp(_Str1,&DAT_18008ad18,(ulonglong)uVar15);
                if (iVar5 != 0) goto LAB_18005790c;
                if ((bVar19) && (uVar15 != uVar6)) {
                  uVar7 = 0xff;
                  if ((byte)(((&DAT_18008ad18)[uVar15] | 0x20) + 0x9f) < 0x1a) {
                    uVar7 = 0xdf;
                  }
                  if ((uVar7 & (int)(char)(_Str1[uVar15] ^ (&DAT_18008ad18)[uVar15])) != 0)
                  goto LAB_18005790c;
                }
                uVar15 = uVar6 - 4;
                local_1b8 = CONCAT11(local_1b8._1_1_,(undefined1)local_198);
                if ((int)uVar15 < 1) {
LAB_1800578f2:
                  uVar17 = uVar17 + 1;
                  local_1c0 = local_1c0 & 0xffffffff00000000;
                  *(undefined1 *)local_1c8 = 0;
                  puVar14 = local_188;
                }
                else {
                  if ((local_1c0._4_4_ < uVar6 - 3) &&
                     (uVar6 = FUN_180006060(&local_1c8,uVar6 - 3), uVar6 == 0)) goto LAB_1800578f2;
                  local_1c0 = CONCAT44(local_1c0._4_4_,uVar15);
                  *(undefined1 *)((longlong)local_1c8 + (ulonglong)uVar15) = 0;
                  memcpy(local_1c8,_Str1 + 4,(ulonglong)uVar15);
                  uVar17 = uVar17 + 1;
                  puVar14 = local_188;
                }
                goto LAB_1800576d0;
              }
LAB_180057995:
              uVar16 = (ulonglong)local_1b0;
              local_1a0 = local_1a0 & 0xffffffff00000000;
              *_Str1 = '\0';
            }
            else if (((iVar5 == 0x11) &&
                     (iVar5 = _strnicmp(_Str1,"transcodeMetadata",0x11), iVar5 == 0)) &&
                    (cVar2 == '\x06')) {
              local_1ac = (uint)local_1e0;
              uVar9 = FUN_18000af00(param_2,&local_1ac,(longlong *)&local_1a8,(uint *)&local_1e0);
              cVar2 = (char)uVar9;
              pcVar18 = local_1a8;
              while ((local_1a8 = pcVar18, '\0' < cVar2 && ((byte)uVar9 < 4))) {
                iVar5 = (uint)local_1a0;
                if (((uint)local_1a0 == 8) && (iVar4 = _strnicmp(pcVar18,"videoFps",8), iVar4 == 0))
                {
                  FUN_18000f940((byte *)((longlong)(int)(uint)local_1e0 + *param_2),
                                (int *)&local_168,(uint)(local_1e0 >> 0x20));
                }
                else if ((iVar5 != 0xe) ||
                        (iVar4 = _strnicmp(pcVar18,"approxDuration",0xe), iVar4 != 0)) {
                  if ((iVar5 == 0xd) && (iVar4 = _strnicmp(pcVar18,"contentLength",0xd), iVar4 == 0)
                     ) {
                    FUN_18000f3d0((byte *)((longlong)(int)(uint)local_1e0 + *param_2),
                                  (longlong *)&local_138,(uint)(local_1e0 >> 0x20));
                  }
                  else if (iVar5 == 0x1a) {
                    _strnicmp(pcVar18,"initializationSegmentRange",0x1a);
                  }
                }
                uVar9 = FUN_18000af00(param_2,&local_1ac,(longlong *)&local_1a8,(uint *)&local_1e0);
                cVar2 = (char)uVar9;
                pcVar18 = local_1a8;
              }
            }
          }
          uVar17 = (uint)uVar16;
          uVar9 = FUN_18000af00(param_2,&local_1d4,(longlong *)&local_1a8,(uint *)&local_1e0);
          uVar6 = local_168;
          uVar15 = local_164;
          uVar8 = local_138;
          pcVar18 = local_160;
          _Str1 = local_1a8;
          cVar2 = (char)uVar9;
        }
        if (((int)local_178 != 0) && (local_190[0] != 0)) {
          bVar3 = param_5;
          if (uVar17 == 0) {
            uVar7 = FUN_18000c980((longlong *)&local_180,(char *)&DAT_18008ad20);
            if ((int)uVar7 < 0) {
              uVar7 = FUN_18000c980((longlong *)&local_180,&DAT_18008ad14);
              goto LAB_180057b6a;
            }
LAB_180057ca4:
            local_1e6 = '\0';
          }
          else {
            uVar7 = FUN_18000c980((longlong *)&local_180,pcVar18);
LAB_180057b6a:
            if (-1 < (int)uVar7) goto LAB_180057ca4;
            if ((int)local_1c0 == 0) {
              local_1e6 = '\x01';
LAB_180057b79:
              bVar3 = 1;
            }
            else {
              if (local_1e6 != '\0') {
                if ((local_140 == 0) ||
                   (uVar9 = FUN_18005cdb0((longlong *)&local_1c8,(short)local_140),
                   (char)uVar9 == '\0')) goto LAB_180057b79;
                local_1e6 = '\0';
                local_1d8 = '\x01';
              }
              if (uVar17 == 0) {
                uVar17 = local_1d0 | 2;
                local_1d0 = uVar17;
                pWVar13 = malloc(0x19);
                if (pWVar13 == (LPCWSTR)0x0) {
                  local_110 = (LPCWSTR)&DAT_180089844;
                  pWVar13 = local_110;
                }
                else {
                  *(undefined1 *)((longlong)pWVar13 + 9) = 0;
                  *(undefined8 *)pWVar13 = DAT_18008ad20;
                  *(undefined1 *)(pWVar13 + 4) = DAT_18008ad28;
                  local_110 = pWVar13;
                }
              }
              else {
                local_1d0 = local_1d0 | 1;
                if (((int)uVar17 < 1) ||
                   (local_130 = malloc((ulonglong)(uVar17 + 0x10)), local_130 == (LPCWSTR)0x0)) {
                  pWVar13 = (LPCWSTR)&DAT_180089844;
                  local_130 = (LPCWSTR)&DAT_180089844;
                  uVar17 = local_1d0;
                }
                else {
                  *(undefined1 *)((longlong)local_130 + (ulonglong)uVar17) = 0;
                  memcpy(local_130,pcVar18,(ulonglong)uVar17);
                  pWVar13 = local_130;
                  uVar17 = local_1d0;
                }
              }
              FUN_18000d110((longlong *)&local_180,pWVar13,(longlong *)&local_1c8);
              if (((uVar17 & 2) != 0) &&
                 (uVar17 = uVar17 & 0xfffffffd, local_1d0 = uVar17,
                 local_110 != (LPCWSTR)&DAT_180089844)) {
                free(local_110);
              }
              if (((uVar17 & 1) != 0) &&
                 (local_1d0 = uVar17 & 0xfffffffe, local_130 != (LPCWSTR)&DAT_180089844)) {
                free(local_130);
              }
            }
          }
          plVar10 = FUN_180057e40(param_1,&local_180,param_3,param_4,local_190[0],uVar6,local_1e5,0,
                                  bVar3,local_1e6,local_1d8,0,uVar8,uVar15);
          if ((plVar10 != (longlong *)0x0) && (local_1e6 == '\0')) {
            local_1e8 = local_1e8 + 1;
          }
        }
        while( true ) {
          uVar8 = (ulonglong)local_1d4;
          if (local_1d4 < (uint)param_2[1]) {
            bVar3 = *(byte *)(uVar8 + *param_2);
          }
          else {
            bVar3 = 0;
          }
          if ((*(byte *)(&DAT_18006e420 + bVar3) & 1) == 0) break;
          local_1d4 = local_1d4 + 1;
        }
      } while (bVar3 != 0x7d);
      do {
        uVar17 = local_1d4;
        local_1d4 = uVar17 + 1;
        uVar8 = (ulonglong)local_1d4;
        if (local_1d4 < (uint)param_2[1]) {
          bVar3 = *(byte *)(uVar8 + *param_2);
        }
        else {
          bVar3 = 0;
        }
      } while ((*(byte *)(&DAT_18006e420 + bVar3) & 1) != 0);
    } while (bVar3 != 0x2c);
    uVar8 = (ulonglong)(uVar17 + 2);
  } while( true );
}


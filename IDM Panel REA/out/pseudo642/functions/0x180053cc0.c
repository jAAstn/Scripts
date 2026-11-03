// rea decompile_all
// name: FUN_180053cc0
// address: 0x180053cc0
// body: available
// range: 0x180053cc0-0x180054a0b inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


byte FUN_180053cc0(undefined8 *param_1,ulonglong *param_2,undefined8 *param_3,int param_4,
                  byte param_5)

{
  undefined4 uVar1;
  longlong lVar2;
  char cVar3;
  byte bVar4;
  int iVar5;
  int iVar6;
  uint uVar7;
  uint uVar8;
  ulonglong uVar9;
  undefined8 uVar10;
  longlong *plVar11;
  ulonglong *puVar12;
  ulonglong uVar13;
  short *psVar14;
  LPCWSTR pWVar15;
  undefined2 *puVar16;
  uint uVar17;
  char *_Memory;
  uint uVar18;
  char *pcVar19;
  bool bVar20;
  char local_1b8;
  byte local_1b7;
  char local_1b5;
  char local_1b4;
  ulonglong local_1b0;
  uint local_1a8;
  uint local_1a4;
  undefined2 *local_1a0;
  undefined8 local_198;
  undefined2 local_190;
  uint local_188;
  undefined2 *local_180;
  undefined2 *local_178;
  undefined8 local_170;
  undefined2 local_168;
  char *local_160;
  undefined8 local_158;
  undefined2 local_150;
  undefined4 local_148;
  uint local_144;
  char *local_140;
  undefined8 local_138;
  undefined2 local_130;
  uint local_128;
  uint local_124;
  int local_120;
  LPCWSTR local_118;
  undefined2 *local_110;
  undefined8 local_108;
  undefined2 local_100;
  ulonglong local_f8;
  LPCWSTR local_f0;
  int local_e8 [2];
  undefined2 *local_e0 [3];
  undefined2 *local_c8 [3];
  undefined2 *local_b0 [3];
  undefined2 *local_98 [3];
  undefined2 *local_80 [3];
  undefined2 *local_68 [5];
  
  local_120 = *(int *)(param_1 + 0xf);
  uVar9 = 0;
  local_178 = &DAT_1800847c4;
  local_140 = (char *)&DAT_1800847c4;
  _Memory = (char *)&DAT_1800847c4;
  local_1a0 = &DAT_1800847c4;
  local_180 = &DAT_1800847c4;
  local_160 = (char *)&DAT_1800847c4;
  local_1b7 = 0;
  local_1a4 = 0;
  local_170 = 0;
  local_168 = 0;
  local_138 = 0;
  local_130 = 0;
  local_198 = 0;
  local_190 = 0;
  local_108 = 0;
  local_100 = 0;
  local_158 = 0;
  local_150 = 0x100;
  local_1b0 = 0;
  do {
    local_1a8 = (uint)uVar9;
    do {
      do {
        uVar13 = 0;
        while( true ) {
          uVar18 = (uint)uVar9;
          if (uVar18 < (uint)param_2[1]) {
            bVar4 = *(byte *)(uVar9 + *param_2);
          }
          else {
            bVar4 = 0;
          }
          if (((&DAT_18006a4d0)[(ulonglong)bVar4 * 4] & 1) == 0) break;
          local_1a8 = uVar18 + 1;
          uVar9 = (ulonglong)local_1a8;
        }
        if (bVar4 == 0x7b) {
          uVar18 = uVar18 + 1;
          local_1a8 = uVar18;
        }
        else {
          uVar18 = 0xffffffff;
        }
        if ((int)uVar18 < 0) {
          *(short *)((longlong)param_1 + 0x26) =
               *(short *)((longlong)param_1 + 0x26) + (ushort)local_1b7;
          if (local_160 != (char *)&DAT_1800847c4) {
            free(local_160);
          }
          if (local_180 != &DAT_1800847c4) {
            free(local_180);
          }
          if (local_1a0 != &DAT_1800847c4) {
            free(local_1a0);
          }
          if (_Memory != (char *)&DAT_1800847c4) {
            free(_Memory);
          }
          if (local_178 != &DAT_1800847c4) {
            free(local_178);
          }
          return local_1b7;
        }
        uVar18 = 0;
        local_170 = local_170 & 0xffffffff00000000;
        local_1b8 = '\0';
        local_188 = 0;
        local_138 = local_138 & 0xffffffff00000000;
        *(undefined1 *)local_178 = 0;
        *_Memory = '\0';
        local_198 = local_198 & 0xffffffff00000000;
        local_1b4 = '\0';
        *(undefined1 *)local_1a0 = 0;
        local_1b5 = '\0';
        local_144 = 0;
        local_124 = 0;
        local_f8 = 0;
        local_148 = 0;
        uVar10 = FUN_18000acc0(param_2,&local_1a8,(longlong *)&local_160,(uint *)&local_1b0);
        cVar3 = (char)uVar10;
        uVar7 = uVar18;
        uVar9 = uVar13;
        uVar1 = 0;
        pcVar19 = local_160;
        uVar17 = local_144;
        while (local_160 = pcVar19, local_144 = uVar17, '\0' < cVar3) {
          iVar6 = (uint)local_158;
          if (((uint)local_158 == 3) && (iVar5 = _strnicmp(pcVar19,"url",3), iVar5 == 0)) {
            plVar11 = FUN_18004a600((longlong *)local_e0,(longlong *)param_2,cVar3,local_1b0);
            if (local_178 != &DAT_1800847c4) {
              free(local_178);
            }
            local_168 = CONCAT11(local_168._1_1_,(char)plVar11[2]);
            if (*(int *)((longlong)plVar11 + 0xc) == 0) {
              local_178 = &DAT_1800847c4;
              local_170 = 0;
            }
            else {
              local_178 = (undefined2 *)*plVar11;
              local_170 = CONCAT44(*(int *)((longlong)plVar11 + 0xc),(int)plVar11[1]);
              plVar11[1] = 0;
              *plVar11 = (longlong)&DAT_1800847c4;
            }
            if (local_e0[0] != &DAT_1800847c4) {
              free(local_e0[0]);
            }
          }
          else if ((iVar6 == 4) && (iVar5 = _strnicmp(pcVar19,"itag",4), iVar5 == 0)) {
            iVar6 = FUN_18000f840((byte *)((longlong)(int)(uint)local_1b0 + *param_2),
                                  (int *)&local_144,(uint)(local_1b0 >> 0x20));
            if (iVar6 == 0) {
              local_144 = 0xffffffff;
            }
          }
          else if ((iVar6 != 0x11) ||
                  (iVar5 = _strnicmp(pcVar19,"targetDurationSec",0x11), iVar5 != 0)) {
            if ((iVar6 == 3) && (iVar5 = _strnicmp(pcVar19,"fps",3), iVar5 == 0)) {
              FUN_18000f840((byte *)((longlong)(int)(uint)local_1b0 + *param_2),(int *)&local_124,
                            (uint)(local_1b0 >> 0x20));
            }
            else if ((iVar6 == 5) && (iVar5 = _strnicmp(pcVar19,"isDrc",5), iVar5 == 0)) {
              plVar11 = FUN_18004a600((longlong *)local_c8,(longlong *)param_2,cVar3,local_1b0);
              if ((int)plVar11[1] == 4) {
                iVar6 = strncmp((char *)*plVar11,"true",4);
                local_1b5 = '\x01';
                if (iVar6 != 0) goto LAB_180053fd0;
              }
              else {
LAB_180053fd0:
                local_1b5 = '\0';
              }
              if (local_c8[0] != &DAT_1800847c4) {
                free(local_c8[0]);
              }
            }
            else if ((iVar6 == 2) && (iVar5 = _strnicmp(pcVar19,"sp",2), iVar5 == 0)) {
              plVar11 = FUN_18004a600((longlong *)local_b0,(longlong *)param_2,cVar3,local_1b0);
              if (_Memory != (char *)&DAT_1800847c4) {
                free(_Memory);
              }
              local_130 = CONCAT11(local_130._1_1_,(char)plVar11[2]);
              if (*(int *)((longlong)plVar11 + 0xc) == 0) {
                local_140 = (char *)&DAT_1800847c4;
                local_138 = 0;
                uVar13 = 0;
              }
              else {
                local_140 = (char *)*plVar11;
                uVar18 = *(uint *)(plVar11 + 1);
                uVar13 = (ulonglong)uVar18;
                plVar11[1] = 0;
                local_138 = CONCAT44(*(int *)((longlong)plVar11 + 0xc),uVar18);
                *plVar11 = (longlong)&DAT_1800847c4;
              }
              _Memory = local_140;
              local_188 = (uint)uVar13;
              if (local_b0[0] != &DAT_1800847c4) {
                free(local_b0[0]);
              }
            }
            else if ((iVar6 == 3) && (iVar5 = _strnicmp(pcVar19,&DAT_180086bd4,3), iVar5 == 0)) {
              plVar11 = FUN_18004a600((longlong *)local_98,(longlong *)param_2,cVar3,local_1b0);
              if (local_1a0 != &DAT_1800847c4) {
                free(local_1a0);
              }
              local_190 = CONCAT11(local_190._1_1_,(char)plVar11[2]);
              if (*(int *)((longlong)plVar11 + 0xc) == 0) {
                local_1a0 = &DAT_1800847c4;
                local_198 = 0;
              }
              else {
                local_1a0 = (undefined2 *)*plVar11;
                local_198 = CONCAT44(*(int *)((longlong)plVar11 + 0xc),(int)plVar11[1]);
                plVar11[1] = 0;
                *plVar11 = (longlong)&DAT_1800847c4;
              }
              if (local_98[0] != &DAT_1800847c4) {
                free(local_98[0]);
              }
            }
            else if ((iVar6 == 1) && (iVar5 = _strnicmp(pcVar19,"s",1), iVar5 == 0)) {
              plVar11 = FUN_18004a600((longlong *)local_80,(longlong *)param_2,cVar3,local_1b0);
              if (local_1a0 != &DAT_1800847c4) {
                free(local_1a0);
              }
              local_190 = CONCAT11(local_190._1_1_,(char)plVar11[2]);
              if (*(int *)((longlong)plVar11 + 0xc) == 0) {
                local_1a0 = &DAT_1800847c4;
                local_198 = 0;
              }
              else {
                local_1a0 = (undefined2 *)*plVar11;
                local_198 = CONCAT44(*(int *)((longlong)plVar11 + 0xc),(int)plVar11[1]);
                plVar11[1] = 0;
                *plVar11 = (longlong)&DAT_1800847c4;
              }
              local_1b8 = '\x01';
              if (local_80[0] != &DAT_1800847c4) {
                free(local_80[0]);
              }
            }
            else if ((iVar6 == 0xd) && (iVar5 = _strnicmp(pcVar19,"contentLength",0xd), iVar5 == 0))
            {
              FUN_18000f6c0((byte *)((longlong)(int)(uint)local_1b0 + *param_2),
                            (longlong *)&local_f8,(uint)(local_1b0 >> 0x20));
            }
            else if ((iVar6 == 9) &&
                    ((iVar5 = _strnicmp(pcVar19,"initRange",9), iVar5 == 0 && (cVar3 == '\x06')))) {
              local_128 = (uint)local_1b0;
              uVar10 = FUN_18000acc0(param_2,&local_128,(longlong *)&local_160,(uint *)&local_1b0);
              cVar3 = (char)uVar10;
              pcVar19 = local_160;
              while ((local_160 = pcVar19, '\0' < cVar3 && ((byte)uVar10 < 4))) {
                iVar6 = (uint)local_158;
                if (((uint)local_158 == 5) && (iVar5 = _strnicmp(pcVar19,"start",5), iVar5 == 0)) {
                  psVar14 = (short *)&local_148;
LAB_1800542db:
                  FUN_18000f7d0((byte *)((longlong)(int)local_1b0 + *param_2),psVar14,
                                (uint)(local_1b0 >> 0x20));
                }
                else if ((iVar6 == 3) && (iVar6 = _strnicmp(pcVar19,"end",3), iVar6 == 0)) {
                  psVar14 = (short *)((longlong)&local_148 + 2);
                  goto LAB_1800542db;
                }
                uVar10 = FUN_18000acc0(param_2,&local_128,(longlong *)&local_160,(uint *)&local_1b0)
                ;
                cVar3 = (char)uVar10;
                pcVar19 = local_160;
              }
            }
            else if (((iVar6 == 6) && (iVar5 = _strnicmp(pcVar19,&DAT_180086c04,6), iVar5 == 0)) ||
                    ((iVar6 == 0xf && (iVar6 = _strnicmp(pcVar19,&DAT_180086c10,0xf), iVar6 == 0))))
            {
              plVar11 = FUN_18004a600((longlong *)local_68,(longlong *)param_2,cVar3,local_1b0);
              if (local_180 != &DAT_1800847c4) {
                free(local_180);
              }
              lVar2 = plVar11[2];
              local_100 = CONCAT11(local_100._1_1_,(char)lVar2);
              if (*(int *)((longlong)plVar11 + 0xc) == 0) {
                local_110 = &DAT_1800847c4;
                local_108 = 0;
              }
              else {
                local_110 = (undefined2 *)*plVar11;
                local_108 = CONCAT44(*(int *)((longlong)plVar11 + 0xc),(int)plVar11[1]);
                *plVar11 = (longlong)&DAT_1800847c4;
                plVar11[1] = 0;
              }
              puVar16 = local_110;
              local_180 = local_110;
              if (local_68[0] != &DAT_1800847c4) {
                free(local_68[0]);
              }
              uVar18 = 0;
LAB_1800543f0:
              puVar12 = (ulonglong *)FUN_180006d30(&local_110,local_e8,uVar18,'&');
              local_150 = CONCAT11(local_150._1_1_,(char)lVar2);
              uVar9 = *puVar12;
              iVar6 = (int)(uVar9 >> 0x20);
              if (0 < iVar6) {
                if ((local_158._4_4_ < iVar6 + 1U) &&
                   (uVar7 = FUN_180005e30(&local_160,iVar6 + 1U), pcVar19 = local_160, uVar7 == 0))
                goto LAB_1800546b5;
                local_158 = CONCAT44(local_158._4_4_,iVar6);
                pcVar19[uVar9 >> 0x20] = '\0';
                memcpy(pcVar19,(void *)((uVar9 & 0xffffffff) + (longlong)puVar16),uVar9 >> 0x20);
                FUN_18000e860(&local_160,'\0');
                pcVar19 = local_160;
                uVar7 = (uint)local_158;
                if (((uint)local_158 < 4) || (iVar6 = _strnicmp(local_160,"url=",4), iVar6 != 0)) {
                  if ((uVar7 < 3) || (iVar6 = _strnicmp(pcVar19,"sp=",3), iVar6 != 0)) {
                    bVar20 = DAT_180086bdb == '\b';
                    uVar17 = 4;
                    if (bVar20) {
                      uVar17 = 2;
                    }
                    if (uVar17 <= uVar7) {
                      iVar6 = _strnicmp(pcVar19,&DAT_180086bd8,(ulonglong)uVar17);
                      if (iVar6 == 0) {
                        if ((bVar20) && (uVar17 != uVar7)) {
                          uVar8 = 0xff;
                          if ((byte)(((&DAT_180086bd8)[uVar17] | 0x20) + 0x9f) < 0x1a) {
                            uVar8 = 0xdf;
                          }
                          if ((uVar8 & (int)(char)(pcVar19[uVar17] ^ (&DAT_180086bd8)[uVar17])) != 0
                             ) goto LAB_18005462c;
                        }
                        uVar17 = uVar7 - 4;
                        local_190 = CONCAT11(local_190._1_1_,(undefined1)local_150);
                        if (0 < (int)uVar17) {
                          if ((uVar7 - 3 <= local_198._4_4_) ||
                             (uVar7 = FUN_180005e30(&local_1a0,uVar7 - 3), uVar7 != 0)) {
                            local_198 = CONCAT44(local_198._4_4_,uVar17);
                            *(undefined1 *)((longlong)local_1a0 + (ulonglong)uVar17) = 0;
                            memcpy(local_1a0,pcVar19 + 4,(ulonglong)uVar17);
                            uVar18 = uVar18 + 1;
                            puVar16 = local_180;
                            goto LAB_1800543f0;
                          }
                        }
                        uVar18 = uVar18 + 1;
                        local_198 = local_198 & 0xffffffff00000000;
                        *(undefined1 *)local_1a0 = 0;
                        puVar16 = local_180;
                        goto LAB_1800543f0;
                      }
                    }
LAB_18005462c:
                    if ((1 < uVar7) && (iVar6 = _strnicmp(pcVar19,&DAT_180086bd0,2), iVar6 == 0)) {
                      uVar17 = uVar7 - 2;
                      local_190 = CONCAT11(local_190._1_1_,(undefined1)local_150);
                      if (0 < (int)uVar17) {
                        if ((uVar7 - 1 <= local_198._4_4_) ||
                           (uVar7 = FUN_180005e30(&local_1a0,uVar7 - 1), uVar7 != 0)) {
                          local_198 = CONCAT44(local_198._4_4_,uVar17);
                          *(undefined1 *)((longlong)local_1a0 + (ulonglong)uVar17) = 0;
                          memcpy(local_1a0,pcVar19 + 2,(ulonglong)uVar17);
                          uVar18 = uVar18 + 1;
                          local_1b8 = '\x01';
                          puVar16 = local_180;
                          goto LAB_1800543f0;
                        }
                      }
                      local_198 = local_198 & 0xffffffff00000000;
                      local_1b8 = '\x01';
                      *(undefined1 *)local_1a0 = 0;
                    }
                    uVar18 = uVar18 + 1;
                    puVar16 = local_180;
                    goto LAB_1800543f0;
                  }
                  uVar17 = uVar7 - 3;
                  local_130 = CONCAT11(local_130._1_1_,(undefined1)local_150);
                  if (0 < (int)uVar17) {
                    local_188 = uVar17;
                    if ((uVar7 - 2 <= local_138._4_4_) ||
                       (uVar7 = FUN_180005e30(&local_140,uVar7 - 2), uVar7 != 0)) {
                      local_138 = CONCAT44(local_138._4_4_,uVar17);
                      local_140[uVar17] = '\0';
                      memcpy(local_140,pcVar19 + 3,(ulonglong)uVar17);
                      uVar18 = uVar18 + 1;
                      goto LAB_1800543f0;
                    }
                  }
                  local_188 = 0;
                  uVar18 = uVar18 + 1;
                  local_138 = local_138 & 0xffffffff00000000;
                  *local_140 = '\0';
                  goto LAB_1800543f0;
                }
                uVar17 = uVar7 - 4;
                local_168 = CONCAT11(local_168._1_1_,(undefined1)local_150);
                if ((int)uVar17 < 1) {
LAB_1800544c4:
                  uVar18 = uVar18 + 1;
                  local_170 = local_170 & 0xffffffff00000000;
                  *(undefined1 *)local_178 = 0;
                }
                else {
                  if ((local_170._4_4_ < uVar7 - 3) &&
                     (uVar7 = FUN_180005e30(&local_178,uVar7 - 3), uVar7 == 0)) goto LAB_1800544c4;
                  local_170 = CONCAT44(local_170._4_4_,uVar17);
                  *(undefined1 *)((ulonglong)uVar17 + (longlong)local_178) = 0;
                  memcpy(local_178,pcVar19 + 4,(ulonglong)uVar17);
                  uVar18 = uVar18 + 1;
                }
                goto LAB_1800543f0;
              }
LAB_1800546b5:
              uVar13 = (ulonglong)local_188;
              local_158 = local_158 & 0xffffffff00000000;
              *pcVar19 = '\0';
              _Memory = local_140;
            }
          }
          uVar18 = (uint)uVar13;
          uVar10 = FUN_18000acc0(param_2,&local_1a8,(longlong *)&local_160,(uint *)&local_1b0);
          uVar7 = local_124;
          uVar9 = local_f8;
          uVar1 = local_148;
          pcVar19 = local_160;
          uVar17 = local_144;
          cVar3 = (char)uVar10;
        }
        if (((int)local_170 != 0) && (uVar17 != 0)) {
          bVar4 = param_5;
          if (uVar18 == 0) {
            uVar13 = FUN_18000c870((longlong *)&local_178,(char *)&DAT_180086be0);
            if ((uVar13 >> 0x1f & 1) != 0) {
              uVar13 = FUN_18000c870((longlong *)&local_178,&DAT_180086bd4);
              goto LAB_18005475b;
            }
LAB_180054890:
            local_1b8 = '\0';
          }
          else {
            uVar13 = FUN_18000c870((longlong *)&local_178,_Memory);
LAB_18005475b:
            if ((uVar13 >> 0x1f & 1) == 0) goto LAB_180054890;
            if ((int)local_198 == 0) {
              local_1b8 = '\x01';
LAB_18005476a:
              bVar4 = 1;
            }
            else {
              if (local_1b8 != '\0') {
                if ((local_120 == 0) ||
                   (uVar10 = FUN_180059990((longlong *)&local_1a0,(short)local_120),
                   (char)uVar10 == '\0')) goto LAB_18005476a;
                local_1b8 = '\0';
                local_1b4 = '\x01';
              }
              if (uVar18 == 0) {
                uVar18 = local_1a4 | 2;
                local_1a4 = uVar18;
                pWVar15 = malloc(0x19);
                if (pWVar15 == (LPCWSTR)0x0) {
                  local_f0 = &DAT_1800847c4;
                  pWVar15 = local_f0;
                }
                else {
                  *(undefined1 *)((longlong)pWVar15 + 9) = 0;
                  *(undefined8 *)pWVar15 = DAT_180086be0;
                  *(undefined1 *)(pWVar15 + 4) = DAT_180086be8;
                  local_f0 = pWVar15;
                }
              }
              else {
                local_1a4 = local_1a4 | 1;
                if (((int)uVar18 < 1) ||
                   (local_118 = malloc((ulonglong)(uVar18 + 0x10)), local_118 == (LPCWSTR)0x0)) {
                  pWVar15 = &DAT_1800847c4;
                  local_118 = &DAT_1800847c4;
                  uVar18 = local_1a4;
                }
                else {
                  *(undefined1 *)((longlong)local_118 + (ulonglong)uVar18) = 0;
                  memcpy(local_118,_Memory,(ulonglong)uVar18);
                  pWVar15 = local_118;
                  uVar18 = local_1a4;
                }
              }
              FUN_18000cff0((longlong *)&local_178,pWVar15,(longlong *)&local_1a0);
              if (((uVar18 & 2) != 0) &&
                 (uVar18 = uVar18 & 0xfffffffd, local_1a4 = uVar18, local_f0 != &DAT_1800847c4)) {
                free(local_f0);
              }
              if (((uVar18 & 1) != 0) &&
                 (local_1a4 = uVar18 & 0xfffffffe, local_118 != &DAT_1800847c4)) {
                free(local_118);
              }
            }
          }
          plVar11 = FUN_180054a10(param_1,&local_178,param_3,param_4,uVar17,uVar7,local_1b5,0,bVar4,
                                  local_1b8,local_1b4,0,uVar9,uVar1);
          if ((plVar11 != (longlong *)0x0) && (local_1b8 == '\0')) {
            local_1b7 = local_1b7 + 1;
          }
        }
        while( true ) {
          uVar9 = (ulonglong)local_1a8;
          if (local_1a8 < (uint)param_2[1]) {
            bVar4 = *(byte *)(uVar9 + *param_2);
          }
          else {
            bVar4 = 0;
          }
          if (((&DAT_18006a4d0)[(ulonglong)bVar4 * 4] & 1) == 0) break;
          local_1a8 = local_1a8 + 1;
        }
      } while (bVar4 != 0x7d);
      do {
        uVar18 = local_1a8;
        local_1a8 = uVar18 + 1;
        uVar9 = (ulonglong)local_1a8;
        if (local_1a8 < (uint)param_2[1]) {
          bVar4 = *(byte *)(uVar9 + *param_2);
        }
        else {
          bVar4 = 0;
        }
      } while (((&DAT_18006a4d0)[(ulonglong)bVar4 * 4] & 1) != 0);
    } while (bVar4 != 0x2c);
    uVar9 = (ulonglong)(uVar18 + 2);
  } while( true );
}


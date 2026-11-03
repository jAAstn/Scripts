// rea decompile_all
// name: FUN_18004f4a0
// address: 0x18004f4a0
// body: available
// range: 0x18004f4a0-0x18005316e inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


/* WARNING: Type propagation algorithm not settling */
/* WARNING: Globals starting with '_' overlap smaller symbols at the same address */

ulonglong FUN_18004f4a0(longlong *param_1,byte *param_2,longlong param_3,byte param_4,int param_5,
                       longlong *param_6,byte param_7,byte param_8)

{
  int *piVar1;
  void *pvVar2;
  LPCWSTR _Memory;
  undefined2 **ppuVar3;
  undefined1 uVar4;
  byte bVar5;
  byte bVar6;
  char cVar7;
  bool bVar8;
  bool bVar9;
  ushort uVar10;
  uint uVar11;
  int iVar12;
  uint uVar13;
  int iVar14;
  uint uVar15;
  undefined8 *puVar16;
  LPCWSTR pWVar17;
  longlong lVar18;
  undefined2 **ppuVar19;
  byte *pbVar20;
  ulonglong *puVar21;
  longlong *plVar22;
  undefined2 *puVar23;
  undefined8 uVar24;
  longlong *extraout_RAX;
  size_t sVar25;
  longlong extraout_RAX_00;
  longlong extraout_RAX_01;
  longlong extraout_RAX_02;
  longlong extraout_RAX_03;
  longlong extraout_RAX_04;
  longlong extraout_RAX_05;
  longlong extraout_RAX_06;
  longlong extraout_RAX_07;
  longlong extraout_RAX_08;
  longlong extraout_RAX_09;
  longlong extraout_RAX_10;
  longlong extraout_RAX_11;
  longlong extraout_RAX_12;
  longlong extraout_RAX_13;
  longlong extraout_RAX_14;
  longlong extraout_RAX_15;
  longlong extraout_RAX_16;
  longlong extraout_RAX_17;
  longlong extraout_RAX_18;
  char cVar26;
  longlong lVar27;
  char *pcVar28;
  void *pvVar29;
  uint uVar30;
  undefined4 uVar31;
  undefined *puVar32;
  ulonglong uVar33;
  uint uVar34;
  LPCWSTR pWVar35;
  undefined *puVar36;
  longlong *plVar37;
  ulonglong uVar38;
  byte *pbVar39;
  char *pcVar40;
  undefined2 *puVar41;
  ulonglong uVar42;
  undefined2 *_Memory_00;
  longlong *plVar43;
  undefined4 uVar44;
  undefined4 uVar45;
  undefined8 local_res8;
  byte *local_res10;
  longlong local_res18;
  byte local_res20;
  undefined8 in_stack_fffffffffffffca8;
  byte local_308;
  LPCWSTR local_2f8;
  undefined8 uStack_2f0;
  ushort local_2e8;
  _SYSTEMTIME local_2d8;
  ushort local_2c8;
  uint local_2b8;
  byte local_2b4;
  LPCWSTR local_2b0;
  uint local_2a8;
  int iStack_2a4;
  byte bStack_2a0;
  undefined1 uStack_29f;
  LPCWSTR local_298;
  undefined8 local_290;
  ushort local_288;
  undefined2 *local_280;
  LPCWSTR local_278;
  uint local_270;
  byte local_268;
  undefined8 local_260;
  undefined8 local_258;
  LPCWSTR local_250;
  undefined8 uStack_248;
  undefined2 local_240;
  ulonglong local_238;
  uint local_230;
  int iStack_22c;
  undefined2 *local_228;
  int iStack_220;
  uint uStack_21c;
  byte local_218;
  undefined1 local_217;
  int local_210;
  undefined8 local_208;
  undefined8 local_200;
  undefined1 local_1f8;
  undefined1 local_1f7;
  uint local_1e8;
  undefined4 local_1e4;
  undefined1 local_1e0;
  undefined4 local_1dc;
  undefined *local_1d8;
  undefined8 local_1d0;
  undefined8 local_1c8;
  undefined8 local_1c0;
  undefined8 local_1b8;
  undefined4 local_1b0;
  LPCWSTR local_1a8;
  undefined8 local_1a0;
  undefined2 local_198;
  void *local_190;
  undefined8 local_188;
  undefined8 local_180;
  undefined1 local_178;
  undefined4 local_174;
  undefined4 local_170;
  undefined4 local_16c;
  undefined4 local_168;
  undefined1 *local_160;
  undefined4 local_158;
  undefined1 local_150 [8];
  undefined8 local_148;
  undefined1 local_140;
  undefined8 local_138;
  undefined1 local_130;
  undefined8 local_128;
  undefined1 local_120;
  undefined8 local_118;
  undefined1 local_110;
  undefined8 local_108;
  undefined1 local_100;
  undefined8 local_f8;
  undefined1 local_f0;
  undefined8 local_e8;
  undefined1 local_e0;
  undefined8 local_d8;
  undefined1 local_d0;
  undefined8 local_c8;
  undefined1 local_c0;
  undefined8 local_b8;
  undefined2 *local_a8;
  undefined2 *local_a0;
  uint local_98;
  char local_90;
  undefined *local_88 [5];
  undefined *local_60;
  
  bVar8 = false;
  uVar34 = 0;
  local_238 = local_238 & 0xffffffff00000000;
  local_308 = 0;
  local_res8 = param_1;
  local_res10 = param_2;
  local_res18 = param_3;
  local_res20 = param_4;
  if (((int)param_6[1] == 0) && ('\0' < *(char *)((longlong)param_1 + 0x24))) {
    uVar13 = *(uint *)(param_1 + 0xd);
    pvVar29 = (void *)param_1[0xc];
    *(char *)(param_6 + 2) = (char)param_1[0xe];
    if (((int)uVar13 < 1) ||
       ((*(uint *)((longlong)param_6 + 0xc) < uVar13 + 1 &&
        (uVar11 = FUN_180005e30(param_6,uVar13 + 1), uVar11 == 0)))) {
      *(undefined4 *)(param_6 + 1) = 0;
      *(undefined1 *)*param_6 = 0;
    }
    else {
      pvVar2 = (void *)*param_6;
      *(uint *)(param_6 + 1) = uVar13;
      *(undefined1 *)((ulonglong)uVar13 + (longlong)pvVar2) = 0;
      memcpy(pvVar2,pvVar29,(ulonglong)uVar13);
    }
  }
  if (param_5 == 0) {
    lVar18 = *(longlong *)(param_1[2] + 0x20);
    piVar1 = (int *)(lVar18 + 0x20);
    *piVar1 = *piVar1 + 1;
    param_5 = *(int *)(lVar18 + 0x20);
  }
  if ((int)param_1[0xf] == 0) {
    uVar4 = *(undefined1 *)(param_1[2] + 0x33);
    uVar24 = CONCAT71((int7)((ulonglong)in_stack_fffffffffffffca8 >> 8),uVar4);
    puVar16 = FUN_18001f660(&local_278,&DAT_180086bcc,param_2,param_3,uVar4,0,0x7fffffff);
    local_2b8 = 0;
    if ((*(uint *)(puVar16 + 1) == 0) ||
       (iVar12 = FUN_18000f650((byte *)*puVar16,(int *)&local_2b8,*(uint *)(puVar16 + 1),10),
       uVar13 = local_2b8, iVar12 == 0)) {
      uVar13 = 0;
    }
    *(uint *)(param_1 + 0xf) = uVar13;
    if (local_278 != &DAT_1800847c4) {
      free(local_278);
    }
    if ((int)param_1[0xf] == 0) {
      uVar4 = *(undefined1 *)(param_1[2] + 0x33);
      uVar38 = CONCAT71((int7)((ulonglong)uVar24 >> 8),uVar4);
      FUN_18001f660(&local_2f8,&DAT_180086dd0,param_2,param_3,uVar4,0,0x7fffffff);
      if ((uint)uStack_2f0 == 0) {
        uVar4 = *(undefined1 *)(param_1[2] + 0x33);
        uVar38 = CONCAT71((int7)(uVar38 >> 8),uVar4);
        puVar16 = FUN_18001f660(&local_278,(byte *)"jsUrl",param_2,param_3,uVar4,0,0x7fffffff);
        if (local_2f8 != &DAT_1800847c4) {
          free(local_2f8);
        }
        pbVar20 = local_res10;
        bVar5 = *(byte *)(puVar16 + 2);
        local_2e8 = CONCAT11(local_2e8._1_1_,bVar5);
        if (*(int *)((longlong)puVar16 + 0xc) == 0) {
          local_2f8 = &DAT_1800847c4;
          uStack_2f0 = 0;
LAB_18004f6cc:
          pWVar35 = local_2f8;
          uVar38 = uVar38 & 0xffffffffffffff00;
          puVar21 = (ulonglong *)
                    FUN_18000a620((int *)&local_250,"assets",(char *)local_res10,param_3,0);
          bVar8 = true;
          uVar42 = *puVar21;
          if ((int)(uVar42 >> 0x20) < 1) goto LAB_18004f7a3;
          uVar34 = 0;
          uVar38 = CONCAT71((int7)(uVar38 >> 8),*(undefined1 *)(local_res8[2] + 0x33));
          FUN_18001f660(&local_2b0,&DAT_1800768f0,pbVar20 + (uVar42 & 0xffffffff),uVar42 >> 0x20,
                        *(undefined1 *)(local_res8[2] + 0x33),0,0x7fffffff);
          if (pWVar35 != &DAT_1800847c4) {
            free(pWVar35);
          }
          pWVar35 = local_2b0;
          bVar8 = true;
          bVar9 = true;
          local_2e8 = CONCAT11(local_2e8._1_1_,bStack_2a0);
          bVar5 = bStack_2a0;
          if (iStack_2a4 == 0) {
            pWVar35 = &DAT_1800847c4;
            local_2f8 = &DAT_1800847c4;
            uStack_2f0 = 0;
          }
          else {
            local_2f8 = local_2b0;
            uStack_2f0 = CONCAT44(iStack_2a4,local_2a8);
            local_2b0 = &DAT_1800847c4;
            uVar34 = local_2a8;
          }
        }
        else {
          uVar34 = *(uint *)(puVar16 + 1);
          pWVar35 = (LPCWSTR)*puVar16;
          puVar16[1] = 0;
          bVar8 = true;
          bVar9 = false;
          uStack_2f0 = CONCAT44(*(int *)((longlong)puVar16 + 0xc),uVar34);
          *puVar16 = &DAT_1800847c4;
          local_2f8 = pWVar35;
          if (uVar34 == 0) goto LAB_18004f6cc;
        }
      }
      else {
        pWVar35 = local_2f8;
        bVar5 = (byte)local_2e8;
        uVar34 = (uint)uStack_2f0;
LAB_18004f7a3:
        bVar9 = false;
      }
      if ((bVar9) && (local_2b0 != &DAT_1800847c4)) {
        free(local_2b0);
      }
      if ((bVar8) && (local_278 != &DAT_1800847c4)) {
        free(local_278);
      }
      param_1 = local_res8;
      if ((uVar34 != 0) &&
         (iVar12 = FUN_180006bd0((longlong *)&local_2f8,(byte *)"/player",0,0xffffffff,uVar38,'\0'),
         param_1 = local_res8, -1 < iVar12)) {
        uVar13 = iVar12 + 7;
        if ((*(char *)((ulonglong)uVar13 + (longlong)pWVar35) == '/') ||
           ((param_3 = local_res18, *(char *)((ulonglong)uVar13 + (longlong)pWVar35) == '_' &&
            (uVar13 = FUN_180006aa0((longlong *)&local_2f8,0x2d,iVar12 + 8,0xffffffff,'\0'),
            param_1 = local_res8, param_3 = local_res18, -1 < (int)uVar13)))) {
          uVar13 = uVar13 + 1;
          iVar12 = FUN_180006aa0((longlong *)&local_2f8,0x2f,uVar13,0xffffffff,'\0');
          param_1 = local_res8;
          param_3 = local_res18;
          if (-1 < iVar12) {
            uVar34 = uVar34 - uVar13;
            if (((int)uVar34 < 0) || (uVar11 = iVar12 - uVar13, uVar34 <= iVar12 - uVar13)) {
              uVar11 = uVar34;
            }
            local_288 = (ushort)bVar5;
            if ((int)uVar11 < 1) {
LAB_18004f8e5:
              pWVar17 = &DAT_1800847c4;
              local_290 = 0;
              local_298 = &DAT_1800847c4;
            }
            else {
              local_290._4_4_ = uVar11 + 0x10;
              pWVar17 = malloc((ulonglong)(uVar11 + 0x10));
              if (pWVar17 == (LPCWSTR)0x0) goto LAB_18004f8e5;
              local_290 = CONCAT44(local_290._4_4_,uVar11);
              *(char *)((longlong)pWVar17 + (ulonglong)uVar11) = '\0';
              local_298 = pWVar17;
              memcpy(pWVar17,(char *)((longlong)(int)uVar13 + (longlong)pWVar35),(ulonglong)uVar11);
            }
            uVar10 = FUN_180059910(&local_298);
            param_1 = local_res8;
            *(uint *)(local_res8 + 0xf) = (uint)uVar10;
            param_3 = local_res18;
            if (pWVar17 != &DAT_1800847c4) {
              free(pWVar17);
              param_3 = local_res18;
            }
          }
        }
      }
      if ((((int)param_1[0xf] == 0) &&
          (lVar18 = *(longlong *)
                     ((longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 8) + 0xe8 + param_1[2]),
          lVar18 != 0)) &&
         (lVar18 = FUN_1800015f8(*(longlong **)(lVar18 + 0x60),0,0x180083100,0x180083268,0),
         lVar18 != 0)) {
        *(undefined4 *)(param_1 + 0xf) = *(undefined4 *)(lVar18 + 0x78);
      }
      param_2 = local_res10;
      if (pWVar35 != &DAT_1800847c4) {
        free(pWVar35);
        param_2 = local_res10;
      }
    }
  }
  bVar8 = false;
  if ((int)param_1[0x11] == 0) {
    FUN_18002f4c0(&local_2b0,
                  (longlong *)
                  (param_1[2] + (longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 0xc) + 0x148),
                  &DAT_180086c88,0xf);
    if ((undefined2 *)param_1[0x10] != &DAT_1800847c4) {
      free((undefined2 *)param_1[0x10]);
    }
    *(byte *)(param_1 + 0x12) = bStack_2a0;
    *(int *)((longlong)param_1 + 0x8c) = iStack_2a4;
    if (iStack_2a4 == 0) {
      param_1[0x10] = (longlong)&DAT_1800847c4;
      param_1[0x11] = 0;
      if (local_2b0 != &DAT_1800847c4) {
        free(local_2b0);
      }
    }
    else {
      param_1[0x10] = (longlong)local_2b0;
      *(uint *)(param_1 + 0x11) = local_2a8;
    }
  }
  if ((int)param_1[0x1a] == 0) {
    FUN_18002f4c0(&local_2b0,
                  (longlong *)
                  (param_1[2] + (longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 0xc) + 0x148),
                  &DAT_180086cb0,0x15);
    if ((undefined2 *)param_1[0x19] != &DAT_1800847c4) {
      free((undefined2 *)param_1[0x19]);
    }
    *(byte *)(param_1 + 0x1b) = bStack_2a0;
    *(int *)((longlong)param_1 + 0xd4) = iStack_2a4;
    if (iStack_2a4 == 0) {
      param_1[0x19] = (longlong)&DAT_1800847c4;
      param_1[0x1a] = 0;
      pWVar35 = local_2b0;
LAB_18004fb08:
      bVar8 = true;
      FUN_18002f4c0(&local_2b0,
                    (longlong *)
                    (param_1[2] + (longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 0xc) + 0x148
                    ),&DAT_180086c98,0x11);
      if ((undefined2 *)param_1[0x19] != &DAT_1800847c4) {
        free((undefined2 *)param_1[0x19]);
      }
      *(byte *)(param_1 + 0x1b) = bStack_2a0;
      *(int *)((longlong)param_1 + 0xd4) = iStack_2a4;
      if (iStack_2a4 == 0) {
        param_1[0x19] = (longlong)&DAT_1800847c4;
        param_1[0x1a] = 0;
        pWVar17 = local_2b0;
      }
      else {
        param_1[0x19] = (longlong)local_2b0;
        *(uint *)(param_1 + 0x1a) = local_2a8;
        pWVar17 = &DAT_1800847c4;
      }
    }
    else {
      pWVar35 = &DAT_1800847c4;
      param_1[0x19] = (longlong)local_2b0;
      *(uint *)(param_1 + 0x1a) = local_2a8;
      pWVar17 = local_2b0;
      if (local_2a8 == 0) goto LAB_18004fb08;
    }
    if ((bVar8) && (pWVar17 != &DAT_1800847c4)) {
      free(pWVar17);
    }
    if (pWVar35 != &DAT_1800847c4) {
      free(pWVar35);
    }
  }
  if ((int)param_1[0x17] == 0) {
    FUN_18000a620((int *)&local_260,&DAT_180086ee0,(char *)param_2,param_3,0);
    ppuVar19 = local_260;
    if (0 < local_260._4_4_) {
      FUN_18001f660(&local_278,&DAT_180086c30,param_2 + ((ulonglong)local_260 & 0xffffffff),
                    (ulonglong)local_260 >> 0x20,*(undefined1 *)(param_1[2] + 0x33),0,0x7fffffff);
      pWVar35 = local_278;
      if (local_270 != 0) {
        if (local_270 == 4) {
          iVar12 = strncmp((char *)local_278,"true",4);
          uVar4 = 0;
          if (iVar12 != 0) goto LAB_18004fc68;
        }
        else {
LAB_18004fc68:
          uVar4 = 1;
        }
        *(undefined1 *)((longlong)param_1 + 0x7c) = uVar4;
      }
      if (*(char *)((longlong)param_1 + 0x7c) != '\0') {
        FUN_18001f660(&local_2b0,&DAT_180086c50,param_2 + ((ulonglong)ppuVar19 & 0xffffffff),
                      (ulonglong)ppuVar19 >> 0x20,*(undefined1 *)(param_1[2] + 0x33),0,0x7fffffff);
        if ((undefined2 *)param_1[0x1c] != &DAT_1800847c4) {
          free((undefined2 *)param_1[0x1c]);
        }
        uVar34 = local_2a8;
        *(byte *)(param_1 + 0x1e) = bStack_2a0;
        *(int *)((longlong)param_1 + 0xec) = iStack_2a4;
        if (iStack_2a4 == 0) {
          param_1[0x1d] = 0;
          param_1[0x1c] = (longlong)&DAT_1800847c4;
          *(char *)(param_1 + 0x18) = (char)param_1[0x1e];
          pWVar17 = local_2b0;
LAB_18004fd80:
          *(undefined4 *)(param_1 + 0x17) = 0;
          *(undefined1 *)param_1[0x16] = 0;
        }
        else {
          uVar38 = (ulonglong)local_2a8;
          pWVar17 = &DAT_1800847c4;
          param_1[0x1c] = (longlong)local_2b0;
          *(uint *)(param_1 + 0x1d) = local_2a8;
          pvVar29 = (void *)param_1[0x1c];
          *(char *)(param_1 + 0x18) = (char)local_res8[0x1e];
          if (((int)local_2a8 < 1) ||
             ((*(uint *)((longlong)param_1 + 0xbc) < local_2a8 + 1 &&
              (uVar13 = FUN_180005e30(param_1 + 0x16,local_2a8 + 1), uVar13 == 0))))
          goto LAB_18004fd80;
          pvVar2 = (void *)param_1[0x16];
          *(uint *)(param_1 + 0x17) = uVar34;
          *(undefined1 *)(uVar38 + (longlong)pvVar2) = 0;
          memcpy(pvVar2,pvVar29,uVar38);
        }
        param_1 = local_res8;
        if (pWVar17 != &DAT_1800847c4) {
          free(pWVar17);
          param_1 = local_res8;
        }
      }
      if (pWVar35 != &DAT_1800847c4) {
        free(pWVar35);
      }
    }
    if ((((int)param_1[0x17] == 0) &&
        (lVar18 = *(longlong *)
                   ((longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 8) + 0xe8 + param_1[2]),
        lVar18 != 0)) &&
       (lVar18 = FUN_1800015f8(*(longlong **)(lVar18 + 0x60),0,0x180083100,0x180083268,0),
       lVar18 != 0)) {
      uVar34 = *(uint *)(lVar18 + 0xb8);
      plVar22 = param_1 + 0x16;
      pvVar29 = *(void **)(lVar18 + 0xb0);
      *(undefined1 *)(param_1 + 0x18) = *(undefined1 *)(lVar18 + 0xc0);
      if (((int)uVar34 < 1) ||
         ((*(uint *)((longlong)param_1 + 0xbc) < uVar34 + 1 &&
          (uVar13 = FUN_180005e30(plVar22,uVar34 + 1), uVar13 == 0)))) {
        *(undefined4 *)(param_1 + 0x17) = 0;
        *(undefined1 *)*plVar22 = 0;
      }
      else {
        pvVar2 = (void *)*plVar22;
        *(uint *)(param_1 + 0x17) = uVar34;
        *(undefined1 *)((ulonglong)uVar34 + (longlong)pvVar2) = 0;
        memcpy(pvVar2,pvVar29,(ulonglong)uVar34);
      }
      plVar37 = param_1 + 0x1c;
      if ((int)param_1[0x1d] == 0) {
        uVar34 = *(uint *)(param_1 + 0x17);
        pvVar29 = (void *)*plVar22;
        *(char *)(param_1 + 0x1e) = (char)param_1[0x18];
        if (((int)uVar34 < 1) ||
           ((*(uint *)((longlong)param_1 + 0xec) < uVar34 + 1 &&
            (uVar13 = FUN_180005e30(plVar37,uVar34 + 1), uVar13 == 0)))) {
          *(undefined4 *)(param_1 + 0x1d) = 0;
          *(undefined1 *)*plVar37 = 0;
        }
        else {
          pvVar2 = (void *)*plVar37;
          *(uint *)(param_1 + 0x1d) = uVar34;
          *(undefined1 *)((ulonglong)uVar34 + (longlong)pvVar2) = 0;
          memcpy(pvVar2,pvVar29,(ulonglong)uVar34);
        }
      }
    }
  }
  if ((int)param_1[0x1d] == 0) {
    if ((((*(char *)((longlong)param_1 + 0x7c) == '\0') &&
         (lVar18 = (longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 0xc) + param_1[2],
         *(longlong *)(lVar18 + 0x168) != 0)) && (*(int *)(lVar18 + 0xc0) == 0x10)) &&
       (iVar12 = _strnicmp(*(char **)(lVar18 + 0xb8),"application/json",0x10), iVar12 == 0)) {
      lVar18 = param_1[2];
      lVar27 = (longlong)*(int *)(*(longlong *)(lVar18 + 0x18) + 0xc);
      pcVar28 = *(char **)(lVar27 + 0x160 + lVar18);
      pcVar40 = &DAT_1800847b0;
      if (pcVar28 != (char *)0x0) {
        pcVar40 = pcVar28;
      }
      FUN_18000a620((int *)&local_260,"client",pcVar40,*(longlong *)(lVar27 + 0x168 + lVar18),0);
      if (0 < local_260._4_4_) {
        lVar18 = param_1[2];
        puVar32 = *(undefined **)
                   ((longlong)*(int *)(*(longlong *)(lVar18 + 0x18) + 0xc) + 0x160 + lVar18);
        puVar36 = &DAT_1800847b0;
        if (puVar32 != (undefined *)0x0) {
          puVar36 = puVar32;
        }
        FUN_18001f660(&local_2b0,&DAT_180086c40,puVar36 + ((ulonglong)local_260 & 0xffffffff),
                      (ulonglong)local_260 >> 0x20,*(undefined1 *)(lVar18 + 0x33),0,0x7fffffff);
        if ((undefined2 *)param_1[0x1c] != &DAT_1800847c4) {
          free((undefined2 *)param_1[0x1c]);
        }
        *(byte *)(param_1 + 0x1e) = bStack_2a0;
        *(int *)((longlong)param_1 + 0xec) = iStack_2a4;
        if (iStack_2a4 == 0) {
          param_1[0x1c] = (longlong)&DAT_1800847c4;
          param_1[0x1d] = 0;
          if (local_2b0 != &DAT_1800847c4) {
            free(local_2b0);
          }
        }
        else {
          param_1[0x1c] = (longlong)local_2b0;
          *(uint *)(param_1 + 0x1d) = local_2a8;
        }
      }
    }
    if ((int)param_1[0x1d] == 0) {
      lVar18 = *(longlong *)
                ((longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 8) + 0xe8 + param_1[2]);
      if ((lVar18 != 0) &&
         (lVar18 = FUN_1800015f8(*(longlong **)(lVar18 + 0x60),0,0x180083100,0x180083268,0),
         lVar18 != 0)) {
        uVar34 = *(uint *)(lVar18 + 0xe8);
        plVar22 = param_1 + 0x1c;
        pvVar29 = *(void **)(lVar18 + 0xe0);
        *(undefined1 *)(param_1 + 0x1e) = *(undefined1 *)(lVar18 + 0xf0);
        if (((int)uVar34 < 1) ||
           ((*(uint *)((longlong)param_1 + 0xec) < uVar34 + 1 &&
            (uVar13 = FUN_180005e30(plVar22,uVar34 + 1), uVar13 == 0)))) {
          *(undefined4 *)(param_1 + 0x1d) = 0;
          *(undefined1 *)*plVar22 = 0;
        }
        else {
          pvVar2 = (void *)*plVar22;
          *(uint *)(param_1 + 0x1d) = uVar34;
          *(undefined1 *)((ulonglong)uVar34 + (longlong)pvVar2) = 0;
          memcpy(pvVar2,pvVar29,(ulonglong)uVar34);
        }
      }
      if ((int)param_1[0x1d] == 0) {
        FUN_18002f4c0(&local_278,
                      (longlong *)
                      (param_1[2] +
                      (longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 0xc) + 0x148),
                      &DAT_180086cc8,0x1d);
        pWVar35 = local_278;
        if (local_270 != 0) {
          if (local_270 == 5) {
            iVar12 = strncmp((char *)local_278,"false",5);
            uVar4 = 0;
            if (iVar12 != 0) goto LAB_18005015b;
          }
          else {
LAB_18005015b:
            uVar4 = 1;
          }
          *(undefined1 *)((longlong)param_1 + 0x7c) = uVar4;
        }
        if (*(char *)((longlong)param_1 + 0x7c) == '\0') {
          uVar34 = *(uint *)(param_1 + 0x1a);
          plVar22 = param_1 + 0x1c;
          pvVar29 = (void *)param_1[0x19];
          *(char *)(param_1 + 0x1e) = (char)param_1[0x1b];
          if (((int)uVar34 < 1) ||
             ((*(uint *)((longlong)param_1 + 0xec) < uVar34 + 1 &&
              (uVar13 = FUN_180005e30(plVar22,uVar34 + 1), uVar13 == 0)))) {
            *(undefined4 *)(param_1 + 0x1d) = 0;
            *(undefined1 *)*plVar22 = 0;
          }
          else {
            pvVar2 = (void *)*plVar22;
            *(uint *)(param_1 + 0x1d) = uVar34;
            *(undefined1 *)((ulonglong)uVar34 + (longlong)pvVar2) = 0;
            memcpy(pvVar2,pvVar29,(ulonglong)uVar34);
          }
        }
        if (pWVar35 != &DAT_1800847c4) {
          free(pWVar35);
        }
      }
    }
  }
  lVar18 = local_res18;
  pbVar20 = local_res10;
  FUN_18000a620((int *)&local_260,"videoDetails",(char *)local_res10,local_res18,0);
  ppuVar19 = local_260;
  if (0 < local_260._4_4_) {
    if ((int)param_6[1] == 0) {
      FUN_18001f660(&local_2b0,(byte *)"videoId",pbVar20 + ((ulonglong)local_260 & 0xffffffff),
                    (ulonglong)local_260 >> 0x20,*(undefined1 *)(param_1[2] + 0x33),0,0x7fffffff);
      if ((undefined2 *)*param_6 != &DAT_1800847c4) {
        free((undefined2 *)*param_6);
      }
      *(byte *)(param_6 + 2) = bStack_2a0;
      *(int *)((longlong)param_6 + 0xc) = iStack_2a4;
      if (iStack_2a4 == 0) {
        param_6[1] = 0;
        *param_6 = (longlong)&DAT_1800847c4;
        if (local_2b0 != &DAT_1800847c4) {
          free(local_2b0);
        }
      }
      else {
        *param_6 = (longlong)local_2b0;
        *(uint *)(param_6 + 1) = local_2a8;
      }
      lVar18 = param_1[2];
      FUN_18000c540((uint *)&local_260,
                    (longlong *)
                    (lVar18 + (longlong)*(int *)(*(longlong *)(lVar18 + 0x18) + 8) + 0x80),'\0');
      lVar18 = local_res18;
      if (((int)param_6[1] != 0) && (0 < local_260._4_4_)) {
        lVar18 = param_1[2];
        lVar27 = (longlong)*(int *)(*(longlong *)(lVar18 + 0x18) + 8);
        uVar34 = *(uint *)(lVar27 + 0x88 + lVar18);
        if (((int)uVar34 < 0) ||
           (uVar13 = (uint)local_260 + local_260._4_4_, uVar34 <= (uint)local_260 + local_260._4_4_)
           ) {
          uVar13 = uVar34;
        }
        pvVar29 = *(void **)(lVar27 + 0x80 + lVar18);
        local_2e8 = (ushort)*(byte *)(lVar27 + 0x90 + lVar18);
        if ((int)uVar13 < 1) {
LAB_180050398:
          pWVar35 = &DAT_1800847c4;
          local_2f8 = &DAT_1800847c4;
          uVar34 = 0;
          uVar13 = 0;
          uStack_2f0 = 0;
        }
        else {
          uVar34 = uVar13 + 0x10;
          uStack_2f0._4_4_ = uVar34;
          pWVar35 = malloc((ulonglong)uVar34);
          if (pWVar35 == (LPCWSTR)0x0) goto LAB_180050398;
          uStack_2f0 = CONCAT44(uStack_2f0._4_4_,uVar13);
          *(char *)((ulonglong)uVar13 + (longlong)pWVar35) = '\0';
          local_2f8 = pWVar35;
          memcpy(pWVar35,pvVar29,(ulonglong)uVar13);
        }
        if (uVar34 < uVar13 + 10) {
          uVar11 = FUN_180005e30(&local_2f8,uVar13 + 10);
          pWVar35 = local_2f8;
          uVar13 = (uint)uStack_2f0;
          uVar34 = uStack_2f0._4_4_;
          if (uVar11 != 0) goto LAB_1800503d1;
        }
        else {
LAB_1800503d1:
          uVar38 = (ulonglong)uVar13;
          uVar13 = uVar13 + 9;
          uStack_2f0 = CONCAT44(uStack_2f0._4_4_,uVar13);
          *(char *)(uVar38 + 9 + (longlong)pWVar35) = '\0';
          *(undefined8 *)(uVar38 + (longlong)pWVar35) = DAT_180086d90;
          *(char *)(uVar38 + 8 + (longlong)pWVar35) = DAT_180086d98;
        }
        uVar11 = *(uint *)(param_6 + 1);
        pvVar29 = (void *)*param_6;
        if (0 < (int)uVar11) {
          uVar15 = uVar11 * 3;
          if (((int)(char)param_6[2] << 8 | (int)(char)(byte)local_2e8) != 0x102) {
            uVar15 = uVar11;
          }
          uVar30 = uVar15 + 1 + uVar13;
          uVar15 = uVar13;
          if (uVar34 < uVar30) {
            uVar30 = FUN_180005e30(&local_2f8,uVar30);
            pWVar35 = local_2f8;
            uVar13 = (uint)uStack_2f0;
            uVar15 = (uint)uStack_2f0;
            uVar34 = uStack_2f0._4_4_;
            if (uVar30 == 0) goto LAB_18005045f;
          }
          uVar13 = uVar15 + uVar11;
          ((char *)((ulonglong)uVar15 + (longlong)pWVar35))[uVar11] = '\0';
          memcpy((char *)((ulonglong)uVar15 + (longlong)pWVar35),pvVar29,(ulonglong)uVar11);
        }
LAB_18005045f:
        local_288 = local_2e8 & 0xff;
        if (uVar34 == 0) {
          local_298 = &DAT_1800847c4;
          local_290 = 0;
          if (pWVar35 != &DAT_1800847c4) {
            free(pWVar35);
          }
        }
        else {
          local_290 = CONCAT44(uVar34,uVar13);
          local_298 = pWVar35;
        }
        param_1 = local_res8;
        FUN_1800499a0(*(longlong *)(local_res8[2] + 0x20),local_res8[2],&local_298,param_5,0x400,' '
                      ,(longlong *)0x0);
        lVar18 = local_res18;
        pbVar20 = local_res10;
        param_4 = local_res20;
        if (local_298 != &DAT_1800847c4) {
          free(local_298);
          lVar18 = local_res18;
          pbVar20 = local_res10;
          param_4 = local_res20;
        }
      }
    }
    FUN_18001f660(&local_278,(byte *)"title",pbVar20 + ((ulonglong)ppuVar19 & 0xffffffff),
                  (ulonglong)ppuVar19 >> 0x20,*(undefined1 *)(param_1[2] + 0x33),0,0x7fffffff);
    pWVar35 = local_278;
    if (((local_270 != 0) &&
        (lVar27 = (longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 8) + param_1[2],
        local_270 != 0)) &&
       ((*(byte *)(lVar27 + 0xe0) <= param_4 || (*(int *)(lVar27 + 0xd0) == 0)))) {
      *(byte *)(lVar27 + 0xe0) = param_4;
      FUN_180007870((longlong *)(lVar27 + 200),local_278,local_270,local_268,0);
    }
    if (pWVar35 != &DAT_1800847c4) {
      free(pWVar35);
    }
  }
  if ((int)param_6[1] != 0) {
    ppuVar19 = (undefined2 **)(**(code **)(*param_1 + 0x30))(param_1,&local_278,param_6);
    FUN_1800499a0(*(longlong *)(param_1[2] + 0x20),param_1[2],ppuVar19,param_5,0x400,'@',
                  (longlong *)0x0);
    if (local_278 != &DAT_1800847c4) {
      free(local_278);
    }
  }
  bVar5 = param_8;
  FUN_18000a620((int *)&local_258,&DAT_180086e40,(char *)pbVar20,lVar18,0);
  if ((int)((ulonglong)local_258 >> 0x20) < 1) {
    puVar21 = (ulonglong *)
              FUN_180009f80((int *)&local_278,&DAT_180086e20,pbVar20,lVar18,0,0x7fffffff,'\0');
    local_258 = (undefined2 *)*puVar21;
  }
  else {
    bVar5 = 1;
  }
  uVar38 = (ulonglong)local_258;
  uVar34 = DAT_180083038;
  puVar32 = PTR_DAT_180083030;
  uVar13 = (uint)((ulonglong)local_258 >> 0x20);
  if ((int)uVar13 < 1) {
    FUN_18001f660(&local_278,(byte *)"title",pbVar20,lVar18,*(undefined1 *)(param_1[2] + 0x33),0,
                  0x7fffffff);
    pWVar35 = local_278;
    if (((local_270 != 0) &&
        (lVar18 = (longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 8) + param_1[2],
        local_270 != 0)) &&
       ((*(byte *)(lVar18 + 0xe0) <= local_res20 || (*(int *)(lVar18 + 0xd0) == 0)))) {
      *(byte *)(lVar18 + 0xe0) = local_res20;
      FUN_180007870((longlong *)(lVar18 + 200),local_278,local_270,local_268,0);
    }
    lVar18 = local_res18;
    FUN_18001f660((undefined8 *)&local_2d8,&DAT_180086e60,pbVar20,local_res18,
                  *(undefined1 *)(param_1[2] + 0x33),0,0x7fffffff);
    if (local_2d8._8_4_ != 0) {
      local_308 = FUN_180053510(param_1,(longlong *)&local_2d8,param_6,param_5,param_7);
    }
    bVar5 = local_308;
    param_8 = local_308;
    FUN_18001f660(&local_a0,&DAT_180086e70,pbVar20,lVar18,*(undefined1 *)(param_1[2] + 0x33),0,
                  0x7fffffff);
    if (local_98 != 0) {
      bVar6 = FUN_180053510(param_1,(longlong *)&local_a0,param_6,param_5,param_7);
      local_308 = local_308 + bVar6;
    }
    if (local_a0 != &DAT_1800847c4) {
      free(local_a0);
    }
    if ((undefined2 *)local_2d8._0_8_ != &DAT_1800847c4) {
      free((void *)local_2d8._0_8_);
    }
    if (pWVar35 != &DAT_1800847c4) {
      free(pWVar35);
      param_8 = bVar5;
    }
  }
  else {
    if (bVar5 == 0) {
      bVar9 = false;
      bVar8 = true;
      plVar22 = FUN_18000a9c0((longlong *)&local_2b0,pbVar20 + ((ulonglong)local_258 & 0xffffffff),
                              uVar13,*(undefined1 *)(param_1[2] + 0x33));
      pWVar35 = (LPCWSTR)*plVar22;
      pWVar17 = (LPCWSTR)local_2d8._0_8_;
    }
    else {
      uVar42 = (ulonglong)DAT_180083038;
      bVar9 = true;
      bVar8 = false;
      local_2c8 = (ushort)DAT_180083040;
      if (0 < (int)DAT_180083038) {
        local_2d8._12_4_ = DAT_180083038 + 0x10;
        pWVar35 = malloc((ulonglong)(DAT_180083038 + 0x10));
        uVar13 = DAT_180083038;
        if (pWVar35 != (LPCWSTR)0x0) {
          DAT_180083038._0_2_ = (undefined2)uVar34;
          DAT_180083038._2_2_ = SUB42(uVar34,2);
          local_2d8.wHour = (undefined2)DAT_180083038;
          local_2d8.wMinute = DAT_180083038._2_2_;
          DAT_180083038 = uVar13;
          *(char *)(uVar42 + (longlong)pWVar35) = '\0';
          local_2d8._0_8_ = pWVar35;
          memcpy(pWVar35,puVar32,(ulonglong)uVar34);
          plVar22 = (longlong *)&local_2d8;
          pWVar17 = pWVar35;
          goto LAB_18005074c;
        }
      }
      local_2d8._0_8_ = &DAT_1800847c4;
      pWVar35 = &DAT_1800847c4;
      local_2d8.wHour = 0;
      local_2d8.wMinute = 0;
      local_2d8.wSecond = 0;
      local_2d8.wMilliseconds = 0;
      plVar22 = (longlong *)&local_2d8;
      pWVar17 = &DAT_1800847c4;
    }
LAB_18005074c:
    uVar34 = *(uint *)(plVar22 + 1);
    if (((int)uVar34 < 1) || (pbVar20 = malloc((ulonglong)(uVar34 + 0x10)), pbVar20 == (byte *)0x0))
    {
      uVar34 = 0;
      pbVar20 = (byte *)&DAT_1800847c4;
    }
    else {
      pbVar20[uVar34] = 0;
      memcpy(pbVar20,pWVar35,(ulonglong)uVar34);
    }
    if ((bVar8) && (local_2b0 != &DAT_1800847c4)) {
      free(local_2b0);
    }
    if ((bVar9) && (pWVar17 != &DAT_1800847c4)) {
      free(pWVar17);
    }
    plVar22 = local_res8;
    pbVar39 = pbVar20;
    if (bVar5 != 0) {
      pbVar39 = local_res10 + (uVar38 & 0xffffffff);
      uVar34 = local_258._4_4_;
    }
    FUN_18001f660(&local_2b0,(byte *)"title",pbVar39,(ulonglong)uVar34,
                  *(undefined1 *)(local_res8[2] + 0x33),0,0x7fffffff);
    if (((local_2a8 != 0) &&
        (lVar18 = plVar22[2], lVar18 = *(int *)(*(longlong *)(lVar18 + 0x18) + 8) + lVar18,
        local_2a8 != 0)) &&
       ((*(byte *)(lVar18 + 0xe0) <= local_res20 || (*(int *)(lVar18 + 0xd0) == 0)))) {
      *(byte *)(lVar18 + 0xe0) = local_res20;
      FUN_180007870((longlong *)(lVar18 + 200),local_2b0,local_2a8,bStack_2a0,0);
    }
    plVar22 = plVar22 + 2;
    bVar5 = *(byte *)(*plVar22 + 0x33);
    puVar21 = (ulonglong *)
              FUN_18000a620((int *)&local_250,&DAT_180086e50,(char *)pbVar39,(ulonglong)uVar34,1);
    uVar38 = *puVar21;
    local_2e8 = (ushort)bVar5;
    iVar12 = (int)(uVar38 >> 0x20);
    plVar37 = plVar22;
    if (iVar12 < 1) {
LAB_18005092a:
      local_2f8 = &DAT_1800847c4;
      uStack_2f0 = 0;
      plVar43 = local_res8;
    }
    else {
      uStack_2f0._4_4_ = iVar12 + 0x10U;
      local_2f8 = malloc((ulonglong)(iVar12 + 0x10U));
      if (local_2f8 == (LPCWSTR)0x0) goto LAB_18005092a;
      uStack_2f0 = CONCAT44(uStack_2f0._4_4_,iVar12);
      *(char *)((uVar38 >> 0x20) + (longlong)local_2f8) = '\0';
      memcpy(local_2f8,pbVar39 + (uVar38 & 0xffffffff),uVar38 >> 0x20);
      plVar43 = local_res8;
      if ((uint)uStack_2f0 != 0) {
        local_308 = FUN_180053cc0(local_res8,(ulonglong *)&local_2f8,param_6,param_5,param_7);
        plVar37 = plVar43 + 2;
      }
    }
    param_8 = local_308;
    FUN_18001f660(&local_278,&DAT_180086eb0,pbVar39,(ulonglong)uVar34,
                  *(undefined1 *)(plVar43[2] + 0x33),0,0x7fffffff);
    if (local_270 != 0) {
      plVar22 = FUN_180054a10(plVar43,&local_278,param_6,param_5,0,0,'\0',0,1,'\0','\0',0,0,0);
      *(ushort *)(plVar43 + 5) = (short)plVar43[5] + (ushort)(plVar22 != (longlong *)0x0);
      plVar22 = plVar37;
    }
    bVar5 = *(byte *)(*plVar22 + 0x33);
    puVar21 = (ulonglong *)
              FUN_18000a620((int *)&local_250,"formats",(char *)pbVar39,(ulonglong)uVar34,1);
    uVar38 = *puVar21;
    local_288 = (ushort)bVar5;
    iVar12 = (int)(uVar38 >> 0x20);
    if (iVar12 < 1) {
LAB_180050a91:
      local_298 = &DAT_1800847c4;
      local_290 = 0;
    }
    else {
      local_290._4_4_ = iVar12 + 0x10U;
      local_298 = malloc((ulonglong)(iVar12 + 0x10U));
      if (local_298 == (LPCWSTR)0x0) goto LAB_180050a91;
      local_290 = CONCAT44(local_290._4_4_,iVar12);
      *(char *)((uVar38 >> 0x20) + (longlong)local_298) = '\0';
      memcpy(local_298,pbVar39 + (uVar38 & 0xffffffff),uVar38 >> 0x20);
      if ((int)local_290 != 0) {
        bVar5 = FUN_180053cc0(plVar43,(ulonglong *)&local_298,param_6,param_5,param_7);
        local_308 = local_308 + bVar5;
      }
      if (local_298 != &DAT_1800847c4) {
        free(local_298);
      }
    }
    if (local_278 != &DAT_1800847c4) {
      free(local_278);
    }
    if (local_2f8 != &DAT_1800847c4) {
      free(local_2f8);
    }
    if (local_2b0 != &DAT_1800847c4) {
      free(local_2b0);
    }
    param_1 = local_res8;
    lVar18 = local_res18;
    bVar5 = param_8;
    if (pbVar20 != (byte *)&DAT_1800847c4) {
      free(pbVar20);
      param_1 = local_res8;
      lVar18 = local_res18;
      bVar5 = param_8;
    }
  }
  pbVar20 = local_res10;
  bVar6 = *(byte *)(param_1[2] + 0x33);
  local_2b4 = bVar6;
  puVar21 = (ulonglong *)
            FUN_18000a620((int *)&local_a8,"captionTracks",(char *)local_res10,lVar18,1);
  local_217 = 0;
  uVar38 = *puVar21;
  uVar42 = uVar38 >> 0x20;
  iStack_220 = (int)(uVar38 >> 0x20);
  local_218 = bVar6;
  if (iStack_220 < 1) {
LAB_180050d3b:
    uVar42 = 0;
    local_258 = &DAT_1800847c4;
    local_238 = 0;
    puVar23 = &DAT_1800847c4;
    local_228 = &DAT_1800847c4;
    uStack_21c = 0;
    iStack_220 = 0;
  }
  else {
    uStack_21c = iStack_220 + 0x10;
    local_238 = uVar42;
    puVar23 = malloc((ulonglong)uStack_21c);
    if (puVar23 == (undefined2 *)0x0) goto LAB_180050d3b;
    *(undefined1 *)(uVar42 + (longlong)puVar23) = 0;
    local_258 = puVar23;
    local_228 = puVar23;
    memcpy(puVar23,pbVar20 + (uVar38 & 0xffffffff),uVar42);
  }
  if ((int)uVar42 != 0) {
    uVar38 = 0;
    local_2b8 = 0;
    while( true ) {
      while( true ) {
        uVar34 = (uint)uVar38;
        if (uVar34 < (uint)uVar42) {
          uVar38 = (ulonglong)*(byte *)(uVar38 + (longlong)puVar23);
        }
        else {
          uVar38 = 0;
        }
        if (((&DAT_18006a4d0)[uVar38 * 4] & 1) == 0) break;
        local_2b8 = uVar34 + 1;
        uVar38 = (ulonglong)local_2b8;
      }
      if ((char)uVar38 == '{') {
        uVar34 = uVar34 + 1;
        local_2b8 = uVar34;
      }
      else {
        uVar34 = 0xffffffff;
      }
      pbVar20 = local_res10;
      param_1 = local_res8;
      bVar5 = param_8;
      if ((int)uVar34 < 0) break;
      local_250 = &DAT_1800847c4;
      uStack_248 = 0;
      local_240 = 0;
      local_2d8._0_8_ = &DAT_1800847c4;
      local_2d8.wHour = 0;
      local_2d8.wMinute = 0;
      local_2d8.wSecond = 0;
      local_2d8.wMilliseconds = 0;
      pWVar35 = &DAT_1800847c4;
      local_2c8 = 0;
      uVar34 = 0;
      local_298 = &DAT_1800847c4;
      local_290 = 0;
      local_288 = 0x100;
      local_280 = (undefined2 *)0x0;
      uVar24 = FUN_18000acc0((ulonglong *)&local_228,&local_2b8,(longlong *)&local_250,
                             (uint *)&local_280);
      cVar7 = (char)uVar24;
      pWVar17 = local_250;
      while (uVar13 = (uint)uVar42, local_250 = pWVar17, '\0' < cVar7) {
        iVar12 = (int)uStack_248;
        if (((int)uStack_248 == 7) &&
           (iVar14 = strncmp((char *)pWVar17,"baseUrl",7), bVar6 = local_2b4, bVar5 = DAT_180083040,
           puVar32 = PTR_DAT_180083030, iVar14 == 0)) {
          uVar11 = (uint)((ulonglong)local_280 >> 0x20);
          if (cVar7 == '\x01') {
LAB_180050eec:
            uVar38 = (ulonglong)local_280 >> 0x20;
            local_2e8 = (ushort)local_2b4;
            if (0 < (int)uVar11) {
              uVar11 = uVar11 + 0x10;
              uStack_2f0 = CONCAT44(uVar11,(uint)uStack_2f0);
              pWVar17 = malloc((ulonglong)uVar11);
              if (pWVar17 != (LPCWSTR)0x0) {
                puVar32 = (undefined *)(((ulonglong)local_280 & 0xffffffff) + (longlong)local_258);
                bVar5 = bVar6;
LAB_180050f22:
                uStack_2f0 = CONCAT44(uStack_2f0._4_4_,(int)uVar38);
                *(char *)(uVar38 + (longlong)pWVar17) = '\0';
                local_2f8 = pWVar17;
                memcpy(pWVar17,puVar32,uVar38);
                goto LAB_180050f54;
              }
            }
LAB_180050f39:
            uVar38 = 0;
            uStack_2f0 = 0;
            local_2f8 = &DAT_1800847c4;
            pWVar17 = &DAT_1800847c4;
            uVar11 = 0;
            bVar5 = bVar6;
          }
          else {
            if (cVar7 != '\x02') {
              if (cVar7 == '\x04') goto LAB_180050eec;
              uVar38 = (ulonglong)DAT_180083038;
              local_2e8 = (ushort)DAT_180083040;
              bVar6 = bVar5;
              if (0 < (int)DAT_180083038) {
                uVar11 = DAT_180083038 + 0x10;
                uStack_2f0 = CONCAT44(uVar11,(uint)uStack_2f0);
                pWVar17 = malloc((ulonglong)uVar11);
                if (pWVar17 != (LPCWSTR)0x0) goto LAB_180050f22;
              }
              goto LAB_180050f39;
            }
            pbVar20 = (byte *)((longlong)puVar23 + ((ulonglong)local_280 & 0xffffffff));
            if (uVar13 < (uint)local_280) {
              pbVar20 = (byte *)&DAT_1800847c4;
            }
            FUN_18000a9c0((longlong *)&local_2f8,pbVar20,uVar11,local_2b4);
            uVar38 = uStack_2f0 & 0xffffffff;
            pWVar17 = local_2f8;
            uVar11 = uStack_2f0._4_4_;
            bVar5 = (byte)local_2e8;
          }
LAB_180050f54:
          if ((undefined2 *)local_2d8._0_8_ != &DAT_1800847c4) {
            free((void *)local_2d8._0_8_);
          }
          local_2c8 = CONCAT11(local_2c8._1_1_,bVar5);
          uVar42 = local_238;
          if (uVar11 == 0) {
            local_2d8._0_8_ = &DAT_1800847c4;
            local_2d8.wHour = 0;
            local_2d8.wMinute = 0;
            local_2d8.wSecond = 0;
            local_2d8.wMilliseconds = 0;
            if (pWVar17 != &DAT_1800847c4) {
              free(pWVar17);
              uVar42 = local_238;
            }
          }
          else {
            local_2d8.wSecond = (short)uVar11;
            local_2d8.wMilliseconds = (short)(uVar11 >> 0x10);
            local_2d8.wHour = (short)(int)uVar38;
            local_2d8.wMinute = (short)((uint)(int)uVar38 >> 0x10);
            uStack_2f0 = 0;
            local_2f8 = &DAT_1800847c4;
            local_2d8._0_8_ = pWVar17;
          }
        }
        else if ((iVar12 == 0xc) &&
                (iVar12 = strncmp((char *)pWVar17,"languageCode",0xc), iVar12 == 0)) {
          plVar22 = FUN_18004a600((longlong *)&local_278,(longlong *)&local_228,cVar7,
                                  (ulonglong)local_280);
          if (pWVar35 != &DAT_1800847c4) {
            free(pWVar35);
          }
          uVar34 = 0;
          local_288 = CONCAT11(local_288._1_1_,(char)plVar22[2]);
          if (*(int *)((longlong)plVar22 + 0xc) == 0) {
            local_298 = &DAT_1800847c4;
            local_290 = 0;
          }
          else {
            local_298 = (LPCWSTR)*plVar22;
            uVar34 = *(uint *)(plVar22 + 1);
            local_290 = CONCAT44(*(int *)((longlong)plVar22 + 0xc),uVar34);
            *plVar22 = (longlong)&DAT_1800847c4;
            plVar22[1] = 0;
          }
          pWVar35 = local_298;
          if (local_278 != &DAT_1800847c4) {
            free(local_278);
          }
        }
        uVar24 = FUN_18000acc0((ulonglong *)&local_228,&local_2b8,(longlong *)&local_250,
                               (uint *)&local_280);
        puVar23 = local_258;
        pWVar17 = local_250;
        cVar7 = (char)uVar24;
      }
      if (local_2d8._8_4_ != 0) {
        uVar11 = FUN_180006aa0((longlong *)&local_298,0x2d,0,0xffffffff,'\0');
        plVar22 = local_res8;
        if (uVar11 < uVar34) {
          *(char *)((ulonglong)uVar11 + (longlong)pWVar35) = '\0';
          uVar34 = uVar11;
        }
        lVar18 = *(longlong *)
                  ((longlong)*(int *)(*(longlong *)(local_res8[2] + 0x18) + 8) + 0x68 +
                  local_res8[2]);
        if ((uVar34 == *(uint *)(lVar18 + 0x478)) &&
           (iVar12 = _strnicmp((char *)pWVar35,*(char **)(lVar18 + 0x470),(ulonglong)uVar34),
           iVar12 == 0)) {
          FUN_1800066c0((longlong *)&local_2d8,",","%2C");
          FUN_18004b2b0(plVar22[2],(longlong *)&local_2d8,param_6,0,param_7,0);
        }
      }
      if (pWVar35 != &DAT_1800847c4) {
        free(pWVar35);
      }
      if ((undefined2 *)local_2d8._0_8_ != &DAT_1800847c4) {
        free((void *)local_2d8._0_8_);
      }
      if (local_250 != &DAT_1800847c4) {
        free(local_250);
      }
      while( true ) {
        uVar38 = (ulonglong)local_2b8;
        if (local_2b8 < uVar13) {
          uVar33 = (ulonglong)*(byte *)(uVar38 + (longlong)local_258);
        }
        else {
          uVar33 = 0;
        }
        if (((&DAT_18006a4d0)[uVar33 * 4] & 1) == 0) break;
        local_2b8 = local_2b8 + 1;
      }
      puVar23 = local_258;
      if ((char)uVar33 == '}') {
        do {
          uVar34 = local_2b8;
          local_2b8 = uVar34 + 1;
          uVar38 = (ulonglong)local_2b8;
          if (local_2b8 < uVar13) {
            uVar33 = (ulonglong)*(byte *)(uVar38 + (longlong)local_258);
          }
          else {
            uVar33 = 0;
          }
        } while (((&DAT_18006a4d0)[uVar33 * 4] & 1) != 0);
        if ((char)uVar33 == ',') {
          local_2b8 = uVar34 + 2;
          uVar38 = (ulonglong)local_2b8;
        }
      }
    }
  }
  if (((((bVar5 != 0) || (*(char *)((longlong)param_1 + 0x24) < '\0')) ||
       (*(char *)((longlong)param_1 + 0x24) == '\v')) || ((int)param_6[1] == 0)) &&
     ((param_7 != 0 || (iVar12 = FUN_1800554a0((longlong)param_1,param_5), iVar12 != 0)))) {
    if (puVar23 != &DAT_1800847c4) {
      free(puVar23);
    }
    puVar23 = (undefined2 *)*param_6;
    goto LAB_180053146;
  }
  if ((int)param_1[0xd] == 0) {
    uVar34 = *(uint *)(param_6 + 1);
    pvVar29 = (void *)*param_6;
    *(char *)(param_1 + 0xe) = (char)param_6[2];
    if (((int)uVar34 < 1) ||
       ((*(uint *)((longlong)param_1 + 0x6c) < uVar34 + 1 &&
        (uVar13 = FUN_180005e30(param_1 + 0xc,uVar34 + 1), uVar13 == 0)))) {
      *(undefined4 *)(param_1 + 0xd) = 0;
      *(undefined1 *)param_1[0xc] = 0;
      pbVar20 = local_res10;
    }
    else {
      pvVar2 = (void *)param_1[0xc];
      *(uint *)(param_1 + 0xd) = uVar34;
      *(undefined1 *)((ulonglong)uVar34 + (longlong)pvVar2) = 0;
      memcpy(pvVar2,pvVar29,(ulonglong)uVar34);
      pbVar20 = local_res10;
    }
  }
  lVar18 = param_1[2];
  _Memory_00 = &DAT_1800847c4;
  local_280 = &DAT_1800847c4;
  local_2b8 = 0;
  pWVar35 = *(LPCWSTR *)(*(longlong *)(lVar18 + 0x20) + 0x18);
  local_250 = pWVar35;
  if (*(int *)(pWVar35 + 0x10a4) == 0) {
    FUN_18002f4c0(&local_2b0,
                  (longlong *)
                  (lVar18 + (longlong)*(int *)(*(longlong *)(lVar18 + 0x18) + 0xc) + 0x148),
                  "Authorization",0xd);
    if (*(undefined2 **)(pWVar35 + 0x10a0) != &DAT_1800847c4) {
      free(*(undefined2 **)(pWVar35 + 0x10a0));
    }
    *(byte *)(pWVar35 + 0x10a8) = bStack_2a0;
    *(int *)(pWVar35 + 0x10a6) = iStack_2a4;
    if (iStack_2a4 == 0) {
      *(undefined2 **)(pWVar35 + 0x10a0) = &DAT_1800847c4;
      pWVar35[0x10a4] = L'\0';
      pWVar35[0x10a5] = L'\0';
      pWVar35[0x10a6] = L'\0';
      pWVar35[0x10a7] = L'\0';
      if (local_2b0 != &DAT_1800847c4) {
        free(local_2b0);
      }
    }
    else {
      *(LPCWSTR *)(pWVar35 + 0x10a0) = local_2b0;
      *(uint *)(pWVar35 + 0x10a4) = local_2a8;
    }
  }
  lVar18 = local_res18;
  cVar7 = *(char *)((longlong)param_1 + 0x24);
  if (cVar7 == '\x03') {
    puVar16 = FUN_18001f660(&local_278,&DAT_180086ec8,pbVar20,local_res18,
                            *(undefined1 *)(param_1[2] + 0x33),0,0x7fffffff);
    if (*(int *)((longlong)puVar16 + 0xc) == 0) {
      local_2b8 = 0;
    }
    else {
      local_2b8 = *(uint *)(puVar16 + 1);
      _Memory_00 = (undefined2 *)*puVar16;
      puVar16[1] = 0;
      *puVar16 = &DAT_1800847c4;
    }
    local_280 = _Memory_00;
    if (local_278 != &DAT_1800847c4) {
      free(local_278);
    }
LAB_180051688:
    cVar7 = *(char *)((longlong)param_1 + 0x24);
    uVar34 = uStack_2f0._4_4_;
    if ((cVar7 == '\0') && ((*(uint *)(DAT_180084840 + 0x119c) & 0x100) != 0)) {
      *(undefined1 *)((longlong)param_1 + 0x24) = 9;
      cVar26 = '\t';
LAB_1800516ae:
      puVar23 = (undefined2 *)&DAT_180086f70;
      local_a8 = (undefined2 *)&DAT_180086f70;
      local_238 = CONCAT44(local_238._4_4_,0x25);
      if (cVar26 == '\x04') {
        local_2f8 = (LPCWSTR)&DAT_180087590;
        uVar31 = 0x732;
      }
      else if (cVar26 == '\x02') {
        local_2f8 = (LPCWSTR)&DAT_180087cd0;
        uVar31 = 0x1c6;
      }
      else if (cVar26 == '\t') {
        local_2f8 = (LPCWSTR)&DAT_180088350;
        uVar31 = 0x154;
      }
      else {
        local_2f8 = (LPCWSTR)&DAT_1800881d0;
        if (cVar26 != '\x01') {
          local_2f8 = (LPCWSTR)&DAT_180087f20;
        }
        uVar31 = 0x141;
        if (cVar26 != '\x01') {
          uVar31 = 0x2ab;
        }
      }
      uStack_2f0._0_2_ = (short)uVar31;
      uStack_2f0._2_2_ = (short)((uint)uVar31 >> 0x10);
      uVar24 = uStack_2f0;
      if (cVar26 == '\x04') {
        lVar18 = param_1[2];
        lVar27 = (longlong)*(int *)(*(longlong *)(lVar18 + 0x18) + 0xc);
        local_2d8._0_8_ = *(undefined8 *)(lVar27 + 0xa0 + lVar18);
        uVar13 = *(uint *)(lVar27 + 0xa8 + lVar18);
      }
      else if (cVar26 == '\x02') {
        local_2d8._0_8_ = &DAT_180087ea0;
        uVar13 = 0x74;
      }
      else {
        local_2d8._0_8_ = &DAT_1800884b0;
        if (cVar26 != '\t') {
          local_2d8._0_8_ = &DAT_180088318;
        }
        uVar13 = 0x7f;
        if (cVar26 != '\t') {
          uVar13 = 0x32;
        }
      }
      uVar31 = 0x25;
      uVar44 = local_2d8._0_4_;
      uVar45 = local_2d8._4_4_;
      if (cVar26 == '\x04') {
        local_228 = (undefined2 *)&DAT_180076970;
        iStack_220 = 2;
LAB_180052017:
        uStack_21c = uStack_2f0._4_4_;
LAB_180052021:
        pcVar28 = "2.20260114.08.00";
LAB_180052028:
        uVar44 = 0x10;
LAB_18005202d:
        uVar24 = uStack_2f0;
        local_238 = CONCAT44(local_238._4_4_,uVar31);
        local_2d8.wSecond = uStack_2f0._4_2_;
        local_2d8.wMilliseconds = uStack_2f0._6_2_;
        local_2d8.wHour = (short)uVar44;
        local_2d8.wMinute = (short)((uint)uVar44 >> 0x10);
        local_200 = CONCAT44(local_200._4_4_,uVar31);
        uVar44 = local_2d8._0_4_;
        uVar45 = local_2d8._4_4_;
        uStack_2f0 = uVar24;
        local_208 = puVar23;
        local_a8 = puVar23;
        if ((cVar26 - 5U & 0xfd) != 0) goto LAB_180052057;
        local_260 = (undefined2 **)(pWVar35 + 0x1094);
        local_2d8._0_8_ = pcVar28;
      }
      else {
        if (cVar26 == '\x02') {
          local_228 = (undefined2 *)&DAT_180076974;
          iStack_220 = 2;
        }
        else {
          local_228 = (undefined2 *)&DAT_18007696c;
          if (cVar26 != '\t') {
            local_228 = (undefined2 *)&DAT_180076978;
          }
          iStack_220 = 1;
        }
        uStack_21c = uVar34;
        if (cVar26 == '\x02') {
          local_2d8._0_8_ = "1.71.26";
          uStack_2f0._4_2_ = (WORD)uVar34;
          uStack_2f0._6_2_ = SUB42(uVar34,2);
          local_2d8.wSecond = uStack_2f0._4_2_;
          local_2d8.wMilliseconds = uStack_2f0._6_2_;
          local_2d8.wHour = 7;
          local_2d8.wMinute = 0;
          uStack_2f0 = uVar24;
          pcVar28 = (char *)local_2d8._0_8_;
        }
        else {
          if (cVar26 != '\t') {
            if (cVar26 != '\x01') {
              if ((cVar26 - 5U & 0xfd) != 0) goto LAB_180052021;
              pcVar28 = "7.20260114.12.00";
              goto LAB_180052028;
            }
            pcVar28 = "5.20260114";
            uVar44 = 10;
            goto LAB_18005202d;
          }
          local_2d8._0_8_ = "2.20260114.08.00";
          uStack_2f0._4_2_ = (WORD)uVar34;
          uStack_2f0._6_2_ = SUB42(uVar34,2);
          local_2d8.wSecond = uStack_2f0._4_2_;
          local_2d8.wMilliseconds = uStack_2f0._6_2_;
          local_2d8.wHour = 0x10;
          local_2d8.wMinute = 0;
          uStack_2f0 = uVar24;
          pcVar28 = (char *)local_2d8._0_8_;
        }
LAB_180052057:
        local_2d8._0_8_ = pcVar28;
        local_260 = (undefined2 **)
                    (param_1[2] + 0x58 + (longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 0xc))
        ;
      }
      local_2b0 = &DAT_1800847c4;
      local_2a8 = 0;
      iStack_2a4 = 0;
      bStack_2a0 = 0;
      uStack_29f = 0;
      ppuVar19 = (undefined2 **)(pWVar35 + 0x10a0);
      FUN_180007750(&local_2b0,*(uint *)(param_1 + 0xf));
      local_288 = 0;
      local_290 = CONCAT44(0x2a,(int)local_290);
      local_298 = malloc(0x2a);
      uVar11 = 0;
      if (local_298 == (LPCWSTR)0x0) {
        local_290 = 0;
        local_298 = &DAT_1800847c4;
      }
      else {
        *(char *)(local_298 + 0xd) = '\0';
        uVar24 = uRam0000000180086f58;
        uVar11 = 0x1a;
        *(undefined8 *)local_298 = _DAT_180086f50;
        *(undefined8 *)(local_298 + 4) = uVar24;
        *(undefined8 *)(local_298 + 8) = DAT_180086f60;
        local_298[0xc] = DAT_180086f68;
      }
      local_290 = CONCAT44(local_290._4_4_,uVar11);
      local_res10 = (byte *)CONCAT44(local_res10._4_4_,uVar11);
      pWVar17 = local_298;
      uVar15 = FUN_180006c60(&local_298,0x2f,0xffffffff);
      if (uVar15 < uVar11) {
        local_res10 = (byte *)CONCAT44(local_res10._4_4_,uVar15);
        local_290 = CONCAT44(local_290._4_4_,uVar15);
        *(char *)((ulonglong)uVar15 + (longlong)pWVar17) = '\0';
      }
      FUN_180006d30(param_1 + 0x16,(int *)&local_230,0,'|');
      FUN_180006d30(param_1 + 0x16,(int *)&local_208,1,'|');
      if (local_208._4_4_ < 1) {
        puVar23 = (undefined2 *)CONCAT44(iStack_22c,local_230);
        local_230 = 0;
        local_210 = 0;
      }
      else {
        local_210 = iStack_22c;
        puVar23 = local_208;
      }
      pWVar17 = pWVar35;
      if ((((*(int *)(pWVar35 + 0x10a4) == 0) || (*(char *)((longlong)param_1 + 0x24) == '\x01')) ||
          (*(char *)((longlong)param_1 + 0x24) == '\t')) &&
         (iVar12 = (int)((ulonglong)puVar23 >> 0x20), 0 < iVar12)) {
        lVar18 = param_1[0x16];
        local_1f8 = (char)param_1[0x18];
        local_1f7 = 0;
        if (iVar12 < 1) {
LAB_180052220:
          local_208 = &DAT_1800847c4;
          local_200 = 0;
        }
        else {
          local_200._4_4_ = iVar12 + 0x10U;
          local_208 = malloc((ulonglong)(iVar12 + 0x10U));
          if (local_208 == (undefined2 *)0x0) goto LAB_180052220;
          local_200 = CONCAT44(local_200._4_4_,iVar12);
          *(undefined1 *)((longlong)local_208 + ((ulonglong)puVar23 >> 0x20)) = 0;
          memcpy(local_208,(void *)(((ulonglong)puVar23 & 0xffffffff) + lVar18),
                 (ulonglong)puVar23 >> 0x20);
        }
        ppuVar3 = local_260;
        local_88[0] = &DAT_180086cf8;
        pWVar35[0x10a4] = L'\0';
        pWVar35[0x10a5] = L'\0';
        local_88[1] = &DAT_180086d30;
        uVar11 = 0;
        uVar38 = 0;
        local_88[2] = &DAT_180086d00;
        local_88[3] = &DAT_180086d40;
        local_88[4] = &DAT_180086d18;
        local_60 = &DAT_180086d50;
        *(undefined1 *)*ppuVar19 = 0;
        do {
          FUN_18000d720((longlong *)&local_278,ppuVar3,local_88[uVar38 * 2],(byte *)0x0,'\0');
          if (local_270 != 0) {
            uVar11 = uVar11 & 0xff | 1 << ((uint)uVar38 & 0x1f);
            FUN_180053170((longlong *)&local_a0,&local_278,&local_298,&local_208);
            if ((*(int *)(pWVar35 + 0x10a4) != 0) &&
               ((uVar15 = *(int *)(pWVar35 + 0x10a4) + 2, uVar15 <= *(uint *)(pWVar35 + 0x10a6) ||
                (uVar15 = FUN_180005e30(ppuVar19,uVar15), uVar15 != 0)))) {
              *(undefined1 *)((ulonglong)*(uint *)(pWVar35 + 0x10a4) + (longlong)*ppuVar19) = 0x20;
              *(int *)(pWVar35 + 0x10a4) = *(int *)(pWVar35 + 0x10a4) + 1;
              *(undefined1 *)((ulonglong)*(uint *)(pWVar35 + 0x10a4) + (longlong)*ppuVar19) = 0;
            }
            pcVar28 = local_88[uVar38 * 2 + 1];
            if (pcVar28 != (char *)0x0) {
              sVar25 = strlen(pcVar28);
              iVar12 = (int)sVar25;
              if ((0 < iVar12) &&
                 ((uVar15 = *(int *)(pWVar35 + 0x10a4) + 1 + iVar12,
                  uVar15 <= *(uint *)(pWVar35 + 0x10a6) ||
                  (uVar15 = FUN_180005e30(ppuVar19,uVar15), uVar15 != 0)))) {
                pvVar29 = (void *)((longlong)*ppuVar19 + (ulonglong)*(uint *)(pWVar35 + 0x10a4));
                *(uint *)(pWVar35 + 0x10a4) = *(uint *)(pWVar35 + 0x10a4) + iVar12;
                *(undefined1 *)((longlong)pvVar29 + (sVar25 & 0xffffffff)) = 0;
                memcpy(pvVar29,pcVar28,sVar25 & 0xffffffff);
              }
            }
            if ((*(int *)(pWVar35 + 0x10a4) + 2U <= *(uint *)(pWVar35 + 0x10a6)) ||
               (uVar15 = FUN_180005e30(ppuVar19,*(int *)(pWVar35 + 0x10a4) + 2U), uVar15 != 0)) {
              *(undefined1 *)((ulonglong)*(uint *)(pWVar35 + 0x10a4) + (longlong)*ppuVar19) = 0x20;
              iVar12 = *(int *)(pWVar35 + 0x10a4);
              *(uint *)(pWVar35 + 0x10a4) = iVar12 + 1U;
              *(undefined1 *)((ulonglong)(iVar12 + 1U) + (longlong)*ppuVar19) = 0;
            }
            uVar15 = local_98;
            puVar23 = local_a0;
            uVar42 = (ulonglong)local_98;
            if (0 < (int)local_98) {
              uVar30 = local_98 * 3;
              if (((int)local_90 << 8 | (int)(char)pWVar35[0x10a8]) != 0x102) {
                uVar30 = local_98;
              }
              uVar30 = *(int *)(pWVar35 + 0x10a4) + 1 + uVar30;
              if ((uVar30 <= *(uint *)(pWVar35 + 0x10a6)) ||
                 (uVar30 = FUN_180005e30(ppuVar19,uVar30), uVar30 != 0)) {
                pvVar29 = (void *)((longlong)*ppuVar19 + (ulonglong)*(uint *)(pWVar35 + 0x10a4));
                *(uint *)(pWVar35 + 0x10a4) = uVar15 + *(uint *)(pWVar35 + 0x10a4);
                *(undefined1 *)((longlong)pvVar29 + uVar42) = 0;
                memcpy(pvVar29,puVar23,uVar42);
              }
            }
            if (((char)uVar38 == '\x02') && ((uVar11 & 1) == 0)) {
              if ((*(int *)(pWVar35 + 0x10a4) + 2U <= *(uint *)(pWVar35 + 0x10a6)) ||
                 (uVar15 = FUN_180005e30(ppuVar19,*(int *)(pWVar35 + 0x10a4) + 2U), uVar15 != 0)) {
                *(undefined1 *)((ulonglong)*(uint *)(pWVar35 + 0x10a4) + (longlong)*ppuVar19) = 0x20
                ;
                *(int *)(pWVar35 + 0x10a4) = *(int *)(pWVar35 + 0x10a4) + 1;
                *(undefined1 *)((ulonglong)*(uint *)(pWVar35 + 0x10a4) + (longlong)*ppuVar19) = 0;
              }
              sVar25 = strlen(&DAT_180086d30);
              iVar12 = (int)sVar25;
              if ((0 < iVar12) &&
                 ((uVar15 = *(int *)(pWVar35 + 0x10a4) + 1 + iVar12,
                  uVar15 <= *(uint *)(pWVar35 + 0x10a6) ||
                  (uVar15 = FUN_180005e30(ppuVar19,uVar15), uVar15 != 0)))) {
                pvVar29 = (void *)((longlong)*ppuVar19 + (ulonglong)*(uint *)(pWVar35 + 0x10a4));
                *(uint *)(pWVar35 + 0x10a4) = iVar12 + *(uint *)(pWVar35 + 0x10a4);
                *(undefined1 *)((longlong)pvVar29 + (sVar25 & 0xffffffff)) = 0;
                memcpy(pvVar29,&DAT_180086d30,sVar25 & 0xffffffff);
              }
              if ((*(int *)(pWVar35 + 0x10a4) + 2U <= *(uint *)(pWVar35 + 0x10a6)) ||
                 (uVar15 = FUN_180005e30(ppuVar19,*(int *)(pWVar35 + 0x10a4) + 2U), uVar15 != 0)) {
                *(undefined1 *)((ulonglong)*(uint *)(pWVar35 + 0x10a4) + (longlong)*ppuVar19) = 0x20
                ;
                iVar12 = *(int *)(pWVar35 + 0x10a4);
                *(uint *)(pWVar35 + 0x10a4) = iVar12 + 1U;
                *(undefined1 *)((ulonglong)(iVar12 + 1U) + (longlong)*ppuVar19) = 0;
              }
              uVar15 = local_98;
              puVar23 = local_a0;
              uVar42 = (ulonglong)local_98;
              if (0 < (int)local_98) {
                uVar30 = local_98 * 3;
                if (((int)local_90 << 8 | (int)(char)pWVar35[0x10a8]) != 0x102) {
                  uVar30 = local_98;
                }
                uVar30 = *(int *)(pWVar35 + 0x10a4) + 1 + uVar30;
                if ((uVar30 <= *(uint *)(pWVar35 + 0x10a6)) ||
                   (uVar30 = FUN_180005e30(ppuVar19,uVar30), uVar30 != 0)) {
                  pvVar29 = (void *)((longlong)*ppuVar19 + (ulonglong)*(uint *)(pWVar35 + 0x10a4));
                  *(uint *)(pWVar35 + 0x10a4) = uVar15 + *(uint *)(pWVar35 + 0x10a4);
                  *(undefined1 *)((longlong)pvVar29 + uVar42) = 0;
                  memcpy(pvVar29,puVar23,uVar42);
                }
              }
            }
            if (local_a0 != &DAT_1800847c4) {
              free(local_a0);
            }
          }
          if (local_278 != &DAT_1800847c4) {
            free(local_278);
          }
          pWVar17 = local_250;
          bVar5 = (char)uVar38 + 1;
          uVar38 = (ulonglong)bVar5;
        } while (bVar5 < 3);
        param_1 = local_res8;
        if (local_208 != &DAT_1800847c4) {
          free(local_208);
          param_1 = local_res8;
        }
      }
      puVar23 = &DAT_1800847c4;
      local_1e8 = 4;
      local_1d8 = &DAT_1800847b8;
      local_1e4 = 0x28;
      local_1e0 = 0;
      local_1dc = 0;
      local_1d0 = 0;
      local_1c8 = 0;
      local_1c0 = 0;
      local_1b8 = 0;
      local_1b0 = 0;
      FUN_1800036d0((longlong)&local_1e8,0x14);
      local_250 = (LPCWSTR)*param_6;
      uStack_248 = CONCAT44(uStack_248._4_4_,(int)param_6[1]);
      FUN_180003570(&local_1e8,"vid",&param_8);
      if (extraout_RAX_00 != 0) {
        if (param_8 == 0) {
          *(undefined4 *)(extraout_RAX_00 + 0x10) = 0x646976;
        }
        *(LPCWSTR *)(extraout_RAX_00 + 0x18) = local_250;
        *(undefined8 *)(extraout_RAX_00 + 0x20) = uStack_248;
      }
      local_250 = (LPCWSTR)param_1[0x19];
      uStack_248 = CONCAT44(uStack_248._4_4_,(int)param_1[0x1a]);
      FUN_180003570(&local_1e8,"vis",&param_8);
      if (extraout_RAX_01 != 0) {
        if (param_8 == 0) {
          *(undefined4 *)(extraout_RAX_01 + 0x10) = 0x736976;
        }
        *(LPCWSTR *)(extraout_RAX_01 + 0x18) = local_250;
        *(undefined8 *)(extraout_RAX_01 + 0x20) = uStack_248;
      }
      local_250 = local_298;
      uStack_248 = CONCAT44(uStack_248._4_4_,(int)local_res10);
      FUN_180003570(&local_1e8,"ori",&param_8);
      _Memory = local_2b0;
      if (extraout_RAX_02 != 0) {
        if (param_8 == 0) {
          *(undefined4 *)(extraout_RAX_02 + 0x10) = 0x69726f;
        }
        *(LPCWSTR *)(extraout_RAX_02 + 0x18) = local_250;
        *(undefined8 *)(extraout_RAX_02 + 0x20) = uStack_248;
      }
      local_250 = local_2b0;
      uStack_248 = CONCAT44(uStack_248._4_4_,local_2a8);
      FUN_180003570(&local_1e8,"sts",&param_8);
      if (extraout_RAX_03 != 0) {
        if (param_8 == 0) {
          *(undefined4 *)(extraout_RAX_03 + 0x10) = 0x737473;
        }
        *(LPCWSTR *)(extraout_RAX_03 + 0x18) = local_250;
        *(undefined8 *)(extraout_RAX_03 + 0x20) = uStack_248;
      }
      FUN_180003570(&local_1e8,"uag",&param_8);
      if (extraout_RAX_04 != 0) {
        if (param_8 == 0) {
          *(undefined4 *)(extraout_RAX_04 + 0x10) = 0x676175;
        }
        *(undefined4 *)(extraout_RAX_04 + 0x18) = uVar44;
        *(undefined4 *)(extraout_RAX_04 + 0x1c) = uVar45;
        *(uint *)(extraout_RAX_04 + 0x20) = uVar13;
        *(uint *)(extraout_RAX_04 + 0x24) = uVar34;
      }
      uStack_248 = CONCAT44(uStack_248._4_4_,6);
      local_250 = L"Chrome";
      FUN_180003570(&local_1e8,"brn",&param_8);
      if (extraout_RAX_05 != 0) {
        if (param_8 == 0) {
          *(undefined4 *)(extraout_RAX_05 + 0x10) = 0x6e7262;
        }
        *(LPCWSTR *)(extraout_RAX_05 + 0x18) = local_250;
        *(undefined8 *)(extraout_RAX_05 + 0x20) = uStack_248;
      }
      uStack_248 = CONCAT44(uStack_248._4_4_,9);
      local_250 = L"144.0.0.0";
      FUN_180003570(&local_1e8,"brv",&param_8);
      if (extraout_RAX_06 != 0) {
        if (param_8 == 0) {
          *(undefined4 *)(extraout_RAX_06 + 0x10) = 0x767262;
        }
        *(LPCWSTR *)(extraout_RAX_06 + 0x18) = local_250;
        *(undefined8 *)(extraout_RAX_06 + 0x20) = uStack_248;
      }
      FUN_180003570(&local_1e8,"cln",&param_8);
      if (extraout_RAX_07 != 0) {
        if (param_8 == 0) {
          *(undefined4 *)(extraout_RAX_07 + 0x10) = 0x6e6c63;
        }
        *(undefined2 **)(extraout_RAX_07 + 0x18) = local_228;
        *(ulonglong *)(extraout_RAX_07 + 0x20) = CONCAT44(uStack_21c,iStack_220);
      }
      FUN_180003570(&local_1e8,"clv",&param_8);
      if (extraout_RAX_08 != 0) {
        if (param_8 == 0) {
          *(undefined4 *)(extraout_RAX_08 + 0x10) = 0x766c63;
        }
        *(undefined8 *)(extraout_RAX_08 + 0x18) = local_2d8._0_8_;
        *(undefined8 *)(extraout_RAX_08 + 0x20) = local_2d8._8_8_;
      }
      local_2d8.wHour = 3;
      local_2d8.wMinute = 0;
      local_2d8._0_8_ = &DAT_180076a00;
      FUN_180003570(&local_1e8,"tzn",&param_8);
      if (extraout_RAX_09 != 0) {
        if (param_8 == 0) {
          *(undefined4 *)(extraout_RAX_09 + 0x10) = 0x6e7a74;
        }
        *(undefined8 *)(extraout_RAX_09 + 0x18) = local_2d8._0_8_;
        *(undefined8 *)(extraout_RAX_09 + 0x20) = local_2d8._8_8_;
      }
      local_2d8.wHour = 1;
      local_2d8.wMinute = 0;
      local_2d8._0_8_ = &DAT_1800743dc;
      FUN_180003570(&local_1e8,"tzo",&param_8);
      if (extraout_RAX_10 != 0) {
        if (param_8 == 0) {
          *(undefined4 *)(extraout_RAX_10 + 0x10) = 0x6f7a74;
        }
        *(undefined8 *)(extraout_RAX_10 + 0x18) = local_2d8._0_8_;
        *(undefined8 *)(extraout_RAX_10 + 0x20) = local_2d8._8_8_;
      }
      local_2d8._0_8_ = *(undefined8 *)(pWVar17 + 0x107c);
      local_2d8.wHour = pWVar17[0x1080];
      local_2d8.wMinute = pWVar17[0x1081];
      FUN_180003570(&local_1e8,"exp",&param_8);
      if (extraout_RAX_11 != 0) {
        if (param_8 == 0) {
          *(undefined4 *)(extraout_RAX_11 + 0x10) = 0x707865;
        }
        *(undefined8 *)(extraout_RAX_11 + 0x18) = local_2d8._0_8_;
        *(undefined8 *)(extraout_RAX_11 + 0x20) = local_2d8._8_8_;
      }
      local_2d8._0_8_ = *(undefined8 *)(pWVar17 + 0x1088);
      local_2d8.wHour = pWVar17[0x108c];
      local_2d8.wMinute = pWVar17[0x108d];
      FUN_180003570(&local_1e8,"rol",&param_8);
      if (extraout_RAX_12 != 0) {
        if (param_8 == 0) {
          *(undefined4 *)(extraout_RAX_12 + 0x10) = 0x6c6f72;
        }
        *(undefined8 *)(extraout_RAX_12 + 0x18) = local_2d8._0_8_;
        *(undefined8 *)(extraout_RAX_12 + 0x20) = local_2d8._8_8_;
      }
      if (*(char *)((longlong)param_1 + 0x7c) != '\0') {
        local_2d8.wHour = 4;
        local_2d8.wMinute = 0;
        local_2d8._0_8_ = &DAT_180076900;
        FUN_180003570(&local_1e8,"log",&param_8);
        if (extraout_RAX_13 != 0) {
          if (param_8 == 0) {
            *(undefined4 *)(extraout_RAX_13 + 0x10) = 0x676f6c;
          }
          *(undefined8 *)(extraout_RAX_13 + 0x18) = local_2d8._0_8_;
          *(undefined8 *)(extraout_RAX_13 + 0x20) = local_2d8._8_8_;
        }
        if (*(char *)((longlong)param_1 + 0x7c) != '\0') {
          iVar12 = (int)param_1[0x11];
          if (iVar12 == 0) {
            local_2d8._0_8_ = &DAT_1800743dc;
            local_2d8.wHour = 1;
            local_2d8.wMinute = 0;
          }
          else {
            local_2d8._0_8_ = param_1[0x10];
            local_2d8.wHour = (short)iVar12;
            local_2d8.wMinute = (short)((uint)iVar12 >> 0x10);
          }
          FUN_180003570(&local_1e8,"usr",&param_8);
          if (extraout_RAX_14 != 0) {
            if (param_8 == 0) {
              *(undefined4 *)(extraout_RAX_14 + 0x10) = 0x727375;
            }
            *(undefined8 *)(extraout_RAX_14 + 0x18) = local_2d8._0_8_;
            *(undefined8 *)(extraout_RAX_14 + 0x20) = local_2d8._8_8_;
          }
        }
      }
      if (0 < local_210) {
        if (*(uint *)(param_1 + 0x17) < local_230) {
          local_2d8._0_8_ = (undefined2 *)0x0;
        }
        else {
          local_2d8._0_8_ = (ulonglong)local_230 + param_1[0x16];
        }
        local_2d8.wHour = (undefined2)local_210;
        local_2d8.wMinute = local_210._2_2_;
        FUN_180003570(&local_1e8,"pid",&param_8);
        if (extraout_RAX_15 != 0) {
          if (param_8 == 0) {
            *(undefined4 *)(extraout_RAX_15 + 0x10) = 0x646970;
          }
          *(undefined8 *)(extraout_RAX_15 + 0x18) = local_2d8._0_8_;
          *(undefined8 *)(extraout_RAX_15 + 0x20) = local_2d8._8_8_;
        }
      }
      iVar12 = *(int *)(pWVar35 + 0x10a4);
      if (iVar12 != 0) {
        local_2d8._0_8_ = *ppuVar19;
        local_2d8.wHour = (short)iVar12;
        local_2d8.wMinute = (short)((uint)iVar12 >> 0x10);
        FUN_180003570(&local_1e8,"aut",&param_8);
        if (extraout_RAX_16 != 0) {
          if (param_8 == 0) {
            *(undefined4 *)(extraout_RAX_16 + 0x10) = 0x747561;
          }
          *(undefined8 *)(extraout_RAX_16 + 0x18) = local_2d8._0_8_;
          *(undefined8 *)(extraout_RAX_16 + 0x20) = local_2d8._8_8_;
        }
      }
      puVar41 = local_280;
      if (*(char *)((longlong)param_1 + 0x24) == '\x03') {
        uVar34 = *(uint *)(param_6 + 1);
        if ((char)param_6[2] == '\x01') {
          FUN_180007230(param_6,2);
        }
        plVar22 = FUN_180056d10((longlong *)&local_278,&DAT_180076a28,0x14,(ulonglong)uVar34);
        uVar34 = 0;
        if (*(int *)((longlong)plVar22 + 0xc) == 0) {
          pbVar20 = (byte *)&DAT_1800847c4;
          uVar11 = uVar34;
        }
        else {
          pbVar20 = (byte *)*plVar22;
          uVar11 = *(uint *)(plVar22 + 1);
          *plVar22 = (longlong)&DAT_1800847c4;
          plVar22[1] = 0;
        }
        if (local_278 != &DAT_1800847c4) {
          free(local_278);
        }
        FUN_18000e400((longlong *)&local_278,pbVar20,uVar11,'\0');
        plVar22 = FUN_18000e960((longlong *)&local_2b0,(longlong *)&local_278);
        if (pbVar20 != (byte *)&DAT_1800847c4) {
          free(pbVar20);
        }
        if (*(int *)((longlong)plVar22 + 0xc) == 0) {
          puVar23 = &DAT_1800847c4;
        }
        else {
          puVar23 = (undefined2 *)*plVar22;
          uVar34 = *(uint *)(plVar22 + 1);
          *plVar22 = (longlong)&DAT_1800847c4;
          plVar22[1] = 0;
        }
        local_2d8.wHour = (short)uVar34;
        local_2d8.wMinute = (short)(uVar34 >> 0x10);
        local_2d8._0_8_ = puVar23;
        FUN_180003570(&local_1e8,"sse",&param_8);
        if (extraout_RAX_17 != 0) {
          if (param_8 == 0) {
            *(undefined4 *)(extraout_RAX_17 + 0x10) = 0x657373;
          }
          *(undefined8 *)(extraout_RAX_17 + 0x18) = local_2d8._0_8_;
          *(undefined8 *)(extraout_RAX_17 + 0x20) = local_2d8._8_8_;
        }
        if (local_2b0 != &DAT_1800847c4) {
          free(local_2b0);
        }
        if (local_278 != &DAT_1800847c4) {
          free(local_278);
        }
        puVar41 = local_280;
      }
      else {
        if (*(char *)((longlong)param_1 + 0x24) == '\x04') {
          local_2d8.wHour = (undefined2)local_2b8;
          local_2d8.wMinute = local_2b8._2_2_;
          local_2d8._0_8_ = local_280;
          FUN_180003570(&local_1e8,"eec",&param_8);
          if (extraout_RAX_18 != 0) {
            if (param_8 == 0) {
              *(undefined4 *)(extraout_RAX_18 + 0x10) = 0x636565;
            }
            *(undefined8 *)(extraout_RAX_18 + 0x18) = local_2d8._0_8_;
            *(undefined8 *)(extraout_RAX_18 + 0x20) = local_2d8._8_8_;
          }
        }
      }
      local_2d8.wHour = 0x10a;
      local_2d8.wMinute = 0;
      local_2d8._0_8_ = &DAT_180086fd0;
      FUN_180056940((longlong *)&local_2b0,(longlong *)&local_2d8,&local_1e8);
      FUN_180056940((longlong *)&local_278,(longlong *)&local_2f8,&local_1e8);
      local_160 = local_150;
      local_1a0 = 0;
      local_1a8 = &DAT_1800847c4;
      local_198 = 0;
      local_190 = (void *)0x0;
      local_180 = 0;
      local_188 = 0;
      local_178 = 0;
      local_174 = 0;
      local_170 = 0x9a;
      local_16c = 2;
      local_168 = 0x21;
      local_158 = 0;
      local_150[0] = 0;
      local_148 = 0;
      local_140 = 0;
      local_138 = 0;
      local_130 = 0;
      local_128 = 0;
      local_120 = 0;
      local_118 = 0;
      local_110 = 0;
      local_108 = 0;
      local_100 = 0;
      local_f8 = 0;
      local_f0 = 0;
      local_e8 = 0;
      local_e0 = 0;
      local_d8 = 0;
      local_d0 = 0;
      local_c8 = 0;
      local_c0 = 0;
      local_b8 = 0;
      FUN_1800427f0((longlong)&local_1a8,0x10);
      pbVar20 = local_res10;
      uVar42 = local_238 & 0xffffffff;
      local_2f8 = &DAT_1800847c4;
      uVar38 = (ulonglong)local_res10 & 0xffffffff;
      uStack_2f0 = 0;
      local_2e8 = 0;
      iVar12 = (int)local_res10 + (int)local_238;
      uVar34 = FUN_180005e30(&local_2f8,iVar12 + 1);
      if (uVar34 != 0) {
        pcVar28 = (char *)(uVar38 + (longlong)local_2f8);
        local_2e8 = local_2e8 & 0xff00;
        *pcVar28 = '\0';
        memcpy(local_2f8,local_298,(ulonglong)pbVar20 & 0xffffffff);
        uStack_2f0 = CONCAT44(uStack_2f0._4_4_,iVar12);
        pcVar28[uVar42] = '\0';
        memcpy(pcVar28,local_a8,uVar42);
      }
      FUN_180042920((longlong)&local_1a8,6,&local_2f8);
      if (local_2f8 != &DAT_1800847c4) {
        free(local_2f8);
      }
      FUN_180042850((longlong)&local_1a8,0x36,(void *)CONCAT44(uVar45,uVar44),uVar13);
      FUN_180042920((longlong)&local_1a8,0x39,&local_298);
      FUN_180042920((longlong)&local_1a8,0x33,local_260);
      FUN_180042920((longlong)&local_1a8,0x3c,ppuVar19);
      FUN_180042850((longlong)&local_1a8,0x3a,"application/json",0x10);
      FUN_180042920((longlong)&local_1a8,0xe,&local_278);
      FUN_180042920((longlong)&local_1a8,0x3b,&local_2b0);
      plVar22 = local_res8;
      FUN_180042920((longlong)&local_1a8,0x7a,
                    (undefined2 **)
                    (local_res8[2] + 0x98 +
                    (longlong)*(int *)(*(longlong *)(local_res8[2] + 0x18) + 8)));
      cVar7 = FUN_18001bfd0(DAT_180084840,(longlong *)&local_1a8,param_5,plVar22[2]);
      if (cVar7 == '\0') {
        *(undefined1 *)((longlong)plVar22 + 0x24) = 0xff;
        if (local_190 != (void *)0x0) {
          free(local_190);
        }
        if (local_1a8 != &DAT_1800847c4) {
          free(local_1a8);
        }
        if (local_278 != &DAT_1800847c4) {
          free(local_278);
        }
        if (local_2b0 != &DAT_1800847c4) {
          free(local_2b0);
        }
        if (puVar23 != &DAT_1800847c4) {
          free(puVar23);
        }
        local_2d8._0_8_ = &local_1e8;
        local_2d8.wHour = 0;
        local_2d8.wMinute = 0;
        local_2d8.wSecond = 0;
        local_2d8.wMilliseconds = 0;
        FUN_180056d60((longlong *)&local_2d8);
        bVar8 = FUN_180056e80(-1);
        bVar9 = FUN_180056e80(local_2d8._8_8_);
        while (bVar9 != bVar8) {
          FUN_180056d60((longlong *)&local_2d8);
          bVar9 = FUN_180056e80(local_2d8._8_8_);
        }
        FUN_180003960((longlong)&local_1e8);
        if (local_298 != &DAT_1800847c4) {
          free(local_298);
        }
        if (_Memory != &DAT_1800847c4) {
          free(_Memory);
        }
        if (puVar41 != &DAT_1800847c4) {
          free(puVar41);
        }
        if (local_258 != &DAT_1800847c4) {
          free(local_258);
        }
        puVar23 = (undefined2 *)*param_6;
        goto LAB_180053146;
      }
      piVar1 = (int *)((longlong)*(int *)(*(longlong *)(plVar22[2] + 0x18) + 4) + 0x18 + plVar22[2])
      ;
      *piVar1 = *piVar1 + 1;
      if (local_190 != (void *)0x0) {
        free(local_190);
      }
      if (local_1a8 != &DAT_1800847c4) {
        free(local_1a8);
      }
      if (local_278 != &DAT_1800847c4) {
        free(local_278);
      }
      if (local_2b0 != &DAT_1800847c4) {
        free(local_2b0);
      }
      if (puVar23 != &DAT_1800847c4) {
        free(puVar23);
      }
      local_2d8._0_8_ = &local_1e8;
      local_2d8.wHour = 0;
      local_2d8.wMinute = 0;
      local_2d8.wSecond = 0;
      local_2d8.wMilliseconds = 0;
      FUN_180056d60((longlong *)&local_2d8);
      bVar8 = FUN_180056e80(-1);
      bVar9 = FUN_180056e80(local_2d8._8_8_);
      while (bVar9 != bVar8) {
        FUN_180056d60((longlong *)&local_2d8);
        bVar9 = FUN_180056e80(local_2d8._8_8_);
      }
      FUN_180003960((longlong)&local_1e8);
      if (local_298 != &DAT_1800847c4) {
        free(local_298);
      }
      if (_Memory != &DAT_1800847c4) {
        free(_Memory);
      }
    }
    else {
      cVar26 = cVar7 + '\x01';
      *(char *)((longlong)param_1 + 0x24) = cVar26;
      if (((cVar26 == '\x05') || (cVar26 == '\a')) && ((char)pWVar35[0x106c] == '\0')) {
        cVar26 = cVar7 + '\x02';
        *(char *)((longlong)param_1 + 0x24) = cVar26;
      }
      if (cVar26 == '\x03') {
        lVar18 = param_1[2];
        puVar23 = (undefined2 *)&DAT_180086f98;
        uVar31 = 0x34;
        local_2f8 = (LPCWSTR)&DAT_1800870e0;
        uStack_2f0._0_2_ = 0x4a3;
        uStack_2f0._2_2_ = 0;
        lVar27 = (longlong)*(int *)(*(longlong *)(lVar18 + 0x18) + 0xc);
        iStack_220 = 1;
        uVar24 = *(undefined8 *)(lVar27 + 0xa0 + lVar18);
        uVar13 = *(uint *)(lVar27 + 0xa8 + lVar18);
        local_228 = (undefined2 *)&DAT_18007696c;
        local_2d8._0_4_ = SUB84(uVar24,0);
        local_2d8._4_4_ = SUB84((ulonglong)uVar24 >> 0x20,0);
        goto LAB_180052017;
      }
      if ((((cVar26 == '\x04') || (cVar26 == '\x01')) || (cVar26 == '\a')) ||
         (((cVar26 == '\x05' || (cVar26 == '\x02')) || (cVar26 == '\t')))) goto LAB_1800516ae;
      if ((cVar26 - 6U & 0xfd) == 0) {
        local_1a8 = &DAT_1800847c4;
        local_1a0 = 0;
        local_160 = local_150;
        local_198 = 0;
        local_190 = (void *)0x0;
        local_180 = 0;
        local_188 = 0;
        local_178 = 0;
        local_174 = 0;
        local_158 = 0;
        local_150[0] = 0;
        local_148 = 0;
        local_140 = 0;
        local_138 = 0;
        local_130 = 0;
        local_128 = 0;
        local_120 = 0;
        local_118 = 0;
        local_110 = 0;
        local_108 = 0;
        local_100 = 0;
        local_f8 = 0;
        local_f0 = 0;
        local_e8 = 0;
        local_e0 = 0;
        local_d8 = 0;
        local_d0 = 0;
        local_c8 = 0;
        local_c0 = 0;
        local_b8 = 0;
        local_170 = 0x9a;
        local_16c = 2;
        local_168 = 0x21;
        FUN_1800427f0((longlong)&local_1a8,0x10);
        FUN_180042850((longlong)&local_1a8,6,&DAT_180086f50,0x1a);
        FUN_180042850((longlong)&local_1a8,0x36,&DAT_180088318,0x32);
        FUN_180042920((longlong)&local_1a8,0x7a,
                      (undefined2 **)
                      ((longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 8) + 0x98 + param_1[2])
                     );
        if (*(char *)((longlong)param_1 + 0x24) == '\b') {
          lVar18 = param_1[2];
          ppuVar19 = (undefined2 **)(pWVar35 + 0x1094);
          lVar27 = (longlong)*(int *)(*(longlong *)(lVar18 + 0x18) + 0xc);
          uVar34 = *(uint *)(lVar27 + 0x60 + lVar18);
          pvVar29 = *(void **)(lVar27 + 0x58 + lVar18);
          *(char *)(pWVar35 + 0x109c) = *(char *)(lVar27 + 0x68 + lVar18);
          if (((int)uVar34 < 1) ||
             ((*(uint *)(pWVar35 + 0x109a) < uVar34 + 1 &&
              (uVar13 = FUN_180005e30(ppuVar19,uVar34 + 1), uVar13 == 0)))) {
            pWVar35[0x1098] = L'\0';
            pWVar35[0x1099] = L'\0';
            *(undefined1 *)*ppuVar19 = 0;
          }
          else {
            puVar41 = *ppuVar19;
            *(uint *)(pWVar35 + 0x1098) = uVar34;
            *(undefined1 *)((longlong)puVar41 + (ulonglong)uVar34) = 0;
            memcpy(puVar41,pvVar29,(ulonglong)uVar34);
          }
          FUN_180042920((longlong)&local_1a8,0x33,ppuVar19);
        }
        cVar7 = FUN_18001bfd0(DAT_180084840,(longlong *)&local_1a8,param_5,param_1[2]);
        if (cVar7 == '\0') {
          *(undefined1 *)((longlong)param_1 + 0x24) = 0xff;
          pWVar35 = local_1a8;
          if (local_190 != (void *)0x0) {
            free(local_190);
            pWVar35 = local_1a8;
          }
          goto LAB_18005179f;
        }
        piVar1 = (int *)((longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 4) + 0x18 +
                        param_1[2]);
        *piVar1 = *piVar1 + 1;
        pWVar35 = local_1a8;
        if (local_190 != (void *)0x0) {
          free(local_190);
          pWVar35 = local_1a8;
        }
LAB_180051b30:
        puVar41 = local_280;
        if (pWVar35 != &DAT_1800847c4) {
          free(pWVar35);
          puVar41 = local_280;
        }
      }
      else {
        puVar41 = local_280;
        if (cVar26 == '\n') {
          FUN_18001f660(&local_298,&DAT_180086e90,pbVar20,lVar18,*(undefined1 *)(param_1[2] + 0x33),
                        0,0x7fffffff);
          if ((int)local_290 == 0) {
            *(undefined1 *)((longlong)param_1 + 0x24) = 0xff;
            pWVar35 = local_298;
          }
          else {
            FUN_18000cb50((uint *)&local_res8,(longlong *)&local_298,&DAT_180086ea0);
            if (0 < local_res8._4_4_) {
              FUN_18000cce0(&local_2f8,(longlong *)&local_298,(uint *)&local_res8);
              if ((uint)uStack_2f0 != 0) {
                plVar22 = *(longlong **)(DAT_180084840 + 0x2088);
                if ((plVar22 != (longlong *)(DAT_180084840 + 0x2088)) &&
                   (plVar22 != (longlong *)0x0)) {
                  while (*(short *)((longlong)plVar22 + 0x66) != (short)param_1[0xf]) {
                    plVar37 = (longlong *)*plVar22;
                    if ((plVar37 == (longlong *)plVar22[2]) ||
                       (plVar22 = plVar37, plVar37 == (longlong *)0x0)) goto LAB_18005183a;
                  }
                  if (*(int *)((longlong)plVar22 + 0x3c) != 0) {
                    FUN_180004040((longlong *)
                                  (*(longlong *)(*(longlong *)(param_1[2] + 0x20) + 0x18) + 0x20b8),
                                  *(LPCWSTR *)((longlong)plVar22 + 0x34),(longlong *)&local_2f8,
                                  &PTR_DAT_180083030);
                    GetSystemTime(&local_2d8);
                    uVar10 = ((local_2d8.wYear - 0x7d1) * 0xc + local_2d8.wMonth) * 0x1f + -0x20 +
                             local_2d8.wDay;
                    if (*(ushort *)((longlong)plVar22 + 0x6a) < uVar10) {
                      *(ushort *)((longlong)plVar22 + 0x6a) = uVar10;
                      FUN_180058cd0((longlong)plVar22,(byte *)0x0,0,'\0');
                    }
                    if ((uint)uStack_2f0 != 0) {
                      FUN_180006970((longlong *)&local_298,(uint)local_res8,
                                    (ulonglong)local_res8 >> 0x20,local_2f8,(uint)uStack_2f0,
                                    (byte)local_2e8);
                      goto LAB_18005194d;
                    }
                  }
                }
LAB_18005183a:
                if (local_2f8 != &DAT_1800847c4) {
                  free(local_2f8);
                }
                if (local_298 != &DAT_1800847c4) {
                  free(local_298);
                }
                if (_Memory_00 != &DAT_1800847c4) {
                  free(_Memory_00);
                }
                if (puVar23 != &DAT_1800847c4) {
                  free(puVar23);
                }
                if ((undefined2 *)*param_6 != &DAT_1800847c4) {
                  free((undefined2 *)*param_6);
                  param_6 = extraout_RAX;
                }
                return (ulonglong)param_6 & 0xffffffffffffff00;
              }
LAB_18005194d:
              if (local_2f8 != &DAT_1800847c4) {
                free(local_2f8);
              }
            }
            local_160 = local_150;
            local_1a8 = &DAT_1800847c4;
            local_1a0 = 0;
            local_198 = 0;
            local_190 = (void *)0x0;
            local_180 = 0;
            local_188 = 0;
            local_178 = 0;
            local_174 = 0;
            local_170 = 0x9a;
            local_16c = 2;
            local_168 = 0x21;
            local_158 = 0;
            local_150[0] = 0;
            local_148 = 0;
            local_140 = 0;
            local_138 = 0;
            local_130 = 0;
            local_128 = 0;
            local_120 = 0;
            local_118 = 0;
            local_110 = 0;
            local_108 = 0;
            local_100 = 0;
            local_f8 = 0;
            local_f0 = 0;
            local_e8 = 0;
            local_e0 = 0;
            local_d8 = 0;
            local_d0 = 0;
            local_c8 = 0;
            local_c0 = 0;
            local_b8 = 0;
            FUN_180042920((longlong)&local_1a8,6,&local_298);
            FUN_180042850((longlong)&local_1a8,0x36,&DAT_1800884b0,0x7f);
            FUN_180042920((longlong)&local_1a8,0x33,
                          (undefined2 **)
                          ((longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 0xc) + 0x58 +
                          param_1[2]));
            FUN_180042920((longlong)&local_1a8,0x7a,
                          (undefined2 **)
                          ((longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 8) + 0x98 +
                          param_1[2]));
            cVar7 = FUN_18001bfd0(DAT_180084840,(longlong *)&local_1a8,param_5,param_1[2]);
            if (cVar7 != '\0') {
              piVar1 = (int *)((longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 4) + 0x18 +
                              param_1[2]);
              *piVar1 = *piVar1 + 1;
              if (local_190 != (void *)0x0) {
                free(local_190);
              }
              pWVar35 = local_298;
              if (local_1a8 != &DAT_1800847c4) {
                free(local_1a8);
                pWVar35 = local_298;
              }
              goto LAB_180051b30;
            }
            *(undefined1 *)((longlong)param_1 + 0x24) = 0xff;
            if (local_190 != (void *)0x0) {
              free(local_190);
            }
            pWVar35 = local_298;
            if (local_1a8 != &DAT_1800847c4) {
              free(local_1a8);
              pWVar35 = local_298;
            }
          }
LAB_18005179f:
          if (pWVar35 != &DAT_1800847c4) {
            free(pWVar35);
          }
          if (_Memory_00 != &DAT_1800847c4) {
            free(_Memory_00);
          }
          goto LAB_18005165c;
        }
      }
    }
    if (puVar41 != &DAT_1800847c4) {
      free(puVar41);
    }
    if (local_258 != &DAT_1800847c4) {
      free(local_258);
      puVar23 = (undefined2 *)*param_6;
      goto LAB_180053146;
    }
  }
  else {
    if ((cVar7 - 6U & 0xfd) == 0) {
      if (*(int *)(pWVar35 + 0x1098) == 0) {
        if (cVar7 != '\x06') goto LAB_18005163c;
        goto LAB_180051679;
      }
      puVar16 = FUN_18001f660(&local_278,&DAT_180086c40,pbVar20,local_res18,
                              *(undefined1 *)(param_1[2] + 0x33),0,0x7fffffff);
      if (*(undefined2 **)(pWVar35 + 0x1070) != &DAT_1800847c4) {
        free(*(undefined2 **)(pWVar35 + 0x1070));
      }
      *(char *)(pWVar35 + 0x1078) = *(char *)(puVar16 + 2);
      iVar12 = *(int *)((longlong)puVar16 + 0xc);
      *(int *)(pWVar35 + 0x1076) = iVar12;
      if (iVar12 == 0) {
        *(undefined2 **)(pWVar35 + 0x1070) = &DAT_1800847c4;
        pWVar35[0x1074] = L'\0';
        pWVar35[0x1075] = L'\0';
        pWVar35[0x1076] = L'\0';
        pWVar35[0x1077] = L'\0';
      }
      else {
        *(undefined8 *)(pWVar35 + 0x1070) = *puVar16;
        *(undefined4 *)(pWVar35 + 0x1074) = *(undefined4 *)(puVar16 + 1);
        puVar16[1] = 0;
        *puVar16 = &DAT_1800847c4;
      }
      if (local_278 != &DAT_1800847c4) {
        free(local_278);
      }
      puVar16 = FUN_18001f660(&local_278,&DAT_180086c60,pbVar20,lVar18,
                              *(undefined1 *)(param_1[2] + 0x33),0,0x7fffffff);
      if (*(undefined2 **)(pWVar35 + 0x107c) != &DAT_1800847c4) {
        free(*(undefined2 **)(pWVar35 + 0x107c));
      }
      *(char *)(pWVar35 + 0x1084) = *(char *)(puVar16 + 2);
      iVar12 = *(int *)((longlong)puVar16 + 0xc);
      *(int *)(pWVar35 + 0x1082) = iVar12;
      if (iVar12 == 0) {
        *(undefined2 **)(pWVar35 + 0x107c) = &DAT_1800847c4;
        pWVar35[0x1080] = L'\0';
        pWVar35[0x1081] = L'\0';
        pWVar35[0x1082] = L'\0';
        pWVar35[0x1083] = L'\0';
      }
      else {
        *(undefined8 *)(pWVar35 + 0x107c) = *puVar16;
        *(undefined4 *)(pWVar35 + 0x1080) = *(undefined4 *)(puVar16 + 1);
        puVar16[1] = 0;
        *puVar16 = &DAT_1800847c4;
      }
      if (local_278 != &DAT_1800847c4) {
        free(local_278);
      }
      puVar16 = FUN_18001f660(&local_278,&DAT_180086c78,pbVar20,lVar18,
                              *(undefined1 *)(param_1[2] + 0x33),0,0x7fffffff);
      if (*(undefined2 **)(pWVar35 + 0x1088) != &DAT_1800847c4) {
        free(*(undefined2 **)(pWVar35 + 0x1088));
      }
      *(char *)(pWVar35 + 0x1090) = *(char *)(puVar16 + 2);
      iVar12 = *(int *)((longlong)puVar16 + 0xc);
      *(int *)(pWVar35 + 0x108e) = iVar12;
      if (iVar12 == 0) {
        *(undefined2 **)(pWVar35 + 0x1088) = &DAT_1800847c4;
        pWVar35[0x108c] = L'\0';
        pWVar35[0x108d] = L'\0';
        pWVar35[0x108e] = L'\0';
        pWVar35[0x108f] = L'\0';
      }
      else {
        *(undefined8 *)(pWVar35 + 0x1088) = *puVar16;
        *(undefined4 *)(pWVar35 + 0x108c) = *(undefined4 *)(puVar16 + 1);
        puVar16[1] = 0;
        *puVar16 = &DAT_1800847c4;
      }
      if (local_278 != &DAT_1800847c4) {
        free(local_278);
      }
      if ((*(int *)(pWVar35 + 0x1074) == 0) || (*(int *)(pWVar35 + 0x108c) == 0)) {
        *(char *)(pWVar35 + 0x106c) = '\0';
      }
      else {
        *(char *)(pWVar35 + 0x106c) = '\x01';
      }
      goto LAB_180051688;
    }
LAB_18005163c:
    if ((cVar7 - 5U & 0xfd) == 0) {
LAB_180051679:
      *(char *)(pWVar35 + 0x106c) = '\0';
      goto LAB_180051688;
    }
    if (cVar7 != '\n') goto LAB_180051688;
    FUN_180012900((char *)param_1[2],"idmhlstomp4",'\x01');
LAB_18005165c:
    if (puVar23 != &DAT_1800847c4) {
      free(puVar23);
    }
  }
  puVar23 = (undefined2 *)*param_6;
LAB_180053146:
  if (puVar23 != &DAT_1800847c4) {
    free(puVar23);
  }
  return (ulonglong)local_308;
}


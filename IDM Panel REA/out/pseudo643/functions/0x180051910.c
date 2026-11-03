// rea decompile_all
// name: FUN_180051910
// address: 0x180051910
// body: available
// range: 0x180051910-0x180054020 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


uint FUN_180051910(longlong *param_1,byte *param_2,longlong param_3,byte param_4,int param_5,
                  undefined8 *param_6,byte param_7,byte param_8)

{
  int *piVar1;
  longlong *plVar2;
  void *pvVar3;
  void *pvVar4;
  byte bVar5;
  char cVar6;
  ushort uVar7;
  uint uVar8;
  int iVar9;
  uint uVar10;
  undefined8 *puVar11;
  LPCWSTR pWVar12;
  longlong lVar13;
  undefined8 **ppuVar14;
  ulonglong *puVar15;
  LPCWSTR *ppWVar16;
  byte *pbVar17;
  longlong *plVar18;
  undefined8 uVar19;
  longlong lVar20;
  uint uVar21;
  ulonglong uVar22;
  LPCWSTR _Memory;
  ulonglong uVar23;
  uint uVar24;
  uint uVar25;
  byte *pbVar26;
  char *pcVar27;
  undefined *puVar28;
  uint uVar29;
  uint uVar30;
  char *pcVar31;
  LPCWSTR pWVar32;
  byte bVar33;
  ulonglong uVar34;
  undefined1 uVar35;
  undefined1 in_stack_fffffffffffffea9;
  undefined2 in_stack_fffffffffffffeaa;
  undefined4 in_stack_fffffffffffffeac;
  uint local_108;
  LPCWSTR local_100;
  uint local_f8;
  uint uStack_f4;
  byte local_f0;
  undefined1 uStack_ef;
  uint local_e8 [2];
  LPCWSTR local_e0;
  undefined8 local_d8;
  byte local_d0;
  undefined1 local_cf;
  byte local_c8;
  ulonglong local_c0;
  uint local_b8;
  uint uStack_b4;
  LPCWSTR local_b0;
  undefined8 local_a8;
  byte local_a0;
  undefined1 local_9f;
  char *local_98;
  undefined8 local_90;
  ushort local_88;
  LPCWSTR local_80;
  int local_78;
  LPCWSTR local_68;
  undefined8 local_60;
  ushort local_58;
  ulonglong local_50 [2];
  
  uVar29 = 0;
  local_e8[0] = 0;
  local_108 = 0;
  local_50[0] = CONCAT44(local_50[0]._4_4_,*(undefined4 *)(DAT_1800898c0 + 0x1198));
  local_c0 = CONCAT44(local_c0._4_4_,*(undefined4 *)(DAT_1800898c0 + 0x1198));
  if ((*(int *)(param_6 + 1) == 0) && ('\0' < (char)param_1[5])) {
    uVar30 = *(uint *)(param_1 + 0x16);
    pvVar3 = (void *)param_1[0x15];
    *(char *)(param_6 + 2) = (char)param_1[0x17];
    if (((int)uVar30 < 1) ||
       ((*(uint *)((longlong)param_6 + 0xc) < uVar30 + 1 &&
        (uVar8 = FUN_180006060(param_6,uVar30 + 1), uVar8 == 0)))) {
      *(undefined4 *)(param_6 + 1) = 0;
      *(undefined1 *)*param_6 = 0;
    }
    else {
      pvVar4 = (void *)*param_6;
      *(uint *)(param_6 + 1) = uVar30;
      *(undefined1 *)((ulonglong)uVar30 + (longlong)pvVar4) = 0;
      memcpy(pvVar4,pvVar3,(ulonglong)uVar30);
    }
  }
  if (param_5 == 0) {
    lVar13 = *(longlong *)(param_1[2] + 0x20);
    piVar1 = (int *)(lVar13 + 0x20);
    *piVar1 = *piVar1 + 1;
    param_5 = *(int *)(lVar13 + 0x20);
  }
  uVar30 = uVar29;
  if ((int)param_1[0x31] == 0) {
    puVar11 = FUN_18001fa40(&local_80,&DAT_18008ad0c,param_2,param_3,
                            *(undefined1 *)(param_1[2] + 0x33),0,0x7fffffff);
    local_b8 = 0;
    if ((*(uint *)(puVar11 + 1) == 0) ||
       (iVar9 = FUN_18000f360((byte *)*puVar11,(int *)&local_b8,*(uint *)(puVar11 + 1),10),
       uVar30 = local_b8, iVar9 == 0)) {
      uVar30 = 0;
    }
    *(uint *)(param_1 + 0x31) = uVar30;
    if (local_80 != (LPCWSTR)&DAT_180089844) {
      free(local_80);
    }
    uVar30 = 0;
    if ((int)param_1[0x31] == 0) {
      uVar35 = *(undefined1 *)(param_1[2] + 0x33);
      FUN_18001fa40(&local_e0,&DAT_18008af30,param_2,param_3,uVar35,0,0x7fffffff);
      pWVar32 = local_e0;
      bVar5 = local_d0;
      uVar8 = (uint)local_d8;
      if ((uint)local_d8 == 0) {
        uVar8 = 0;
        uVar35 = *(undefined1 *)(param_1[2] + 0x33);
        puVar11 = FUN_18001fa40(&local_80,(byte *)"jsUrl",param_2,param_3,uVar35,0,0x7fffffff);
        if (local_e0 != (LPCWSTR)&DAT_180089844) {
          free(local_e0);
        }
        uVar29 = 1;
        bVar5 = *(byte *)(puVar11 + 2);
        local_d0 = bVar5;
        if (*(int *)((longlong)puVar11 + 0xc) == 0) {
          local_d8 = 0;
          local_e0 = (LPCWSTR)&DAT_180089844;
        }
        else {
          uVar8 = *(uint *)(puVar11 + 1);
          pWVar32 = (LPCWSTR)*puVar11;
          *puVar11 = &DAT_180089844;
          puVar11[1] = 0;
          local_d8 = CONCAT44(*(int *)((longlong)puVar11 + 0xc),uVar8);
          local_e0 = pWVar32;
          if (uVar8 != 0) goto LAB_180051c19;
        }
        pWVar32 = local_e0;
        uVar35 = 0;
        puVar15 = (ulonglong *)FUN_18000a860((int *)&local_b8,"assets",(char *)param_2,param_3,0);
        uVar34 = *puVar15;
        if (0 < (int)(uVar34 >> 0x20)) {
          uVar8 = 0;
          uVar35 = *(undefined1 *)(param_1[2] + 0x33);
          FUN_18001fa40(&local_100,&DAT_18007add0,param_2 + (uVar34 & 0xffffffff),uVar34 >> 0x20,
                        uVar35,0,0x7fffffff);
          if (pWVar32 != (LPCWSTR)&DAT_180089844) {
            free(pWVar32);
          }
          pWVar32 = local_100;
          uVar29 = 3;
          local_d0 = local_f0;
          bVar5 = local_f0;
          if (uStack_f4 == 0) {
            local_e0 = (LPCWSTR)&DAT_180089844;
            local_d8 = 0;
            pWVar32 = (LPCWSTR)&DAT_180089844;
          }
          else {
            local_e0 = local_100;
            local_d8 = CONCAT44(uStack_f4,local_f8);
            local_100 = (LPCWSTR)&DAT_180089844;
            uVar8 = local_f8;
          }
        }
      }
LAB_180051c19:
      if (((uVar29 & 2) != 0) &&
         (uVar29 = uVar29 & 0xfffffffd, local_100 != (LPCWSTR)&DAT_180089844)) {
        free(local_100);
      }
      uVar30 = uVar29;
      if (((uVar29 & 1) != 0) && (uVar30 = uVar29 & 0xfffffffe, local_80 != (LPCWSTR)&DAT_180089844)
         ) {
        free(local_80);
      }
      if ((uVar8 != 0) &&
         (iVar9 = FUN_180006e00((longlong *)&local_e0,(byte *)"/player",0,0xffffffff,
                                CONCAT44(in_stack_fffffffffffffeac,
                                         CONCAT22(in_stack_fffffffffffffeaa,
                                                  CONCAT11(in_stack_fffffffffffffea9,uVar35))),'\0')
         , -1 < iVar9)) {
        uVar29 = iVar9 + 7;
        if ((*(char *)((ulonglong)uVar29 + (longlong)pWVar32) == '/') ||
           ((*(char *)((ulonglong)uVar29 + (longlong)pWVar32) == '_' &&
            (uVar29 = FUN_180006cd0((longlong *)&local_e0,0x2d,iVar9 + 8,0xffffffff,'\0'),
            -1 < (int)uVar29)))) {
          uVar29 = uVar29 + 1;
          iVar9 = FUN_180006cd0((longlong *)&local_e0,0x2f,uVar29,0xffffffff,'\0');
          if (-1 < iVar9) {
            uVar8 = uVar8 - uVar29;
            if (((int)uVar8 < 0) || (uVar10 = iVar9 - uVar29, uVar8 <= iVar9 - uVar29)) {
              uVar10 = uVar8;
            }
            uStack_ef = 0;
            local_f0 = bVar5;
            if ((int)uVar10 < 1) {
LAB_180051d4f:
              pWVar12 = (LPCWSTR)&DAT_180089844;
              local_f8 = 0;
              uStack_f4 = 0;
              local_100 = (LPCWSTR)&DAT_180089844;
            }
            else {
              uStack_f4 = uVar10 + 0x10;
              pWVar12 = malloc((ulonglong)uStack_f4);
              if (pWVar12 == (LPCWSTR)0x0) goto LAB_180051d4f;
              *(char *)((ulonglong)uVar10 + (longlong)pWVar12) = '\0';
              local_100 = pWVar12;
              local_f8 = uVar10;
              memcpy(pWVar12,(char *)((longlong)(int)uVar29 + (longlong)pWVar32),(ulonglong)uVar10);
            }
            uVar7 = FUN_18005cd30(&local_100);
            *(uint *)(param_1 + 0x31) = (uint)uVar7;
            if (pWVar12 != (LPCWSTR)&DAT_180089844) {
              free(pWVar12);
            }
          }
        }
      }
      if (((int)param_1[0x31] == 0) &&
         (lVar13 = *(longlong *)
                    ((longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 8) + 0xe8 + param_1[2]),
         lVar13 != 0)) {
        in_stack_fffffffffffffea9 = 0;
        in_stack_fffffffffffffeaa = 0;
        lVar13 = FUN_1800015f8(*(longlong **)(lVar13 + 0x60),0,0x180088100,0x1800882b8,0);
        if (lVar13 != 0) {
          *(undefined4 *)(param_1 + 0x31) = *(undefined4 *)(lVar13 + 0x188);
        }
      }
      if (pWVar32 != (LPCWSTR)&DAT_180089844) {
        free(pWVar32);
      }
    }
  }
  if ((int)param_1[0x33] == 0) {
    FUN_1800301d0(&local_100,
                  (longlong *)
                  (param_1[2] + 0x160 + (longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 0xc)),
                  &DAT_18008ade8,0xf);
    if ((undefined8 *)param_1[0x32] != &DAT_180089844) {
      free((undefined8 *)param_1[0x32]);
    }
    *(byte *)(param_1 + 0x34) = local_f0;
    *(uint *)((longlong)param_1 + 0x19c) = uStack_f4;
    if (uStack_f4 == 0) {
      param_1[0x32] = (longlong)&DAT_180089844;
      param_1[0x33] = 0;
      if (local_100 != (LPCWSTR)&DAT_180089844) {
        free(local_100);
      }
    }
    else {
      param_1[0x32] = (longlong)local_100;
      *(uint *)(param_1 + 0x33) = local_f8;
    }
  }
  if ((int)param_1[0x3c] == 0) {
    FUN_1800301d0(&local_100,
                  (longlong *)
                  (param_1[2] + 0x160 + (longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 0xc)),
                  &DAT_18008ae10,0x15);
    if ((undefined8 *)param_1[0x3b] != &DAT_180089844) {
      free((undefined8 *)param_1[0x3b]);
    }
    *(byte *)(param_1 + 0x3d) = local_f0;
    *(uint *)((longlong)param_1 + 0x1e4) = uStack_f4;
    if (uStack_f4 == 0) {
      param_1[0x3b] = (longlong)&DAT_180089844;
      param_1[0x3c] = 0;
      pWVar32 = local_100;
LAB_180051f53:
      uVar30 = uVar30 | 8;
      FUN_1800301d0(&local_100,
                    (longlong *)
                    (param_1[2] + 0x160 + (longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 0xc)
                    ),&DAT_18008adf8,0x11);
      if ((undefined8 *)param_1[0x3b] != &DAT_180089844) {
        free((undefined8 *)param_1[0x3b]);
      }
      *(byte *)(param_1 + 0x3d) = local_f0;
      *(uint *)((longlong)param_1 + 0x1e4) = uStack_f4;
      if (uStack_f4 == 0) {
        param_1[0x3b] = (longlong)&DAT_180089844;
        param_1[0x3c] = 0;
        pWVar12 = local_100;
        uVar29 = 0;
      }
      else {
        pWVar12 = (LPCWSTR)&DAT_180089844;
        param_1[0x3b] = (longlong)local_100;
        *(uint *)(param_1 + 0x3c) = local_f8;
        uVar29 = uStack_f4;
        if (local_f8 != 0) goto LAB_18005206a;
      }
      plVar18 = param_1 + 0x3b;
      lVar13 = *(longlong *)
                ((longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 8) + 0x68 + param_1[2]);
      uVar8 = *(uint *)(lVar13 + 0x370);
      pvVar3 = *(void **)(lVar13 + 0x368);
      *(undefined1 *)(param_1 + 0x3d) = *(undefined1 *)(lVar13 + 0x378);
      if (((int)uVar8 < 1) ||
         ((uVar29 < uVar8 + 1 && (uVar29 = FUN_180006060(plVar18,uVar8 + 1), uVar29 == 0)))) {
        *(undefined4 *)(param_1 + 0x3c) = 0;
        *(undefined1 *)*plVar18 = 0;
      }
      else {
        pvVar4 = (void *)*plVar18;
        *(uint *)(param_1 + 0x3c) = uVar8;
        *(undefined1 *)((ulonglong)uVar8 + (longlong)pvVar4) = 0;
        memcpy(pvVar4,pvVar3,(ulonglong)uVar8);
      }
    }
    else {
      pWVar32 = (LPCWSTR)&DAT_180089844;
      param_1[0x3b] = (longlong)local_100;
      *(uint *)(param_1 + 0x3c) = local_f8;
      pWVar12 = local_100;
      if (local_f8 == 0) goto LAB_180051f53;
    }
LAB_18005206a:
    if (((uVar30 & 8) != 0) && (uVar30 = uVar30 & 0xfffffff7, pWVar12 != (LPCWSTR)&DAT_180089844)) {
      free(pWVar12);
    }
    if (pWVar32 != (LPCWSTR)&DAT_180089844) {
      free(pWVar32);
    }
  }
  if ((int)param_1[0x39] == 0) {
    FUN_18000a860((int *)&local_b8,&DAT_18008b088,(char *)param_2,param_3,0);
    uVar8 = uStack_b4;
    uVar29 = local_b8;
    if (0 < (int)uStack_b4) {
      FUN_18001fa40(&local_80,&DAT_18008ad70,param_2 + local_b8,(ulonglong)uStack_b4,
                    *(undefined1 *)(param_1[2] + 0x33),0,0x7fffffff);
      pWVar32 = local_80;
      if (local_78 != 0) {
        if (local_78 == 4) {
          iVar9 = strncmp((char *)local_80,"true",4);
          uVar35 = 0;
          if (iVar9 != 0) goto LAB_180052146;
        }
        else {
LAB_180052146:
          uVar35 = 1;
        }
        *(undefined1 *)((longlong)param_1 + 0x18c) = uVar35;
      }
      if (*(char *)((longlong)param_1 + 0x18c) != '\0') {
        FUN_18001fa40(&local_100,&DAT_18008ad90,param_2 + uVar29,(ulonglong)uVar8,
                      *(undefined1 *)(param_1[2] + 0x33),0,0x7fffffff);
        if ((undefined8 *)param_1[0x3e] != &DAT_180089844) {
          free((undefined8 *)param_1[0x3e]);
        }
        uVar29 = local_f8;
        pWVar12 = local_100;
        *(byte *)(param_1 + 0x40) = local_f0;
        *(uint *)((longlong)param_1 + 0x1fc) = uStack_f4;
        if (uStack_f4 == 0) {
          param_1[0x3f] = 0;
          param_1[0x3e] = (longlong)&DAT_180089844;
          *(byte *)(param_1 + 0x3a) = local_f0;
          _Memory = local_100;
LAB_180052247:
          *(undefined4 *)(param_1 + 0x39) = 0;
          *(undefined1 *)param_1[0x38] = 0;
        }
        else {
          uVar34 = (ulonglong)local_f8;
          _Memory = (LPCWSTR)&DAT_180089844;
          param_1[0x3e] = (longlong)local_100;
          *(uint *)(param_1 + 0x3f) = local_f8;
          *(byte *)(param_1 + 0x3a) = local_f0;
          if (((int)local_f8 < 1) ||
             ((*(uint *)((longlong)param_1 + 0x1cc) < local_f8 + 1 &&
              (uVar8 = FUN_180006060(param_1 + 0x38,local_f8 + 1), uVar8 == 0))))
          goto LAB_180052247;
          pvVar3 = (void *)param_1[0x38];
          *(uint *)(param_1 + 0x39) = uVar29;
          *(undefined1 *)((longlong)pvVar3 + uVar34) = 0;
          memcpy(pvVar3,pWVar12,uVar34);
        }
        if (_Memory != (LPCWSTR)&DAT_180089844) {
          free(_Memory);
        }
      }
      if (pWVar32 != (LPCWSTR)&DAT_180089844) {
        free(pWVar32);
      }
    }
    if (((int)param_1[0x39] == 0) &&
       (lVar13 = *(longlong *)
                  ((longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 8) + 0xe8 + param_1[2]),
       lVar13 != 0)) {
      in_stack_fffffffffffffea9 = 0;
      in_stack_fffffffffffffeaa = 0;
      lVar13 = FUN_1800015f8(*(longlong **)(lVar13 + 0x60),0,0x180088100,0x1800882b8,0);
      if (lVar13 != 0) {
        uVar29 = *(uint *)(lVar13 + 0x1c8);
        plVar18 = param_1 + 0x38;
        pvVar3 = *(void **)(lVar13 + 0x1c0);
        *(undefined1 *)(param_1 + 0x3a) = *(undefined1 *)(lVar13 + 0x1d0);
        if (((int)uVar29 < 1) ||
           ((*(uint *)((longlong)param_1 + 0x1cc) < uVar29 + 1 &&
            (uVar8 = FUN_180006060(plVar18,uVar29 + 1), uVar8 == 0)))) {
          *(undefined4 *)(param_1 + 0x39) = 0;
          *(undefined1 *)*plVar18 = 0;
        }
        else {
          pvVar4 = (void *)*plVar18;
          *(uint *)(param_1 + 0x39) = uVar29;
          *(undefined1 *)((ulonglong)uVar29 + (longlong)pvVar4) = 0;
          memcpy(pvVar4,pvVar3,(ulonglong)uVar29);
        }
        plVar2 = param_1 + 0x3e;
        if ((int)param_1[0x3f] == 0) {
          uVar29 = *(uint *)(param_1 + 0x39);
          pvVar3 = (void *)*plVar18;
          *(char *)(param_1 + 0x40) = (char)param_1[0x3a];
          if (((int)uVar29 < 1) ||
             ((*(uint *)((longlong)param_1 + 0x1fc) < uVar29 + 1 &&
              (uVar8 = FUN_180006060(plVar2,uVar29 + 1), uVar8 == 0)))) {
            *(undefined4 *)(param_1 + 0x3f) = 0;
            *(undefined1 *)*plVar2 = 0;
          }
          else {
            pvVar4 = (void *)*plVar2;
            *(uint *)(param_1 + 0x3f) = uVar29;
            *(undefined1 *)((ulonglong)uVar29 + (longlong)pvVar4) = 0;
            memcpy(pvVar4,pvVar3,(ulonglong)uVar29);
          }
        }
      }
    }
  }
  if ((int)param_1[0x3f] == 0) {
    if ((((*(char *)((longlong)param_1 + 0x18c) == '\0') &&
         (lVar13 = (longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 0xc) + param_1[2],
         *(longlong *)(lVar13 + 0x180) != 0)) && (*(int *)(lVar13 + 0xc0) == 0x10)) &&
       (iVar9 = _strnicmp(*(char **)(lVar13 + 0xb8),"application/json",0x10), iVar9 == 0)) {
      lVar13 = param_1[2];
      lVar20 = (longlong)*(int *)(*(longlong *)(lVar13 + 0x18) + 0xc);
      pcVar31 = *(char **)(lVar20 + 0x178 + lVar13);
      pcVar27 = &DAT_180089830;
      if (pcVar31 != (char *)0x0) {
        pcVar27 = pcVar31;
      }
      FUN_18000a860((int *)&local_b8,"client",pcVar27,*(longlong *)(lVar20 + 0x180 + lVar13),0);
      if (0 < (int)uStack_b4) {
        lVar13 = param_1[2];
        puVar28 = *(undefined **)
                   ((longlong)*(int *)(*(longlong *)(lVar13 + 0x18) + 0xc) + 0x178 + lVar13);
        if (puVar28 == (undefined *)0x0) {
          puVar28 = &DAT_180089830;
        }
        FUN_18001fa40(&local_100,&DAT_18008ad80,puVar28 + local_b8,(ulonglong)uStack_b4,
                      *(undefined1 *)(lVar13 + 0x33),0,0x7fffffff);
        if ((undefined8 *)param_1[0x3e] != &DAT_180089844) {
          free((undefined8 *)param_1[0x3e]);
        }
        *(byte *)(param_1 + 0x40) = local_f0;
        *(uint *)((longlong)param_1 + 0x1fc) = uStack_f4;
        if (uStack_f4 == 0) {
          uVar29 = 0;
          *(undefined4 *)((longlong)param_1 + 0x1fc) = 0;
          pWVar12 = (LPCWSTR)&DAT_180089844;
          pWVar32 = local_100;
        }
        else {
          pWVar32 = (LPCWSTR)&DAT_180089844;
          pWVar12 = local_100;
          uVar29 = local_f8;
        }
        param_1[0x3e] = (longlong)pWVar12;
        *(uint *)(param_1 + 0x3f) = uVar29;
        if (pWVar32 != (LPCWSTR)&DAT_180089844) {
          free(pWVar32);
        }
      }
    }
    if ((int)param_1[0x3f] == 0) {
      lVar13 = *(longlong *)
                ((longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 8) + 0xe8 + param_1[2]);
      if (lVar13 != 0) {
        in_stack_fffffffffffffea9 = 0;
        in_stack_fffffffffffffeaa = 0;
        lVar13 = FUN_1800015f8(*(longlong **)(lVar13 + 0x60),0,0x180088100,0x1800882b8,0);
        if (lVar13 != 0) {
          uVar29 = *(uint *)(lVar13 + 0x1f8);
          plVar18 = param_1 + 0x3e;
          pvVar3 = *(void **)(lVar13 + 0x1f0);
          *(undefined1 *)(param_1 + 0x40) = *(undefined1 *)(lVar13 + 0x200);
          if (((int)uVar29 < 1) ||
             ((*(uint *)((longlong)param_1 + 0x1fc) < uVar29 + 1 &&
              (uVar8 = FUN_180006060(plVar18,uVar29 + 1), uVar8 == 0)))) {
            *(undefined4 *)(param_1 + 0x3f) = 0;
            *(undefined1 *)*plVar18 = 0;
          }
          else {
            pvVar4 = (void *)*plVar18;
            *(uint *)(param_1 + 0x3f) = uVar29;
            *(undefined1 *)((ulonglong)uVar29 + (longlong)pvVar4) = 0;
            memcpy(pvVar4,pvVar3,(ulonglong)uVar29);
          }
        }
      }
      if ((int)param_1[0x3f] == 0) {
        FUN_1800301d0(&local_80,
                      (longlong *)
                      (param_1[2] +
                      (longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 0xc) + 0x160),
                      &DAT_18008ae28,0x1d);
        pWVar32 = local_80;
        if (local_78 != 0) {
          if (local_78 == 5) {
            iVar9 = strncmp((char *)local_80,"false",5);
            uVar35 = 0;
            if (iVar9 != 0) goto LAB_18005262e;
          }
          else {
LAB_18005262e:
            uVar35 = 1;
          }
          *(undefined1 *)((longlong)param_1 + 0x18c) = uVar35;
        }
        if (*(char *)((longlong)param_1 + 0x18c) == '\0') {
          uVar29 = *(uint *)(param_1 + 0x3c);
          plVar18 = param_1 + 0x3e;
          pvVar3 = (void *)param_1[0x3b];
          *(char *)(param_1 + 0x40) = (char)param_1[0x3d];
          if (((int)uVar29 < 1) ||
             ((*(uint *)((longlong)param_1 + 0x1fc) < uVar29 + 1 &&
              (uVar8 = FUN_180006060(plVar18,uVar29 + 1), uVar8 == 0)))) {
            *(undefined4 *)(param_1 + 0x3f) = 0;
            *(undefined1 *)*plVar18 = 0;
          }
          else {
            pvVar4 = (void *)*plVar18;
            *(uint *)(param_1 + 0x3f) = uVar29;
            *(undefined1 *)((ulonglong)uVar29 + (longlong)pvVar4) = 0;
            memcpy(pvVar4,pvVar3,(ulonglong)uVar29);
          }
        }
        if (pWVar32 != (LPCWSTR)&DAT_180089844) {
          free(pWVar32);
        }
      }
    }
  }
  FUN_18000a860((int *)&local_b8,"videoDetails",(char *)param_2,param_3,0);
  uVar8 = uStack_b4;
  uVar29 = local_b8;
  if (0 < (int)uStack_b4) {
    if (*(int *)(param_6 + 1) == 0) {
      FUN_18001fa40(&local_100,(byte *)"videoId",param_2 + local_b8,(ulonglong)uStack_b4,
                    *(undefined1 *)(param_1[2] + 0x33),0,0x7fffffff);
      if ((undefined8 *)*param_6 != &DAT_180089844) {
        free((undefined8 *)*param_6);
      }
      *(byte *)(param_6 + 2) = local_f0;
      *(uint *)((longlong)param_6 + 0xc) = uStack_f4;
      if (uStack_f4 == 0) {
        param_6[1] = 0;
        *param_6 = &DAT_180089844;
        if (local_100 != (LPCWSTR)&DAT_180089844) {
          free(local_100);
        }
      }
      else {
        *param_6 = local_100;
        *(uint *)(param_6 + 1) = local_f8;
      }
      lVar13 = param_1[2];
      FUN_18000c650(&local_b8,
                    (longlong *)
                    (lVar13 + 0x80 + (longlong)*(int *)(*(longlong *)(lVar13 + 0x18) + 8)),'\0');
      if ((*(int *)(param_6 + 1) != 0) && (0 < (int)uStack_b4)) {
        lVar13 = param_1[2];
        lVar20 = (longlong)*(int *)(*(longlong *)(lVar13 + 0x18) + 8);
        uVar10 = *(uint *)(lVar20 + 0x88 + lVar13);
        if (((int)uVar10 < 0) || (uVar24 = local_b8 + uStack_b4, uVar10 <= local_b8 + uStack_b4)) {
          uVar24 = uVar10;
        }
        local_d0 = *(byte *)(lVar20 + 0x90 + lVar13);
        pvVar3 = *(void **)(lVar20 + 0x80 + lVar13);
        local_cf = 0;
        if ((int)uVar24 < 1) {
LAB_180052867:
          local_e0 = (LPCWSTR)&DAT_180089844;
          uVar25 = 10;
          local_d8 = 0;
LAB_18005287d:
          uVar10 = FUN_180006060(&local_e0,uVar25);
          pWVar32 = local_e0;
          uVar24 = (uint)local_d8;
          if (uVar10 != 0) goto LAB_180052891;
        }
        else {
          uVar10 = uVar24 + 0x10;
          local_d8._4_4_ = uVar10;
          pWVar32 = malloc((ulonglong)uVar10);
          if (pWVar32 == (LPCWSTR)0x0) goto LAB_180052867;
          local_d8 = CONCAT44(local_d8._4_4_,uVar24);
          *(char *)((longlong)pWVar32 + (ulonglong)uVar24) = '\0';
          local_e0 = pWVar32;
          memcpy(pWVar32,pvVar3,(ulonglong)uVar24);
          uVar25 = uVar24 + 10;
          if (uVar10 < uVar25) goto LAB_18005287d;
LAB_180052891:
          uVar34 = (ulonglong)uVar24;
          uVar24 = uVar24 + 9;
          local_d8 = CONCAT44(local_d8._4_4_,uVar24);
          *(char *)(uVar34 + 9 + (longlong)pWVar32) = '\0';
          *(undefined8 *)(uVar34 + (longlong)pWVar32) = DAT_18008aef0;
          *(char *)(uVar34 + 8 + (longlong)pWVar32) = DAT_18008aef8;
        }
        uVar10 = *(uint *)(param_6 + 1);
        pvVar3 = (void *)*param_6;
        if (0 < (int)uVar10) {
          uVar25 = uVar10 * 3;
          if (((int)*(char *)(param_6 + 2) << 8 | (int)(char)local_d0) != 0x102) {
            uVar25 = uVar10;
          }
          uVar21 = uVar25 + 1 + uVar24;
          uVar25 = uVar24;
          if (local_d8._4_4_ < uVar21) {
            uVar21 = FUN_180006060(&local_e0,uVar21);
            pWVar32 = local_e0;
            uVar24 = (uint)local_d8;
            uVar25 = (uint)local_d8;
            if (uVar21 == 0) goto LAB_18005291b;
          }
          uVar24 = uVar25 + uVar10;
          ((char *)((ulonglong)uVar25 + (longlong)pWVar32))[uVar10] = '\0';
          memcpy((char *)((ulonglong)uVar25 + (longlong)pWVar32),pvVar3,(ulonglong)uVar10);
        }
LAB_18005291b:
        local_a0 = local_d0;
        local_9f = 0;
        if (local_d8._4_4_ == 0) {
          local_b0 = (LPCWSTR)&DAT_180089844;
          local_a8 = 0;
          if (pWVar32 != (LPCWSTR)&DAT_180089844) {
            free(pWVar32);
          }
        }
        else {
          local_a8 = CONCAT44(local_d8._4_4_,uVar24);
          local_b0 = pWVar32;
        }
        in_stack_fffffffffffffea9 = 4;
        FUN_18004b480(*(longlong *)(param_1[2] + 0x20),param_1[2],(undefined8 **)&local_b0,param_5,
                      0x400,' ',(longlong *)0x0);
        if (local_b0 != (LPCWSTR)&DAT_180089844) {
          free(local_b0);
        }
      }
    }
    FUN_18001fa40(&local_100,(byte *)"title",param_2 + uVar29,(ulonglong)uVar8,
                  *(undefined1 *)(param_1[2] + 0x33),0,0x7fffffff);
    pWVar32 = local_100;
    if (((local_f8 != 0) &&
        (lVar13 = (longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 8) + param_1[2],
        local_f8 != 0)) && ((*(byte *)(lVar13 + 0xe0) <= param_4 || (*(int *)(lVar13 + 0xd0) == 0)))
       ) {
      *(byte *)(lVar13 + 0xe0) = param_4;
      in_stack_fffffffffffffea9 = 0;
      in_stack_fffffffffffffeaa = 0;
      FUN_180007aa0((longlong *)(lVar13 + 200),local_100,local_f8,local_f0,0);
    }
    if (pWVar32 != (LPCWSTR)&DAT_180089844) {
      free(pWVar32);
    }
  }
  if (*(int *)(param_6 + 1) != 0) {
    ppuVar14 = (undefined8 **)(**(code **)(*param_1 + 0x30))(param_1,&local_80,param_6);
    in_stack_fffffffffffffea9 = 4;
    FUN_18004b480(*(longlong *)(param_1[2] + 0x20),param_1[2],ppuVar14,param_5,0x400,'@',
                  (longlong *)0x0);
    if (local_80 != (LPCWSTR)&DAT_180089844) {
      free(local_80);
    }
  }
  if ((((int)local_50[0] == 0) || ((char)param_1[5] != '\x05')) ||
     (uVar29 = (uint)local_c0 >> 5, (uVar29 & 1) == 0)) {
    puVar15 = (ulonglong *)FUN_18000a860((int *)&local_c0,&DAT_18008afa0,(char *)param_2,param_3,0);
    uVar34 = *puVar15;
    uVar29 = (uint)(uVar34 >> 0x20);
    if ((int)uVar29 < 1) {
      in_stack_fffffffffffffea9 = 0;
      in_stack_fffffffffffffeaa = 0;
      local_c0 = uVar34;
      puVar15 = (ulonglong *)
                FUN_18000a1c0((int *)&local_80,&DAT_18008af80,param_2,param_3,0,0x7fffffff,'\0');
      uVar34 = *puVar15;
      uVar29 = (uint)(uVar34 >> 0x20);
    }
    else {
      param_8 = 1;
    }
    uVar8 = DAT_180088030;
    puVar28 = PTR_DAT_180088028;
    local_c0 = uVar34;
    if ((int)uVar29 < 1) goto LAB_180052fd3;
    if (param_8 == 0) {
      local_e8[0] = uVar30 | 0x20;
      ppWVar16 = (LPCWSTR *)
                 FUN_18000ac00((longlong *)&local_80,param_2 + (uVar34 & 0xffffffff),uVar29,
                               *(undefined1 *)(param_1[2] + 0x33));
      pWVar32 = *ppWVar16;
      pWVar12 = local_68;
    }
    else {
      local_e8[0] = uVar30 | 0x10;
      uVar23 = (ulonglong)DAT_180088030;
      local_58 = (ushort)DAT_180088038;
      if (0 < (int)DAT_180088030) {
        local_60._4_4_ = DAT_180088030 + 0x10;
        pWVar32 = malloc((ulonglong)(DAT_180088030 + 0x10));
        if (pWVar32 != (LPCWSTR)0x0) {
          local_60 = CONCAT44(local_60._4_4_,uVar8);
          *(char *)((longlong)pWVar32 + uVar23) = '\0';
          local_68 = pWVar32;
          memcpy(pWVar32,puVar28,(ulonglong)uVar8);
          ppWVar16 = &local_68;
          pWVar12 = pWVar32;
          goto LAB_180052c2f;
        }
      }
      local_68 = (LPCWSTR)&DAT_180089844;
      pWVar32 = (LPCWSTR)&DAT_180089844;
      local_60 = 0;
      ppWVar16 = &local_68;
      pWVar12 = (LPCWSTR)&DAT_180089844;
    }
LAB_180052c2f:
    uVar29 = *(uint *)(ppWVar16 + 1);
    uVar23 = (ulonglong)uVar29;
    if (((int)uVar29 < 1) || (pbVar17 = malloc((ulonglong)(uVar29 + 0x10)), pbVar17 == (byte *)0x0))
    {
      uVar23 = 0;
      pbVar17 = (byte *)&DAT_180089844;
    }
    else {
      pbVar17[uVar23] = 0;
      memcpy(pbVar17,pWVar32,(ulonglong)uVar29);
    }
    uVar29 = local_e8[0];
    if (((local_e8[0] & 0x20) != 0) &&
       (uVar29 = local_e8[0] & 0xffffffdf, local_80 != (LPCWSTR)&DAT_180089844)) {
      free(local_80);
    }
    if (((uVar29 & 0x10) != 0) && (pWVar12 != (LPCWSTR)&DAT_180089844)) {
      free(pWVar12);
    }
    pbVar26 = pbVar17;
    if (param_8 != 0) {
      uVar23 = local_c0 >> 0x20;
      pbVar26 = param_2 + (uVar34 & 0xffffffff);
    }
    FUN_18001fa40(&local_100,(byte *)"title",pbVar26,uVar23,*(undefined1 *)(param_1[2] + 0x33),0,
                  0x7fffffff);
    if (((local_f8 != 0) &&
        (lVar13 = (longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 8) + param_1[2],
        local_f8 != 0)) && ((*(byte *)(lVar13 + 0xe0) <= param_4 || (*(int *)(lVar13 + 0xd0) == 0)))
       ) {
      *(byte *)(lVar13 + 0xe0) = param_4;
      in_stack_fffffffffffffea9 = 0;
      in_stack_fffffffffffffeaa = 0;
      FUN_180007aa0((longlong *)(lVar13 + 200),local_100,local_f8,local_f0,0);
    }
    bVar5 = *(byte *)(param_1[2] + 0x33);
    puVar15 = (ulonglong *)FUN_18000a860((int *)local_50,&DAT_18008afc8,(char *)pbVar26,uVar23,1);
    local_c0 = *puVar15;
    uVar34 = local_c0 >> 0x20;
    local_88 = (ushort)bVar5;
    iVar9 = (int)(local_c0 >> 0x20);
    if (iVar9 < 1) {
LAB_180052e18:
      local_98 = (char *)&DAT_180089844;
      local_90 = 0;
LAB_180052e33:
      param_8 = 0;
    }
    else {
      local_90._4_4_ = iVar9 + 0x10;
      local_98 = malloc((ulonglong)local_90._4_4_);
      if (local_98 == (char *)0x0) goto LAB_180052e18;
      local_90 = CONCAT44(local_90._4_4_,iVar9);
      local_98[uVar34] = '\0';
      memcpy(local_98,pbVar26 + (local_c0 & 0xffffffff),uVar34);
      if ((uint)local_90 == 0) goto LAB_180052e33;
      param_8 = FUN_180056f00(param_1,(ulonglong *)&local_98,param_6,param_5,param_7);
      local_108 = (uint)param_8;
    }
    FUN_18001fa40(&local_e0,&DAT_18008b058,pbVar26,uVar23,*(undefined1 *)(param_1[2] + 0x33),0,
                  0x7fffffff);
    if ((uint)local_d8 != 0) {
      in_stack_fffffffffffffea9 = 0;
      in_stack_fffffffffffffeaa = 0;
      plVar18 = FUN_180057e40(param_1,(undefined8 **)&local_e0,param_6,param_5,0,0,'\0',0,1,'\0',
                              '\0',0,0,0);
      *(short *)((longlong)param_1 + 0x2e) =
           *(short *)((longlong)param_1 + 0x2e) + (ushort)(plVar18 != (longlong *)0x0);
    }
    bVar5 = *(byte *)(param_1[2] + 0x33);
    puVar15 = (ulonglong *)FUN_18000a860((int *)&local_c0,"formats",(char *)pbVar26,uVar23,1);
    uVar34 = *puVar15;
    local_9f = 0;
    iVar9 = (int)(uVar34 >> 0x20);
    local_a0 = bVar5;
    if (iVar9 < 1) {
LAB_180052f75:
      local_b0 = (LPCWSTR)&DAT_180089844;
      local_a8 = 0;
    }
    else {
      local_a8._4_4_ = iVar9 + 0x10U;
      local_b0 = malloc((ulonglong)(iVar9 + 0x10U));
      if (local_b0 == (LPCWSTR)0x0) goto LAB_180052f75;
      local_a8 = CONCAT44(local_a8._4_4_,iVar9);
      *(char *)((longlong)local_b0 + (uVar34 >> 0x20)) = '\0';
      memcpy(local_b0,pbVar26 + (uVar34 & 0xffffffff),uVar34 >> 0x20);
      if ((int)local_a8 != 0) {
        bVar5 = FUN_180056f00(param_1,(ulonglong *)&local_b0,param_6,param_5,param_7);
        local_108 = (uint)(byte)((char)local_108 + bVar5);
      }
      if (local_b0 != (LPCWSTR)&DAT_180089844) {
        free(local_b0);
      }
    }
    if (local_e0 != (LPCWSTR)&DAT_180089844) {
      free(local_e0);
    }
    if (local_98 != (char *)&DAT_180089844) {
      free(local_98);
    }
    if (local_100 != (LPCWSTR)&DAT_180089844) {
      free(local_100);
    }
    if (pbVar17 != (byte *)&DAT_180089844) {
      free(pbVar17);
    }
  }
  else {
LAB_180052fd3:
    puVar15 = (ulonglong *)FUN_18000a860((int *)&local_c0,&DAT_18008afb0,(char *)param_2,param_3,0);
    uVar34 = *puVar15;
    if ((int)(uVar34 >> 0x20) < 1) {
      FUN_18001fa40(&local_100,(byte *)"title",param_2,param_3,*(undefined1 *)(param_1[2] + 0x33),0,
                    0x7fffffff);
      pWVar32 = local_100;
      if (((local_f8 != 0) &&
          (lVar13 = (longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 8) + param_1[2],
          local_f8 != 0)) &&
         ((*(byte *)(lVar13 + 0xe0) <= param_4 || (*(int *)(lVar13 + 0xd0) == 0)))) {
        *(byte *)(lVar13 + 0xe0) = param_4;
        in_stack_fffffffffffffea9 = 0;
        in_stack_fffffffffffffeaa = 0;
        FUN_180007aa0((longlong *)(lVar13 + 200),local_100,local_f8,local_f0,0);
      }
      FUN_18001fa40(&local_80,&DAT_18008afd8,param_2,param_3,*(undefined1 *)(param_1[2] + 0x33),0,
                    0x7fffffff);
      if (local_78 == 0) {
        param_8 = 0;
      }
      else {
        param_8 = FUN_180056750(param_1,(longlong *)&local_80,param_6,param_5,param_7);
        local_108 = (uint)param_8;
      }
      FUN_18001fa40(&local_68,&DAT_18008b018,param_2,param_3,*(undefined1 *)(param_1[2] + 0x33),0,
                    0x7fffffff);
      if ((int)local_60 != 0) {
        bVar5 = FUN_180056750(param_1,(longlong *)&local_68,param_6,param_5,param_7);
        local_108 = (uint)(byte)((char)local_108 + bVar5);
      }
      if (local_68 != (LPCWSTR)&DAT_180089844) {
        free(local_68);
      }
      if (local_80 != (LPCWSTR)&DAT_180089844) {
        free(local_80);
      }
      if (pWVar32 != (LPCWSTR)&DAT_180089844) {
        free(pWVar32);
      }
    }
    else {
      bVar5 = *(byte *)(param_1[2] + 0x33);
      pbVar17 = param_2 + (uVar34 & 0xffffffff);
      puVar15 = (ulonglong *)
                FUN_18000a860((int *)&local_c0,&DAT_18008afe8,(char *)pbVar17,uVar34 >> 0x20,1);
      uVar23 = *puVar15;
      local_88 = (ushort)bVar5;
      iVar9 = (int)(uVar23 >> 0x20);
      if (iVar9 < 1) {
LAB_1800530a3:
        local_98 = (char *)&DAT_180089844;
        local_90 = 0;
LAB_1800530bb:
        param_8 = 0;
      }
      else {
        local_90._4_4_ = iVar9 + 0x10U;
        local_98 = malloc((ulonglong)(iVar9 + 0x10U));
        if (local_98 == (char *)0x0) goto LAB_1800530a3;
        local_90 = CONCAT44(local_90._4_4_,iVar9);
        local_98[uVar23 >> 0x20] = '\0';
        memcpy(local_98,pbVar17 + (uVar23 & 0xffffffff),uVar23 >> 0x20);
        if ((uint)local_90 == 0) goto LAB_1800530bb;
        param_8 = FUN_180056f00(param_1,(ulonglong *)&local_98,param_6,param_5,param_7);
        local_108 = (uint)param_8;
      }
      bVar5 = *(byte *)(param_1[2] + 0x33);
      puVar15 = (ulonglong *)
                FUN_18000a860((int *)&local_c0,&DAT_18008b000,(char *)pbVar17,uVar34 >> 0x20,1);
      uVar34 = *puVar15;
      local_9f = 0;
      iVar9 = (int)(uVar34 >> 0x20);
      local_a0 = bVar5;
      if (iVar9 < 1) {
LAB_18005316f:
        local_b0 = (LPCWSTR)&DAT_180089844;
        local_a8 = 0;
      }
      else {
        local_a8._4_4_ = iVar9 + 0x10U;
        local_b0 = malloc((ulonglong)(iVar9 + 0x10U));
        if (local_b0 == (LPCWSTR)0x0) goto LAB_18005316f;
        local_a8 = CONCAT44(local_a8._4_4_,iVar9);
        *(char *)((uVar34 >> 0x20) + (longlong)local_b0) = '\0';
        memcpy(local_b0,pbVar17 + (uVar34 & 0xffffffff),uVar34 >> 0x20);
        if ((int)local_a8 != 0) {
          bVar5 = FUN_180056f00(param_1,(ulonglong *)&local_b0,param_6,param_5,param_7);
          local_108 = (uint)(byte)((char)local_108 + bVar5);
        }
        if (local_b0 != (LPCWSTR)&DAT_180089844) {
          free(local_b0);
        }
      }
      if (local_98 != (char *)&DAT_180089844) {
        free(local_98);
      }
    }
  }
  bVar5 = *(byte *)(param_1[2] + 0x33);
  local_c8 = bVar5;
  puVar15 = (ulonglong *)FUN_18000a860((int *)&local_c0,"captionTracks",(char *)param_2,param_3,1);
  local_9f = 0;
  uVar34 = *puVar15;
  uVar23 = uVar34 >> 0x20;
  iVar9 = (int)(uVar34 >> 0x20);
  local_a0 = bVar5;
  if (iVar9 < 1) {
LAB_1800533de:
    uVar23 = 0;
    local_b0 = (LPCWSTR)&DAT_180089844;
    local_50[0] = 0;
    pWVar32 = (LPCWSTR)&DAT_180089844;
    local_a8 = 0;
  }
  else {
    local_50[0] = uVar23;
    local_a8._4_4_ = iVar9 + 0x10U;
    pWVar32 = malloc((ulonglong)(iVar9 + 0x10U));
    if (pWVar32 == (LPCWSTR)0x0) goto LAB_1800533de;
    local_a8 = CONCAT44(local_a8._4_4_,iVar9);
    *(undefined1 *)(uVar23 + (longlong)pWVar32) = 0;
    local_b0 = pWVar32;
    memcpy(pWVar32,param_2 + (uVar34 & 0xffffffff),uVar23);
  }
  uVar34 = 0;
  if ((int)uVar23 != 0) {
LAB_18005340b:
    do {
      local_e8[0] = (uint)uVar34;
      do {
        do {
          uVar29 = 0;
          uVar30 = (uint)uVar34;
          if (uVar30 < (uint)uVar23) {
            uVar34 = (ulonglong)*(byte *)(uVar34 + (longlong)pWVar32);
          }
          else {
            uVar34 = 0;
          }
          if ((*(byte *)(&DAT_18006e420 + uVar34) & 1) != 0) {
            uVar34 = (ulonglong)(uVar30 + 1);
            goto LAB_18005340b;
          }
          if ((char)uVar34 == '{') {
            uVar30 = uVar30 + 1;
            local_e8[0] = uVar30;
          }
          else {
            uVar30 = 0xffffffff;
          }
          if ((int)uVar30 < 0) goto LAB_1800538a6;
          local_100 = (LPCWSTR)&DAT_180089844;
          local_f8 = 0;
          uStack_f4 = 0;
          local_f0 = 0;
          uStack_ef = 0;
          local_68 = (LPCWSTR)&DAT_180089844;
          local_60 = 0;
          pcVar31 = (char *)&DAT_180089844;
          local_58 = 0;
          local_98 = (char *)&DAT_180089844;
          local_90 = 0;
          local_88 = 0x100;
          local_c0 = 0;
          uVar19 = FUN_18000af00((ulonglong *)&local_b0,local_e8,(longlong *)&local_100,
                                 (uint *)&local_c0);
          uVar34 = local_50[0];
          cVar6 = (char)uVar19;
          pWVar12 = local_100;
          uVar30 = local_f8;
          while (local_100 = pWVar12, local_f8 = uVar30, '\0' < cVar6) {
            uVar8 = (uint)uVar19 & 0xff;
            if ((uVar30 == 7) &&
               (iVar9 = strncmp((char *)pWVar12,"baseUrl",7), bVar33 = local_c8,
               bVar5 = DAT_180088038, puVar28 = PTR_DAT_180088028, iVar9 == 0)) {
              uVar29 = (uint)(local_c0 >> 0x20);
              if (uVar8 == 1) {
LAB_18005358d:
                uVar23 = local_c0 >> 0x20;
                local_d0 = local_c8;
                local_cf = 0;
                if (0 < (int)uVar29) {
                  uVar29 = uVar29 + 0x10;
                  local_d8 = CONCAT44(uVar29,(uint)local_d8);
                  pWVar32 = malloc((ulonglong)uVar29);
                  if (pWVar32 != (LPCWSTR)0x0) {
                    puVar28 = (undefined *)((local_c0 & 0xffffffff) + (longlong)local_b0);
                    bVar5 = bVar33;
LAB_1800535c3:
                    local_d8 = CONCAT44(local_d8._4_4_,(int)uVar23);
                    *(char *)((longlong)pWVar32 + uVar23) = '\0';
                    local_e0 = pWVar32;
                    memcpy(pWVar32,puVar28,uVar23);
                    goto LAB_1800535f3;
                  }
                }
LAB_1800535da:
                local_d8 = 0;
                uVar23 = 0;
                local_e0 = (LPCWSTR)&DAT_180089844;
                pWVar32 = (LPCWSTR)&DAT_180089844;
                uVar29 = 0;
                bVar5 = bVar33;
              }
              else {
                if (uVar8 != 2) {
                  if (uVar8 == 4) goto LAB_18005358d;
                  uVar23 = (ulonglong)DAT_180088030;
                  local_d0 = DAT_180088038;
                  local_cf = 0;
                  bVar33 = bVar5;
                  if (0 < (int)DAT_180088030) {
                    uVar29 = DAT_180088030 + 0x10;
                    local_d8 = CONCAT44(uVar29,(uint)local_d8);
                    pWVar32 = malloc((ulonglong)uVar29);
                    if (pWVar32 != (LPCWSTR)0x0) goto LAB_1800535c3;
                  }
                  goto LAB_1800535da;
                }
                pbVar17 = (byte *)((longlong)pWVar32 + (local_c0 & 0xffffffff));
                if ((uint)uVar34 < (uint)local_c0) {
                  pbVar17 = (byte *)&DAT_180089844;
                }
                FUN_18000ac00((longlong *)&local_e0,pbVar17,uVar29,local_c8);
                uVar23 = local_d8 & 0xffffffff;
                pWVar32 = local_e0;
                uVar29 = local_d8._4_4_;
                bVar5 = local_d0;
              }
LAB_1800535f3:
              if (local_68 != (LPCWSTR)&DAT_180089844) {
                free(local_68);
              }
              local_58 = CONCAT11(local_58._1_1_,bVar5);
              if (uVar29 == 0) {
                local_60 = 0;
                local_68 = (LPCWSTR)&DAT_180089844;
                if (pWVar32 != (LPCWSTR)&DAT_180089844) {
                  free(pWVar32);
                }
                uVar29 = (uint)local_90;
              }
              else {
                local_60 = CONCAT44(uVar29,(int)uVar23);
                local_e0 = (LPCWSTR)&DAT_180089844;
                local_d8 = 0;
                uVar29 = (uint)local_90;
                local_68 = pWVar32;
              }
            }
            else if ((uVar30 == 0xc) &&
                    (iVar9 = strncmp((char *)pWVar12,"languageCode",0xc), iVar9 == 0)) {
              plVar18 = FUN_18004c100((longlong *)&local_80,(longlong *)&local_b0,(char)uVar19,
                                      local_c0);
              if (pcVar31 != (char *)&DAT_180089844) {
                free(pcVar31);
              }
              local_88 = CONCAT11(local_88._1_1_,(char)plVar18[2]);
              if (*(int *)((longlong)plVar18 + 0xc) == 0) {
                local_98 = (char *)&DAT_180089844;
                local_90 = 0;
                uVar29 = 0;
              }
              else {
                local_98 = (char *)*plVar18;
                uVar29 = *(uint *)(plVar18 + 1);
                plVar18[1] = 0;
                local_90 = CONCAT44(*(int *)((longlong)plVar18 + 0xc),uVar29);
                *plVar18 = (longlong)&DAT_180089844;
              }
              pcVar31 = local_98;
              if (local_80 != (LPCWSTR)&DAT_180089844) {
                free(local_80);
              }
            }
            uVar19 = FUN_18000af00((ulonglong *)&local_b0,local_e8,(longlong *)&local_100,
                                   (uint *)&local_c0);
            uVar23 = local_50[0];
            pWVar32 = local_b0;
            pWVar12 = local_100;
            uVar30 = local_f8;
            cVar6 = (char)uVar19;
          }
          if ((int)local_60 != 0) {
            uVar30 = FUN_180006cd0((longlong *)&local_98,0x2d,0,0xffffffff,'\0');
            if (uVar30 < uVar29) {
              pcVar31[uVar30] = '\0';
              uVar29 = uVar30;
            }
            lVar13 = *(longlong *)
                      ((longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 8) + 0x68 + param_1[2])
            ;
            if ((uVar29 == *(uint *)(lVar13 + 0x340)) &&
               (iVar9 = _strnicmp(pcVar31,*(char **)(lVar13 + 0x338),(ulonglong)uVar29), iVar9 == 0)
               ) {
              FUN_1800068f0((longlong *)&local_68,",","%2C");
              FUN_18004d000(param_1[2],(longlong *)&local_68,param_6,0,param_7,0);
            }
          }
          if (pcVar31 != (char *)&DAT_180089844) {
            free(pcVar31);
          }
          if (local_68 != (LPCWSTR)&DAT_180089844) {
            free(local_68);
          }
          if (local_100 != (LPCWSTR)&DAT_180089844) {
            free(local_100);
          }
          while( true ) {
            uVar34 = (ulonglong)local_e8[0];
            if (local_e8[0] < (uint)uVar23) {
              uVar22 = (ulonglong)*(byte *)(uVar34 + (longlong)local_b0);
            }
            else {
              uVar22 = 0;
            }
            if ((*(byte *)(&DAT_18006e420 + uVar22) & 1) == 0) break;
            local_e8[0] = local_e8[0] + 1;
          }
          pWVar32 = local_b0;
        } while ((char)uVar22 != '}');
        do {
          uVar29 = local_e8[0];
          local_e8[0] = uVar29 + 1;
          uVar34 = (ulonglong)local_e8[0];
          if (local_e8[0] < (uint)uVar23) {
            uVar22 = (ulonglong)*(byte *)(uVar34 + (longlong)local_b0);
          }
          else {
            uVar22 = 0;
          }
        } while ((*(byte *)(&DAT_18006e420 + uVar22) & 1) != 0);
      } while ((char)uVar22 != ',');
      uVar34 = (ulonglong)(uVar29 + 2);
    } while( true );
  }
LAB_1800538a6:
  switch((char)param_1[5]) {
  case '\0':
    plVar18 = param_1 + 0x15;
    if ((int)param_1[0x16] == 0) {
      uVar29 = *(uint *)(param_6 + 1);
      pvVar3 = (void *)*param_6;
      *(undefined1 *)(param_1 + 0x17) = *(undefined1 *)(param_6 + 2);
      if (((int)uVar29 < 1) ||
         ((*(uint *)((longlong)param_1 + 0xb4) < uVar29 + 1 &&
          (uVar30 = FUN_180006060(plVar18,uVar29 + 1), uVar30 == 0)))) {
        *(undefined4 *)(param_1 + 0x16) = 0;
        *(undefined1 *)*plVar18 = 0;
      }
      else {
        pvVar4 = (void *)*plVar18;
        *(uint *)(param_1 + 0x16) = uVar29;
        *(undefined1 *)((ulonglong)uVar29 + (longlong)pvVar4) = 0;
        memcpy(pvVar4,pvVar3,(ulonglong)uVar29);
      }
    }
    FUN_1800301d0(&local_100,
                  (longlong *)
                  (param_1[2] + (longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 0xc) + 0x160),
                  "Authorization",0xd);
    lVar13 = *(longlong *)
              ((longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 8) + 0x68 + param_1[2]);
    local_80 = local_100;
    if (*(int *)(lVar13 + 1000) == 0) {
      if (*(undefined8 **)(lVar13 + 0x3e0) != &DAT_180089844) {
        free(*(undefined8 **)(lVar13 + 0x3e0));
      }
      *(byte *)(lVar13 + 0x3f0) = local_f0;
      *(uint *)(lVar13 + 0x3ec) = uStack_f4;
      if (uStack_f4 != 0) {
        *(LPCWSTR *)(lVar13 + 0x3e0) = local_100;
        *(uint *)(lVar13 + 1000) = local_f8;
        break;
      }
      *(undefined8 **)(lVar13 + 0x3e0) = &DAT_180089844;
      *(undefined8 *)(lVar13 + 1000) = 0;
      local_80 = local_100;
    }
    goto LAB_1800539cf;
  default:
    goto switchD_1800538c0_caseD_1;
  case '\x02':
    plVar18 = FUN_18001fa40(&local_80,(byte *)"encryptedHostFlags",param_2,param_3,
                            *(undefined1 *)(param_1[2] + 0x33),0,0x7fffffff);
    if ((undefined8 *)param_1[0xc] != &DAT_180089844) {
      free((undefined8 *)param_1[0xc]);
    }
    *(char *)(param_1 + 0xe) = (char)plVar18[2];
    iVar9 = *(int *)((longlong)plVar18 + 0xc);
    *(int *)((longlong)param_1 + 0x6c) = iVar9;
    if (iVar9 == 0) {
      param_1[0xc] = (longlong)&DAT_180089844;
      param_1[0xd] = 0;
    }
    else {
      param_1[0xc] = *plVar18;
      *(int *)(param_1 + 0xd) = (int)plVar18[1];
      plVar18[1] = 0;
      *plVar18 = (longlong)&DAT_180089844;
    }
    if (local_80 != (LPCWSTR)&DAT_180089844) {
      free(local_80);
    }
    plVar18 = FUN_18001fa40(&local_80,(byte *)"embeddedPlayerEncryptedContext",param_2,param_3,
                            *(undefined1 *)(param_1[2] + 0x33),0,0x7fffffff);
    if ((undefined8 *)param_1[0xf] != &DAT_180089844) {
      free((undefined8 *)param_1[0xf]);
    }
    *(char *)(param_1 + 0x11) = (char)plVar18[2];
    iVar9 = *(int *)((longlong)plVar18 + 0xc);
    *(int *)((longlong)param_1 + 0x84) = iVar9;
    if (iVar9 == 0) {
      param_1[0x10] = 0;
      param_1[0xf] = (longlong)&DAT_180089844;
    }
    else {
      param_1[0xf] = *plVar18;
      *(int *)(param_1 + 0x10) = (int)plVar18[1];
      plVar18[1] = 0;
      *plVar18 = (longlong)&DAT_180089844;
    }
    goto LAB_1800539cf;
  case '\x05':
  case '\v':
    plVar18 = FUN_18001fa40(&local_80,&DAT_18008b038,param_2,param_3,
                            *(undefined1 *)(param_1[2] + 0x33),0,0x7fffffff);
    if ((undefined8 *)param_1[0x12] != &DAT_180089844) {
      free((undefined8 *)param_1[0x12]);
    }
    *(char *)(param_1 + 0x14) = (char)plVar18[2];
    iVar9 = *(int *)((longlong)plVar18 + 0xc);
    *(int *)((longlong)param_1 + 0x9c) = iVar9;
    if (iVar9 == 0) {
      param_1[0x12] = (longlong)&DAT_180089844;
      param_1[0x13] = 0;
    }
    else {
      param_1[0x12] = *plVar18;
      *(int *)(param_1 + 0x13) = (int)plVar18[1];
      *plVar18 = (longlong)&DAT_180089844;
      plVar18[1] = 0;
    }
LAB_1800539cf:
    if (local_80 != (LPCWSTR)&DAT_180089844) {
      free(local_80);
    }
    break;
  case '\x06':
  case '\f':
    uVar34 = FUN_180012a80(param_1[2],"idmhlstomp4",'\x01');
    local_108 = (uint)uVar34;
    if ((char)uVar34 != '\0') {
      if (pWVar32 != (LPCWSTR)&DAT_180089844) {
        free(pWVar32);
      }
      puVar11 = (undefined8 *)*param_6;
      goto LAB_180054002;
    }
    break;
  case '\b':
  case '\n':
switchD_1800538c0_caseD_8:
    *(undefined1 *)(param_1 + 0x1b) = 0;
    goto switchD_1800538c0_caseD_1;
  case '\t':
    if ((int)param_1[0x29] == 0) goto switchD_1800538c0_caseD_8;
    plVar18 = FUN_18001fa40(&local_80,&DAT_18008ad80,param_2,param_3,
                            *(undefined1 *)(param_1[2] + 0x33),0,0x7fffffff);
    if ((undefined8 *)param_1[0x1c] != &DAT_180089844) {
      free((undefined8 *)param_1[0x1c]);
    }
    *(char *)(param_1 + 0x1e) = (char)plVar18[2];
    iVar9 = *(int *)((longlong)plVar18 + 0xc);
    *(int *)((longlong)param_1 + 0xec) = iVar9;
    if (iVar9 == 0) {
      param_1[0x1c] = (longlong)&DAT_180089844;
      param_1[0x1d] = 0;
    }
    else {
      param_1[0x1c] = *plVar18;
      *(int *)(param_1 + 0x1d) = (int)plVar18[1];
      plVar18[1] = 0;
      *plVar18 = (longlong)&DAT_180089844;
    }
    if (local_80 != (LPCWSTR)&DAT_180089844) {
      free(local_80);
    }
    plVar18 = FUN_18001fa40(&local_80,&DAT_18008ada0,param_2,param_3,
                            *(undefined1 *)(param_1[2] + 0x33),0,0x7fffffff);
    if ((undefined8 *)param_1[0x1f] != &DAT_180089844) {
      free((undefined8 *)param_1[0x1f]);
    }
    *(char *)(param_1 + 0x21) = (char)plVar18[2];
    iVar9 = *(int *)((longlong)plVar18 + 0xc);
    *(int *)((longlong)param_1 + 0x104) = iVar9;
    if (iVar9 == 0) {
      param_1[0x1f] = (longlong)&DAT_180089844;
      param_1[0x20] = 0;
    }
    else {
      param_1[0x1f] = *plVar18;
      *(int *)(param_1 + 0x20) = (int)plVar18[1];
      plVar18[1] = 0;
      *plVar18 = (longlong)&DAT_180089844;
    }
    if (local_80 != (LPCWSTR)&DAT_180089844) {
      free(local_80);
    }
    plVar18 = FUN_18001fa40(&local_80,&DAT_18008adb8,param_2,param_3,
                            *(undefined1 *)(param_1[2] + 0x33),0,0x7fffffff);
    if ((undefined8 *)param_1[0x22] != &DAT_180089844) {
      free((undefined8 *)param_1[0x22]);
    }
    *(char *)(param_1 + 0x24) = (char)plVar18[2];
    iVar9 = *(int *)((longlong)plVar18 + 0xc);
    *(int *)((longlong)param_1 + 0x11c) = iVar9;
    if (iVar9 == 0) {
      param_1[0x22] = (longlong)&DAT_180089844;
      param_1[0x23] = 0;
    }
    else {
      param_1[0x22] = *plVar18;
      *(int *)(param_1 + 0x23) = (int)plVar18[1];
      plVar18[1] = 0;
      *plVar18 = (longlong)&DAT_180089844;
    }
    if (local_80 != (LPCWSTR)&DAT_180089844) {
      free(local_80);
    }
    plVar18 = FUN_18001fa40(&local_80,(byte *)"remoteHost",param_2,param_3,
                            *(undefined1 *)(param_1[2] + 0x33),0,0x7fffffff);
    if ((undefined8 *)param_1[0x25] != &DAT_180089844) {
      free((undefined8 *)param_1[0x25]);
    }
    *(char *)(param_1 + 0x27) = (char)plVar18[2];
    iVar9 = *(int *)((longlong)plVar18 + 0xc);
    *(int *)((longlong)param_1 + 0x134) = iVar9;
    if (iVar9 == 0) {
      param_1[0x25] = (longlong)&DAT_180089844;
      param_1[0x26] = 0;
    }
    else {
      param_1[0x25] = *plVar18;
      *(int *)(param_1 + 0x26) = (int)plVar18[1];
      plVar18[1] = 0;
      *plVar18 = (longlong)&DAT_180089844;
    }
    if (local_80 != (LPCWSTR)&DAT_180089844) {
      free(local_80);
    }
    if (((int)param_1[0x1d] == 0) || ((int)param_1[0x23] == 0)) {
      *(undefined1 *)(param_1 + 0x1b) = 0;
    }
    else {
      *(undefined1 *)(param_1 + 0x1b) = 1;
    }
  }
LAB_180053e0f:
  if (param_8 != 0) {
    if (param_7 == 0) {
      iVar9 = FUN_180058950((longlong)param_1,param_5);
      if (iVar9 == 0) goto LAB_180053f6e;
      if ((*(char *)((longlong)param_1 + 0x2a) != '\0') &&
         (*(char *)((longlong)param_1 + 0x2b) == '\0')) {
        *(undefined1 *)((longlong)param_1 + 0x2b) = 1;
      }
    }
    if (pWVar32 != (LPCWSTR)&DAT_180089844) {
      free(pWVar32);
    }
    puVar11 = (undefined8 *)*param_6;
    goto LAB_180054002;
  }
LAB_180053f6e:
  uStack_ef = 0;
  uVar29 = *(uint *)(param_6 + 1);
  local_f0 = *(byte *)(param_6 + 2);
  pvVar3 = (void *)*param_6;
  if ((int)uVar29 < 1) {
LAB_180053fc0:
    local_100 = (LPCWSTR)&DAT_180089844;
    local_f8 = 0;
    uStack_f4 = 0;
  }
  else {
    uStack_f4 = uVar29 + 0x10;
    local_100 = malloc((ulonglong)uStack_f4);
    if (local_100 == (LPCWSTR)0x0) goto LAB_180053fc0;
    *(char *)((ulonglong)uVar29 + (longlong)local_100) = '\0';
    local_f8 = uVar29;
    memcpy(local_100,pvVar3,(ulonglong)uVar29);
  }
  uVar34 = FUN_180054060((ulonglong)param_1,param_5,&local_100,param_7,
                         (uint)CONCAT21(in_stack_fffffffffffffeaa,in_stack_fffffffffffffea9) << 8);
  local_108 = (uint)(byte)uVar34;
  if (pWVar32 != (LPCWSTR)&DAT_180089844) {
    free(pWVar32);
  }
  puVar11 = (undefined8 *)*param_6;
LAB_180054002:
  if (puVar11 != &DAT_180089844) {
    free(puVar11);
  }
  return local_108 & 0xff;
switchD_1800538c0_caseD_1:
  goto LAB_180053e0f;
}


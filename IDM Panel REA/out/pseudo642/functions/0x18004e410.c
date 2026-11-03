// rea decompile_all
// name: FUN_18004e410
// address: 0x18004e410
// body: available
// range: 0x18004e410-0x18004f04e inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


/* WARNING: Function: __chkstk replaced with injection: alloca_probe */

void FUN_18004e410(longlong *param_1,char param_2,int param_3)

{
  int *piVar1;
  undefined8 *puVar2;
  byte *pbVar3;
  void *pvVar4;
  uint *puVar5;
  uint *puVar6;
  undefined2 *_Src;
  byte bVar7;
  byte bVar8;
  uint uVar9;
  uint uVar10;
  int iVar11;
  void *pvVar12;
  undefined2 **ppuVar13;
  char *pcVar14;
  char *pcVar15;
  undefined7 extraout_var;
  longlong *plVar16;
  longlong lVar17;
  undefined *puVar18;
  ulonglong uVar19;
  longlong lVar20;
  ulonglong uVar21;
  undefined *puVar22;
  char *pcVar23;
  byte *pbVar24;
  undefined2 *_Memory;
  byte bVar25;
  bool bVar26;
  uint local_res8;
  uint uStackX_c;
  int local_res10;
  byte *local_1c58;
  undefined8 local_1c50;
  ushort local_1c48;
  byte *local_1c40;
  undefined8 local_1c38;
  ushort local_1c30;
  byte *local_1c28;
  undefined8 local_1c20;
  undefined2 local_1c18;
  undefined2 *local_1c10;
  ulonglong local_1c08;
  undefined2 local_1c00;
  undefined2 *local_1bf8;
  ulonglong local_1bf0;
  ushort local_1be8;
  LPCWSTR local_1be0;
  undefined8 local_1bd8;
  undefined2 local_1bd0;
  undefined8 local_1bc8 [882];
  
  bVar7 = 0;
  local_res10 = 0;
  if (0xd < (int)param_1[4]) {
    *(undefined1 *)(param_1[2] + 0x2d) = 0;
  }
  uVar9 = DAT_180083038;
  puVar22 = PTR_DAT_180083030;
  if (param_2 == '\0') {
    if (param_3 == 0) {
      iVar11 = (int)param_1[4];
      if (iVar11 == 9) {
        lVar20 = param_1[2];
        lVar17 = (longlong)*(int *)(*(longlong *)(lVar20 + 0x18) + 0xc);
        pcVar15 = *(char **)(lVar17 + 0x160 + lVar20);
        pcVar14 = &DAT_1800847b0;
        if (pcVar15 != (char *)0x0) {
          pcVar14 = pcVar15;
        }
        FUN_18000a620((int *)&local_res8,"serviceIntegrityDimensions",pcVar14,
                      *(longlong *)(lVar17 + 0x168 + lVar20),0);
        if (0 < (int)uStackX_c) {
          lVar20 = param_1[2];
          puVar22 = *(undefined **)
                     ((longlong)*(int *)(*(longlong *)(lVar20 + 0x18) + 0xc) + 0x160 + lVar20);
          puVar18 = &DAT_1800847b0;
          if (puVar22 != (undefined *)0x0) {
            puVar18 = puVar22;
          }
          FUN_18001f660(&local_1c40,&DAT_180086c28,puVar18 + local_res8,(ulonglong)uStackX_c,
                        *(undefined1 *)(lVar20 + 0x33),0,0x7fffffff);
          iVar11 = (int)local_1c38;
          if ((int)local_1c38 != 0) {
            if ((undefined2 *)param_1[0x22] != &DAT_1800847c4) {
              free((undefined2 *)param_1[0x22]);
            }
            *(undefined1 *)(param_1 + 0x24) = (undefined1)local_1c30;
            *(uint *)((longlong)param_1 + 0x11c) = local_1c38._4_4_;
            if (local_1c38._4_4_ != 0) {
              param_1[0x22] = (longlong)local_1c40;
              *(int *)(param_1 + 0x23) = iVar11;
              goto LAB_18004e631;
            }
            param_1[0x22] = (longlong)&DAT_1800847c4;
            param_1[0x23] = 0;
          }
          if (local_1c40 != (byte *)&DAT_1800847c4) {
            free(local_1c40);
          }
        }
LAB_18004e631:
        uVar9 = DAT_180083038;
        puVar22 = PTR_DAT_180083030;
        uVar19 = (ulonglong)DAT_180083038;
        local_1c30 = (ushort)DAT_180083040;
        if (0 < (int)DAT_180083038) {
          local_1c38._4_4_ = DAT_180083038 + 0x10;
          local_1c40 = malloc((ulonglong)(DAT_180083038 + 0x10));
          if (local_1c40 != (byte *)0x0) {
            local_1c38 = CONCAT44(local_1c38._4_4_,uVar9);
            local_1c40[uVar19] = 0;
            memcpy(local_1c40,puVar22,(ulonglong)uVar9);
            goto LAB_18004e68a;
          }
        }
        local_1c40 = (byte *)&DAT_1800847c4;
        local_1c38 = 0;
LAB_18004e68a:
        pbVar3 = *(byte **)(param_1[2] + 0x38);
        pbVar24 = &DAT_1800847b0;
        if (pbVar3 != (byte *)0x0) {
          pbVar24 = pbVar3;
        }
        FUN_18004f4a0(param_1,pbVar24,*(longlong *)(param_1[2] + 0x40),0xb4,0,
                      (longlong *)&local_1c40,0,0);
        return;
      }
      if (iVar11 != 0xe) {
        if (iVar11 != 0xc) {
          if (iVar11 == 0xf) {
            FUN_180059b80((undefined8 *)&local_res8);
            puVar22 = *(undefined **)(param_1[2] + 0x38);
            puVar18 = &DAT_1800847b0;
            if (puVar22 != (undefined *)0x0) {
              puVar18 = puVar22;
            }
            bVar26 = FUN_18005a560((byte *)&local_res8,puVar18,*(int *)(param_1[2] + 0x40));
            lVar20 = DAT_180084840;
            if ((int)CONCAT71(extraout_var,bVar26) != 0) {
              lVar17 = *(longlong *)(param_1[2] + 0x20);
              piVar1 = (int *)(lVar17 + 0x20);
              *piVar1 = *piVar1 + 1;
              iVar11 = *(int *)(lVar17 + 0x20);
              local_res10 = iVar11;
              memset(local_1bc8,0,0x1b88);
              puVar6 = (uint *)CONCAT44(uStackX_c,local_res8);
              for (puVar5 = puVar6; puVar5 != (uint *)0x0; puVar5 = *(uint **)(puVar5 + 0xe)) {
                plVar16 = FUN_180054a10(param_1,(undefined2 **)(puVar5 + 2),&PTR_DAT_180083030,
                                        iVar11,*puVar5,0,'\0',5,0,'\0','\0',0,0,0);
                if (plVar16 != (longlong *)0x0) {
                  lVar17 = FUN_1800015f8((longlong *)plVar16[0x1d],0,0x180083128,0x180083240,0);
                  uVar9 = puVar5[10];
                  pvVar12 = *(void **)(puVar5 + 8);
                  puVar2 = (undefined8 *)(lVar17 + 0x88);
                  *(char *)(lVar17 + 0x98) = (char)puVar5[0xc];
                  if (((int)uVar9 < 1) ||
                     ((*(uint *)(lVar17 + 0x94) < uVar9 + 1 &&
                      (uVar10 = FUN_180005e30(puVar2,uVar9 + 1), uVar10 == 0)))) {
                    *(undefined4 *)(lVar17 + 0x90) = 0;
                    *(undefined1 *)*puVar2 = 0;
                  }
                  else {
                    pvVar4 = (void *)*puVar2;
                    *(uint *)(lVar17 + 0x90) = uVar9;
                    *(undefined1 *)((ulonglong)uVar9 + (longlong)pvVar4) = 0;
                    memcpy(pvVar4,pvVar12,(ulonglong)uVar9);
                  }
                  uVar9 = *puVar5;
                  *(short *)((longlong)param_1 + 0x26) = *(short *)((longlong)param_1 + 0x26) + 1;
                  local_1bc8[(int)uVar9] = plVar16;
                  iVar11 = local_res10;
                }
              }
              FUN_1800554a0((longlong)param_1,iVar11);
              for (; puVar6 != (uint *)0x0; puVar6 = *(uint **)(puVar6 + 0xe)) {
                plVar16 = (longlong *)local_1bc8[(int)*puVar6];
                if ((plVar16 != (longlong *)0x0) && ((short)plVar16[8] == 0)) {
                  FUN_18001c500(lVar20,plVar16);
                }
              }
            }
            FUN_180059b90((undefined8 *)&local_res8);
            return;
          }
          if (iVar11 != 0x11) {
            return;
          }
          lVar20 = param_1[2];
          uVar9 = *(uint *)(lVar20 + 0x40);
          lVar17 = *(int *)(*(longlong *)(lVar20 + 0x18) + 0xc) + lVar20;
          puVar22 = &DAT_1800847b0;
          if (*(undefined **)(lVar20 + 0x38) != (undefined *)0x0) {
            puVar22 = *(undefined **)(lVar20 + 0x38);
          }
          *(undefined1 *)(lVar17 + 0x50) = *(undefined1 *)(lVar20 + 0x33);
          if (((int)uVar9 < 1) ||
             ((*(uint *)(lVar17 + 0x4c) < uVar9 + 1 &&
              (uVar10 = FUN_180005e30((undefined8 *)(lVar17 + 0x40),uVar9 + 1), uVar10 == 0)))) {
            *(undefined4 *)(lVar17 + 0x48) = 0;
            **(undefined1 **)(lVar17 + 0x40) = 0;
          }
          else {
            pvVar12 = *(void **)(lVar17 + 0x40);
            *(uint *)(lVar17 + 0x48) = uVar9;
            *(undefined1 *)((ulonglong)uVar9 + (longlong)pvVar12) = 0;
            memcpy(pvVar12,puVar22,(ulonglong)uVar9);
          }
          plVar16 = param_1 + 2;
          lVar20 = (longlong)*(int *)(*(longlong *)(*plVar16 + 0x18) + 0xc) + *plVar16;
          if ((*(uint *)(lVar20 + 0x48) < 5) ||
             (iVar11 = strncmp(*(char **)(lVar20 + 0x40),"http:",5), iVar11 != 0)) {
            lVar20 = (longlong)*(int *)(*(longlong *)(*plVar16 + 0x18) + 0xc) + *plVar16;
            if (*(uint *)(lVar20 + 0x48) < 6) {
              return;
            }
            iVar11 = strncmp(*(char **)(lVar20 + 0x40),"https:",6);
            if (iVar11 != 0) {
              return;
            }
          }
          *(undefined1 *)(*plVar16 + 0x2f) = 1;
          lVar17 = (longlong)*(int *)(*(longlong *)(*plVar16 + 0x18) + 0xc) + *plVar16;
          lVar20 = *(longlong *)(lVar17 + 0x178);
          if (lVar20 == 0) {
            return;
          }
          uVar9 = *(uint *)(lVar17 + 0x48);
          pvVar12 = *(void **)(lVar17 + 0x40);
          lVar20 = *(int *)(*(longlong *)(lVar20 + 0x18) + 0xc) + lVar20;
          *(undefined1 *)(lVar20 + 0x50) = *(undefined1 *)(lVar17 + 0x50);
          if ((0 < (int)uVar9) &&
             ((uVar9 + 1 <= *(uint *)(lVar20 + 0x4c) ||
              (uVar10 = FUN_180005e30((undefined8 *)(lVar20 + 0x40),uVar9 + 1), uVar10 != 0)))) {
            pvVar4 = *(void **)(lVar20 + 0x40);
            *(uint *)(lVar20 + 0x48) = uVar9;
            *(undefined1 *)((ulonglong)uVar9 + (longlong)pvVar4) = 0;
            memcpy(pvVar4,pvVar12,(ulonglong)uVar9);
            return;
          }
          *(undefined4 *)(lVar20 + 0x48) = 0;
          **(undefined1 **)(lVar20 + 0x40) = 0;
          return;
        }
        pcVar15 = *(char **)(param_1[2] + 0x38);
        uVar19 = *(ulonglong *)(param_1[2] + 0x40);
        pcVar14 = &DAT_1800847b0;
        if (pcVar15 != (char *)0x0) {
          pcVar14 = pcVar15;
        }
        pcVar14 = FUN_180009170(pcVar14,"window.viewerData",pcVar14 + (uVar19 & 0xffffffff));
        if (pcVar14 == (char *)0x0) {
          return;
        }
        pcVar23 = &DAT_1800847b0;
        if (pcVar15 != (char *)0x0) {
          pcVar23 = pcVar15;
        }
        FUN_18000a620((int *)&local_res8,"itemJson",pcVar23,uVar19,1);
        puVar22 = *(undefined **)(param_1[2] + 0x38);
        lVar20 = *(longlong *)(param_1[2] + 0x40);
        puVar18 = &DAT_1800847b0;
        if (puVar22 != (undefined *)0x0) {
          puVar18 = puVar22;
        }
        pcVar15 = FUN_180009170(pcVar14,"\"url_encoded_fmt_stream_map\"",puVar18 + lVar20);
        if (pcVar15 == (char *)0x0) {
          return;
        }
        if (pcVar15[0x1c] != ',') {
          return;
        }
        if (pcVar15[0x1d] != '\"') {
          return;
        }
        pbVar3 = (byte *)(pcVar15 + 0x1e);
        pbVar24 = pbVar3;
        while( true ) {
          if (puVar18 + lVar20 <= pbVar24) {
            return;
          }
          if (*pbVar24 == 0x22) break;
          pbVar24 = pbVar24 + 1;
        }
        FUN_18000a9c0((longlong *)&local_1c40,pbVar3,(int)pbVar24 - (int)pbVar3,
                      *(undefined1 *)(param_1[2] + 0x33));
        lVar20 = *(longlong *)(param_1[2] + 0x20);
        piVar1 = (int *)(lVar20 + 0x20);
        *piVar1 = *piVar1 + 1;
        FUN_180053510(param_1,(longlong *)&local_1c40,&PTR_DAT_180083030,*(int *)(lVar20 + 0x20),0);
        if (local_1c40 == (byte *)&DAT_1800847c4) {
          return;
        }
        free(local_1c40);
        return;
      }
      uVar19 = *(ulonglong *)(param_1[2] + 0x40);
      pbVar3 = *(byte **)(param_1[2] + 0x38);
      pvVar12 = memchr(pbVar3,0x26,uVar19);
      if (pvVar12 == (void *)0x0) {
        uVar9 = FUN_18000e5a0(pbVar3,uVar19 & 0xffffffff,pbVar3,uVar19 & 0xffffffff);
        lVar20 = param_1[2];
        uVar19 = (ulonglong)uVar9;
        if (*(ulonglong *)(lVar20 + 0x40) == 0) {
          bVar26 = uVar19 <= *(ulonglong *)(lVar20 + 0x48);
        }
        else {
          bVar26 = uVar19 < *(ulonglong *)(lVar20 + 0x40);
        }
        if (bVar26) {
          *(ulonglong *)(lVar20 + 0x40) = uVar19;
        }
      }
      local_1c10 = &DAT_1800847c4;
      local_1c08 = 0;
      local_1c00 = 2;
      *(undefined1 *)(param_1[2] + 0x33) = 2;
      puVar22 = *(undefined **)(param_1[2] + 0x38);
      uVar9 = *(uint *)(param_1[2] + 0x40);
      puVar18 = &DAT_1800847b0;
      if (puVar22 != (undefined *)0x0) {
        puVar18 = puVar22;
      }
      if (((int)uVar9 < 1) ||
         ((uVar9 + 1 != 0 && (uVar10 = FUN_180005e30(&local_1c10,uVar9 + 1), uVar10 == 0)))) {
        local_1c08 = local_1c08 & 0xffffffff00000000;
        *(undefined1 *)local_1c10 = 0;
        _Memory = local_1c10;
      }
      else {
        _Memory = local_1c10;
        local_1c08 = CONCAT44(local_1c08._4_4_,uVar9);
        *(undefined1 *)((longlong)local_1c10 + (ulonglong)uVar9) = 0;
        memcpy(local_1c10,puVar18,(ulonglong)uVar9);
      }
      local_1c28 = (byte *)&DAT_1800847c4;
      local_1c20 = 0;
      local_1c18 = 0;
      FUN_18000ce10(&local_1c28,(longlong *)&local_1c10,&DAT_180086bcc);
      iVar11 = FUN_18000f650(local_1c28,(int *)(param_1 + 0xf),(uint)local_1c20,10);
      if (iVar11 == 0) {
        local_1c58 = (byte *)&DAT_1800847c4;
        local_1c50 = 0;
        local_1c48 = 0;
        FUN_18000ce10(&local_1c58,
                      (longlong *)
                      (param_1[2] + 0x80 + (longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 8))
                      ,&DAT_180086bcc);
        FUN_18000f650(local_1c58,(int *)(param_1 + 0xf),(uint)local_1c50,10);
        if (local_1c58 != (byte *)&DAT_1800847c4) {
          free(local_1c58);
        }
      }
      if (local_1c28 != (byte *)&DAT_1800847c4) {
        free(local_1c28);
      }
      local_1c28 = (byte *)&DAT_1800847c4;
      local_1c20 = 0;
      local_1c18 = 0;
      bVar26 = false;
      FUN_18000ce10(&local_1c28,(longlong *)&local_1c10,"advideo");
      if ((uint)local_1c20 == 0) {
        bVar26 = true;
        local_1c58 = (byte *)&DAT_1800847c4;
        local_1c50 = 0;
        local_1c48 = 0;
        FUN_18000ce10(&local_1c58,
                      (longlong *)
                      (param_1[2] + 0x80 + (longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 8))
                      ,"el");
        if (((uint)local_1c50 == 6) &&
           (iVar11 = strncmp((char *)local_1c58,"adunit",6), iVar11 == 0)) goto LAB_18004e8d8;
        bVar8 = 0;
LAB_18004e8e1:
        bVar25 = bVar8;
        if (local_1c58 != (byte *)&DAT_1800847c4) {
          free(local_1c58);
        }
      }
      else {
LAB_18004e8d8:
        bVar25 = 1;
        bVar8 = 1;
        if (bVar26) goto LAB_18004e8e1;
      }
      if (local_1c28 != (byte *)&DAT_1800847c4) {
        free(local_1c28);
      }
      local_1bf8 = &DAT_1800847c4;
      local_1bf0 = 0;
      local_1be8 = 0;
      FUN_18000ce10(&local_1bf8,(longlong *)&local_1c10,"docid");
      local_1be0 = &DAT_1800847c4;
      local_1bd8 = 0;
      local_1bd0 = 0;
      FUN_18000ce10(&local_1be0,(longlong *)&local_1c10,"title");
      if ((uint)local_1bd8 != 0) {
        lVar20 = param_1[2];
        lVar17 = (longlong)*(int *)(*(longlong *)(lVar20 + 0x18) + 8);
        if (((uint)local_1bd8 != 0) &&
           ((*(byte *)(lVar17 + 0xe0 + lVar20) < 0xab || (*(int *)(lVar17 + 0xd0 + lVar20) == 0))))
        {
          *(undefined1 *)(lVar17 + 0xe0 + lVar20) = 0xaa;
          FUN_180007870((longlong *)(lVar17 + lVar20 + 200),local_1be0,(uint)local_1bd8,
                        (byte)local_1bd0,0);
        }
      }
      local_1c40 = (byte *)&DAT_1800847c4;
      local_1c38 = 0;
      local_1c30 = 0;
      FUN_18000ce10(&local_1c40,(longlong *)&local_1c10,&DAT_180086e20);
      uVar19 = local_1bf0;
      _Src = local_1bf8;
      if ((int)local_1c38 == 0) {
        local_1c58 = (byte *)&DAT_1800847c4;
        local_1c50 = 0;
        local_1c48 = 0;
        FUN_18000ce10(&local_1c58,(longlong *)&local_1c10,&DAT_180086e70);
        local_1c28 = (byte *)&DAT_1800847c4;
        local_1c20 = 0;
        local_1c18 = 0;
        FUN_18000ce10(&local_1c28,(longlong *)&local_1c10,&DAT_180086e60);
        if (((uint)local_1c50 != 0) || ((uint)local_1c20 != 0)) {
          iVar11 = *(int *)(*(longlong *)(param_1[2] + 0x20) + 0x20) + 1;
          *(int *)(*(longlong *)(param_1[2] + 0x20) + 0x20) = iVar11;
          if ((uint)local_1c50 != 0) {
            bVar7 = FUN_180053510(param_1,(longlong *)&local_1c58,&local_1bf8,iVar11,bVar25);
          }
          if ((uint)local_1c20 != 0) {
            bVar8 = FUN_180053510(param_1,(longlong *)&local_1c28,&local_1bf8,iVar11,bVar25);
            bVar7 = bVar7 + bVar8;
          }
          if (bVar25 == 0) {
            if ((int)local_1bf0 != 0) {
              ppuVar13 = (undefined2 **)
                         (**(code **)(*param_1 + 0x30))(param_1,&local_1c10,&local_1bf8);
              FUN_1800499a0(*(longlong *)(param_1[2] + 0x20),param_1[2],ppuVar13,iVar11,0x400,'@',
                            (longlong *)0x0);
              if (local_1c10 != &DAT_1800847c4) {
                free(local_1c10);
              }
            }
            if (bVar7 != 0) {
              FUN_1800554a0((longlong)param_1,iVar11);
            }
          }
        }
        if (local_1c28 != (byte *)&DAT_1800847c4) {
          free(local_1c28);
        }
        if (local_1c58 != (byte *)&DAT_1800847c4) {
          free(local_1c58);
        }
        goto LAB_18004eb7e;
      }
      iVar11 = (int)local_1bf0;
      uVar21 = local_1bf0 & 0xffffffff;
      local_1c48 = local_1be8 & 0xff;
      if ((int)local_1bf0 < 1) {
LAB_18004ea12:
        local_1c58 = (byte *)&DAT_1800847c4;
        local_1c50 = 0;
      }
      else {
        local_1c50._4_4_ = (int)local_1bf0 + 0x10U;
        local_1c58 = malloc((ulonglong)((int)local_1bf0 + 0x10U));
        if (local_1c58 == (byte *)0x0) goto LAB_18004ea12;
        local_1c50 = CONCAT44(local_1c50._4_4_,iVar11);
        local_1c58[uVar21] = 0;
        memcpy(local_1c58,_Src,uVar19 & 0xffffffff);
      }
      FUN_18004f4a0(param_1,local_1c40,local_1c38 & 0xffffffff,0xbe,0,(longlong *)&local_1c58,bVar25
                    ,1);
LAB_18004eb7e:
      if (local_1c40 != (byte *)&DAT_1800847c4) {
        free(local_1c40);
      }
      if (local_1be0 != &DAT_1800847c4) {
        free(local_1be0);
      }
      if (local_1bf8 != &DAT_1800847c4) {
        free(local_1bf8);
      }
      if (_Memory == &DAT_1800847c4) {
        return;
      }
      free(_Memory);
      return;
    }
  }
  else if (param_3 == 0) {
    return;
  }
  uVar19 = (ulonglong)DAT_180083038;
  local_1c30 = (ushort)DAT_180083040;
  if (0 < (int)DAT_180083038) {
    local_1c38._4_4_ = DAT_180083038 + 0x10;
    local_1c40 = malloc((ulonglong)(DAT_180083038 + 0x10));
    if (local_1c40 != (byte *)0x0) {
      local_1c38 = CONCAT44(local_1c38._4_4_,uVar9);
      local_1c40[uVar19] = 0;
      memcpy(local_1c40,puVar22,(ulonglong)uVar9);
      goto LAB_18004e4d0;
    }
  }
  local_1c38 = 0;
  local_1c40 = (byte *)&DAT_1800847c4;
LAB_18004e4d0:
  pbVar3 = *(byte **)(param_1[2] + 0x38);
  pbVar24 = &DAT_1800847b0;
  if (pbVar3 != (byte *)0x0) {
    pbVar24 = pbVar3;
  }
  FUN_18004f4a0(param_1,pbVar24,*(longlong *)(param_1[2] + 0x40),0xb4,param_3,
                (longlong *)&local_1c40,0,0);
  return;
}


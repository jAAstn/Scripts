// rea decompile_all
// name: FUN_1800503b0
// address: 0x1800503b0
// body: available
// range: 0x1800503b0-0x1800514a2 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


/* WARNING: Function: __chkstk replaced with injection: alloca_probe */

void FUN_1800503b0(longlong *param_1,char param_2,int param_3)

{
  int *piVar1;
  undefined8 *puVar2;
  void *pvVar3;
  byte bVar4;
  byte bVar5;
  uint uVar6;
  uint uVar7;
  int iVar8;
  void *pvVar9;
  undefined8 **ppuVar10;
  char *pcVar11;
  char *pcVar12;
  undefined7 extraout_var;
  longlong *plVar13;
  undefined *puVar14;
  ulonglong uVar15;
  longlong lVar16;
  undefined *puVar17;
  ulonglong uVar18;
  uint *puVar19;
  longlong lVar20;
  char *pcVar21;
  byte *pbVar22;
  int iVar23;
  uint *puVar24;
  byte bVar25;
  byte *pbVar26;
  bool bVar27;
  undefined8 local_res8;
  int local_res10;
  undefined8 local_res20;
  uint *local_1c58;
  undefined8 local_1c50;
  ushort local_1c48;
  byte *local_1c40;
  undefined8 local_1c38;
  ushort local_1c30;
  byte *local_1c28;
  undefined8 local_1c20;
  undefined2 local_1c18;
  uint *local_1c10;
  ulonglong local_1c08;
  undefined2 local_1c00;
  undefined8 *local_1bf8;
  ulonglong local_1bf0;
  ushort local_1be8;
  LPCWSTR local_1be0;
  undefined8 local_1bd8;
  undefined2 local_1bd0;
  undefined8 local_1bc8 [882];
  
  local_res10 = 0;
  if (0xd < (int)param_1[4]) {
    *(undefined1 *)(param_1[2] + 0x2d) = 0;
  }
  if (param_2 == '\0') {
    if (param_3 == 0) {
      iVar8 = (int)param_1[4];
      if ((iVar8 != 9) && (iVar8 != 0x10)) {
        if (iVar8 != 0xe) {
          if (iVar8 != 0xc) {
            if (iVar8 == 0xf) {
              FUN_18005cfa0(&local_res8);
              puVar14 = *(undefined **)(param_1[2] + 0x38);
              puVar17 = &DAT_180089830;
              if (puVar14 != (undefined *)0x0) {
                puVar17 = puVar14;
              }
              bVar27 = FUN_18005d980((byte *)&local_res8,puVar17,*(int *)(param_1[2] + 0x40));
              uVar15 = DAT_1800898c0;
              if ((int)CONCAT71(extraout_var,bVar27) != 0) {
                local_res20 = DAT_1800898c0;
                lVar16 = *(longlong *)(param_1[2] + 0x20);
                piVar1 = (int *)(lVar16 + 0x20);
                *piVar1 = *piVar1 + 1;
                iVar8 = *(int *)(lVar16 + 0x20);
                local_res10 = iVar8;
                memset(local_1bc8,0,0x1b88);
                for (puVar19 = local_res8; puVar19 != (uint *)0x0;
                    puVar19 = *(uint **)(puVar19 + 0xe)) {
                  plVar13 = FUN_180057e40(param_1,(undefined8 **)(puVar19 + 2),&PTR_DAT_180088028,
                                          iVar8,*puVar19,0,'\0',5,0,'\0','\0',0,0,0);
                  if (plVar13 != (longlong *)0x0) {
                    lVar16 = FUN_1800015f8((longlong *)plVar13[0x1d],0,0x180088128,0x180088290,0);
                    uVar6 = puVar19[10];
                    pvVar9 = *(void **)(puVar19 + 8);
                    puVar2 = (undefined8 *)(lVar16 + 0xa0);
                    *(char *)(lVar16 + 0xb0) = (char)puVar19[0xc];
                    if (((int)uVar6 < 1) ||
                       ((*(uint *)(lVar16 + 0xac) < uVar6 + 1 &&
                        (uVar7 = FUN_180006060(puVar2,uVar6 + 1), uVar7 == 0)))) {
                      *(undefined4 *)(lVar16 + 0xa8) = 0;
                      *(undefined1 *)*puVar2 = 0;
                    }
                    else {
                      pvVar3 = (void *)*puVar2;
                      *(uint *)(lVar16 + 0xa8) = uVar6;
                      *(undefined1 *)((ulonglong)uVar6 + (longlong)pvVar3) = 0;
                      memcpy(pvVar3,pvVar9,(ulonglong)uVar6);
                    }
                    uVar6 = *puVar19;
                    *(short *)((longlong)param_1 + 0x2c) = *(short *)((longlong)param_1 + 0x2c) + 1;
                    local_1bc8[(int)uVar6] = plVar13;
                    iVar8 = local_res10;
                  }
                  uVar15 = local_res20;
                }
                FUN_180058950((longlong)param_1,iVar8);
                for (; local_res8 != (uint *)0x0; local_res8 = *(uint **)(local_res8 + 0xe)) {
                  plVar13 = (longlong *)local_1bc8[(int)*local_res8];
                  if ((plVar13 != (longlong *)0x0) && ((short)plVar13[8] == 0)) {
                    FUN_18001cc70(uVar15,plVar13);
                  }
                }
              }
              FUN_18005cfb0(&local_res8);
              return;
            }
            if (iVar8 != 0x12) {
              return;
            }
            lVar16 = param_1[2];
            uVar6 = *(uint *)(lVar16 + 0x40);
            lVar20 = *(int *)(*(longlong *)(lVar16 + 0x18) + 0xc) + lVar16;
            puVar14 = &DAT_180089830;
            if (*(undefined **)(lVar16 + 0x38) != (undefined *)0x0) {
              puVar14 = *(undefined **)(lVar16 + 0x38);
            }
            *(undefined1 *)(lVar20 + 0x50) = *(undefined1 *)(lVar16 + 0x33);
            if (((int)uVar6 < 1) ||
               ((*(uint *)(lVar20 + 0x4c) < uVar6 + 1 &&
                (uVar7 = FUN_180006060((undefined8 *)(lVar20 + 0x40),uVar6 + 1), uVar7 == 0)))) {
              *(undefined4 *)(lVar20 + 0x48) = 0;
              **(undefined1 **)(lVar20 + 0x40) = 0;
            }
            else {
              pvVar9 = *(void **)(lVar20 + 0x40);
              *(uint *)(lVar20 + 0x48) = uVar6;
              *(undefined1 *)((ulonglong)uVar6 + (longlong)pvVar9) = 0;
              memcpy(pvVar9,puVar14,(ulonglong)uVar6);
            }
            plVar13 = param_1 + 2;
            lVar16 = (longlong)*(int *)(*(longlong *)(*plVar13 + 0x18) + 0xc) + *plVar13;
            if ((*(uint *)(lVar16 + 0x48) < 5) ||
               (iVar8 = strncmp(*(char **)(lVar16 + 0x40),"http:",5), iVar8 != 0)) {
              lVar16 = (longlong)*(int *)(*(longlong *)(*plVar13 + 0x18) + 0xc) + *plVar13;
              if (*(uint *)(lVar16 + 0x48) < 6) {
                return;
              }
              iVar8 = strncmp(*(char **)(lVar16 + 0x40),"https:",6);
              if (iVar8 != 0) {
                return;
              }
            }
            *(undefined1 *)(*plVar13 + 0x2f) = 1;
            lVar20 = (longlong)*(int *)(*(longlong *)(*plVar13 + 0x18) + 0xc) + *plVar13;
            lVar16 = *(longlong *)(lVar20 + 0x198);
            if (lVar16 == 0) {
              return;
            }
            uVar6 = *(uint *)(lVar20 + 0x48);
            pvVar9 = *(void **)(lVar20 + 0x40);
            lVar16 = *(int *)(*(longlong *)(lVar16 + 0x18) + 0xc) + lVar16;
            *(undefined1 *)(lVar16 + 0x50) = *(undefined1 *)(lVar20 + 0x50);
            if ((0 < (int)uVar6) &&
               ((uVar6 + 1 <= *(uint *)(lVar16 + 0x4c) ||
                (uVar7 = FUN_180006060((undefined8 *)(lVar16 + 0x40),uVar6 + 1), uVar7 != 0)))) {
              pvVar3 = *(void **)(lVar16 + 0x40);
              *(uint *)(lVar16 + 0x48) = uVar6;
              *(undefined1 *)((ulonglong)uVar6 + (longlong)pvVar3) = 0;
              memcpy(pvVar3,pvVar9,(ulonglong)uVar6);
              return;
            }
            *(undefined4 *)(lVar16 + 0x48) = 0;
            **(undefined1 **)(lVar16 + 0x40) = 0;
            return;
          }
          pcVar12 = *(char **)(param_1[2] + 0x38);
          uVar15 = *(ulonglong *)(param_1[2] + 0x40);
          pcVar11 = &DAT_180089830;
          if (pcVar12 != (char *)0x0) {
            pcVar11 = pcVar12;
          }
          pcVar11 = FUN_1800093b0(pcVar11,"window.viewerData",pcVar11 + (uVar15 & 0xffffffff));
          if (pcVar11 == (char *)0x0) {
            return;
          }
          pcVar21 = &DAT_180089830;
          if (pcVar12 != (char *)0x0) {
            pcVar21 = pcVar12;
          }
          FUN_18000a860((int *)&local_res8,"itemJson",pcVar21,uVar15,1);
          puVar14 = *(undefined **)(param_1[2] + 0x38);
          lVar16 = *(longlong *)(param_1[2] + 0x40);
          puVar17 = &DAT_180089830;
          if (puVar14 != (undefined *)0x0) {
            puVar17 = puVar14;
          }
          pcVar12 = FUN_1800093b0(pcVar11,"\"url_encoded_fmt_stream_map\"",puVar17 + lVar16);
          if (pcVar12 == (char *)0x0) {
            return;
          }
          if (pcVar12[0x1c] != ',') {
            return;
          }
          if (pcVar12[0x1d] != '\"') {
            return;
          }
          pbVar26 = (byte *)(pcVar12 + 0x1e);
          pbVar22 = pbVar26;
          while( true ) {
            if (puVar17 + lVar16 <= pbVar22) {
              return;
            }
            if (*pbVar22 == 0x22) break;
            pbVar22 = pbVar22 + 1;
          }
          FUN_18000ac00((longlong *)&local_1c58,pbVar26,(int)pbVar22 - (int)pbVar26,
                        *(undefined1 *)(param_1[2] + 0x33));
          lVar16 = *(longlong *)(param_1[2] + 0x20);
          piVar1 = (int *)(lVar16 + 0x20);
          *piVar1 = *piVar1 + 1;
          FUN_180056750(param_1,(longlong *)&local_1c58,&PTR_DAT_180088028,*(int *)(lVar16 + 0x20),0
                       );
          puVar19 = local_1c58;
          if (local_1c58 == (uint *)&DAT_180089844) {
            return;
          }
          goto LAB_180051476;
        }
        uVar15 = *(ulonglong *)(param_1[2] + 0x40);
        pbVar26 = *(byte **)(param_1[2] + 0x38);
        pvVar9 = memchr(pbVar26,0x26,uVar15);
        if (pvVar9 == (void *)0x0) {
          uVar6 = FUN_18000e6c0(pbVar26,uVar15 & 0xffffffff,pbVar26,uVar15 & 0xffffffff);
          lVar16 = param_1[2];
          uVar15 = (ulonglong)uVar6;
          if (*(ulonglong *)(lVar16 + 0x40) == 0) {
            bVar27 = uVar15 <= *(ulonglong *)(lVar16 + 0x48);
          }
          else {
            bVar27 = uVar15 < *(ulonglong *)(lVar16 + 0x40);
          }
          if (bVar27) {
            *(ulonglong *)(lVar16 + 0x40) = uVar15;
          }
        }
        local_1c10 = (uint *)&DAT_180089844;
        local_1c08 = 0;
        local_1c00 = 2;
        *(undefined1 *)(param_1[2] + 0x33) = 2;
        puVar14 = *(undefined **)(param_1[2] + 0x38);
        uVar6 = *(uint *)(param_1[2] + 0x40);
        puVar17 = &DAT_180089830;
        if (puVar14 != (undefined *)0x0) {
          puVar17 = puVar14;
        }
        if (((int)uVar6 < 1) ||
           ((uVar6 + 1 != 0 && (uVar7 = FUN_180006060(&local_1c10,uVar6 + 1), uVar7 == 0)))) {
          local_1c08 = local_1c08 & 0xffffffff00000000;
          *(undefined1 *)local_1c10 = 0;
          puVar19 = local_1c10;
        }
        else {
          puVar19 = local_1c10;
          local_1c08 = CONCAT44(local_1c08._4_4_,uVar6);
          *(undefined1 *)((longlong)local_1c10 + (ulonglong)uVar6) = 0;
          memcpy(local_1c10,puVar17,(ulonglong)uVar6);
        }
        local_1c28 = (byte *)&DAT_180089844;
        local_1c20 = 0;
        local_1c18 = 0;
        FUN_18000cf30(&local_1c28,(longlong *)&local_1c10,&DAT_18008ad0c);
        iVar8 = FUN_18000f360(local_1c28,(int *)(param_1 + 0x31),(uint)local_1c20,10);
        if (iVar8 == 0) {
          local_1c40 = (byte *)&DAT_180089844;
          local_1c38 = 0;
          local_1c30 = 0;
          FUN_18000cf30(&local_1c40,
                        (longlong *)
                        (param_1[2] + 0x80 +
                        (longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 8)),&DAT_18008ad0c);
          FUN_18000f360(local_1c40,(int *)(param_1 + 0x31),(uint)local_1c38,10);
          if (local_1c40 != (byte *)&DAT_180089844) {
            free(local_1c40);
          }
        }
        if (local_1c28 != (byte *)&DAT_180089844) {
          free(local_1c28);
        }
        local_1c28 = (byte *)&DAT_180089844;
        local_1c20 = 0;
        local_1c18 = 0;
        bVar27 = false;
        FUN_18000cf30(&local_1c28,(longlong *)&local_1c10,"advideo");
        if ((uint)local_1c20 == 0) {
          bVar27 = true;
          local_1c40 = (byte *)&DAT_180089844;
          local_1c38 = 0;
          local_1c30 = 0;
          FUN_18000cf30(&local_1c40,
                        (longlong *)
                        (param_1[2] + 0x80 +
                        (longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 8)),"el");
          if (((uint)local_1c38 == 6) &&
             (iVar8 = strncmp((char *)local_1c40,"adunit",6), iVar8 == 0)) goto LAB_1800506e4;
          bVar4 = 0;
LAB_1800506ec:
          bVar25 = bVar4;
          if (local_1c40 != (byte *)&DAT_180089844) {
            free(local_1c40);
          }
        }
        else {
LAB_1800506e4:
          bVar25 = 1;
          bVar4 = 1;
          if (bVar27) goto LAB_1800506ec;
        }
        if (local_1c28 != (byte *)&DAT_180089844) {
          free(local_1c28);
        }
        local_1bf8 = &DAT_180089844;
        local_1bf0 = 0;
        local_1be8 = 0;
        FUN_18000cf30(&local_1bf8,(longlong *)&local_1c10,"docid");
        local_1be0 = (LPCWSTR)&DAT_180089844;
        local_1bd8 = 0;
        local_1bd0 = 0;
        FUN_18000cf30(&local_1be0,(longlong *)&local_1c10,"title");
        if ((((uint)local_1bd8 != 0) &&
            (lVar16 = (longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 8) + param_1[2],
            (uint)local_1bd8 != 0)) &&
           ((*(byte *)(lVar16 + 0xe0) < 0xab || (*(int *)(lVar16 + 0xd0) == 0)))) {
          *(undefined1 *)(lVar16 + 0xe0) = 0xaa;
          FUN_180007aa0((longlong *)(lVar16 + 200),local_1be0,(uint)local_1bd8,(byte)local_1bd0,0);
        }
        local_1c58 = (uint *)&DAT_180089844;
        local_1c50 = 0;
        local_1c48 = 0;
        FUN_18000cf30(&local_1c58,(longlong *)&local_1c10,&DAT_18008af80);
        uVar15 = local_1bf0;
        puVar2 = local_1bf8;
        if ((uint)local_1c50 == 0) {
          local_1c40 = (byte *)&DAT_180089844;
          local_1c38 = 0;
          local_1c30 = 0;
          FUN_18000cf30(&local_1c40,(longlong *)&local_1c10,&DAT_18008b018);
          local_1c28 = (byte *)&DAT_180089844;
          local_1c20 = 0;
          local_1c18 = 0;
          FUN_18000cf30(&local_1c28,(longlong *)&local_1c10,&DAT_18008afd8);
          if (((uint)local_1c38 != 0) || ((uint)local_1c20 != 0)) {
            bVar4 = 0;
            iVar8 = *(int *)(*(longlong *)(param_1[2] + 0x20) + 0x20) + 1;
            *(int *)(*(longlong *)(param_1[2] + 0x20) + 0x20) = iVar8;
            if ((uint)local_1c38 != 0) {
              bVar4 = FUN_180056750(param_1,(longlong *)&local_1c40,&local_1bf8,iVar8,bVar25);
            }
            if ((uint)local_1c20 != 0) {
              bVar5 = FUN_180056750(param_1,(longlong *)&local_1c28,&local_1bf8,iVar8,bVar25);
              bVar4 = bVar4 + bVar5;
            }
            if (bVar25 == 0) {
              if ((int)local_1bf0 != 0) {
                ppuVar10 = (undefined8 **)
                           (**(code **)(*param_1 + 0x30))(param_1,&local_1c10,&local_1bf8);
                FUN_18004b480(*(longlong *)(param_1[2] + 0x20),param_1[2],ppuVar10,iVar8,0x400,'@',
                              (longlong *)0x0);
                if (local_1c10 != (uint *)&DAT_180089844) {
                  free(local_1c10);
                }
              }
              if (bVar4 != 0) {
                FUN_180058950((longlong)param_1,iVar8);
              }
            }
          }
          if (local_1c28 != (byte *)&DAT_180089844) {
            free(local_1c28);
          }
          if (local_1c40 != (byte *)&DAT_180089844) {
            free(local_1c40);
          }
        }
        else {
          iVar8 = (int)local_1bf0;
          uVar18 = local_1bf0 & 0xffffffff;
          local_1c30 = local_1be8 & 0xff;
          if ((int)local_1bf0 < 1) {
LAB_180050813:
            local_1c40 = (byte *)&DAT_180089844;
            local_1c38 = 0;
          }
          else {
            local_1c38._4_4_ = (int)local_1bf0 + 0x10U;
            local_1c40 = malloc((ulonglong)((int)local_1bf0 + 0x10U));
            if (local_1c40 == (byte *)0x0) goto LAB_180050813;
            local_1c38 = CONCAT44(local_1c38._4_4_,iVar8);
            local_1c40[uVar18] = 0;
            memcpy(local_1c40,puVar2,uVar15 & 0xffffffff);
          }
          FUN_180051910(param_1,(byte *)local_1c58,local_1c50 & 0xffffffff,0xbe,0,&local_1c40,bVar25
                        ,1);
        }
        if (local_1c58 != (uint *)&DAT_180089844) {
          free(local_1c58);
        }
        if (local_1be0 != (LPCWSTR)&DAT_180089844) {
          free(local_1be0);
        }
        if (local_1bf8 != &DAT_180089844) {
          free(local_1bf8);
        }
        if (puVar19 == (uint *)&DAT_180089844) {
          return;
        }
        goto LAB_180051476;
      }
      lVar16 = param_1[2];
      puVar19 = (uint *)&DAT_180089844;
      puVar24 = (uint *)(lVar16 + 0x178 + (longlong)*(int *)(*(longlong *)(lVar16 + 0x18) + 0xc));
      lVar16 = *(longlong *)((longlong)*(int *)(*(longlong *)(lVar16 + 0x18) + 8) + 0x68 + lVar16);
      pcVar12 = &DAT_180089830;
      if (*(char **)puVar24 != (char *)0x0) {
        pcVar12 = *(char **)puVar24;
      }
      local_res8 = puVar24;
      FUN_18000a860((int *)&local_res20,"client",pcVar12,*(longlong *)(puVar24 + 2),0);
      if (0 < local_res20._4_4_) {
        puVar14 = *(undefined **)puVar24;
        if (puVar14 == (undefined *)0x0) {
          puVar14 = &DAT_180089830;
        }
        FUN_18001fa40(&local_1c58,&DAT_18008ad80,puVar14 + (local_res20 & 0xffffffff),
                      local_res20 >> 0x20,*(undefined1 *)(param_1[2] + 0x33),0,0x7fffffff);
        local_res10 = local_1c50._4_4_;
        if (local_1c50._4_4_ == 0) {
          iVar8 = 0;
          local_res10 = 0;
          puVar24 = (uint *)&DAT_180089844;
          puVar19 = local_1c58;
        }
        else {
          puVar19 = (uint *)&DAT_180089844;
          puVar24 = local_1c58;
          iVar8 = (uint)local_1c50;
        }
        if (puVar19 != (uint *)&DAT_180089844) {
          free(puVar19);
        }
        if (iVar8 != 0) {
          if (*(undefined8 **)(lVar16 + 0x368) != &DAT_180089844) {
            free(*(undefined8 **)(lVar16 + 0x368));
          }
          *(undefined1 *)(lVar16 + 0x378) = (undefined1)local_1c48;
          *(int *)(lVar16 + 0x374) = local_res10;
          if (local_res10 == 0) {
            *(undefined8 **)(lVar16 + 0x368) = &DAT_180089844;
            *(undefined8 *)(lVar16 + 0x370) = 0;
          }
          else {
            *(uint **)(lVar16 + 0x368) = puVar24;
            puVar24 = (uint *)&DAT_180089844;
            *(int *)(lVar16 + 0x370) = iVar8;
          }
        }
        puVar14 = &DAT_180089830;
        if (*(undefined **)local_res8 != (undefined *)0x0) {
          puVar14 = *(undefined **)local_res8;
        }
        FUN_18001fa40(&local_1c58,&DAT_18008ada0,puVar14 + (local_res20 & 0xffffffff),
                      local_res20 >> 0x20,*(undefined1 *)(param_1[2] + 0x33),0,0x7fffffff);
        if (puVar24 != (uint *)&DAT_180089844) {
          free(puVar24);
        }
        if (local_1c50._4_4_ == 0) {
          puVar24 = (uint *)&DAT_180089844;
          local_res10 = 0;
          iVar8 = 0;
          puVar19 = local_1c58;
        }
        else {
          local_res10 = (uint)local_1c50;
          puVar19 = (uint *)&DAT_180089844;
          puVar24 = local_1c58;
          iVar8 = local_1c50._4_4_;
        }
        if (puVar19 != (uint *)&DAT_180089844) {
          free(puVar19);
        }
        if (local_res10 != 0) {
          if (*(undefined8 **)(lVar16 + 0x380) != &DAT_180089844) {
            free(*(undefined8 **)(lVar16 + 0x380));
          }
          *(undefined1 *)(lVar16 + 0x390) = (undefined1)local_1c48;
          *(int *)(lVar16 + 0x38c) = iVar8;
          if (iVar8 == 0) {
            *(undefined8 **)(lVar16 + 0x380) = &DAT_180089844;
            *(undefined8 *)(lVar16 + 0x388) = 0;
          }
          else {
            *(uint **)(lVar16 + 0x380) = puVar24;
            puVar24 = (uint *)&DAT_180089844;
            *(int *)(lVar16 + 0x388) = local_res10;
          }
        }
        puVar14 = &DAT_180089830;
        if (*(undefined **)local_res8 != (undefined *)0x0) {
          puVar14 = *(undefined **)local_res8;
        }
        FUN_18001fa40(&local_1c58,&DAT_18008adb8,puVar14 + (local_res20 & 0xffffffff),
                      local_res20 >> 0x20,*(undefined1 *)(param_1[2] + 0x33),0,0x7fffffff);
        if (puVar24 != (uint *)&DAT_180089844) {
          free(puVar24);
        }
        if (local_1c50._4_4_ == 0) {
          puVar24 = (uint *)&DAT_180089844;
          local_res10 = 0;
          iVar8 = 0;
          puVar19 = local_1c58;
        }
        else {
          local_res10 = (uint)local_1c50;
          puVar19 = (uint *)&DAT_180089844;
          puVar24 = local_1c58;
          iVar8 = local_1c50._4_4_;
        }
        if (puVar19 != (uint *)&DAT_180089844) {
          free(puVar19);
        }
        if (local_res10 != 0) {
          if (*(undefined8 **)(lVar16 + 0x398) != &DAT_180089844) {
            free(*(undefined8 **)(lVar16 + 0x398));
          }
          *(undefined1 *)(lVar16 + 0x3a8) = (undefined1)local_1c48;
          *(int *)(lVar16 + 0x3a4) = iVar8;
          if (iVar8 == 0) {
            *(undefined8 **)(lVar16 + 0x398) = &DAT_180089844;
            *(undefined8 *)(lVar16 + 0x3a0) = 0;
          }
          else {
            *(uint **)(lVar16 + 0x398) = puVar24;
            puVar24 = (uint *)&DAT_180089844;
            *(int *)(lVar16 + 0x3a0) = local_res10;
          }
        }
        puVar14 = &DAT_180089830;
        if (*(undefined **)local_res8 != (undefined *)0x0) {
          puVar14 = *(undefined **)local_res8;
        }
        FUN_18001fa40(&local_1c58,(byte *)"remoteHost",puVar14 + (local_res20 & 0xffffffff),
                      local_res20 >> 0x20,*(undefined1 *)(param_1[2] + 0x33),0,0x7fffffff);
        if (puVar24 != (uint *)&DAT_180089844) {
          free(puVar24);
        }
        if (local_1c50._4_4_ == 0) {
          iVar23 = 0;
          iVar8 = 0;
          puVar19 = (uint *)&DAT_180089844;
          puVar24 = local_1c58;
        }
        else {
          puVar24 = (uint *)&DAT_180089844;
          puVar19 = local_1c58;
          iVar8 = local_1c50._4_4_;
          iVar23 = (uint)local_1c50;
        }
        if (puVar24 != (uint *)&DAT_180089844) {
          free(puVar24);
        }
        puVar24 = local_res8;
        if (iVar23 != 0) {
          if (*(undefined8 **)(lVar16 + 0x3b0) != &DAT_180089844) {
            free(*(undefined8 **)(lVar16 + 0x3b0));
          }
          *(undefined1 *)(lVar16 + 0x3c0) = (undefined1)local_1c48;
          *(int *)(lVar16 + 0x3bc) = iVar8;
          puVar24 = local_res8;
          if (iVar8 == 0) {
            *(undefined8 **)(lVar16 + 0x3b0) = &DAT_180089844;
            *(undefined8 *)(lVar16 + 0x3b8) = 0;
          }
          else {
            *(uint **)(lVar16 + 0x3b0) = puVar19;
            puVar19 = (uint *)&DAT_180089844;
            *(int *)(lVar16 + 0x3b8) = iVar23;
          }
        }
      }
      pcVar12 = &DAT_180089830;
      if (*(char **)puVar24 != (char *)0x0) {
        pcVar12 = *(char **)puVar24;
      }
      FUN_18000a860((int *)&local_res8,&DAT_18008adc8,pcVar12,*(longlong *)(puVar24 + 2),0);
      if (0 < local_res8._4_4_) {
        puVar14 = &DAT_180089830;
        if (*(undefined **)puVar24 != (undefined *)0x0) {
          puVar14 = *(undefined **)puVar24;
        }
        FUN_18001fa40(&local_1c58,&DAT_18008ad68,puVar14 + ((ulonglong)local_res8 & 0xffffffff),
                      (ulonglong)local_res8 >> 0x20,*(undefined1 *)(param_1[2] + 0x33),0,0x7fffffff)
        ;
        if (puVar19 != (uint *)&DAT_180089844) {
          free(puVar19);
        }
        if (local_1c50._4_4_ == 0) {
          iVar8 = 0;
          uVar6 = 0;
          puVar19 = (uint *)&DAT_180089844;
          puVar24 = local_1c58;
        }
        else {
          puVar24 = (uint *)&DAT_180089844;
          puVar19 = local_1c58;
          iVar8 = local_1c50._4_4_;
          uVar6 = (uint)local_1c50;
        }
        local_res8 = puVar19;
        if (puVar24 != (uint *)&DAT_180089844) {
          free(puVar24);
        }
        if (0x13 < uVar6) {
          if (*(undefined8 **)(lVar16 + 0x3f8) != &DAT_180089844) {
            free(*(undefined8 **)(lVar16 + 0x3f8));
          }
          puVar24 = local_res8;
          *(undefined1 *)(lVar16 + 0x408) = (undefined1)local_1c48;
          *(int *)(lVar16 + 0x404) = iVar8;
          if (iVar8 == 0) {
            *(undefined8 *)(lVar16 + 0x400) = 0;
            *(undefined8 **)(lVar16 + 0x3f8) = &DAT_180089844;
            *(undefined1 *)(param_1 + 0x46) = (undefined1)local_1c48;
          }
          else {
            puVar19 = (uint *)&DAT_180089844;
            *(uint **)(lVar16 + 0x3f8) = local_res8;
            *(uint *)(lVar16 + 0x400) = uVar6;
            *(undefined1 *)(param_1 + 0x46) = (undefined1)local_1c48;
            if ((0 < (int)uVar6) &&
               ((uVar6 + 1 <= *(uint *)((longlong)param_1 + 0x22c) ||
                (uVar7 = FUN_180006060(param_1 + 0x44,uVar6 + 1), uVar7 != 0)))) {
              pvVar9 = (void *)param_1[0x44];
              *(uint *)(param_1 + 0x45) = uVar6;
              *(undefined1 *)((ulonglong)uVar6 + (longlong)pvVar9) = 0;
              memcpy(pvVar9,puVar24,(ulonglong)uVar6);
              goto LAB_1800513c9;
            }
          }
          *(undefined4 *)(param_1 + 0x45) = 0;
          *(undefined1 *)param_1[0x44] = 0;
        }
      }
LAB_1800513c9:
      uVar6 = DAT_180088030;
      puVar14 = PTR_DAT_180088028;
      uVar15 = (ulonglong)DAT_180088030;
      lVar16 = *(longlong *)(param_1[2] + 0x40);
      local_1c48 = (ushort)DAT_180088038;
      if ((int)DAT_180088030 < 1) {
LAB_180051426:
        local_1c58 = (uint *)&DAT_180089844;
        local_1c50 = 0;
      }
      else {
        local_1c50._4_4_ = DAT_180088030 + 0x10;
        local_1c58 = malloc((ulonglong)(DAT_180088030 + 0x10));
        if (local_1c58 == (uint *)0x0) goto LAB_180051426;
        local_1c50 = CONCAT44(local_1c50._4_4_,uVar6);
        *(undefined1 *)((longlong)local_1c58 + uVar15) = 0;
        memcpy(local_1c58,puVar14,(ulonglong)uVar6);
      }
      pbVar26 = &DAT_180089830;
      if (*(byte **)(param_1[2] + 0x38) != (byte *)0x0) {
        pbVar26 = *(byte **)(param_1[2] + 0x38);
      }
      FUN_180051910(param_1,pbVar26,lVar16,0xb4,0,&local_1c58,0,0);
      if (puVar19 == (uint *)&DAT_180089844) {
        return;
      }
LAB_180051476:
      free(puVar19);
      return;
    }
  }
  else if (param_3 == 0) {
    return;
  }
  *(undefined1 *)((longlong)param_1 + 0x29) = 0;
  uVar6 = DAT_180088030;
  puVar14 = PTR_DAT_180088028;
  uVar15 = (ulonglong)DAT_180088030;
  local_1c48 = (ushort)DAT_180088038;
  if (0 < (int)DAT_180088030) {
    local_1c50._4_4_ = DAT_180088030 + 0x10;
    local_1c58 = malloc((ulonglong)(DAT_180088030 + 0x10));
    if (local_1c58 != (uint *)0x0) {
      local_1c50 = CONCAT44(local_1c50._4_4_,uVar6);
      *(undefined1 *)(uVar15 + (longlong)local_1c58) = 0;
      memcpy(local_1c58,puVar14,(ulonglong)uVar6);
      goto LAB_180050478;
    }
  }
  local_1c50 = 0;
  local_1c58 = (uint *)&DAT_180089844;
LAB_180050478:
  pbVar26 = *(byte **)(param_1[2] + 0x38);
  pbVar22 = &DAT_180089830;
  if (pbVar26 != (byte *)0x0) {
    pbVar22 = pbVar26;
  }
  FUN_180051910(param_1,pbVar22,*(longlong *)(param_1[2] + 0x40),0xb4,param_3,&local_1c58,0,0);
  return;
}


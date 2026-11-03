// rea decompile_all
// name: FUN_18004c460
// address: 0x18004c460
// body: available
// range: 0x18004c460-0x18004d77c inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


/* WARNING: Type propagation algorithm not settling */

undefined8 FUN_18004c460(undefined8 *param_1,char *param_2)

{
  int *piVar1;
  uint *puVar2;
  short sVar3;
  void *pvVar4;
  byte ******ppppppbVar5;
  byte ******ppppppbVar6;
  void *_Dst;
  undefined1 *puVar7;
  bool bVar8;
  bool bVar9;
  int iVar10;
  int iVar11;
  uint uVar12;
  int iVar13;
  longlong *in_RAX;
  undefined4 extraout_var;
  longlong *plVar14;
  undefined8 uVar15;
  byte *******pppppppbVar16;
  byte *******pppppppbVar17;
  longlong *extraout_RAX;
  longlong *extraout_RAX_00;
  longlong *extraout_RAX_01;
  undefined4 extraout_var_00;
  longlong *extraout_RAX_02;
  longlong *extraout_RAX_03;
  char *pcVar18;
  longlong *plVar19;
  longlong lVar20;
  undefined4 extraout_var_01;
  byte *******pppppppbVar21;
  undefined8 *puVar22;
  longlong *plVar23;
  uint uVar24;
  ulonglong uVar25;
  LPCWSTR pWVar26;
  longlong lVar27;
  ulonglong uVar28;
  undefined1 uVar29;
  byte *******pppppppbVar30;
  int *piVar31;
  byte bVar32;
  byte *******pppppppbVar33;
  ulonglong _Size;
  byte *******pppppppbVar34;
  bool bVar35;
  byte local_res18;
  undefined1 uStackX_19;
  undefined2 uStackX_1a;
  undefined4 uStackX_1c;
  uint local_res20;
  int iStackX_24;
  byte *******local_d8;
  undefined8 local_d0;
  undefined2 local_c8;
  longlong local_c0;
  byte *******local_b8;
  longlong *local_b0;
  byte ******local_a8;
  undefined8 local_a0;
  undefined2 local_98;
  int local_90;
  byte *******local_88;
  undefined8 local_80;
  undefined2 local_78;
  int local_70;
  char *local_68;
  undefined2 *local_60;
  undefined8 local_58;
  char local_50;
  undefined1 local_4f;
  
  uVar25 = 0;
  uVar24 = 0;
  local_res18 = 0;
  uStackX_19 = 0;
  uStackX_1a = 0;
  if (param_2[0xc1] == '\0') goto LAB_18004d767;
  plVar14 = (longlong *)(param_2 + 8);
  local_b0 = plVar14;
  FUN_18000c650(&local_res20,
                (longlong *)(param_2 + (longlong)*(int *)(*(longlong *)(param_2 + 8) + 8) + 0x70));
  local_d8 = (byte *******)&DAT_1800847c4;
  local_d0 = (byte *******)0x0;
  local_c8 = 0;
  FUN_18000ce10(&local_d8,(longlong *)(param_2 + (longlong)*(int *)(*plVar14 + 8) + 0x70),"sabr");
  local_res18 = 0;
  uStackX_19 = 0;
  uStackX_1a = 0;
  if (((uint)local_d0 == 0) ||
     (iVar10 = FUN_18000f650((byte *)local_d8,(int *)&local_res18,(uint)local_d0,10), iVar10 == 0))
  {
    local_70 = 0;
  }
  else {
    local_70 = CONCAT22(uStackX_1a,CONCAT11(uStackX_19,local_res18));
  }
  if (local_d8 != (byte *******)&DAT_1800847c4) {
    free(local_d8);
  }
  in_RAX = (longlong *)CONCAT44(iStackX_24,local_res20);
  if (iStackX_24 != 0xe) {
    if (((iStackX_24 != 0x1a) || ((int)local_res20 < 0)) ||
       (*(uint *)(param_2 + (longlong)*(int *)(*plVar14 + 8) + 0x78) < local_res20 + 0x1a))
    goto LAB_18004d767;
    iVar10 = strncmp((char *)((longlong)(int)local_res20 +
                             *(longlong *)(param_2 + (longlong)*(int *)(*plVar14 + 8) + 0x70)),
                     "/api/manifest/init_segment",0x1a);
    in_RAX = (longlong *)CONCAT44(extraout_var_01,iVar10);
    if (iVar10 != 0) goto LAB_18004d767;
    goto LAB_18004d763;
  }
  if (((int)local_res20 < 0) ||
     (*(uint *)(param_2 + (longlong)*(int *)(*plVar14 + 8) + 0x78) < local_res20 + 0xe))
  goto LAB_18004d767;
  iVar10 = strncmp((char *)((longlong)(int)local_res20 +
                           *(longlong *)(param_2 + (longlong)*(int *)(*plVar14 + 8) + 0x70)),
                   &DAT_180086db0,0xe);
  in_RAX = (longlong *)CONCAT44(extraout_var,iVar10);
  if (iVar10 != 0) goto LAB_18004d767;
  local_c0 = 0;
  in_RAX = (longlong *)(longlong)*(int *)(*plVar14 + 8);
  local_b8 = *(byte ********)(param_2 + 0xe8 + (longlong)in_RAX);
  if (local_b8 != (byte *******)0x0) {
    local_90 = *(int *)((longlong)local_b8 + 0x34);
    pppppppbVar33 = (byte *******)&DAT_1800847c4;
    sVar3 = *(short *)(local_b8 + 8);
    pppppppbVar34 = (byte *******)&DAT_1800847c4;
    uVar29 = 0;
    local_a8 = (byte ******)&DAT_1800847c4;
    local_88 = (byte *******)&DAT_1800847c4;
    local_a0 = 0;
    local_98 = 0;
    local_res20 = 0;
    local_80 = 0;
    local_78 = 0;
    local_68 = (char *)CONCAT44(local_68._4_4_,*(undefined4 *)((longlong)local_b8 + 0x44));
    local_res18 = (byte)sVar3;
    uStackX_19 = (undefined1)((ushort)sVar3 >> 8);
    *(undefined4 *)((longlong)local_b8 + 0x44) =
         *(undefined4 *)((longlong)(in_RAX + 3) + (longlong)param_2);
    if (sVar3 != 0) {
      *(uint *)(local_b8 + 8) = *(uint *)(local_b8 + 8) & 0xffffff7f;
    }
    local_c0 = FUN_1800015f8((longlong *)local_b8[0x1d],0,0x180083128,0x180083240,0);
    if (local_c0 == 0) {
      return 1;
    }
    if ('\0' < *(char *)(local_c0 + 0x38)) {
      local_d0 = (byte *******)0x0;
      local_c8 = 0;
      local_d8 = (byte *******)&DAT_1800847c4;
      FUN_18000ce10(&local_d8,
                    (longlong *)
                    (param_2 + (longlong)*(int *)(*(longlong *)(param_2 + 8) + 8) + 0x70),"n");
      local_98 = CONCAT11(local_98._1_1_,(undefined1)local_c8);
      if (local_d0._4_4_ == 0) {
        local_a8 = (byte ******)&DAT_1800847c4;
        iVar10 = 0;
        local_a0 = 0;
        if (local_d8 != (byte *******)&DAT_1800847c4) {
          free(local_d8);
        }
      }
      else {
        local_a8 = (byte ******)local_d8;
        local_a0 = local_d0;
        iVar10 = (uint)local_d0;
      }
      local_d8 = (byte *******)&DAT_1800847c4;
      local_d0 = (byte *******)0x0;
      local_c8 = 0;
      FUN_18000ce10(&local_d8,(longlong *)(local_b8 + 0xb),"n");
      if (local_d0._4_4_ == 0) {
        pppppppbVar33 = (byte *******)&DAT_1800847c4;
        local_res20 = 0;
        if (local_d8 != (byte *******)&DAT_1800847c4) {
          free(local_d8);
        }
      }
      else {
        local_res20 = (uint)local_d0;
        pppppppbVar33 = local_d8;
      }
      if (iVar10 != 0) {
        FUN_180055eb0((longlong)param_1,(longlong)local_b8,(longlong *)&local_a8,'\x01');
      }
    }
    pppppppbVar30 = local_b8;
    if (-1 < *(char *)(local_c0 + 0x39)) {
      pppppppbVar21 = (byte *******)(longlong)*(int *)(*(longlong *)(param_2 + 8) + 0xc);
      uVar28 = uVar25;
      _Size = uVar25;
      if (*(ulonglong *)((longlong)(pppppppbVar21 + 0x2b) + (longlong)param_2) < 0x41) {
LAB_18004c7c9:
        bVar35 = false;
      }
      else {
        plVar14 = FUN_18005a820((longlong *)&local_d8,
                                *(byte **)((longlong)(pppppppbVar21 + 0x2a) + (longlong)param_2),
                                *(ulonglong *)((longlong)(pppppppbVar21 + 0x2b) + (longlong)param_2)
                               );
        uVar29 = (undefined1)plVar14[2];
        local_78 = CONCAT11(local_78._1_1_,uVar29);
        if (*(int *)((longlong)plVar14 + 0xc) == 0) {
          local_88 = (byte *******)&DAT_1800847c4;
          local_80 = 0;
        }
        else {
          local_88 = (byte *******)*plVar14;
          uVar24 = *(uint *)(plVar14 + 1);
          *plVar14 = (longlong)&DAT_1800847c4;
          plVar14[1] = 0;
          local_80 = CONCAT44(*(int *)((longlong)plVar14 + 0xc),uVar24);
          _Size = (ulonglong)uVar24;
        }
        pppppppbVar21 = (byte *******)0x0;
        uVar28 = 1;
        pppppppbVar34 = local_88;
        if ((int)_Size == 0) goto LAB_18004c7c9;
        bVar35 = true;
      }
      if ((uVar28 != 0) && (pppppppbVar21 = local_d8, local_d8 != (byte *******)&DAT_1800847c4)) {
        free(local_d8);
      }
      if (bVar35) {
LAB_18004c884:
        uVar24 = (uint)_Size;
        if (0x13 < uVar24) {
          pppppppbVar30 = local_b8;
          if (uVar24 != 0) {
            pppppppbVar30 = (byte *******)(param_1 + 0x22);
            *(undefined1 *)(param_1 + 0x24) = uVar29;
            if (((int)uVar24 < 1) ||
               ((*(uint *)((longlong)param_1 + 0x11c) < uVar24 + 1 &&
                (pppppppbVar21 = pppppppbVar30, uVar12 = FUN_180005e30(pppppppbVar30,uVar24 + 1),
                uVar12 == 0)))) {
              *(undefined4 *)(param_1 + 0x23) = 0;
              *(undefined1 *)*pppppppbVar30 = 0;
            }
            else {
              pppppppbVar21 = (byte *******)*pppppppbVar30;
              *(uint *)(param_1 + 0x23) = uVar24;
              *(undefined1 *)((longlong)pppppppbVar21 + _Size) = 0;
              memcpy(pppppppbVar21,pppppppbVar34,_Size);
            }
            pppppppbVar30 = local_b8;
            FUN_1800561d0(pppppppbVar21,(longlong)local_b8,(longlong *)&local_88);
          }
          goto LAB_18004c89f;
        }
      }
      else {
        pppppppbVar21 = (byte *******)&local_d8;
        local_d8 = (byte *******)&DAT_1800847c4;
        local_d0 = (byte *******)0x0;
        local_c8 = 0;
        FUN_18000ce10(pppppppbVar21,(longlong *)(param_2 + (longlong)*(int *)(*local_b0 + 8) + 0x70)
                      ,&DAT_180086c20);
        if (pppppppbVar34 != (byte *******)&DAT_1800847c4) {
          free(pppppppbVar34);
          pppppppbVar21 = pppppppbVar34;
        }
        local_78 = CONCAT11(local_78._1_1_,(undefined1)local_c8);
        if (local_d0._4_4_ != 0) {
          _Size = (ulonglong)local_d0 & 0xffffffff;
          local_88 = local_d8;
          local_80 = (ulonglong)local_d0;
          pppppppbVar34 = local_d8;
          uVar29 = (undefined1)local_c8;
          goto LAB_18004c884;
        }
        pppppppbVar34 = (byte *******)&DAT_1800847c4;
        local_88 = (byte *******)&DAT_1800847c4;
        local_80 = local_80 & 0xffffffff;
        if (local_d8 != (byte *******)&DAT_1800847c4) {
          free(local_d8);
        }
      }
      uVar24 = 0;
      local_80 = local_80 & 0xffffffff00000000;
      *(undefined1 *)pppppppbVar34 = 0;
      pppppppbVar30 = local_b8;
    }
LAB_18004c89f:
    if (*(char *)(local_c0 + 0x35) == '\0') {
LAB_18004c95b:
      if (*(int *)(local_c0 + 0x40) != 0) {
        param_2[0x70] = '\0';
        param_2[0x71] = '\0';
        param_2[0x72] = '\0';
        param_2[0x73] = '\0';
        param_2[0x74] = '\0';
        param_2[0x75] = '\0';
        param_2[0x76] = '\0';
        param_2[0x77] = '\0';
      }
      pppppppbVar21 = *(byte ********)(param_1[2] + 0x20);
      pppppppbVar16 = (byte *******)FUN_180049f10((longlong)pppppppbVar21,param_1[2],0xf);
      uVar12 = local_res20;
      if (pppppppbVar16 == (byte *******)0x0) {
        in_RAX = (longlong *)0x0;
        plVar14 = local_b0;
      }
      else {
        uVar28 = (ulonglong)local_res20;
        do {
          iVar10 = (int)uVar25;
          if (pppppppbVar16 != pppppppbVar30) {
            if (*(int *)((longlong)pppppppbVar16 + 0x34) != 0) {
              if (*(int *)((longlong)pppppppbVar16 + 0x34) != local_90) goto LAB_18004cb26;
              if ((int)local_a0 != 0) {
                local_d0 = (byte *******)0x0;
                local_d8 = (byte *******)&DAT_1800847c4;
                local_c8 = 0;
                FUN_18000ce10(&local_d8,(longlong *)(pppppppbVar16 + 0xb),"n");
                if (((uVar12 == (uint)local_d0) &&
                    (iVar11 = strncmp((char *)pppppppbVar33,(char *)local_d8,uVar28), iVar11 == 0))
                   && (uVar15 = FUN_180055eb0((longlong)param_1,(longlong)pppppppbVar16,
                                              (longlong *)&local_a8,'\x01'), (char)uVar15 != '\0'))
                {
                  iVar11 = 1;
                }
                else {
                  iVar11 = 0;
                }
                pppppppbVar21 = local_d8;
                if (local_d8 != (byte *******)&DAT_1800847c4) {
                  free(local_d8);
                }
                iVar10 = iVar10 + iVar11;
                pppppppbVar30 = local_b8;
              }
              if (uVar24 != 0) {
                FUN_1800561d0(pppppppbVar21,(longlong)pppppppbVar16,(longlong *)&local_88);
              }
            }
            if ((*(short *)(pppppppbVar16 + 8) == 0) ||
               (*(uint *)(pppppppbVar16 + 8) = *(uint *)(pppppppbVar16 + 8) & 0xffffff7f,
               *(short *)(pppppppbVar16 + 8) != 0)) {
              iVar11 = 0;
            }
            else {
              iVar11 = 1;
            }
            uVar25 = (ulonglong)(uint)(iVar10 + iVar11);
          }
LAB_18004cb26:
          iVar10 = local_90;
          pppppppbVar17 = (byte *******)FUN_180028ae0((longlong)pppppppbVar16);
          pppppppbVar34 = local_88;
          plVar14 = local_b0;
          pppppppbVar21 = pppppppbVar16;
          pppppppbVar16 = pppppppbVar17;
        } while (pppppppbVar17 != (byte *******)0x0);
        in_RAX = (longlong *)0x0;
        if ((int)uVar25 != 0) {
          plVar23 = (longlong *)(param_2 + (longlong)*(int *)(*local_b0 + 0xc) + 8);
          in_RAX = (longlong *)(longlong)*(int *)(*plVar23 + 8);
          lVar27 = *(longlong *)((longlong)(in_RAX + 0x1b) + (longlong)plVar23);
          if ((lVar27 != 0) ||
             (lVar27 = *(longlong *)((longlong)(in_RAX + 0x1a) + (longlong)plVar23), lVar27 != 0)) {
            in_RAX = FUN_1800281e0(lVar27,plVar23,iVar10,0);
          }
        }
      }
      if ((int)local_68 == 0) {
        if (CONCAT11(uStackX_19,local_res18) == 0) {
          uVar15 = 6;
          goto LAB_18004cb9c;
        }
        if (pppppppbVar34 != (byte *******)&DAT_1800847c4) {
          free(pppppppbVar34);
          in_RAX = extraout_RAX;
        }
        if (pppppppbVar33 != (byte *******)&DAT_1800847c4) {
          free(pppppppbVar33);
          in_RAX = extraout_RAX_00;
        }
        if (local_a8 != (byte ******)&DAT_1800847c4) {
          free(local_a8);
          in_RAX = extraout_RAX_01;
        }
        goto LAB_18004cc0e;
      }
    }
    else {
      pWVar26 = (LPCWSTR)&DAT_180086be0;
      local_d8 = (byte *******)&DAT_1800847c4;
      local_d0 = (byte *******)0x0;
      local_c8 = 0;
      FUN_18000ce10(&local_d8,(longlong *)(param_2 + (longlong)*(int *)(*local_b0 + 8) + 0x70),
                    (char *)&DAT_180086be0);
      if ((uint)local_d0 != 0) {
LAB_18004c923:
        FUN_18000cff0((longlong *)(pppppppbVar30 + 0xb),pWVar26,(longlong *)&local_d8);
        *(undefined1 *)(local_c0 + 0x35) = 0;
        *(undefined1 *)(local_c0 + 0x37) = 1;
        if (local_d8 != (byte *******)&DAT_1800847c4) {
          free(local_d8);
        }
        goto LAB_18004c95b;
      }
      pWVar26 = (LPCWSTR)&DAT_180086bd4;
      uVar15 = FUN_18000ce10(&local_d8,
                             (longlong *)(param_2 + (longlong)*(int *)(*local_b0 + 8) + 0x70),
                             &DAT_180086bd4);
      if ((char)uVar15 != '\0') goto LAB_18004c923;
      if (local_d8 != (byte *******)&DAT_1800847c4) {
        free(local_d8);
        uVar15 = 1;
        goto LAB_18004cb9c;
      }
    }
    uVar15 = 1;
LAB_18004cb9c:
    if (pppppppbVar34 != (byte *******)&DAT_1800847c4) {
      free(pppppppbVar34);
    }
    if (pppppppbVar33 != (byte *******)&DAT_1800847c4) {
      free(pppppppbVar33);
    }
    if (local_a8 == (byte ******)&DAT_1800847c4) {
      return uVar15;
    }
    free(local_a8);
    return uVar15;
  }
LAB_18004cc0e:
  if (local_70 != 0) goto LAB_18004d763;
  local_d8 = (byte *******)&DAT_1800847c4;
  local_d0 = (byte *******)0x0;
  local_c8 = 0;
  FUN_18000ce10(&local_d8,(longlong *)(param_2 + (longlong)*(int *)(*plVar14 + 8) + 0x70),"itag");
  pppppppbVar34 = local_d8;
  local_res18 = 0;
  uStackX_19 = 0;
  uStackX_1a = 0;
  if (((uint)local_d0 == 0) ||
     (iVar10 = FUN_18000f840((byte *)local_d8,(int *)&local_res18,(uint)local_d0), iVar10 == 0)) {
    uVar24 = 0;
  }
  else {
    uVar24 = CONCAT22(uStackX_1a,CONCAT11(uStackX_19,local_res18));
  }
  piVar31 = (int *)0x0;
  local_res20 = uVar24;
  if (pppppppbVar34 != (byte *******)&DAT_1800847c4) {
    free(pppppppbVar34);
  }
  if (uVar24 - 1 < 0x370) {
    piVar31 = *(int **)(&DAT_180088530 + (longlong)(int)uVar24 * 8);
  }
  if (((int)uVar24 < 0x81) && (in_RAX = param_1, *(int *)(param_1 + 4) != 0xe)) {
LAB_18004d767:
    return CONCAT71((int7)((ulonglong)in_RAX >> 8),6);
  }
  bVar35 = false;
  local_a8 = (byte ******)&DAT_1800847c4;
  local_a0 = 0;
  local_98 = 0;
  in_RAX = (longlong *)
           FUN_18000ce10(&local_a8,(longlong *)(param_2 + (longlong)*(int *)(*plVar14 + 8) + 0x70),
                         "sq");
  pppppppbVar34 = local_d8;
  if ((int)local_a0 == 0) {
    bVar35 = true;
    local_d8 = (byte *******)&DAT_1800847c4;
    local_d0 = (byte *******)0x0;
    local_c8 = 0;
    in_RAX = (longlong *)
             FUN_18000ce10(&local_d8,(longlong *)(param_2 + (longlong)*(int *)(*plVar14 + 8) + 0x70)
                           ,"live");
    pppppppbVar34 = local_d8;
    local_res18 = 0;
    if ((uint)local_d0 != 0) {
      iVar10 = FUN_18000f750((byte *)local_d8,&local_res18,(uint)local_d0);
      in_RAX = (longlong *)CONCAT44(extraout_var_00,iVar10);
      if ((iVar10 != 0) && (in_RAX = (longlong *)0x0, local_res18 != 0)) goto LAB_18004cd87;
    }
    bVar9 = false;
LAB_18004cd90:
    bVar8 = bVar9;
    if (pppppppbVar34 != (byte *******)&DAT_1800847c4) {
      free(pppppppbVar34);
      in_RAX = extraout_RAX_02;
    }
  }
  else {
LAB_18004cd87:
    bVar8 = true;
    bVar9 = true;
    if (bVar35) goto LAB_18004cd90;
  }
  if (local_a8 != (byte ******)&DAT_1800847c4) {
    free(local_a8);
    in_RAX = extraout_RAX_03;
  }
  if (bVar8) {
LAB_18004d763:
    return CONCAT71((int7)((ulonglong)in_RAX >> 8),1);
  }
  bVar32 = 0;
  lVar27 = *(longlong *)(param_2 + (longlong)*(int *)(*(longlong *)(param_2 + 8) + 0xc) + 0x168);
  if (lVar27 == 0) {
    pcVar18 = param_2 + (longlong)*(int *)(*(longlong *)(param_2 + 8) + 8) + 0x70;
  }
  else {
    pcVar18 = (char *)((longlong)*(int *)(*(longlong *)(lVar27 + 0x18) + 8) + 0x80 + lVar27);
  }
  uVar12 = *(uint *)(pcVar18 + 8);
  pvVar4 = *(void **)pcVar18;
  local_50 = pcVar18[0x10];
  local_4f = 0;
  if ((int)uVar12 < 1) {
LAB_18004ce36:
    local_60 = &DAT_1800847c4;
    local_58 = 0;
  }
  else {
    local_58._4_4_ = uVar12 + 0x10;
    local_60 = malloc((ulonglong)local_58._4_4_);
    if (local_60 == (undefined2 *)0x0) goto LAB_18004ce36;
    local_58 = CONCAT44(local_58._4_4_,uVar12);
    *(undefined1 *)((ulonglong)uVar12 + (longlong)local_60) = 0;
    memcpy(local_60,pvVar4,(ulonglong)uVar12);
  }
  FUN_18000d3d0((longlong *)&local_60,&DAT_180086b90);
  pppppppbVar34 = local_b8;
  if (local_b8 == (byte *******)0x0) {
    local_d8 = (byte *******)&DAT_1800847c4;
    local_d0 = local_b8;
    local_c8 = 0;
    FUN_18000ce10(&local_d8,(longlong *)&local_60,"ctier");
    if (((uint)local_d0 == 1) && (iVar10 = strncmp((char *)local_d8,"L",1), iVar10 == 0)) {
      bVar32 = 1;
    }
    if (local_d8 != (byte *******)&DAT_1800847c4) {
      free(local_d8);
    }
    iVar10 = 0;
    if (((bVar32 != 0) && (piVar31 != (int *)0x0)) && (*(byte *)((longlong)piVar31 + 9) < 0x1e)) {
      lVar27 = *(longlong *)(param_1[2] + 0x20);
      piVar1 = (int *)(lVar27 + 0x20);
      *piVar1 = *piVar1 + 1;
      iVar10 = *(int *)(lVar27 + 0x20);
    }
    pppppppbVar34 =
         (byte *******)
         FUN_180054a10(param_1,&local_60,&PTR_DAT_180083030,iVar10,uVar24,0,'\0',0,bVar32,'\0','\0',
                       *(int *)(param_2 + (longlong)*(int *)(*(longlong *)(param_2 + 8) + 8) + 0x18)
                       ,0,0);
    local_b8 = pppppppbVar34;
    if (pppppppbVar34 != (byte *******)0x0) {
      *(byte ********)(param_2 + (longlong)*(int *)(*(longlong *)(param_2 + 8) + 8) + 0xe8) =
           pppppppbVar34;
      ppppppbVar5 = pppppppbVar34[5];
      iVar10 = *(int *)(*(longlong *)(param_2 + 8) + 8);
      ppppppbVar6 = *(byte *******)(param_2 + (longlong)iVar10 + 0xe0);
      if (ppppppbVar5 != ppppppbVar6) {
        if (ppppppbVar6 != (byte ******)0x0) {
          piVar1 = (int *)((longlong)ppppppbVar6 +
                          (longlong)*(int *)((longlong)ppppppbVar6[3] + 4) + 0x18);
          *piVar1 = *piVar1 + -1;
          if (*piVar1 == 0) {
            (*(code *)**(undefined8 **)
                        ((longlong)ppppppbVar6 + (longlong)*(int *)(ppppppbVar6[3] + 1) + 0x18))();
          }
        }
        *(byte *******)(param_2 + (longlong)iVar10 + 0xe0) = ppppppbVar5;
        if (ppppppbVar5 != (byte ******)0x0) {
          piVar1 = (int *)((longlong)ppppppbVar5 +
                          (longlong)*(int *)((longlong)ppppppbVar5[3] + 4) + 0x18);
          *piVar1 = *piVar1 + 1;
        }
      }
      param_2[0x7c] = param_2[0x7c] | *(byte *)((longlong)pppppppbVar34 + 0x3c);
      local_c0 = FUN_1800015f8((longlong *)pppppppbVar34[0x1d],0,0x180083128,0x180083240,0);
      goto LAB_18004cfe9;
    }
  }
  else {
LAB_18004cfe9:
    uVar24 = *(uint *)(pppppppbVar34 + 0x15);
    pcVar18 = param_2 + 0x28;
    ppppppbVar5 = pppppppbVar34[0x14];
    param_2[0x38] = *(char *)(pppppppbVar34 + 0x16);
    local_68 = pcVar18;
    if (((int)uVar24 < 1) ||
       ((*(uint *)(param_2 + 0x34) < uVar24 + 1 &&
        (uVar12 = FUN_180005e30((undefined8 *)pcVar18,uVar24 + 1), uVar12 == 0)))) {
      param_2[0x30] = '\0';
      param_2[0x31] = '\0';
      param_2[0x32] = '\0';
      param_2[0x33] = '\0';
      **(undefined1 **)pcVar18 = 0;
    }
    else {
      pvVar4 = *(void **)pcVar18;
      *(uint *)(param_2 + 0x30) = uVar24;
      *(undefined1 *)((ulonglong)uVar24 + (longlong)pvVar4) = 0;
      memcpy(pvVar4,ppppppbVar5,(ulonglong)uVar24);
    }
    uVar24 = *(uint *)(pppppppbVar34 + 0x18);
    ppppppbVar5 = pppppppbVar34[0x17];
    if ((int)uVar24 < 1) {
LAB_18004d08b:
      param_2[0x48] = '\0';
      param_2[0x49] = '\0';
      param_2[0x4a] = '\0';
      param_2[0x4b] = '\0';
      **(undefined2 **)(param_2 + 0x40) = 0;
    }
    else {
      uVar12 = uVar24 * 2 + 2;
      if ((*(uint *)(param_2 + 0x4c) < uVar12) &&
         (uVar12 = FUN_1800077f0((undefined8 *)(param_2 + 0x40),uVar12), uVar12 == 0))
      goto LAB_18004d08b;
      pvVar4 = *(void **)(param_2 + 0x40);
      *(uint *)(param_2 + 0x48) = uVar24;
      *(undefined2 *)((longlong)pvVar4 + (ulonglong)uVar24 * 2) = 0;
      memcpy(pvVar4,ppppppbVar5,(ulonglong)(uVar24 * 2));
    }
    pppppppbVar34 = local_b8;
    ppppppbVar5 = local_b8[0x1d];
    iVar10 = *(int *)(*local_b0 + 8);
    ppppppbVar6 = *(byte *******)(param_2 + (longlong)iVar10 + 0xf0);
    if (ppppppbVar5 != ppppppbVar6) {
      if (ppppppbVar6 != (byte ******)0x0) {
        piVar1 = (int *)((longlong)ppppppbVar6 +
                        (longlong)*(int *)((longlong)ppppppbVar6[1] + 4) + 8);
        *piVar1 = *piVar1 + -1;
        if (*piVar1 == 0) {
          (*(code *)**ppppppbVar6)(ppppppbVar6,1);
        }
      }
      *(byte *******)(param_2 + (longlong)iVar10 + 0xf0) = ppppppbVar5;
      if (ppppppbVar5 != (byte ******)0x0) {
        piVar1 = (int *)((longlong)ppppppbVar5 +
                        (longlong)*(int *)((longlong)ppppppbVar5[1] + 4) + 8);
        *piVar1 = *piVar1 + 1;
      }
    }
    FUN_180025f00((longlong)(param_2 + (longlong)*(int *)(*local_b0 + 8) + 8),pppppppbVar34 + 0x1a,
                  *(byte *)((longlong)pppppppbVar34[5] +
                           (longlong)*(int *)(pppppppbVar34[5][3] + 1) + 0xe0));
    if (*(short *)(pppppppbVar34 + 8) != 0) {
      *(uint *)(pppppppbVar34 + 8) = *(uint *)(pppppppbVar34 + 8) & 0xfffffff9;
    }
    plVar14 = DAT_180084840;
    lVar27 = local_c0;
    if (((piVar31 != (int *)0x0) && (0x80 < *piVar31)) && (bVar32 == 0)) {
      local_b0 = DAT_180084840;
      lVar27 = param_1[2];
      if (*(byte *)((longlong)piVar31 + 9) < 0x1e) {
        iVar10 = piVar31[1];
        plVar14 = (longlong *)0x0;
        iVar11 = -0x80000000;
        plVar23 = plVar14;
        plVar19 = (longlong *)FUN_180049f10(*(longlong *)(lVar27 + 0x20),lVar27,0xf);
        lVar27 = local_c0;
        do {
          if (plVar19 == (longlong *)0x0) break;
          if (*(int *)((longlong)plVar19 + 0x44) != 0) {
            lVar20 = FUN_1800015f8((longlong *)plVar19[0x1d],0,0x180083128,0x180083240,(int)plVar23)
            ;
            if ((((lVar20 == 0) || (*(uint *)(lVar20 + 0x60) != *(uint *)(lVar27 + 0x60))) ||
                (iVar13 = strncmp(*(char **)(lVar20 + 0x58),*(char **)(lVar27 + 0x58),
                                  (ulonglong)*(uint *)(lVar20 + 0x60)), iVar13 != 0)) ||
               (iVar13 = FUN_180055b60(*(int *)(lVar20 + 0x30),iVar10), iVar13 == 0)) {
              plVar23 = (longlong *)0x0;
            }
            else {
              plVar23 = (longlong *)0x0;
              if (iVar11 < iVar13) {
                plVar14 = plVar19;
                iVar11 = iVar13;
              }
            }
          }
          plVar19 = FUN_180028ae0((longlong)plVar19);
        } while (iVar11 < 0);
        pcVar18 = local_68;
        pppppppbVar34 = local_b8;
        if (plVar14 == (longlong *)0x0) {
          *(int *)(local_c0 + 0x3c) = iVar10;
          FUN_18002ed40(param_2);
          lVar27 = local_c0;
          pppppppbVar34 = local_b8;
        }
        else {
          uVar15 = FUN_180055be0((longlong)local_b8,(longlong)plVar14);
          if (((char)uVar15 == '\0') || (*(short *)(pppppppbVar34 + 8) != 0)) {
            bVar35 = false;
          }
          else {
            bVar35 = true;
          }
          uVar24 = *(uint *)(pppppppbVar34 + 0x15);
          ppppppbVar5 = pppppppbVar34[0x14];
          pcVar18[0x10] = *(char *)(pppppppbVar34 + 0x16);
          if (((int)uVar24 < 1) ||
             ((*(uint *)(pcVar18 + 0xc) < uVar24 + 1 &&
              (uVar12 = FUN_180005e30((undefined8 *)pcVar18,uVar24 + 1), uVar12 == 0)))) {
            puVar7 = *(undefined1 **)pcVar18;
            pcVar18[8] = '\0';
            pcVar18[9] = '\0';
            pcVar18[10] = '\0';
            pcVar18[0xb] = '\0';
            *puVar7 = 0;
          }
          else {
            pvVar4 = *(void **)pcVar18;
            *(uint *)(pcVar18 + 8) = uVar24;
            *(undefined1 *)((ulonglong)uVar24 + (longlong)pvVar4) = 0;
            memcpy(pvVar4,ppppppbVar5,(ulonglong)uVar24);
          }
          lVar27 = local_c0;
          param_2[0x70] = '\0';
          param_2[0x71] = '\0';
          param_2[0x72] = '\0';
          param_2[0x73] = '\0';
          param_2[0x74] = '\0';
          param_2[0x75] = '\0';
          param_2[0x76] = '\0';
          param_2[0x77] = '\0';
          if ((((bVar35) && (*(char *)(local_c0 + 0x36) != '\0')) && ((short)plVar14[8] != 0)) &&
             (*(uint *)(plVar14 + 8) = *(uint *)(plVar14 + 8) & 0xfffffef9, (short)plVar14[8] == 0))
          {
            plVar14 = FUN_180027590((longlong *)&local_res18,(longlong)plVar14,
                                    (longlong *)
                                    (param_2 +
                                    (longlong)*(int *)(*(longlong *)(param_2 + 8) + 0xc) + 8));
            FUN_18001c500((longlong)local_b0,(longlong *)*plVar14);
            puVar22 = (undefined8 *)
                      CONCAT44(uStackX_1c,CONCAT22(uStackX_1a,CONCAT11(uStackX_19,local_res18)));
            if (puVar22 != (undefined8 *)0x0) {
              piVar31 = (int *)((longlong)*(int *)(puVar22[1] + 4) + (longlong)(puVar22 + 1));
              *piVar31 = *piVar31 + -1;
              if (*piVar31 == 0) {
                if (puVar22 + 1 == (undefined8 *)0x0) {
                  puVar22 = (undefined8 *)0x0;
                }
                if (puVar22 != (undefined8 *)0x0) {
                  (**(code **)*puVar22)(puVar22,1);
                }
              }
            }
          }
        }
      }
      else {
        bVar32 = 0;
        local_res18 = 0;
        plVar23 = (longlong *)FUN_180049f10(*(longlong *)(lVar27 + 0x20),lVar27,0xf);
        pppppppbVar33 = pppppppbVar34;
        while (plVar23 != (longlong *)0x0) {
          if (*(int *)((longlong)plVar23 + 0x44) != 0) {
            plVar19 = (longlong *)0x0;
            lVar27 = FUN_1800015f8((longlong *)plVar23[0x1d],0,0x180083128,0x180083240,0);
            if (((lVar27 != 0) && (*(int *)(lVar27 + 0x3c) != 0)) &&
               ((*(uint *)(lVar27 + 0x60) == *(uint *)(local_c0 + 0x60) &&
                ((iVar10 = strncmp(*(char **)(lVar27 + 0x58),*(char **)(local_c0 + 0x58),
                                   (ulonglong)*(uint *)(lVar27 + 0x60)), iVar10 == 0 &&
                 (iVar10 = FUN_180055b60(local_res20,*(int *)(lVar27 + 0x3c)), iVar10 != 0)))))) {
              uVar15 = FUN_180055be0((longlong)plVar23,(longlong)local_b8);
              if (((char)uVar15 == '\0') || ((short)plVar23[8] != 0)) {
                bVar35 = false;
              }
              else {
                bVar35 = true;
              }
              lVar20 = FUN_1800495d0((longlong)(plVar14 + 0x227),*(int *)((longlong)plVar23 + 0x44))
              ;
              if (lVar20 != 0) {
                plVar19 = (longlong *)
                          ((longlong)*(int *)(*(longlong *)(lVar20 + 0x18) + 8) + 0x18 + lVar20);
              }
              plVar19 = (longlong *)
                        FUN_1800015f8(plVar19,(int)plVar19 - (int)lVar20,0x180083178,0x1800831a0,0);
              plVar14 = local_b0;
              if (plVar19 != (longlong *)0x0) {
                uVar24 = *(uint *)(plVar23 + 0x15);
                pvVar4 = (void *)plVar23[0x14];
                *(char *)(plVar19 + 7) = (char)plVar23[0x16];
                if (((int)uVar24 < 1) ||
                   ((*(uint *)((longlong)plVar19 + 0x34) < uVar24 + 1 &&
                    (uVar12 = FUN_180005e30(plVar19 + 5,uVar24 + 1), uVar12 == 0)))) {
                  *(undefined4 *)(plVar19 + 6) = 0;
                  *(undefined1 *)plVar19[5] = 0;
                }
                else {
                  _Dst = (void *)plVar19[5];
                  *(uint *)(plVar19 + 6) = uVar24;
                  *(undefined1 *)((ulonglong)uVar24 + (longlong)_Dst) = 0;
                  memcpy(_Dst,pvVar4,(ulonglong)uVar24);
                }
                plVar14 = local_b0;
                plVar19[0xe] = 0;
                bVar32 = local_res18;
                if (bVar35) {
                  FUN_18001c500((longlong)local_b0,plVar19);
                  local_res18 = local_res18 | *(byte *)(lVar27 + 0x36);
                  bVar32 = local_res18;
                }
              }
            }
          }
          plVar23 = FUN_180028ae0((longlong)plVar23);
          pppppppbVar33 = local_b8;
        }
        FUN_18002ed40(param_2);
        lVar27 = local_c0;
        pppppppbVar34 = local_b8;
        if ((bVar32 != 0) && (*(short *)(pppppppbVar33 + 8) != 0)) {
          *(uint *)(pppppppbVar33 + 8) = *(uint *)(pppppppbVar33 + 8) & 0xfffffeff;
        }
      }
    }
    uVar24 = 0x10;
    lVar20 = (longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 8) + param_1[2];
    bVar35 = DAT_180086d6f == '\b';
    if (bVar35) {
      uVar24 = 0xe;
    }
    if (uVar24 <= *(uint *)(lVar20 + 0x88)) {
      iVar10 = strncmp(*(char **)(lVar20 + 0x80),&DAT_180086d60,(ulonglong)uVar24);
      if ((iVar10 == 0) &&
         (((!bVar35 || (uVar24 == *(uint *)(lVar20 + 0x88))) ||
          (*(char *)((ulonglong)uVar24 + *(longlong *)(lVar20 + 0x80)) == (&DAT_180086d60)[uVar24]))
         )) {
        *(undefined1 *)(lVar27 + 0x37) = 1;
      }
    }
    sVar3 = *(short *)(pppppppbVar34 + 8);
    param_2[0xc3] = sVar3 != 0;
    if (sVar3 == 0) {
      *(uint *)(param_2 + (longlong)*(int *)(*(longlong *)(param_2 + 8) + 8) + 0xd4) =
           *(uint *)(param_2 + (longlong)*(int *)(*(longlong *)(param_2 + 8) + 8) + 0xd4) &
           0xfffffdff;
      puVar7 = *(undefined1 **)
                (param_2 + (longlong)*(int *)(*(longlong *)(param_2 + 8) + 0xc) + 0xa8);
      pcVar18 = param_2 + (longlong)*(int *)(*(longlong *)(param_2 + 8) + 0xc) + 0xb0;
      pcVar18[0] = '\0';
      pcVar18[1] = '\0';
      pcVar18[2] = '\0';
      pcVar18[3] = '\0';
      *puVar7 = 0;
      iVar10 = *(int *)(*(longlong *)(param_2 + 8) + 0xc);
      if (*(void **)(param_2 + (longlong)iVar10 + 0x150) != (void *)0x0) {
        free(*(void **)(param_2 + (longlong)iVar10 + 0x150));
      }
      pcVar18 = param_2 + (longlong)iVar10 + 0x150;
      pcVar18[0] = '\0';
      pcVar18[1] = '\0';
      pcVar18[2] = '\0';
      pcVar18[3] = '\0';
      pcVar18[4] = '\0';
      pcVar18[5] = '\0';
      pcVar18[6] = '\0';
      pcVar18[7] = '\0';
      pcVar18 = param_2 + (longlong)iVar10 + 0x160;
      pcVar18[0] = '\0';
      pcVar18[1] = '\0';
      pcVar18[2] = '\0';
      pcVar18[3] = '\0';
      pcVar18[4] = '\0';
      pcVar18[5] = '\0';
      pcVar18[6] = '\0';
      pcVar18[7] = '\0';
      pcVar18 = param_2 + (longlong)iVar10 + 0x158;
      pcVar18[0] = '\0';
      pcVar18[1] = '\0';
      pcVar18[2] = '\0';
      pcVar18[3] = '\0';
      pcVar18[4] = '\0';
      pcVar18[5] = '\0';
      pcVar18[6] = '\0';
      pcVar18[7] = '\0';
      lVar27 = *(longlong *)(param_2 + (longlong)*(int *)(*(longlong *)(param_2 + 8) + 0xc) + 0x168)
      ;
      if (lVar27 != 0) {
        puVar2 = (uint *)((longlong)*(int *)(*(longlong *)(lVar27 + 0x18) + 8) + 0xe4 + lVar27);
        *puVar2 = *puVar2 & 0xfffffdff;
        lVar27 = *(longlong *)
                  (param_2 + (longlong)*(int *)(*(longlong *)(param_2 + 8) + 0xc) + 0x168);
        lVar20 = (longlong)*(int *)(*(longlong *)(lVar27 + 0x18) + 0xc);
        *(undefined4 *)(lVar20 + 0xc0 + lVar27) = 0;
        **(undefined1 **)(lVar20 + 0xb8 + lVar27) = 0;
        lVar27 = (longlong)
                 *(int *)(*(longlong *)
                           (*(longlong *)
                             (param_2 + (longlong)*(int *)(*(longlong *)(param_2 + 8) + 0xc) + 0x168
                             ) + 0x18) + 0xc) +
                 *(longlong *)
                  (param_2 + (longlong)*(int *)(*(longlong *)(param_2 + 8) + 0xc) + 0x168);
        if (*(void **)(lVar27 + 0x160) != (void *)0x0) {
          free(*(void **)(lVar27 + 0x160));
        }
        *(undefined8 *)(lVar27 + 0x160) = 0;
        *(undefined8 *)(lVar27 + 0x170) = 0;
        *(undefined8 *)(lVar27 + 0x168) = 0;
      }
      uVar15 = 6;
      goto LAB_18004d704;
    }
  }
  uVar15 = 1;
LAB_18004d704:
  if (local_60 == &DAT_1800847c4) {
    return uVar15;
  }
  free(local_60);
  return uVar15;
}


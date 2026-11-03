// rea decompile_all
// name: FUN_18004e3e0
// address: 0x18004e3e0
// body: available
// range: 0x18004e3e0-0x18004f73f inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_18004e3e0(byte *******param_1,char *param_2)

{
  byte *****pppppbVar1;
  int *piVar2;
  uint *puVar3;
  undefined2 uVar4;
  short sVar5;
  uint uVar6;
  void *pvVar7;
  byte *****pppppbVar8;
  byte ************ppppppppppppbVar9;
  byte ******ppppppbVar10;
  void *_Dst;
  undefined1 *puVar11;
  bool bVar12;
  undefined *_Src;
  bool bVar13;
  char cVar14;
  int iVar15;
  int iVar16;
  byte *************in_RAX;
  undefined4 extraout_var;
  longlong *plVar17;
  undefined8 uVar18;
  byte *************pppppppppppppbVar19;
  byte *************pppppppppppppbVar20;
  byte *************extraout_RAX;
  undefined4 extraout_var_00;
  byte *************extraout_RAX_00;
  byte *************extraout_RAX_01;
  char *pcVar21;
  byte *************pppppppppppppbVar22;
  longlong *plVar23;
  longlong lVar24;
  undefined4 extraout_var_01;
  byte *************pppppppppppppbVar25;
  undefined8 *puVar26;
  longlong lVar27;
  ulonglong uVar28;
  LPCWSTR pWVar29;
  byte ************ppppppppppppbVar30;
  int iVar31;
  uint uVar32;
  undefined1 uVar33;
  int *piVar34;
  byte bVar35;
  bool bVar36;
  byte local_res18;
  undefined1 uStackX_19;
  undefined2 uStackX_1a;
  undefined4 uStackX_1c;
  uint local_res20;
  int iStackX_24;
  uint uVar37;
  byte ************local_d8;
  undefined8 local_d0;
  ushort local_c8;
  byte ************local_c0;
  byte ************local_b8;
  byte ************local_b0;
  undefined8 local_a8;
  undefined2 local_a0;
  byte ************local_98;
  ulonglong local_90;
  undefined2 local_88;
  uint local_80;
  byte ************local_78;
  int local_70;
  int local_6c;
  int local_68;
  undefined8 *local_60;
  undefined8 local_58;
  char local_50;
  undefined1 local_4f;
  
  bVar36 = false;
  uVar32 = 0;
  local_res18 = 0;
  uStackX_19 = 0;
  uStackX_1a = 0;
  if (param_2[0xc1] == '\0') goto LAB_18004f72a;
  FUN_18000c760(&local_res20,
                (longlong *)(param_2 + (longlong)*(int *)(*(longlong *)(param_2 + 8) + 8) + 0x70));
  local_d8 = (byte ************)&DAT_180089844;
  local_d0 = (byte *************)0x0;
  local_c8 = 0;
  FUN_18000cf30(&local_d8,
                (longlong *)(param_2 + (longlong)*(int *)(*(longlong *)(param_2 + 8) + 8) + 0x70),
                "sabr");
  local_res18 = 0;
  uStackX_19 = 0;
  uStackX_1a = 0;
  if (((uint)local_d0 == 0) ||
     (iVar15 = FUN_18000f360((byte *)local_d8,(int *)&local_res18,(uint)local_d0,10), iVar15 == 0))
  {
    local_70 = 0;
  }
  else {
    local_70 = CONCAT22(uStackX_1a,CONCAT11(uStackX_19,local_res18));
  }
  if (local_d8 != (byte ************)&DAT_180089844) {
    free(local_d8);
  }
  in_RAX = (byte *************)CONCAT44(iStackX_24,local_res20);
  if (iStackX_24 != 0xe) {
    if (((iStackX_24 != 0x1a) || ((int)local_res20 < 0)) ||
       (*(uint *)(param_2 + (longlong)*(int *)(*(longlong *)(param_2 + 8) + 8) + 0x78) <
        local_res20 + 0x1a)) goto LAB_18004f72a;
    iVar15 = strncmp((char *)((longlong)(int)local_res20 +
                             *(longlong *)
                              (param_2 + (longlong)*(int *)(*(longlong *)(param_2 + 8) + 8) + 0x70))
                     ,"/api/manifest/init_segment",0x1a);
    in_RAX = (byte *************)CONCAT44(extraout_var_01,iVar15);
    if (iVar15 != 0) goto LAB_18004f72a;
    goto LAB_18004f726;
  }
  if (((int)local_res20 < 0) ||
     (*(uint *)(param_2 + (longlong)*(int *)(*(longlong *)(param_2 + 8) + 8) + 0x78) <
      local_res20 + 0xe)) goto LAB_18004f72a;
  iVar15 = strncmp((char *)((longlong)(int)local_res20 +
                           *(longlong *)
                            (param_2 + (longlong)*(int *)(*(longlong *)(param_2 + 8) + 8) + 0x70)),
                   &DAT_18008af10,0xe);
  in_RAX = (byte *************)CONCAT44(extraout_var,iVar15);
  if (iVar15 != 0) goto LAB_18004f72a;
  local_c0 = (byte ************)0x0;
  in_RAX = (byte *************)(longlong)*(int *)(*(longlong *)(param_2 + 8) + 8);
  pppppppppppppbVar22 = *(byte **************)((longlong)(in_RAX + 0x1d) + (longlong)param_2);
  local_78 = (byte ************)pppppppppppppbVar22;
  if (pppppppppppppbVar22 != (byte *************)0x0) {
    local_68 = *(int *)((longlong)pppppppppppppbVar22 + 0x44);
    local_res20 = *(uint *)((longlong)pppppppppppppbVar22 + 0x34);
    *(undefined4 *)((longlong)pppppppppppppbVar22 + 0x44) =
         *(undefined4 *)((longlong)(in_RAX + 3) + (longlong)param_2);
    uVar4 = *(undefined2 *)(pppppppppppppbVar22 + 8);
    *(uint *)((longlong)param_1 + 0x24) = local_res20;
    local_res18 = (byte)uVar4;
    uStackX_19 = (undefined1)((ushort)uVar4 >> 8);
    pppppppppppppbVar25 = (byte *************)pppppppppppppbVar22[0x1d];
    local_b8 = (byte ************)&DAT_180089844;
    local_98 = (byte ************)&DAT_180089844;
    local_b0 = (byte ************)&DAT_180089844;
    uVar33 = 0;
    local_6c = 0;
    local_80 = 0;
    local_90 = 0;
    local_88 = 0;
    local_a8 = 0;
    local_a0 = 0;
    uVar37 = 0;
    local_c0 = (byte ************)
               FUN_1800015f8((longlong *)pppppppppppppbVar25,0,0x180088128,0x180088290,0);
    if (local_c0 == (byte ************)0x0) {
      return 1;
    }
    if ('\0' < *(char *)(local_c0 + 7)) {
      local_d0 = (byte *************)0x0;
      local_d8 = (byte ************)&DAT_180089844;
      local_c8 = 0;
      FUN_18000cf30(&local_d8,(longlong *)(pppppppppppppbVar22 + 0xb),"n");
      if (local_d0._4_4_ == 0) {
        local_b8 = (byte ************)&DAT_180089844;
        local_80 = 0;
        if (local_d8 != (byte ************)&DAT_180089844) {
          free(local_d8);
        }
      }
      else {
        local_b8 = local_d8;
        local_80 = (uint)local_d0;
      }
      local_d8 = (byte ************)&DAT_180089844;
      local_d0 = (byte *************)0x0;
      local_c8 = 0;
      FUN_18000cf30(&local_d8,
                    (longlong *)
                    (param_2 + (longlong)*(int *)(*(longlong *)(param_2 + 8) + 8) + 0x70),"n");
      local_88 = CONCAT11(local_88._1_1_,(undefined1)local_c8);
      if (local_d0._4_4_ == 0) {
        local_98 = (byte ************)&DAT_180089844;
        local_90 = 0;
        if (local_d8 != (byte ************)&DAT_180089844) {
          free(local_d8);
        }
      }
      else {
        local_98 = local_d8;
        local_90 = (ulonglong)local_d0;
      }
      pppppppppppppbVar25 = (byte *************)param_1;
      FUN_180059390((longlong)param_1,(longlong)pppppppppppppbVar22,(longlong *)&local_98,'\x01');
    }
    ppppppppppppbVar30 = (byte ************)&DAT_180089844;
    if (-1 < *(char *)((longlong)local_c0 + 0x39)) {
      pppppppppppppbVar25 = (byte *************)(longlong)*(int *)(*(longlong *)(param_2 + 8) + 0xc)
      ;
      pppppppppppppbVar19 = (byte *************)&DAT_180089844;
      if (*(ulonglong *)((longlong)(pppppppppppppbVar25 + 0x2e) + (longlong)param_2) < 0x41) {
LAB_18004e732:
        bVar12 = false;
      }
      else {
        plVar17 = FUN_18005e130((longlong *)&local_d8,
                                *(byte **)((longlong)(pppppppppppppbVar25 + 0x2d) +
                                          (longlong)param_2),
                                *(ulonglong *)
                                 ((longlong)(pppppppppppppbVar25 + 0x2e) + (longlong)param_2));
        uVar6 = *(uint *)((longlong)plVar17 + 0xc);
        pppppppppppppbVar25 = (byte *************)(ulonglong)uVar6;
        uVar33 = (undefined1)plVar17[2];
        local_a0 = CONCAT11(local_a0._1_1_,uVar33);
        if (uVar6 == 0) {
          local_a8 = 0;
          local_b0 = (byte ************)&DAT_180089844;
          uVar32 = 0;
        }
        else {
          local_b0 = (byte ************)*plVar17;
          uVar32 = *(uint *)(plVar17 + 1);
          *plVar17 = (longlong)&DAT_180089844;
          local_a8 = CONCAT44(uVar6,uVar32);
          plVar17[1] = 0;
        }
        bVar36 = true;
        pppppppppppppbVar19 = (byte *************)local_b0;
        if (uVar32 == 0) goto LAB_18004e732;
        bVar12 = true;
      }
      if ((bVar36) &&
         (pppppppppppppbVar25 = (byte *************)local_d8,
         local_d8 != (byte ************)&DAT_180089844)) {
        free(local_d8);
      }
      if (!bVar12) {
        pppppppppppppbVar25 = &local_d8;
        local_d8 = (byte ************)&DAT_180089844;
        local_d0 = (byte *************)0x0;
        local_c8 = 0;
        FUN_18000cf30(pppppppppppppbVar25,
                      (longlong *)
                      (param_2 + (longlong)*(int *)(*(longlong *)(param_2 + 8) + 8) + 0x70),
                      &DAT_18008ad60);
        if (pppppppppppppbVar19 != (byte *************)&DAT_180089844) {
          free(pppppppppppppbVar19);
          pppppppppppppbVar25 = pppppppppppppbVar19;
        }
        uVar33 = (undefined1)local_c8;
        local_a0 = CONCAT11(local_a0._1_1_,(undefined1)local_c8);
        if (local_d0._4_4_ == 0) {
          local_b0 = (byte ************)&DAT_180089844;
          local_a8 = 0;
          uVar32 = 0;
          if (local_d8 != (byte ************)&DAT_180089844) {
            free(local_d8);
            uVar32 = 0;
          }
        }
        else {
          local_b0 = local_d8;
          local_a8 = (ulonglong)local_d0;
          uVar32 = (uint)local_d0;
          if ((uint)local_d0 != 0) goto LAB_18004e8c8;
        }
        pppppppppppppbVar25 =
             (byte *************)(longlong)*(int *)(*(longlong *)(param_2 + 8) + 0xc);
        if ((((*(char *)((longlong)(pppppppppppppbVar25 + 2) + (longlong)param_2) == '\x06') &&
             (*(longlong *)((longlong)(pppppppppppppbVar25 + 0x2e) + (longlong)param_2) == 0)) &&
            (*(char *)((longlong)param_1 + 0x2b) != '\0')) &&
           ((pppppppppppppbVar25 = (byte *************)local_c0,
            '\0' < *(char *)((longlong)local_c0 + 0x39) &&
            (cVar14 = *(char *)((longlong)param_1 + 0x2b) + -1,
            *(char *)((longlong)param_1 + 0x2b) = cVar14, uVar6 = DAT_180088030,
            _Src = PTR_DAT_180088028, cVar14 == '\0')))) {
          uVar28 = (ulonglong)DAT_180088030;
          local_c8 = (ushort)DAT_180088038;
          if ((int)DAT_180088030 < 1) {
LAB_18004e894:
            local_d8 = (byte ************)&DAT_180089844;
            local_d0 = (byte *************)0x0;
          }
          else {
            local_d0._4_4_ = DAT_180088030 + 0x10;
            local_d8 = malloc((ulonglong)(DAT_180088030 + 0x10));
            if (local_d8 == (byte ************)0x0) goto LAB_18004e894;
            local_d0 = (byte *************)CONCAT44(local_d0._4_4_,uVar6);
            *(undefined1 *)((longlong)local_d8 + uVar28) = 0;
            memcpy(local_d8,_Src,(ulonglong)uVar6);
          }
          pppppppppppppbVar25 = (byte *************)param_1;
          FUN_180054060((ulonglong)param_1,local_res20,&local_d8,'\0',uVar37 & 0xffffff00);
        }
      }
LAB_18004e8c8:
      ppppppppppppbVar30 = local_b0;
      if (uVar32 < 0x14) {
        local_a8 = local_a8 & 0xffffffff00000000;
        *(undefined1 *)local_b0 = 0;
      }
      else if (uVar32 != 0) {
        pppppppppppppbVar19 = (byte *************)(param_1 + 0x44);
        *(undefined1 *)(param_1 + 0x46) = uVar33;
        if (((int)uVar32 < 1) ||
           ((*(uint *)((longlong)param_1 + 0x22c) < uVar32 + 1 &&
            (pppppppppppppbVar25 = pppppppppppppbVar19,
            uVar37 = FUN_180006060(pppppppppppppbVar19,uVar32 + 1), uVar37 == 0)))) {
          *(undefined4 *)(param_1 + 0x45) = 0;
          *(undefined1 *)*pppppppppppppbVar19 = 0;
          ppppppppppppbVar30 = local_b0;
        }
        else {
          ppppppppppppbVar30 = local_b0;
          pppppppppppppbVar25 = (byte *************)*pppppppppppppbVar19;
          *(uint *)(param_1 + 0x45) = uVar32;
          *(undefined1 *)((ulonglong)uVar32 + (longlong)pppppppppppppbVar25) = 0;
          memcpy(pppppppppppppbVar25,local_b0,(ulonglong)uVar32);
        }
      }
    }
    bVar36 = false;
    FUN_1800596b0(pppppppppppppbVar25,(longlong)pppppppppppppbVar22,(longlong *)&local_b0,'\x01');
    ppppppppppppbVar9 = local_c0;
    if (*(char *)((longlong)local_c0 + 0x35) == '\0') {
LAB_18004e9e9:
      if (*(int *)(ppppppppppppbVar9 + 8) != 0) {
        param_2[0x70] = '\0';
        param_2[0x71] = '\0';
        param_2[0x72] = '\0';
        param_2[0x73] = '\0';
        param_2[0x74] = '\0';
        param_2[0x75] = '\0';
        param_2[0x76] = '\0';
        param_2[0x77] = '\0';
      }
      pppppppppppppbVar25 = (byte *************)param_1[2][4];
      pppppppppppppbVar19 =
           (byte *************)FUN_18004b9f0((longlong)pppppppppppppbVar25,(longlong)param_1[2],0xf)
      ;
      ppppppppppppbVar9 = local_b8;
      if (pppppppppppppbVar19 != (byte *************)0x0) {
        iVar15 = (int)local_90;
        iVar31 = local_6c;
        do {
          if (((pppppppppppppbVar19 != pppppppppppppbVar22) &&
              (*(short *)(pppppppppppppbVar19 + 8) != 0)) &&
             ((*(uint *)((longlong)pppppppppppppbVar19 + 0x34) == 0 ||
              (*(uint *)((longlong)pppppppppppppbVar19 + 0x34) == local_res20)))) {
            bVar12 = bVar36;
            if (iVar15 == 0) {
LAB_18004eae1:
              bVar36 = bVar12;
              bVar12 = false;
            }
            else {
              local_d0 = (byte *************)0x0;
              local_d8 = (byte ************)&DAT_180089844;
              local_c8 = 0;
              pppppppppppppbVar25 = &local_d8;
              bVar36 = true;
              bVar12 = true;
              FUN_18000cf30(pppppppppppppbVar25,(longlong *)(pppppppppppppbVar19 + 0xb),"n");
              if (((local_80 != (uint)local_d0) ||
                  (pppppppppppppbVar25 = (byte *************)ppppppppppppbVar9,
                  iVar16 = strncmp((char *)ppppppppppppbVar9,(char *)local_d8,(ulonglong)local_80),
                  iVar16 != 0)) ||
                 (pppppppppppppbVar25 = (byte *************)param_1,
                 uVar18 = FUN_180059390((longlong)param_1,(longlong)pppppppppppppbVar19,
                                        (longlong *)&local_98,'\x01'), (char)uVar18 == '\0'))
              goto LAB_18004eae1;
              bVar12 = true;
            }
            if ((bVar36) &&
               (bVar36 = false, pppppppppppppbVar25 = (byte *************)local_d8,
               local_d8 != (byte ************)&DAT_180089844)) {
              free(local_d8);
            }
            uVar18 = FUN_1800596b0(pppppppppppppbVar25,(longlong)pppppppppppppbVar19,
                                   (longlong *)&local_b0,'\x01');
            if (((bVar12) || ((char)uVar18 != '\0')) && (*(short *)(pppppppppppppbVar19 + 8) == 0))
            {
              iVar31 = iVar31 + 1;
            }
          }
          uVar32 = local_res20;
          pppppppppppppbVar20 = (byte *************)FUN_180029440((longlong)pppppppppppppbVar19,0);
          ppppppppppppbVar30 = local_b0;
          pppppppppppppbVar25 = pppppppppppppbVar19;
          pppppppppppppbVar19 = pppppppppppppbVar20;
        } while (pppppppppppppbVar20 != (byte *************)0x0);
        if (iVar31 != 0) {
          plVar17 = (longlong *)(param_2 + (longlong)*(int *)(*(longlong *)(param_2 + 8) + 0xc) + 8)
          ;
          lVar24 = *(longlong *)((longlong)*(int *)(*plVar17 + 8) + 0xd8 + (longlong)plVar17);
          if ((lVar24 != 0) ||
             (lVar24 = *(longlong *)((longlong)*(int *)(*plVar17 + 8) + 0xd0 + (longlong)plVar17),
             lVar24 != 0)) {
            FUN_180028b70(lVar24,plVar17,uVar32,0);
          }
        }
      }
      if (local_68 == 0) {
        if (CONCAT11(uStackX_19,local_res18) == 0) {
          uVar18 = 6;
          goto LAB_18004eba8;
        }
        if (ppppppppppppbVar30 != (byte ************)&DAT_180089844) {
          free(ppppppppppppbVar30);
        }
        if (local_98 != (byte ************)&DAT_180089844) {
          free(local_98);
        }
        in_RAX = (byte *************)local_b8;
        if (local_b8 != (byte ************)&DAT_180089844) {
          free(local_b8);
          in_RAX = extraout_RAX;
        }
        goto LAB_18004ec1e;
      }
    }
    else {
      pWVar29 = (LPCWSTR)&DAT_18008ad20;
      local_d8 = (byte ************)&DAT_180089844;
      local_d0 = (byte *************)0x0;
      local_c8 = 0;
      FUN_18000cf30(&local_d8,
                    (longlong *)
                    (param_2 + (longlong)*(int *)(*(longlong *)(param_2 + 8) + 8) + 0x70),
                    (char *)&DAT_18008ad20);
      if ((uint)local_d0 != 0) {
LAB_18004e9b8:
        FUN_18000d110((longlong *)(pppppppppppppbVar22 + 0xb),pWVar29,(longlong *)&local_d8);
        *(undefined1 *)((longlong)ppppppppppppbVar9 + 0x35) = 0;
        *(undefined1 *)((longlong)ppppppppppppbVar9 + 0x37) = 1;
        if (local_d8 != (byte ************)&DAT_180089844) {
          free(local_d8);
        }
        goto LAB_18004e9e9;
      }
      pWVar29 = (LPCWSTR)&DAT_18008ad14;
      uVar18 = FUN_18000cf30(&local_d8,
                             (longlong *)
                             (param_2 + (longlong)*(int *)(*(longlong *)(param_2 + 8) + 8) + 0x70),
                             &DAT_18008ad14);
      if ((char)uVar18 != '\0') goto LAB_18004e9b8;
      if (local_d8 != (byte ************)&DAT_180089844) {
        free(local_d8);
        uVar18 = 1;
        goto LAB_18004eba8;
      }
    }
    uVar18 = 1;
LAB_18004eba8:
    if (ppppppppppppbVar30 != (byte ************)&DAT_180089844) {
      free(ppppppppppppbVar30);
    }
    if (local_98 != (byte ************)&DAT_180089844) {
      free(local_98);
    }
    if (local_b8 == (byte ************)&DAT_180089844) {
      return uVar18;
    }
    free(local_b8);
    return uVar18;
  }
LAB_18004ec1e:
  bVar36 = false;
  if (local_70 != 0) goto LAB_18004f726;
  local_d8 = (byte ************)&DAT_180089844;
  local_d0 = (byte *************)0x0;
  local_c8 = 0;
  FUN_18000cf30(&local_d8,
                (longlong *)(param_2 + (longlong)*(int *)(*(longlong *)(param_2 + 8) + 8) + 0x70),
                "itag");
  ppppppppppppbVar30 = local_d8;
  local_res18 = 0;
  uStackX_19 = 0;
  uStackX_1a = 0;
  if (((uint)local_d0 == 0) ||
     (iVar15 = FUN_18000f940((byte *)local_d8,(int *)&local_res18,(uint)local_d0), iVar15 == 0)) {
    uVar32 = 0;
  }
  else {
    uVar32 = CONCAT22(uStackX_1a,CONCAT11(uStackX_19,local_res18));
  }
  local_res20 = uVar32;
  if (ppppppppppppbVar30 != (byte ************)&DAT_180089844) {
    free(ppppppppppppbVar30);
  }
  in_RAX = (byte *************)(ulonglong)(uVar32 - 1);
  if (uVar32 - 1 < 0x370) {
    in_RAX = (byte *************)(longlong)(int)uVar32;
    piVar34 = *(int **)(&DAT_18008c340 + (longlong)in_RAX * 8);
  }
  else {
    piVar34 = (int *)0x0;
  }
  if (((int)uVar32 < 0x81) && (*(int *)(param_1 + 4) != 0xe)) {
LAB_18004f72a:
    return CONCAT71((int7)((ulonglong)in_RAX >> 8),6);
  }
  local_98 = (byte ************)&DAT_180089844;
  local_90 = 0;
  local_88 = 0;
  in_RAX = (byte *************)
           FUN_18000cf30(&local_98,
                         (longlong *)
                         (param_2 + (longlong)*(int *)(*(longlong *)(param_2 + 8) + 8) + 0x70),"sq")
  ;
  ppppppppppppbVar30 = local_d8;
  if ((int)local_90 == 0) {
    bVar36 = true;
    local_d8 = (byte ************)&DAT_180089844;
    local_d0 = (byte *************)0x0;
    local_c8 = 0;
    in_RAX = (byte *************)
             FUN_18000cf30(&local_d8,
                           (longlong *)
                           (param_2 + (longlong)*(int *)(*(longlong *)(param_2 + 8) + 8) + 0x70),
                           "live");
    ppppppppppppbVar30 = local_d8;
    local_res18 = 0;
    if ((uint)local_d0 != 0) {
      iVar15 = FUN_18000f850((byte *)local_d8,&local_res18,(uint)local_d0);
      in_RAX = (byte *************)CONCAT44(extraout_var_00,iVar15);
      if ((iVar15 != 0) && (in_RAX = (byte *************)0x0, local_res18 != 0)) goto LAB_18004ed7a;
    }
    bVar13 = false;
LAB_18004ed83:
    bVar12 = bVar13;
    if (ppppppppppppbVar30 != (byte ************)&DAT_180089844) {
      free(ppppppppppppbVar30);
      in_RAX = extraout_RAX_00;
    }
  }
  else {
LAB_18004ed7a:
    bVar12 = true;
    bVar13 = true;
    if (bVar36) goto LAB_18004ed83;
  }
  if (local_98 != (byte ************)&DAT_180089844) {
    free(local_98);
    in_RAX = extraout_RAX_01;
  }
  if (bVar12) {
LAB_18004f726:
    return CONCAT71((int7)((ulonglong)in_RAX >> 8),1);
  }
  bVar35 = 0;
  lVar24 = *(longlong *)(param_2 + (longlong)*(int *)(*(longlong *)(param_2 + 8) + 0xc) + 0x188);
  if (lVar24 == 0) {
    pcVar21 = param_2 + (longlong)*(int *)(*(longlong *)(param_2 + 8) + 8) + 0x70;
  }
  else {
    pcVar21 = (char *)((longlong)*(int *)(*(longlong *)(lVar24 + 0x18) + 8) + 0x80 + lVar24);
  }
  uVar37 = *(uint *)(pcVar21 + 8);
  pvVar7 = *(void **)pcVar21;
  local_50 = pcVar21[0x10];
  local_4f = 0;
  if ((int)uVar37 < 1) {
LAB_18004ee39:
    local_60 = &DAT_180089844;
    local_58 = 0;
  }
  else {
    local_58._4_4_ = uVar37 + 0x10;
    local_60 = malloc((ulonglong)local_58._4_4_);
    if (local_60 == (undefined8 *)0x0) goto LAB_18004ee39;
    local_58 = CONCAT44(local_58._4_4_,uVar37);
    *(undefined1 *)((ulonglong)uVar37 + (longlong)local_60) = 0;
    memcpy(local_60,pvVar7,(ulonglong)uVar37);
  }
  FUN_18000d4f0((longlong *)&local_60,&DAT_18008acd0);
  if (pppppppppppppbVar22 == (byte *************)0x0) {
    local_d8 = (byte ************)&DAT_180089844;
    local_c8 = 0;
    local_d0 = pppppppppppppbVar22;
    FUN_18000cf30(&local_d8,(longlong *)&local_60,"ctier");
    if (((uint)local_d0 == 1) && (iVar15 = strncmp((char *)local_d8,"L",1), iVar15 == 0)) {
      bVar35 = 1;
    }
    if (local_d8 != (byte ************)&DAT_180089844) {
      free(local_d8);
    }
    iVar15 = 0;
    if (((bVar35 != 0) && (piVar34 != (int *)0x0)) && (*(byte *)((longlong)piVar34 + 9) < 0x1f)) {
      pppppbVar8 = param_1[2][4];
      pppppbVar1 = pppppbVar8 + 4;
      *(int *)pppppbVar1 = *(int *)pppppbVar1 + 1;
      iVar15 = *(int *)(pppppbVar8 + 4);
    }
    pppppppppppppbVar22 =
         (byte *************)
         FUN_180057e40(param_1,&local_60,&PTR_DAT_180088028,iVar15,uVar32,0,'\0',0,bVar35,'\0','\0',
                       *(int *)(param_2 + (longlong)*(int *)(*(longlong *)(param_2 + 8) + 8) + 0x18)
                       ,0,0);
    local_78 = (byte ************)pppppppppppppbVar22;
    if (pppppppppppppbVar22 != (byte *************)0x0) {
      *(byte **************)(param_2 + (longlong)*(int *)(*(longlong *)(param_2 + 8) + 8) + 0xe8) =
           pppppppppppppbVar22;
      ppppppppppppbVar30 = pppppppppppppbVar22[5];
      iVar15 = *(int *)(*(longlong *)(param_2 + 8) + 8);
      ppppppppppppbVar9 = *(byte *************)(param_2 + (longlong)iVar15 + 0xe0);
      if (ppppppppppppbVar30 != ppppppppppppbVar9) {
        if (ppppppppppppbVar9 != (byte ************)0x0) {
          piVar2 = (int *)((longlong)*(int *)((longlong)ppppppppppppbVar9[3] + 4) + 0x18 +
                          (longlong)ppppppppppppbVar9);
          *piVar2 = *piVar2 + -1;
          if (*piVar2 == 0) {
            (*(code *)**(undefined8 **)
                        ((longlong)*(int *)(ppppppppppppbVar9[3] + 1) + 0x18 +
                        (longlong)ppppppppppppbVar9))();
          }
        }
        *(byte *************)(param_2 + (longlong)iVar15 + 0xe0) = ppppppppppppbVar30;
        if (ppppppppppppbVar30 != (byte ************)0x0) {
          piVar2 = (int *)((longlong)*(int *)((longlong)ppppppppppppbVar30[3] + 4) + 0x18 +
                          (longlong)ppppppppppppbVar30);
          *piVar2 = *piVar2 + 1;
        }
      }
      param_2[0x7c] = param_2[0x7c] | *(byte *)((longlong)pppppppppppppbVar22 + 0x3c);
      local_c0 = (byte ************)
                 FUN_1800015f8((longlong *)pppppppppppppbVar22[0x1d],0,0x180088128,0x180088290,0);
      goto LAB_18004efe4;
    }
  }
  else {
LAB_18004efe4:
    uVar32 = *(uint *)(pppppppppppppbVar22 + 0x15);
    ppppppppppppbVar30 = pppppppppppppbVar22[0x14];
    param_2[0x38] = *(char *)(pppppppppppppbVar22 + 0x16);
    if (((int)uVar32 < 1) ||
       ((*(uint *)(param_2 + 0x34) < uVar32 + 1 &&
        (uVar37 = FUN_180006060((undefined8 *)(param_2 + 0x28),uVar32 + 1), uVar37 == 0)))) {
      param_2[0x30] = '\0';
      param_2[0x31] = '\0';
      param_2[0x32] = '\0';
      param_2[0x33] = '\0';
      **(undefined1 **)(param_2 + 0x28) = 0;
    }
    else {
      pvVar7 = *(void **)(param_2 + 0x28);
      *(uint *)(param_2 + 0x30) = uVar32;
      *(undefined1 *)((ulonglong)uVar32 + (longlong)pvVar7) = 0;
      memcpy(pvVar7,ppppppppppppbVar30,(ulonglong)uVar32);
    }
    ppppppppppppbVar30 = pppppppppppppbVar22[0x17];
    uVar32 = *(uint *)(local_78 + 0x18);
    if ((int)uVar32 < 1) {
LAB_18004f08b:
      param_2[0x48] = '\0';
      param_2[0x49] = '\0';
      param_2[0x4a] = '\0';
      param_2[0x4b] = '\0';
      **(undefined2 **)(param_2 + 0x40) = 0;
    }
    else {
      uVar37 = uVar32 * 2 + 2;
      if ((*(uint *)(param_2 + 0x4c) < uVar37) &&
         (uVar37 = FUN_180007a20((undefined8 *)(param_2 + 0x40),uVar37), uVar37 == 0))
      goto LAB_18004f08b;
      pvVar7 = *(void **)(param_2 + 0x40);
      *(uint *)(param_2 + 0x48) = uVar32;
      *(undefined2 *)((longlong)pvVar7 + (ulonglong)uVar32 * 2) = 0;
      memcpy(pvVar7,ppppppppppppbVar30,(ulonglong)(uVar32 * 2));
    }
    pppppppppppppbVar22 = (byte *************)local_78;
    iVar15 = *(int *)(*(longlong *)(param_2 + 8) + 8);
    ppppppppppppbVar30 = (byte ************)local_78[0x1d];
    ppppppppppppbVar9 = *(byte *************)(param_2 + (longlong)iVar15 + 0xf0);
    if (ppppppppppppbVar30 != ppppppppppppbVar9) {
      if (ppppppppppppbVar9 != (byte ************)0x0) {
        piVar2 = (int *)((longlong)*(int *)((longlong)ppppppppppppbVar9[1] + 4) + 8 +
                        (longlong)ppppppppppppbVar9);
        *piVar2 = *piVar2 + -1;
        if (*piVar2 == 0) {
          (*(code *)**ppppppppppppbVar9)(ppppppppppppbVar9,1);
        }
      }
      *(byte *************)(param_2 + (longlong)iVar15 + 0xf0) = ppppppppppppbVar30;
      if (ppppppppppppbVar30 != (byte ************)0x0) {
        piVar2 = (int *)((longlong)*(int *)((longlong)ppppppppppppbVar30[1] + 4) + 8 +
                        (longlong)ppppppppppppbVar30);
        *piVar2 = *piVar2 + 1;
      }
    }
    FUN_180026a40((longlong)(param_2 + (longlong)*(int *)(*(longlong *)(param_2 + 8) + 8) + 8),
                  pppppppppppppbVar22 + 0x1a,
                  *(byte *)((longlong)*(int *)(pppppppppppppbVar22[5][3] + 1) + 0xe0 +
                           (longlong)pppppppppppppbVar22[5]));
    if (*(short *)(pppppppppppppbVar22 + 8) != 0) {
      *(uint *)(pppppppppppppbVar22 + 8) = *(uint *)(pppppppppppppbVar22 + 8) & 0xfffffff9;
    }
    pppppppppppppbVar25 = DAT_1800898c0;
    if (((piVar34 != (int *)0x0) && (0x80 < *piVar34)) && (bVar35 == 0)) {
      local_b8 = (byte ************)DAT_1800898c0;
      ppppppbVar10 = param_1[2];
      if (*(byte *)((longlong)piVar34 + 9) < 0x1f) {
        iVar15 = piVar34[1];
        plVar17 = (longlong *)0x0;
        iVar31 = -0x80000000;
        plVar23 = (longlong *)FUN_18004b9f0((longlong)ppppppbVar10[4],(longlong)ppppppbVar10,0xf);
        ppppppppppppbVar30 = local_c0;
        do {
          if (plVar23 == (longlong *)0x0) break;
          if (((((*(int *)((longlong)plVar23 + 0x44) != 0) &&
                (lVar24 = FUN_1800015f8((longlong *)plVar23[0x1d],0,0x180088128,0x180088290,0),
                lVar24 != 0)) && (*(uint *)(lVar24 + 0x60) == *(uint *)(ppppppppppppbVar30 + 0xc)))
              && ((iVar16 = strncmp(*(char **)(lVar24 + 0x58),(char *)ppppppppppppbVar30[0xb],
                                    (ulonglong)*(uint *)(lVar24 + 0x60)), iVar16 == 0 &&
                  (iVar16 = FUN_180059020(*(int *)(lVar24 + 0x30),iVar15), iVar16 != 0)))) &&
             (iVar31 < iVar16)) {
            plVar17 = plVar23;
            iVar31 = iVar16;
          }
          plVar23 = FUN_180029440((longlong)plVar23,0);
        } while (iVar31 < 0);
        pppppppppppppbVar22 = (byte *************)local_78;
        if (plVar17 == (longlong *)0x0) {
          *(int *)((longlong)local_c0 + 0x3c) = iVar15;
          FUN_18002f9d0(param_2);
        }
        else {
          uVar18 = FUN_1800590a0((longlong)local_78,plVar17);
          if (((char)uVar18 == '\0') || (*(short *)(pppppppppppppbVar22 + 8) != 0)) {
            bVar36 = false;
          }
          else {
            bVar36 = true;
          }
          uVar32 = *(uint *)(pppppppppppppbVar22 + 0x15);
          ppppppppppppbVar30 = pppppppppppppbVar22[0x14];
          param_2[0x38] = *(char *)(pppppppppppppbVar22 + 0x16);
          if (((int)uVar32 < 1) ||
             ((*(uint *)(param_2 + 0x34) < uVar32 + 1 &&
              (uVar37 = FUN_180006060((undefined8 *)(param_2 + 0x28),uVar32 + 1), uVar37 == 0)))) {
            param_2[0x30] = '\0';
            param_2[0x31] = '\0';
            param_2[0x32] = '\0';
            param_2[0x33] = '\0';
            **(undefined1 **)(param_2 + 0x28) = 0;
          }
          else {
            pvVar7 = *(void **)(param_2 + 0x28);
            *(uint *)(param_2 + 0x30) = uVar32;
            *(undefined1 *)((ulonglong)uVar32 + (longlong)pvVar7) = 0;
            memcpy(pvVar7,ppppppppppppbVar30,(ulonglong)uVar32);
          }
          param_2[0x70] = '\0';
          param_2[0x71] = '\0';
          param_2[0x72] = '\0';
          param_2[0x73] = '\0';
          param_2[0x74] = '\0';
          param_2[0x75] = '\0';
          param_2[0x76] = '\0';
          param_2[0x77] = '\0';
          if ((((bVar36) && (*(char *)((longlong)local_c0 + 0x36) != '\0')) &&
              ((short)plVar17[8] != 0)) &&
             (*(uint *)(plVar17 + 8) = *(uint *)(plVar17 + 8) & 0xfffffef9, (short)plVar17[8] == 0))
          {
            plVar17 = FUN_180027f20((longlong *)&local_res18,(longlong)plVar17,
                                    (longlong *)
                                    (param_2 +
                                    (longlong)*(int *)(*(longlong *)(param_2 + 8) + 0xc) + 8));
            FUN_18001cc70((longlong)local_b8,(longlong *)*plVar17);
            puVar26 = (undefined8 *)
                      CONCAT44(uStackX_1c,CONCAT22(uStackX_1a,CONCAT11(uStackX_19,local_res18)));
            if (puVar26 != (undefined8 *)0x0) {
              piVar34 = (int *)((longlong)*(int *)(puVar26[1] + 4) + (longlong)(puVar26 + 1));
              *piVar34 = *piVar34 + -1;
              if (*piVar34 == 0) {
                if (puVar26 + 1 == (undefined8 *)0x0) {
                  puVar26 = (undefined8 *)0x0;
                }
                if (puVar26 != (undefined8 *)0x0) {
                  (**(code **)*puVar26)(puVar26,1);
                }
              }
            }
          }
        }
      }
      else {
        bVar35 = 0;
        local_res18 = 0;
        for (plVar17 = (longlong *)
                       FUN_18004b9f0((longlong)ppppppbVar10[4],(longlong)ppppppbVar10,0xf);
            plVar17 != (longlong *)0x0; plVar17 = FUN_180029440((longlong)plVar17,0)) {
          if (*(int *)((longlong)plVar17 + 0x44) != 0) {
            plVar23 = (longlong *)0x0;
            lVar24 = FUN_1800015f8((longlong *)plVar17[0x1d],0,0x180088128,0x180088290,0);
            if (((lVar24 != 0) && (*(int *)(lVar24 + 0x3c) != 0)) &&
               ((*(uint *)(lVar24 + 0x60) == *(uint *)(local_c0 + 0xc) &&
                ((iVar15 = strncmp(*(char **)(lVar24 + 0x58),(char *)local_c0[0xb],
                                   (ulonglong)*(uint *)(lVar24 + 0x60)), iVar15 == 0 &&
                 (iVar15 = FUN_180059020(local_res20,*(int *)(lVar24 + 0x3c)), iVar15 != 0)))))) {
              uVar18 = FUN_1800590a0((longlong)plVar17,(longlong *)pppppppppppppbVar22);
              if (((char)uVar18 == '\0') || ((short)plVar17[8] != 0)) {
                bVar36 = false;
              }
              else {
                bVar36 = true;
              }
              lVar27 = FUN_18004b0b0((longlong)(pppppppppppppbVar25 + 0x226),
                                     *(int *)((longlong)plVar17 + 0x44));
              if (lVar27 != 0) {
                plVar23 = (longlong *)
                          ((longlong)*(int *)(*(longlong *)(lVar27 + 0x18) + 8) + 0x18 + lVar27);
              }
              plVar23 = (longlong *)
                        FUN_1800015f8(plVar23,(int)plVar23 - (int)lVar27,0x180088178,0x1800881a0,0);
              pppppppppppppbVar22 = (byte *************)local_78;
              if (plVar23 != (longlong *)0x0) {
                uVar32 = *(uint *)(plVar17 + 0x15);
                pvVar7 = (void *)plVar17[0x14];
                *(char *)(plVar23 + 7) = (char)plVar17[0x16];
                if (((int)uVar32 < 1) ||
                   ((*(uint *)((longlong)plVar23 + 0x34) < uVar32 + 1 &&
                    (uVar37 = FUN_180006060(plVar23 + 5,uVar32 + 1), uVar37 == 0)))) {
                  *(undefined4 *)(plVar23 + 6) = 0;
                  *(undefined1 *)plVar23[5] = 0;
                }
                else {
                  _Dst = (void *)plVar23[5];
                  *(uint *)(plVar23 + 6) = uVar32;
                  *(undefined1 *)((ulonglong)uVar32 + (longlong)_Dst) = 0;
                  memcpy(_Dst,pvVar7,(ulonglong)uVar32);
                }
                pppppppppppppbVar25 = (byte *************)local_b8;
                plVar23[0xe] = 0;
                pppppppppppppbVar22 = (byte *************)local_78;
                bVar35 = local_res18;
                if (bVar36) {
                  FUN_18001cc70((longlong)local_b8,plVar23);
                  local_res18 = local_res18 | *(byte *)(lVar24 + 0x36);
                  pppppppppppppbVar22 = (byte *************)local_78;
                  bVar35 = local_res18;
                }
              }
            }
          }
        }
        FUN_18002f9d0(param_2);
        if ((bVar35 != 0) && (*(short *)(pppppppppppppbVar22 + 8) != 0)) {
          *(uint *)(pppppppppppppbVar22 + 8) = *(uint *)(pppppppppppppbVar22 + 8) & 0xfffffeff;
        }
      }
    }
    uVar37 = 0x10;
    ppppppbVar10 = param_1[2];
    iVar15 = *(int *)(ppppppbVar10[3] + 1);
    bVar36 = DAT_18008aecf != '\b';
    uVar32 = *(uint *)((longlong)ppppppbVar10 + (longlong)iVar15 + 0x88);
    if (!bVar36) {
      uVar37 = 0xe;
    }
    if (uVar37 <= uVar32) {
      iVar31 = strncmp(*(char **)((longlong)ppppppbVar10 + (longlong)iVar15 + 0x80),&DAT_18008aec0,
                       (ulonglong)uVar37);
      if ((iVar31 == 0) &&
         (((bVar36 || (uVar37 == uVar32)) ||
          (*(char *)((ulonglong)uVar37 +
                    *(longlong *)((longlong)ppppppbVar10 + (longlong)iVar15 + 0x80)) ==
           (&DAT_18008aec0)[uVar37])))) {
        *(undefined1 *)((longlong)local_c0 + 0x37) = 1;
      }
    }
    sVar5 = *(short *)(pppppppppppppbVar22 + 8);
    param_2[0xc3] = sVar5 != 0;
    if (sVar5 == 0) {
      *(uint *)(param_2 + (longlong)*(int *)(*(longlong *)(param_2 + 8) + 8) + 0xd4) =
           *(uint *)(param_2 + (longlong)*(int *)(*(longlong *)(param_2 + 8) + 8) + 0xd4) &
           0xfffffdff;
      puVar11 = *(undefined1 **)
                 (param_2 + (longlong)*(int *)(*(longlong *)(param_2 + 8) + 0xc) + 0xa8);
      pcVar21 = param_2 + (longlong)*(int *)(*(longlong *)(param_2 + 8) + 0xc) + 0xb0;
      pcVar21[0] = '\0';
      pcVar21[1] = '\0';
      pcVar21[2] = '\0';
      pcVar21[3] = '\0';
      *puVar11 = 0;
      iVar15 = *(int *)(*(longlong *)(param_2 + 8) + 0xc);
      if (*(void **)(param_2 + (longlong)iVar15 + 0x168) != (void *)0x0) {
        free(*(void **)(param_2 + (longlong)iVar15 + 0x168));
      }
      pcVar21 = param_2 + (longlong)iVar15 + 0x168;
      pcVar21[0] = '\0';
      pcVar21[1] = '\0';
      pcVar21[2] = '\0';
      pcVar21[3] = '\0';
      pcVar21[4] = '\0';
      pcVar21[5] = '\0';
      pcVar21[6] = '\0';
      pcVar21[7] = '\0';
      pcVar21 = param_2 + (longlong)iVar15 + 0x178;
      pcVar21[0] = '\0';
      pcVar21[1] = '\0';
      pcVar21[2] = '\0';
      pcVar21[3] = '\0';
      pcVar21[4] = '\0';
      pcVar21[5] = '\0';
      pcVar21[6] = '\0';
      pcVar21[7] = '\0';
      pcVar21 = param_2 + (longlong)iVar15 + 0x170;
      pcVar21[0] = '\0';
      pcVar21[1] = '\0';
      pcVar21[2] = '\0';
      pcVar21[3] = '\0';
      pcVar21[4] = '\0';
      pcVar21[5] = '\0';
      pcVar21[6] = '\0';
      pcVar21[7] = '\0';
      lVar24 = *(longlong *)(param_2 + (longlong)*(int *)(*(longlong *)(param_2 + 8) + 0xc) + 0x188)
      ;
      if (lVar24 != 0) {
        puVar3 = (uint *)((longlong)*(int *)(*(longlong *)(lVar24 + 0x18) + 8) + 0xe4 + lVar24);
        *puVar3 = *puVar3 & 0xfffffdff;
        lVar24 = *(longlong *)
                  (param_2 + (longlong)*(int *)(*(longlong *)(param_2 + 8) + 0xc) + 0x188);
        lVar27 = (longlong)*(int *)(*(longlong *)(lVar24 + 0x18) + 0xc);
        *(undefined4 *)(lVar27 + 0xc0 + lVar24) = 0;
        **(undefined1 **)(lVar27 + 0xb8 + lVar24) = 0;
        lVar24 = (longlong)
                 *(int *)(*(longlong *)
                           (*(longlong *)
                             (param_2 + (longlong)*(int *)(*(longlong *)(param_2 + 8) + 0xc) + 0x188
                             ) + 0x18) + 0xc) +
                 *(longlong *)
                  (param_2 + (longlong)*(int *)(*(longlong *)(param_2 + 8) + 0xc) + 0x188);
        if (*(void **)(lVar24 + 0x178) != (void *)0x0) {
          free(*(void **)(lVar24 + 0x178));
        }
        *(undefined8 *)(lVar24 + 0x178) = 0;
        *(undefined8 *)(lVar24 + 0x188) = 0;
        *(undefined8 *)(lVar24 + 0x180) = 0;
      }
      uVar18 = 6;
      goto LAB_18004f6c7;
    }
  }
  uVar18 = 1;
LAB_18004f6c7:
  if (local_60 == &DAT_180089844) {
    return uVar18;
  }
  free(local_60);
  return uVar18;
}


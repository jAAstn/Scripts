// rea decompile_all
// name: FUN_18001fc90
// address: 0x18001fc90
// body: available
// range: 0x18001fc90-0x18002173c inclusive
// range: 0x180021740-0x180022843 inclusive
// non_contiguous: true
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_18001fc90(longlong *param_1,char param_2)

{
  char cVar1;
  undefined1 uVar2;
  LPCWSTR *ppWVar3;
  bool bVar4;
  bool bVar5;
  bool bVar6;
  bool bVar7;
  bool bVar8;
  bool bVar9;
  bool bVar10;
  bool bVar11;
  bool bVar12;
  bool bVar13;
  bool bVar14;
  bool bVar15;
  bool bVar16;
  bool bVar17;
  undefined2 *_Src;
  bool bVar18;
  byte bVar19;
  char extraout_AL;
  int iVar20;
  uint uVar21;
  int iVar22;
  undefined4 uVar23;
  int *piVar24;
  undefined1 (*pauVar25) [16];
  byte *pbVar26;
  ulonglong uVar27;
  ulonglong *puVar28;
  undefined8 *puVar29;
  ulonglong *puVar30;
  size_t sVar31;
  longlong lVar32;
  undefined8 uVar33;
  longlong *plVar34;
  int iVar35;
  LPCWSTR pWVar36;
  uint uVar37;
  longlong lVar38;
  longlong lVar39;
  byte *pbVar40;
  undefined2 **ppuVar41;
  longlong lVar42;
  uint uVar43;
  undefined *puVar44;
  longlong *plVar45;
  byte bVar46;
  ulonglong uVar47;
  undefined1 uVar48;
  uint uVar49;
  byte *pbVar50;
  LPCWSTR pWVar51;
  longlong lVar52;
  char *pcVar53;
  void *pvVar54;
  undefined **ppuVar55;
  bool bVar56;
  int local_res10;
  undefined2 *in_stack_fffffffffffffa48;
  undefined7 uVar58;
  ulonglong uVar57;
  byte local_584;
  byte local_583;
  byte local_582;
  LPCWSTR local_580;
  uint local_578;
  uint uStack_574;
  byte local_570;
  undefined1 local_56f;
  byte local_568;
  byte local_567;
  uint local_564;
  undefined8 local_560;
  LPCWSTR local_558;
  undefined *local_550;
  byte *local_548;
  LPCWSTR local_540;
  uint local_538;
  uint uStack_534;
  undefined4 uStack_530;
  uint local_528;
  LPCWSTR local_520;
  undefined8 local_518;
  byte local_510;
  byte *local_508;
  uint local_500;
  LPCWSTR local_4f8;
  uint local_4f0;
  uint uStack_4ec;
  byte local_4e8;
  undefined1 uStack_4e7;
  undefined2 uStack_4e6;
  undefined4 uStack_4e4;
  undefined2 *local_4e0;
  undefined8 local_4d8;
  undefined2 local_4d0;
  undefined8 local_4c8;
  LPCWSTR local_4c0;
  undefined8 local_4b8;
  byte local_4b0 [8];
  LPCWSTR local_4a8;
  ulonglong local_4a0;
  ulonglong local_498;
  longlong local_490;
  undefined2 *local_488;
  undefined8 local_480;
  undefined2 local_478;
  LPCWSTR local_470;
  longlong local_468;
  ulonglong local_460;
  undefined2 *local_458;
  undefined8 local_450;
  undefined2 local_448;
  LPCWSTR local_440;
  undefined8 local_438;
  undefined2 local_430;
  LPCWSTR local_428;
  uint local_420;
  uint local_41c;
  byte local_418;
  undefined8 local_410;
  LPCWSTR local_408;
  uint local_400;
  uint uStack_3fc;
  undefined2 local_3f8;
  uint local_3f0;
  int iStack_3ec;
  undefined4 local_3e8;
  undefined4 local_3e4;
  uint local_3e0;
  undefined2 *local_3d8;
  uint local_3d0;
  byte local_3c8;
  undefined8 local_3c0;
  LPCWSTR local_3b8;
  undefined8 local_3b0;
  byte local_3a8;
  undefined1 local_3a7;
  undefined2 *local_3a0;
  undefined8 local_398;
  undefined2 local_390;
  undefined8 local_388;
  uint local_380;
  uint uStack_37c;
  int local_378;
  int iStack_374;
  int local_370;
  undefined4 uStack_36c;
  char *local_368;
  undefined8 local_360;
  undefined2 local_358;
  ulonglong local_350;
  ulonglong local_348;
  int local_340 [2];
  longlong *local_338;
  longlong local_330;
  int local_328 [2];
  int local_320 [2];
  int local_318 [2];
  int local_310 [2];
  int local_308 [2];
  int local_300 [2];
  int local_2f8 [2];
  uint local_2f0 [2];
  int local_2e8 [2];
  int local_2e0 [2];
  int local_2d8 [2];
  int local_2d0 [2];
  int local_2c8 [2];
  int local_2c0 [2];
  undefined2 **local_2b8;
  int local_2b0;
  undefined4 local_2a8;
  undefined2 *local_2a0 [13];
  undefined1 *local_238;
  undefined4 local_230;
  undefined4 local_228;
  undefined1 local_220 [488];
  
  if (param_2 == '\0') {
    uVar47 = 0;
    bVar17 = false;
    bVar16 = false;
    bVar15 = false;
    bVar14 = false;
    bVar13 = false;
    bVar12 = false;
    bVar11 = false;
    bVar10 = false;
    bVar9 = false;
    bVar8 = false;
    bVar7 = false;
    bVar6 = false;
    bVar5 = false;
    bVar4 = false;
    local_368 = (char *)&DAT_1800847c4;
    local_360 = 0;
    local_358 = 0;
    FUN_18000ce10(&local_368,
                  (longlong *)
                  (param_1[2] + 0x80 + (longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 8)),
                  "payloadtype");
    if (((int)local_360 == 9) && (iVar20 = strncmp(local_368,"secondary",9), iVar20 == 0)) {
      bVar56 = true;
    }
    else {
      bVar56 = false;
    }
    if (local_368 != (char *)&DAT_1800847c4) {
      free(local_368);
    }
    if (!bVar56) {
      lVar32 = param_1[2];
      local_330 = DAT_180084840;
      lVar52 = *(longlong *)((longlong)*(int *)(*(longlong *)(lVar32 + 0x18) + 8) + 0x68 + lVar32);
      local_338 = (longlong *)(DAT_180084840 + 0x11e8);
      local_3e0 = *(uint *)(DAT_180084840 + 0x1194);
      if ((lVar52 == 0) || (local_567 = 1, *(ushort *)(lVar52 + 0x20) < 0xe)) {
        local_567 = 0;
      }
      bVar56 = *(char *)(lVar32 + 0x2e) != '\0';
      local_3e8 = 0xbe;
      if (bVar56) {
        local_3e8 = 0x8c;
      }
      local_582 = 1;
      local_3e4 = 0xa0;
      if (bVar56) {
        local_3e4 = 0x7d;
      }
      puVar44 = &DAT_1800847b0;
      if (*(undefined **)(lVar32 + 0x38) != (undefined *)0x0) {
        puVar44 = *(undefined **)(lVar32 + 0x38);
      }
      local_238 = local_220;
      local_230 = 0;
      local_228 = 0x14;
      lVar42 = local_468;
      lVar52 = local_490;
      uVar43 = *(uint *)(lVar32 + 0x40);
      local_550 = puVar44;
      iVar20 = 0;
LAB_18001fe35:
      local_508 = puVar44 + uVar47 + ((ulonglong)uVar43 - 5);
      pbVar26 = local_508;
      pbVar50 = puVar44 + uVar47;
LAB_18001fe60:
      do {
        pbVar40 = pbVar50;
        if (pbVar26 <= pbVar40) goto LAB_180022804;
        pbVar50 = pbVar40 + 1;
        if ((*pbVar40 == 0x22) &&
           (bVar46 = *pbVar50, ((&DAT_18006a4d0)[(ulonglong)bVar46 * 4] & 0xe) != 0)) {
          uVar37 = (int)pbVar26 - (int)pbVar50;
          pbVar50 = pbVar40 + 2;
          local_528 = uVar37;
          for (pbVar40 = &DAT_180073e60; bVar19 = *pbVar40, pbVar26 = local_508, bVar19 != 0;
              pbVar40 = pbVar40 + 1) {
            while (bVar19 != bVar46) {
              bVar19 = pbVar40[1];
              pbVar40 = pbVar40 + 1;
              if (bVar19 == 0) goto LAB_18001fe60;
            }
            if (pbVar40 == (byte *)0x0) break;
            uVar21 = (int)pbVar40 + 0x7ff8c1a0;
            uVar47 = (ulonglong)uVar21;
            cVar1 = (&UNK_180073e58)[uVar21];
            local_350 = uVar47;
            if ((int)uVar37 < (int)((int)cVar1 - 1U)) break;
            if ((pbVar50[(longlong)cVar1 + -1] == 0x22) &&
               (iVar22 = strncmp((char *)pbVar50,
                                 (char *)(*(longlong *)(&UNK_180073e20 + uVar47 * 8) + 1),
                                 (ulonglong)((int)cVar1 - 1U)), uVar37 = local_528, iVar22 == 0)) {
              pbVar50 = pbVar50 + cVar1;
              in_stack_fffffffffffffa48 =
                   (undefined2 *)CONCAT71((int7)((ulonglong)in_stack_fffffffffffffa48 >> 8),1);
              piVar24 = FUN_18000a800(local_2d8,pbVar50,(longlong)local_508 - (longlong)pbVar50,
                                      (&UNK_180073e18)[uVar47] != '\0','\x01');
              local_560 = *(LPCWSTR *)piVar24;
              uVar37 = (uint)((ulonglong)local_560 >> 0x20);
              pbVar26 = local_508;
              if (0 < (int)uVar37) {
                uVar49 = (int)pbVar50 + ((int)local_560 - (int)local_550);
                local_560 = (LPCWSTR)CONCAT44(uVar37,uVar49);
                iVar22 = 0;
                iVar20 = (iVar20 - uVar49) + uVar43;
                local_388 = CONCAT44(iVar20,uVar49);
                local_558 = local_560;
                uVar47 = (ulonglong)uVar37;
                local_508 = (byte *)&DAT_1800847c4;
                local_528 = 0;
                local_583 = 0;
                local_res10 = 0;
                local_3f0 = uVar49;
                iStack_3ec = iVar20;
                if (uVar21 == 0) {
                  in_stack_fffffffffffffa48 =
                       (undefined2 *)
                       CONCAT71((int7)((ulonglong)in_stack_fffffffffffffa48 >> 8),
                                *(undefined1 *)(param_1[2] + 0x33));
                  puVar29 = FUN_18001f660(&local_4f8,(byte *)"__typename",local_550 + uVar49,uVar47,
                                          *(undefined1 *)(param_1[2] + 0x33),0,0);
                  _strlwr((char *)*puVar29);
                  if (*(int *)((longlong)puVar29 + 0xc) == 0) {
                    pbVar26 = (byte *)&DAT_1800847c4;
                    iVar22 = 0;
                  }
                  else {
                    pbVar26 = (byte *)*puVar29;
                    iVar22 = *(int *)(puVar29 + 1);
                    *puVar29 = &DAT_1800847c4;
                    puVar29[1] = 0;
                  }
                  if (local_4f8 != &DAT_1800847c4) {
                    free(local_4f8);
                  }
                  if (iVar22 == 5) {
                    iVar22 = strncmp((char *)pbVar26,"video",5);
                    if (iVar22 == 0) {
                      pWVar36 = local_558;
                      iVar22 = local_res10;
                      if (pbVar26 != (byte *)&DAT_1800847c4) {
                        free(pbVar26);
                        pWVar36 = local_558;
                      }
                      goto LAB_18002040e;
                    }
                  }
                  else if ((iVar22 == 7) &&
                          (iVar22 = strncmp((char *)pbVar26,"comment",7), iVar22 == 0)) {
                    pbVar50 = local_550 + uVar49;
                    in_stack_fffffffffffffa48 =
                         (undefined2 *)((ulonglong)in_stack_fffffffffffffa48 & 0xffffffffffffff00);
                    puVar28 = (ulonglong *)FUN_18000a620(local_2c0,"media",(char *)pbVar50,uVar47,0)
                    ;
                    uVar27 = *puVar28;
                    local_4c8 = (undefined8 *)uVar27;
                    if (0 < (int)(uVar27 >> 0x20)) {
                      in_stack_fffffffffffffa48 =
                           (undefined2 *)
                           CONCAT71((int7)((ulonglong)in_stack_fffffffffffffa48 >> 8),
                                    *(undefined1 *)(param_1[2] + 0x33));
                      puVar29 = FUN_18001f660(&local_4f8,(byte *)"legacy_fbid",pbVar50,uVar47,
                                              *(undefined1 *)(param_1[2] + 0x33),0,0);
                      local_583 = *(byte *)(puVar29 + 2);
                      if (*(int *)((longlong)puVar29 + 0xc) == 0) {
                        local_508 = (byte *)&DAT_1800847c4;
                        uVar43 = 0;
                      }
                      else {
                        local_508 = (byte *)*puVar29;
                        uVar43 = *(uint *)(puVar29 + 1);
                        *puVar29 = &DAT_1800847c4;
                        puVar29[1] = 0;
                      }
                      local_528 = uVar43;
                      if (local_4f8 != &DAT_1800847c4) {
                        free(local_4f8);
                      }
                      if (uVar43 != 0) {
                        local_370 = (int)uVar27 + uVar49;
                        uStack_36c = local_4c8._4_4_;
                        local_560 = (LPCWSTR)CONCAT44(local_4c8._4_4_,local_370);
                        pWVar36 = local_560;
                        if (pbVar26 != (byte *)&DAT_1800847c4) {
                          free(pbVar26);
                          pWVar36 = local_560;
                        }
                        goto LAB_1800203fe;
                      }
                    }
                  }
                }
                else {
                  if ((int)pbVar40 == -0x7ff8c19f) {
                    in_stack_fffffffffffffa48 =
                         (undefined2 *)((ulonglong)in_stack_fffffffffffffa48 & 0xffffffff00000000);
                    pbVar26 = local_550 + uVar49;
                    pauVar25 = (undefined1 (*) [16])
                               FUN_180009f80((int *)&local_4f8,(byte *)"video_status_type",pbVar26,
                                             uVar47,0,0,'\0');
                    *(uint *)*pauVar25 = *(int *)*pauVar25 + uVar49;
                    uVar33 = *(undefined8 *)pauVar25[1];
                    local_4e8 = (byte)uVar33;
                    uStack_4e7 = (undefined1)((ulonglong)uVar33 >> 8);
                    uStack_4e6 = (undefined2)((ulonglong)uVar33 >> 0x10);
                    uStack_4e4 = (undefined4)((ulonglong)uVar33 >> 0x20);
                    pWVar36 = local_558;
                    iVar22 = local_res10;
                    if (SUB164(*pauVar25,4) == 0 || SUB168(*pauVar25,0) < 0) {
                      in_stack_fffffffffffffa48 =
                           (undefined2 *)((ulonglong)in_stack_fffffffffffffa48 & 0xffffffffffffff00)
                      ;
                      piVar24 = FUN_18000a620(local_2d0,"media",(char *)pbVar26,uVar47,0);
                      *piVar24 = *piVar24 + uVar49;
                      pWVar36 = *(LPCWSTR *)piVar24;
                      if ((int)((ulonglong)pWVar36 >> 0x20) < 1) {
LAB_1800200d8:
                        in_stack_fffffffffffffa48 =
                             (undefined2 *)
                             ((ulonglong)in_stack_fffffffffffffa48 & 0xffffffffffffff00);
                        piVar24 = FUN_18000a620(local_2c8,"playback_video",(char *)pbVar26,uVar47,0)
                        ;
                        *piVar24 = *piVar24 + uVar49;
                        pWVar36 = *(LPCWSTR *)piVar24;
                        if (0 < (int)((ulonglong)pWVar36 >> 0x20)) {
                          in_stack_fffffffffffffa48 =
                               (undefined2 *)
                               ((ulonglong)in_stack_fffffffffffffa48 & 0xffffffff00000000);
                          pauVar25 = (undefined1 (*) [16])
                                     FUN_180009f80((int *)&local_4f8,(byte *)"video_status_type",
                                                   local_550 + ((ulonglong)pWVar36 & 0xffffffff),
                                                   (ulonglong)pWVar36 >> 0x20,0,0x7fffffff,'\0');
                          *(int *)*pauVar25 = *(int *)*pauVar25 + (int)pWVar36;
                          uVar33 = *(undefined8 *)pauVar25[1];
                          local_4e8 = (byte)uVar33;
                          uStack_4e7 = (undefined1)((ulonglong)uVar33 >> 8);
                          uStack_4e6 = (undefined2)((ulonglong)uVar33 >> 0x10);
                          uStack_4e4 = (undefined4)((ulonglong)uVar33 >> 0x20);
                          if (SUB164(*pauVar25,4) != 0 && -1 < SUB168(*pauVar25,0))
                          goto LAB_1800203fe;
                        }
                        in_stack_fffffffffffffa48 =
                             (undefined2 *)
                             ((ulonglong)in_stack_fffffffffffffa48 & 0xffffffff00000000);
                        pauVar25 = (undefined1 (*) [16])
                                   FUN_180009f80((int *)&local_4f8,(byte *)"dash_manifest_url",
                                                 pbVar26,uVar47,0,0x7fffffff,'\0');
                        puVar44 = local_550;
                        pWVar36 = local_558;
                        *(uint *)*pauVar25 = *(int *)*pauVar25 + uVar49;
                        uVar33 = *(undefined8 *)pauVar25[1];
                        local_4e8 = (byte)uVar33;
                        uStack_4e7 = (undefined1)((ulonglong)uVar33 >> 8);
                        uStack_4e6 = (undefined2)((ulonglong)uVar33 >> 0x10);
                        uStack_4e4 = (undefined4)((ulonglong)uVar33 >> 0x20);
                        if (SUB164(*pauVar25,4) == 0 || SUB168(*pauVar25,0) < 0) {
                          in_stack_fffffffffffffa48 =
                               (undefined2 *)
                               ((ulonglong)in_stack_fffffffffffffa48 & 0xffffffff00000000);
                          pauVar25 = (undefined1 (*) [16])
                                     FUN_180009f80((int *)&local_4f8,(byte *)"dash_manifest",
                                                   local_550 + uVar49,(ulonglong)local_558 >> 0x20,0
                                                   ,0x7fffffff,'\0');
                          *(uint *)*pauVar25 = *(int *)*pauVar25 + uVar49;
                          uVar33 = *(undefined8 *)pauVar25[1];
                          local_4e8 = (byte)uVar33;
                          uStack_4e7 = (undefined1)((ulonglong)uVar33 >> 8);
                          uStack_4e6 = (undefined2)((ulonglong)uVar33 >> 0x10);
                          uStack_4e4 = (undefined4)((ulonglong)uVar33 >> 0x20);
                          if (SUB164(*pauVar25,4) == 0 || SUB168(*pauVar25,0) < 0)
                          goto LAB_1800227de;
                        }
                        local_582 = 0;
                        iVar22 = 4;
                      }
                      else {
                        in_stack_fffffffffffffa48 =
                             (undefined2 *)
                             ((ulonglong)in_stack_fffffffffffffa48 & 0xffffffff00000000);
                        pauVar25 = (undefined1 (*) [16])
                                   FUN_180009f80((int *)&local_4f8,(byte *)"video_status_type",
                                                 local_550 + ((ulonglong)pWVar36 & 0xffffffff),
                                                 (ulonglong)pWVar36 >> 0x20,0,0x7fffffff,'\0');
                        *(int *)*pauVar25 = *(int *)*pauVar25 + (int)pWVar36;
                        uVar33 = *(undefined8 *)pauVar25[1];
                        local_4e8 = (byte)uVar33;
                        uStack_4e7 = (undefined1)((ulonglong)uVar33 >> 8);
                        uStack_4e6 = (undefined2)((ulonglong)uVar33 >> 0x10);
                        uStack_4e4 = (undefined4)((ulonglong)uVar33 >> 0x20);
                        if (SUB164(*pauVar25,4) == 0 || SUB168(*pauVar25,0) < 0) goto LAB_1800200d8;
LAB_1800203fe:
                        local_560 = pWVar36;
                        pWVar36 = local_558;
                        iVar22 = local_res10;
                        uVar49 = (uint)local_560;
                      }
                    }
                  }
                  else {
                    pWVar36 = local_560;
                    if ((uVar21 == 4) || (uVar21 == 5)) {
                      local_582 = 0;
                      iVar22 = 2;
                    }
                  }
LAB_18002040e:
                  iVar35 = (int)((ulonglong)pWVar36 >> 0x20);
                  local_378 = iVar35 + (int)pWVar36;
                  uVar43 = local_560._4_4_;
                  uVar47 = (ulonglong)local_560._4_4_;
                  iStack_374 = local_3f0 + ((iVar20 - iVar35) - (int)pWVar36);
                  local_460 = CONCAT44(iStack_374,local_378);
                  local_388 = CONCAT44(iStack_374,local_378);
                  uVar2 = *(undefined1 *)(param_1[2] + 0x33);
                  if (((int)local_560._4_4_ < 1) ||
                     (pbVar26 = malloc((ulonglong)(local_560._4_4_ + 0x10)), pbVar26 == (byte *)0x0)
                     ) {
                    pbVar26 = (byte *)&DAT_1800847c4;
                    local_548 = (byte *)&DAT_1800847c4;
                    uVar43 = 0;
                  }
                  else {
                    pbVar26[uVar47] = 0;
                    local_548 = pbVar26;
                    memcpy(pbVar26,local_550 + uVar49,(ulonglong)uVar43);
                  }
                  uVar47 = (ulonglong)uVar43;
                  bVar56 = false;
                  in_stack_fffffffffffffa48 =
                       (undefined2 *)
                       CONCAT71((int7)((ulonglong)in_stack_fffffffffffffa48 >> 8),uVar2);
                  local_498 = uVar47;
                  FUN_18001f660(&local_520,(byte *)"videoId",pbVar26,uVar47,uVar2,0,0);
                  pWVar36 = local_540;
                  if ((uint)local_518 == 0) {
                    bVar13 = true;
                    in_stack_fffffffffffffa48 =
                         (undefined2 *)
                         CONCAT71((int7)((ulonglong)in_stack_fffffffffffffa48 >> 8),uVar2);
                    FUN_18001f660(&local_540,(byte *)"video_id",pbVar26,(ulonglong)uVar43,uVar2,0,0)
                    ;
                    if (local_520 != &DAT_1800847c4) {
                      free(local_520);
                    }
                    local_510 = (byte)uStack_530;
                    if (uStack_534 == 0) {
                      local_520 = &DAT_1800847c4;
                      local_518 = 0;
                      pWVar36 = local_540;
                    }
                    else {
                      pWVar36 = &DAT_1800847c4;
                      local_520 = local_540;
                      local_518 = CONCAT44(uStack_534,local_538);
                      if (local_538 != 0) goto LAB_180020573;
                    }
                  }
                  else {
LAB_180020573:
                    bVar56 = true;
                  }
                  if ((bVar13) && (bVar13 = false, pWVar36 != &DAT_1800847c4)) {
                    free(pWVar36);
                  }
                  if (bVar56) {
                    if (iVar22 != 0) {
                      iVar22 = 0;
                    }
                  }
                  else {
                    pWVar36 = local_540;
                    if (iVar22 == 0) {
                      bVar14 = true;
                      in_stack_fffffffffffffa48 =
                           (undefined2 *)
                           CONCAT71((int7)((ulonglong)in_stack_fffffffffffffa48 >> 8),uVar2);
                      FUN_18001f660(&local_540,&DAT_18007393c,pbVar26,uVar47,uVar2,0,0);
                      if (local_520 != &DAT_1800847c4) {
                        free(local_520);
                      }
                      local_510 = (byte)uStack_530;
                      if (uStack_534 == 0) {
                        local_520 = &DAT_1800847c4;
                        local_518 = 0;
                        pWVar36 = local_540;
                        goto LAB_18002063a;
                      }
                      pWVar36 = &DAT_1800847c4;
                      local_520 = local_540;
                      local_518 = CONCAT44(uStack_534,local_538);
                      if (local_538 == 0) goto LAB_18002063a;
                      bVar56 = true;
                    }
                    else {
LAB_18002063a:
                      bVar56 = false;
                    }
                    if ((bVar14) && (bVar14 = false, pWVar36 != &DAT_1800847c4)) {
                      free(pWVar36);
                    }
                    if (!bVar56) {
                      bVar56 = false;
                      in_stack_fffffffffffffa48 =
                           (undefined2 *)
                           CONCAT71((int7)((ulonglong)in_stack_fffffffffffffa48 >> 8),uVar2);
                      FUN_18001f660(&local_4f8,(byte *)"__typename",pbVar26,uVar47,uVar2,0,0);
                      pWVar36 = local_4f8;
                      pWVar51 = local_540;
                      if ((local_4f0 == 5) &&
                         (iVar20 = strncmp((char *)local_4f8,"Video",5), pWVar51 = local_540,
                         iVar20 == 0)) {
                        bVar15 = true;
                        in_stack_fffffffffffffa48 =
                             (undefined2 *)
                             CONCAT71((int7)((ulonglong)in_stack_fffffffffffffa48 >> 8),uVar2);
                        FUN_18001f660(&local_540,&DAT_18007393c,local_548,uVar47,uVar2,0,0);
                        if (local_520 != &DAT_1800847c4) {
                          free(local_520);
                        }
                        local_510 = (byte)uStack_530;
                        if (uStack_534 == 0) {
                          local_520 = &DAT_1800847c4;
                          local_518 = 0;
                          pWVar51 = local_540;
                        }
                        else {
                          local_520 = local_540;
                          local_518 = CONCAT44(uStack_534,local_538);
                          pWVar51 = &DAT_1800847c4;
                          if (local_538 != 0) {
                            bVar56 = true;
                          }
                        }
                      }
                      if ((bVar15) && (bVar15 = false, pWVar51 != &DAT_1800847c4)) {
                        free(pWVar51);
                      }
                      if (pWVar36 != &DAT_1800847c4) {
                        free(pWVar36);
                      }
                      if (bVar56) {
                        iVar22 = 0;
                        pbVar26 = local_548;
                      }
                      else {
                        bVar56 = false;
                        in_stack_fffffffffffffa48 =
                             (undefined2 *)
                             CONCAT71((int7)((ulonglong)in_stack_fffffffffffffa48 >> 8),uVar2);
                        FUN_18001f660(&local_4f8,(byte *)"videoId",local_548,uVar47,uVar2,0,iVar22);
                        if (local_520 != &DAT_1800847c4) {
                          free(local_520);
                        }
                        pbVar50 = local_548;
                        local_510 = local_4e8;
                        if (uStack_4ec == 0) {
                          local_520 = &DAT_1800847c4;
                          local_518 = 0;
                          pWVar36 = local_4f8;
LAB_180020818:
                          bVar16 = true;
                          in_stack_fffffffffffffa48 =
                               (undefined2 *)
                               CONCAT71((int7)((ulonglong)in_stack_fffffffffffffa48 >> 8),uVar2);
                          FUN_18001f660(&local_540,(byte *)"video_id",local_548,uVar47,uVar2,0,
                                        iVar22);
                          if (local_520 != &DAT_1800847c4) {
                            free(local_520);
                          }
                          local_510 = (byte)uStack_530;
                          if (uStack_534 == 0) {
                            local_520 = &DAT_1800847c4;
                            local_518 = 0;
                            pWVar51 = local_540;
                          }
                          else {
                            local_520 = local_540;
                            local_518 = CONCAT44(uStack_534,local_538);
                            pWVar51 = &DAT_1800847c4;
                            if (local_538 != 0) {
                              bVar56 = true;
                            }
                          }
                        }
                        else {
                          pWVar36 = &DAT_1800847c4;
                          local_520 = local_4f8;
                          local_518 = CONCAT44(uStack_4ec,local_4f0);
                          if (local_4f0 == 0) goto LAB_180020818;
                          bVar56 = true;
                          pWVar51 = local_540;
                        }
                        if ((bVar16) && (bVar16 = false, pWVar51 != &DAT_1800847c4)) {
                          free(pWVar51);
                        }
                        if (pWVar36 != &DAT_1800847c4) {
                          free(pWVar36);
                        }
                        pbVar26 = local_548;
                        if (!bVar56) {
                          if (local_520 != &DAT_1800847c4) {
                            free(local_520);
                          }
                          if (pbVar50 == (byte *)&DAT_1800847c4) goto LAB_1800227c8;
                          goto LAB_1800227c2;
                        }
                      }
                    }
                  }
                  uVar27 = FUN_180023550((longlong *)&local_238,&local_520);
                  uVar47 = local_498;
                  pbVar50 = local_548;
                  if ((uVar27 >> 0x1f & 1) != 0) {
                    local_568 = (byte)local_3e8;
                    local_564 = 0;
                    uStack_3fc = 0;
                    local_458 = &DAT_1800847c4;
                    local_440 = &DAT_1800847c4;
                    local_488 = &DAT_1800847c4;
                    local_4a8 = &DAT_1800847c4;
                    local_408 = &DAT_1800847c4;
                    local_560 = &DAT_1800847c4;
                    local_584 = 0;
                    local_4c8 = (undefined8 *)0x0;
                    local_500 = 0;
                    local_400 = 0;
                    local_4a0 = local_4a0 & 0xffffffff00000000;
                    bVar56 = false;
                    local_450 = 0;
                    local_448 = 0;
                    local_438 = 0;
                    local_430 = 0;
                    local_480 = 0;
                    local_478 = 0;
                    local_3f8 = 0;
                    uVar58 = (undefined7)((ulonglong)in_stack_fffffffffffffa48 >> 8);
                    FUN_18001f660(&local_4c0,&DAT_180073c2c,local_548,local_498,uVar2,0,iVar22);
                    if ((uint)local_4b8 == 0) {
                      FUN_18000a620((int *)&local_3c0,"savable_title",(char *)pbVar50,uVar47,0);
                      ppWVar3 = &local_4c0;
                      if (local_3c0._4_4_ < 1) {
                        FUN_18000a620((int *)&local_348,"savable_description",(char *)local_548,
                                      uVar47,0);
                        local_3c0 = local_348;
                        ppWVar3 = &local_408;
                      }
                      pWVar36 = local_540;
                      if (0 < (int)(local_3c0 >> 0x20)) {
                        bVar17 = true;
                        FUN_18001f660(&local_540,&DAT_180073c5c,local_548 + (local_3c0 & 0xffffffff)
                                      ,local_3c0 >> 0x20,uVar2,0,0);
                        if (*ppWVar3 != &DAT_1800847c4) {
                          free(*ppWVar3);
                        }
                        *(byte *)(ppWVar3 + 2) = (byte)uStack_530;
                        *(uint *)((longlong)ppWVar3 + 0xc) = uStack_534;
                        if (uStack_534 == 0) {
                          ppWVar3[1] = (LPCWSTR)0x0;
                          *ppWVar3 = &DAT_1800847c4;
                          local_584 = (byte)local_3f8;
                          local_564 = uStack_3fc;
                          local_500 = local_400;
                          local_4a8 = local_408;
                          pWVar36 = local_540;
                        }
                        else {
                          *ppWVar3 = local_540;
                          *(uint *)(ppWVar3 + 1) = local_538;
                          local_564 = uStack_3fc;
                          local_500 = local_400;
                          local_4a8 = local_408;
                          local_584 = (byte)local_3f8;
                          pWVar36 = &DAT_1800847c4;
                        }
                      }
                      if ((bVar17) && (bVar17 = false, pWVar36 != &DAT_1800847c4)) {
                        free(pWVar36);
                      }
                    }
                    pbVar26 = local_548;
                    FUN_18001f660(&local_3d8,(byte *)"permalink_url",local_548,uVar47,uVar2,0,iVar22
                                 );
                    if (local_3d0 == 0) {
LAB_180020cdf:
                      uVar48 = 0;
                    }
                    else {
                      FUN_180023240((longlong *)&local_238,&local_520);
                      lVar32 = param_1[2];
                      lVar38 = (longlong)*(int *)(*(longlong *)(lVar32 + 0x18) + 8);
                      local_4c8 = (undefined8 *)
                                  FUN_180049f60(*(longlong *)(lVar32 + 0x20),
                                                *(int *)(lVar38 + 0x44 + lVar32),
                                                (longlong *)&local_3d8,
                                                *(int *)(lVar38 + 0x70 + lVar32),0x10);
                      if (local_4c8 != (undefined8 *)0x0) goto LAB_180020cdf;
                      puVar28 = (ulonglong *)
                                FUN_18000a620(local_328,"owner",(char *)pbVar26,uVar47,0);
                      uVar47 = *puVar28;
                      uVar27 = uVar47 >> 0x20;
                      iVar20 = (int)(uVar47 >> 0x20);
                      local_4a0 = uVar27;
                      uVar48 = uVar2;
                      if (iVar20 < 1) {
LAB_180020c8c:
                        pWVar36 = &DAT_1800847c4;
LAB_180020cab:
                        local_560 = &DAT_1800847c4;
                        bVar56 = true;
                        local_4a0 = local_4a0 & 0xffffffff00000000;
                        if (pWVar36 != &DAT_1800847c4) {
                          free(pWVar36);
                          local_4a0 = 0;
                        }
                      }
                      else {
                        uVar43 = iVar20 + 0x10;
                        pWVar36 = malloc((ulonglong)uVar43);
                        if (pWVar36 == (LPCWSTR)0x0) goto LAB_180020c8c;
                        *(undefined1 *)((longlong)pWVar36 + uVar27) = 0;
                        memcpy(pWVar36,local_548 + (uVar47 & 0xffffffff),uVar27);
                        if (uVar43 == 0) goto LAB_180020cab;
                        bVar56 = false;
                        local_560 = pWVar36;
                      }
                    }
                    uVar47 = local_460;
                    puVar44 = local_550;
                    if (((uint)local_4b8 == 0) || (bVar56)) {
                      if ((int)local_350 != 1) {
                        puVar28 = (ulonglong *)
                                  FUN_18000a620(local_320,"tahoe_sidepane_renderer",
                                                local_550 + (local_460 & 0xffffffff),
                                                local_460 >> 0x20,0);
                        *(int *)puVar28 = (int)*puVar28 + (int)uVar47;
                        uVar47 = *puVar28;
                        piVar24 = FUN_18000a620(local_318,"video",puVar44 + (uVar47 & 0xffffffff),
                                                uVar47 >> 0x20,0);
                        *piVar24 = *piVar24 + (int)uVar47;
                        local_558 = *(LPCWSTR *)piVar24;
                      }
                      uVar47 = (ulonglong)local_558 >> 0x20;
                      if (0 < (int)((ulonglong)local_558 >> 0x20)) {
                        pbVar26 = puVar44 + ((ulonglong)local_558 & 0xffffffff);
                        FUN_18001f660(&local_4f8,&DAT_18007393c,pbVar26,(ulonglong)local_558 >> 0x20
                                      ,*(undefined1 *)(param_1[2] + 0x33),0,0);
                        pWVar36 = local_4f8;
                        if ((local_4f0 == (uint)local_518) &&
                           (iVar20 = strncmp((char *)local_4f8,(char *)local_520,
                                             (ulonglong)local_4f0), iVar20 == 0)) {
                          if (bVar56) {
                            uVar48 = *(undefined1 *)(param_1[2] + 0x33);
                            puVar28 = (ulonglong *)
                                      FUN_18000a620(local_310,"video_owner",(char *)pbVar26,uVar47,0
                                                   );
                            uVar47 = *puVar28;
                            uVar27 = uVar47 >> 0x20;
                            iVar20 = (int)(uVar47 >> 0x20);
                            if (iVar20 < 1) {
LAB_180020e55:
                              pWVar36 = &DAT_1800847c4;
                              uVar43 = 0;
                              uVar27 = 0;
                            }
                            else {
                              uVar43 = iVar20 + 0x10;
                              pWVar36 = malloc((ulonglong)uVar43);
                              if (pWVar36 == (LPCWSTR)0x0) goto LAB_180020e55;
                              *(undefined1 *)(uVar27 + (longlong)pWVar36) = 0;
                              memcpy(pWVar36,pbVar26 + (uVar47 & 0xffffffff),uVar27);
                            }
                            if (local_560 != &DAT_1800847c4) {
                              free(local_560);
                            }
                            if (uVar43 == 0) {
                              local_560 = &DAT_1800847c4;
                              pWVar51 = pWVar36;
LAB_180020e96:
                              bVar4 = true;
                              pcVar53 = local_550 + ((ulonglong)local_558 & 0xffffffff);
                              uVar48 = *(undefined1 *)(param_1[2] + 0x33);
                              puVar28 = (ulonglong *)
                                        FUN_18000a620(local_308,"owner",pcVar53,
                                                      (ulonglong)local_558 >> 0x20,0);
                              uVar47 = *puVar28;
                              uVar27 = uVar47 >> 0x20;
                              iVar20 = (int)(uVar47 >> 0x20);
                              if (iVar20 < 1) {
LAB_180020f24:
                                local_470 = &DAT_1800847c4;
                                uVar43 = 0;
                                uVar27 = 0;
                              }
                              else {
                                uVar43 = iVar20 + 0x10;
                                local_470 = malloc((ulonglong)uVar43);
                                if (local_470 == (LPCWSTR)0x0) goto LAB_180020f24;
                                *(undefined1 *)(uVar27 + (longlong)local_470) = 0;
                                memcpy(local_470,pcVar53 + (uVar47 & 0xffffffff),uVar27);
                              }
                              pWVar36 = local_470;
                              if (local_560 != &DAT_1800847c4) {
                                free(local_560);
                              }
                              if (uVar43 == 0) {
                                local_560 = &DAT_1800847c4;
                                local_4a0 = 0;
                              }
                              else {
                                local_470 = &DAT_1800847c4;
                                local_4a0 = CONCAT44(local_4a0._4_4_,(int)uVar27);
                                local_560 = pWVar36;
                              }
                            }
                            else {
                              pWVar51 = &DAT_1800847c4;
                              local_4a0 = CONCAT44(local_4a0._4_4_,(int)uVar27);
                              local_560 = pWVar36;
                              if ((int)uVar27 == 0) goto LAB_180020e96;
                            }
                            if ((bVar4) && (bVar4 = false, local_470 != &DAT_1800847c4)) {
                              free(local_470);
                            }
                            pWVar36 = local_4f8;
                            if (pWVar51 != &DAT_1800847c4) {
                              free(pWVar51);
                              pWVar36 = local_4f8;
                            }
                          }
                          pWVar51 = local_558;
                          if ((uint)local_4b8 == 0) {
                            iVar20 = (int)local_558;
                            uVar27 = (ulonglong)local_558 & 0xffffffff;
                            puVar28 = (ulonglong *)
                                      FUN_18000a620(local_300,"title",local_550 + uVar27,
                                                    (ulonglong)local_558 >> 0x20,0);
                            *(int *)puVar28 = (int)*puVar28 + iVar20;
                            uVar47 = *puVar28;
                            if ((int)(uVar47 >> 0x20) < 1) {
LAB_18002108e:
                              if ((uint)local_4b8 != 0) goto LAB_180021169;
                            }
                            else {
                              FUN_18001f660(&local_4f8,&DAT_180073c5c,
                                            local_550 + (uVar47 & 0xffffffff),uVar47 >> 0x20,
                                            *(undefined1 *)(param_1[2] + 0x33),0,0);
                              if (local_4c0 != &DAT_1800847c4) {
                                free(local_4c0);
                              }
                              local_4b0[0] = local_4e8;
                              if (uStack_4ec != 0) {
                                local_4c0 = local_4f8;
                                local_4b8 = CONCAT44(uStack_4ec,local_4f0);
                                goto LAB_18002108e;
                              }
                              local_4c0 = &DAT_1800847c4;
                              local_4b8 = 0;
                              if (local_4f8 != &DAT_1800847c4) {
                                free(local_4f8);
                                goto LAB_18002108e;
                              }
                            }
                            puVar28 = (ulonglong *)
                                      FUN_18000a620(local_2f8,"message",local_550 + uVar27,
                                                    (ulonglong)pWVar51 >> 0x20,0);
                            *(int *)puVar28 = (int)*puVar28 + iVar20;
                            uVar47 = *puVar28;
                            if (0 < (int)(uVar47 >> 0x20)) {
                              FUN_18001f660(&local_4f8,&DAT_180073c5c,
                                            local_550 + (uVar47 & 0xffffffff),uVar47 >> 0x20,
                                            *(undefined1 *)(param_1[2] + 0x33),0,2);
                              if (local_4a8 != &DAT_1800847c4) {
                                free(local_4a8);
                              }
                              local_584 = local_4e8;
                              local_564 = uStack_4ec;
                              if (uStack_4ec == 0) {
                                local_4a8 = &DAT_1800847c4;
                                local_564 = 0;
                                local_500 = 0;
                                if (local_4f8 != &DAT_1800847c4) {
                                  free(local_4f8);
                                }
                              }
                              else {
                                local_4a8 = local_4f8;
                                local_500 = local_4f0;
                              }
                            }
                          }
                        }
LAB_180021169:
                        if (pWVar36 != &DAT_1800847c4) {
                          free(pWVar36);
                        }
                      }
                    }
                    uVar43 = local_500;
                    if (((uint)local_4b8 != 0) || (local_500 != 0)) {
                      if ((uint)local_4b8 == 0) {
                        if (local_4c0 != &DAT_1800847c4) {
                          free(local_4c0);
                        }
                        local_4b0[0] = local_584;
                        if (local_564 == 0) {
                          local_4c0 = &DAT_1800847c4;
                          local_4b8 = 0;
                        }
                        else {
                          local_4c0 = local_4a8;
                          local_4b8 = CONCAT44(local_564,uVar43);
                          local_4a8 = &DAT_1800847c4;
                        }
                        local_568 = (byte)local_3e4;
                      }
                      FUN_18000f4c0((longlong *)&local_4c0);
                      FUN_180006500((longlong *)&local_4c0,10,0x20);
                      FUN_180006fb0((longlong *)&local_4c0);
                    }
                    uVar47 = local_4a0;
                    if ((int)local_4a0 != 0) {
                      FUN_18001f660(&local_4f8,&DAT_18007393c,(byte *)local_560,
                                    local_4a0 & 0xffffffff,uVar48,0,0);
                      FUN_18001f660(&local_540,(byte *)"uri_token",(byte *)local_560,
                                    uVar47 & 0xffffffff,uVar48,0,0);
                      uVar47 = (ulonglong)local_538;
                      pWVar51 = local_580;
                      pWVar36 = local_540;
                      if (local_538 == 0) {
                        bVar5 = true;
                        puVar28 = (ulonglong *)FUN_18000c650(local_2f0,(longlong *)&local_3d8);
                        bVar46 = local_3c8;
                        local_570 = local_3c8;
                        local_56f = 0;
                        uVar47 = *puVar28;
                        pvVar54 = (void *)((uVar47 & 0xffffffff) + (longlong)local_3d8);
                        uVar43 = (uint)(uVar47 >> 0x20);
                        if ((int)uVar43 < 1) {
LAB_1800212f2:
                          local_578 = 0;
                          uStack_574 = 0;
                          pWVar51 = &DAT_1800847c4;
                          local_580 = &DAT_1800847c4;
                        }
                        else {
                          uStack_574 = uVar43 + 0x10;
                          pWVar51 = malloc((ulonglong)uStack_574);
                          if (pWVar51 == (LPCWSTR)0x0) goto LAB_1800212f2;
                          *(char *)((longlong)pWVar51 + (uVar47 >> 0x20)) = '\0';
                          local_580 = pWVar51;
                          local_578 = uVar43;
                          memcpy(pWVar51,pvVar54,uVar47 >> 0x20);
                        }
                        puVar28 = (ulonglong *)FUN_180006d30(&local_580,local_2e0,0,'/');
                        uStack_530 = CONCAT31(uStack_530._1_3_,bVar46);
                        uVar27 = *puVar28;
                        uVar47 = uVar27 >> 0x20;
                        iVar20 = (int)(uVar27 >> 0x20);
                        if ((iVar20 < 1) ||
                           ((uVar43 = iVar20 + 1, uStack_534 < uVar43 &&
                            (uVar43 = FUN_180005e30(&local_540,uVar43), uVar43 == 0)))) {
                          uVar47 = 0;
                          *(char *)local_540 = '\0';
                          pWVar36 = local_540;
                        }
                        else {
                          pWVar36 = local_540;
                          *(char *)(uVar47 + (longlong)local_540) = '\0';
                          memcpy(local_540,(char *)((uVar27 & 0xffffffff) + (longlong)pWVar51),
                                 uVar47);
                        }
                      }
                      if (bVar5) {
                        bVar5 = false;
                        if (pWVar51 != &DAT_1800847c4) {
                          free(pWVar51);
                          bVar5 = false;
                        }
                      }
                      pWVar51 = local_4f8;
                      if (((local_4f0 != 0) && ((uint)uVar47 != 0)) &&
                         ((local_4f0 != (uint)uVar47 ||
                          (iVar20 = strncmp((char *)local_4f8,(char *)pWVar36,(ulonglong)local_4f0),
                          iVar20 != 0)))) {
                        uVar43 = local_3d0;
                        _Src = local_3d8;
                        uVar47 = (ulonglong)local_3d0;
                        local_478 = CONCAT11(local_478._1_1_,local_3c8);
                        if ((int)local_3d0 < 1) {
LAB_18002141d:
                          local_480 = local_480 & 0xffffffff00000000;
                          *(undefined1 *)local_488 = 0;
                        }
                        else {
                          if ((local_480._4_4_ < local_3d0 + 1) &&
                             (uVar37 = FUN_180005e30(&local_488,local_3d0 + 1), uVar37 == 0))
                          goto LAB_18002141d;
                          local_480 = CONCAT44(local_480._4_4_,uVar43);
                          *(undefined1 *)((longlong)local_488 + uVar47) = 0;
                          memcpy(local_488,_Src,uVar47);
                        }
                        iVar20 = FUN_1800066c0((longlong *)&local_488,(char *)pWVar36,
                                               (char *)pWVar51);
                        if (iVar20 == 0) {
                          local_480 = local_480 & 0xffffffff00000000;
                          *(undefined1 *)local_488 = 0;
                        }
                        else {
                          lVar32 = param_1[2];
                          lVar38 = (longlong)*(int *)(*(longlong *)(lVar32 + 0x18) + 8);
                          local_4c8 = (undefined8 *)
                                      FUN_180049f60(*(longlong *)(lVar32 + 0x20),
                                                    *(int *)(lVar38 + 0x44 + lVar32),
                                                    (longlong *)&local_488,
                                                    *(int *)(lVar38 + 0x70 + lVar32),0x10);
                        }
                      }
                      if (pWVar36 != &DAT_1800847c4) {
                        free(pWVar36);
                      }
                      if (pWVar51 != &DAT_1800847c4) {
                        free(pWVar51);
                      }
                    }
                    pbVar26 = local_548;
                    local_2b8 = local_2a0;
                    local_2b0 = 0;
                    local_2a8 = 2;
                    FUN_18000a620((int *)&local_410,"progressive_urls",(char *)local_548,local_498,1
                                 );
                    uVar47 = local_410;
                    uVar27 = local_498;
                    pbVar50 = local_548;
                    iVar20 = local_410._4_4_;
                    if (0 < local_410._4_4_) {
                      iVar22 = (int)local_410;
                      puVar28 = (ulonglong *)
                                FUN_18000a800(local_340,pbVar26 + (local_410 & 0xffffffff),
                                              local_410 >> 0x20,0,'\0');
                      *(int *)puVar28 = (int)*puVar28 + iVar22;
                      uVar27 = *puVar28;
                      if (0 < (int)(uVar27 >> 0x20)) {
                        while( true ) {
                          FUN_18001f660(&local_580,(byte *)"progressive_url",
                                        pbVar26 + (uVar27 & 0xffffffff),uVar27 >> 0x20,uVar2,0,
                                        0x7fffffff);
                          uVar57 = CONCAT71(uVar58,uVar2);
                          FUN_18001f660(&local_4f8,(byte *)"quality",pbVar26 + (uVar27 & 0xffffffff)
                                        ,uVar27 >> 0x20,uVar2,0,0x7fffffff);
                          pWVar36 = local_4f8;
                          if ((local_578 != 0) &&
                             (uVar23 = FUN_180042b30(&local_580), (char)uVar23 != '\0')) {
                            local_3a8 = local_570;
                            local_3a7 = 0;
                            if (uStack_574 == 0) {
                              local_3b8 = &DAT_1800847c4;
                              local_3b0 = 0;
                            }
                            else {
                              local_3b8 = local_580;
                              local_3b0 = CONCAT44(uStack_574,local_578);
                              local_578 = 0;
                              uStack_574 = 0;
                              local_580 = &DAT_1800847c4;
                            }
                            _strupr((char *)pWVar36);
                            local_398 = 0;
                            uVar57 = uVar57 & 0xffffffff00000000;
                            local_3a0 = &DAT_1800847c4;
                            local_390 = 0xff;
                            FUN_180007870((longlong *)&local_3a0,pWVar36,local_4f0,local_4e8,0);
                            FUN_180023320((longlong *)&local_2b8,&local_3b8);
                            if (local_3a0 != &DAT_1800847c4) {
                              free(local_3a0 + -2);
                            }
                            if (local_3b8 != &DAT_1800847c4) {
                              free(local_3b8);
                            }
                          }
                          if (pWVar36 != &DAT_1800847c4) {
                            free(pWVar36);
                          }
                          if (local_580 != &DAT_1800847c4) {
                            free(local_580);
                          }
                          pbVar26 = local_548;
                          uVar58 = (undefined7)(uVar57 >> 8);
                          iVar22 = (int)(uVar27 >> 0x20);
                          uVar43 = (int)uVar27 + iVar22;
                          uStack_37c = (((int)uVar47 - iVar22) - (int)uVar27) + iVar20;
                          uVar47 = CONCAT44(uStack_37c,uVar43);
                          local_410 = uVar47;
                          local_380 = uVar43;
                          puVar28 = (ulonglong *)
                                    FUN_18000a800(local_340,local_548 + uVar43,(ulonglong)uStack_37c
                                                  ,0,'\0');
                          *(uint *)puVar28 = (int)*puVar28 + uVar43;
                          uVar27 = *puVar28;
                          lVar42 = local_468;
                          lVar52 = local_490;
                          if ((int)(uVar27 >> 0x20) < 1) break;
                          iVar20 = local_410._4_4_;
                        }
                      }
                      goto LAB_180021ae6;
                    }
                    ppuVar55 = &PTR_s_playable_url_quality_hd_1800830b8;
                    uVar43 = 0;
                    goto LAB_180021742;
                  }
                  if (local_520 != &DAT_1800847c4) {
                    free(local_520);
                  }
                }
                pbVar50 = pbVar26;
                if (pbVar26 == (byte *)&DAT_1800847c4) goto LAB_1800227c8;
                goto LAB_1800227c2;
              }
              break;
            }
          }
        }
      } while( true );
    }
  }
  return;
  while( true ) {
    if (local_580 != &DAT_1800847c4) {
      free(local_580);
    }
    uVar43 = uVar43 + 1;
    ppuVar55 = ppuVar55 + 5;
    lVar42 = local_468;
    lVar52 = local_490;
    if (1 < uVar43) break;
LAB_180021742:
    FUN_18001f660(&local_580,ppuVar55[-1],pbVar50,uVar27,uVar2,0,0x7fffffff);
    pWVar36 = local_540;
    pWVar51 = local_3b8;
    if (local_578 == 0) {
      bVar8 = true;
      FUN_18001f660(&local_3b8,*ppuVar55,pbVar50,uVar27,uVar2,0,0x7fffffff);
      if (local_580 != &DAT_1800847c4) {
        free(local_580);
      }
      local_570 = local_3a8;
      uStack_574 = local_3b0._4_4_;
      if (local_3b0._4_4_ == 0) {
        local_580 = &DAT_1800847c4;
        local_578 = 0;
        uStack_574 = 0;
        pWVar51 = local_3b8;
      }
      else {
        pWVar51 = &DAT_1800847c4;
        local_580 = local_3b8;
        local_578 = (uint)local_3b0;
        pWVar36 = local_540;
        if ((uint)local_3b0 != 0) goto LAB_180021930;
      }
      bVar8 = true;
      bVar7 = true;
      FUN_18001f660(&local_540,ppuVar55[1],pbVar50,uVar27,uVar2,0,0x7fffffff);
      if (local_580 != &DAT_1800847c4) {
        free(local_580);
      }
      local_570 = (byte)uStack_530;
      uStack_574 = uStack_534;
      if (uStack_534 == 0) {
        local_578 = 0;
        uStack_574 = 0;
        local_580 = &DAT_1800847c4;
        pWVar36 = local_540;
      }
      else {
        pWVar36 = &DAT_1800847c4;
        local_580 = local_540;
        local_578 = local_538;
        if (local_538 != 0) goto LAB_180021930;
      }
      bVar8 = true;
      bVar7 = true;
      bVar6 = true;
      FUN_18001f660(&local_4f8,ppuVar55[2],pbVar50,uVar27,uVar2,0,0x7fffffff);
      if (local_580 != &DAT_1800847c4) {
        free(local_580);
      }
      local_570 = local_4e8;
      uStack_574 = uStack_4ec;
      if (uStack_4ec == 0) {
        local_580 = &DAT_1800847c4;
        local_578 = 0;
        uStack_574 = 0;
      }
      else {
        local_580 = local_4f8;
        local_578 = local_4f0;
        local_4f8 = &DAT_1800847c4;
        bVar6 = true;
        bVar7 = true;
        bVar8 = true;
      }
    }
LAB_180021930:
    if (bVar6) {
      bVar6 = false;
      if (local_4f8 != &DAT_1800847c4) {
        free(local_4f8);
        bVar6 = false;
      }
    }
    if (bVar7) {
      bVar7 = false;
      if (pWVar36 != &DAT_1800847c4) {
        free(pWVar36);
        bVar7 = false;
      }
    }
    if (bVar8) {
      bVar8 = false;
      if (pWVar51 != &DAT_1800847c4) {
        free(pWVar51);
        bVar8 = false;
      }
    }
    if ((local_578 != 0) && (uVar23 = FUN_180042b30(&local_580), (char)uVar23 != '\0')) {
      local_4e8 = local_570;
      uStack_4e7 = 0;
      uStack_4ec = uStack_574;
      if (uStack_574 == 0) {
        local_4f8 = &DAT_1800847c4;
        local_4f0 = 0;
        uStack_4ec = 0;
      }
      else {
        local_4f8 = local_580;
        local_4f0 = local_578;
        local_578 = 0;
        uStack_574 = 0;
        local_580 = &DAT_1800847c4;
      }
      puVar44 = ppuVar55[3];
      if (puVar44 == (undefined *)0x0) {
        local_4d0 = 0xff;
LAB_180021a7a:
        local_4e0 = &DAT_1800847c4;
        local_4d8 = 0;
      }
      else {
        uVar47 = 0xffffffffffffffff;
        do {
          uVar47 = uVar47 + 1;
        } while (*(short *)(puVar44 + uVar47 * 2) != 0);
        local_4d0 = 0xff;
        iVar20 = (int)uVar47;
        if (iVar20 < 1) goto LAB_180021a7a;
        local_4d8._4_4_ = iVar20 * 2 + 0x20;
        pvVar54 = malloc((ulonglong)(iVar20 * 2 + 0x24));
        local_4e0 = (undefined2 *)((longlong)pvVar54 + 4);
        if (pvVar54 == (void *)0x0) {
          local_4e0 = (undefined2 *)0x0;
        }
        if (local_4e0 == (undefined2 *)0x0) goto LAB_180021a7a;
        local_4d8 = CONCAT44(local_4d8._4_4_,iVar20);
        local_4e0[uVar47 & 0xffffffff] = 0;
        memcpy(local_4e0,puVar44,(ulonglong)(uint)(iVar20 * 2));
      }
      FUN_180023320((longlong *)&local_2b8,&local_4f8);
      if (local_4e0 != &DAT_1800847c4) {
        free(local_4e0 + -2);
      }
      if (local_4f8 != &DAT_1800847c4) {
        free(local_4f8);
      }
    }
  }
LAB_180021ae6:
  puVar29 = local_4c8;
  if (local_4c8 == (undefined8 *)0x0) {
    puVar29 = (undefined8 *)(**(code **)(*param_1 + 0x30))(param_1,&local_4f8,&local_520);
    if (local_458 != &DAT_1800847c4) {
      free(local_458);
    }
    local_448 = CONCAT11(local_448._1_1_,*(undefined1 *)(puVar29 + 2));
    if (*(int *)((longlong)puVar29 + 0xc) == 0) {
      local_458 = &DAT_1800847c4;
      local_450 = 0;
    }
    else {
      local_458 = (undefined2 *)*puVar29;
      local_450 = CONCAT44(*(int *)((longlong)puVar29 + 0xc),*(undefined4 *)(puVar29 + 1));
      *puVar29 = &DAT_1800847c4;
      puVar29[1] = 0;
    }
    if (local_4f8 != &DAT_1800847c4) {
      free(local_4f8);
    }
    lVar32 = param_1[2];
    lVar38 = (longlong)*(int *)(*(longlong *)(lVar32 + 0x18) + 8);
    puVar29 = (undefined8 *)
              FUN_180049f60(*(longlong *)(lVar32 + 0x20),*(int *)(lVar38 + 0x44 + lVar32),
                            (longlong *)&local_458,*(int *)(lVar38 + 0x70 + lVar32),0x10);
    if (puVar29 == (undefined8 *)0x0) {
      ppuVar41 = local_2b8;
      if (local_2b8 < local_2b8 + (longlong)local_2b0 * 6) {
        do {
          lVar32 = param_1[2];
          lVar38 = (longlong)*(int *)(*(longlong *)(lVar32 + 0x18) + 8);
          puVar29 = (undefined8 *)
                    FUN_180049f60(*(longlong *)(lVar32 + 0x20),*(int *)(lVar38 + 0x44 + lVar32),
                                  (longlong *)ppuVar41,*(int *)(lVar38 + 0x70 + lVar32),0x10);
          if (puVar29 != (undefined8 *)0x0) goto LAB_180021d53;
          ppuVar41 = ppuVar41 + 6;
        } while (ppuVar41 < local_2b8 + (longlong)local_2b0 * 6);
      }
      uVar43 = local_528;
      uVar47 = (ulonglong)local_528;
      if (local_528 != 0) {
        local_578 = 0;
        uStack_574 = 0;
        local_570 = local_583;
        local_580 = &DAT_1800847c4;
        local_56f = 0;
        if ((local_528 + 0x1a == 0) ||
           (uVar49 = FUN_180005e30(&local_580,local_528 + 0x1a), pWVar36 = local_580,
           bVar46 = local_570, uVar37 = uStack_574, uVar21 = local_578, uVar49 != 0)) {
          uVar37 = uStack_574;
          pWVar36 = local_580;
          pcVar53 = (char *)((longlong)local_580 + 0x19);
          *pcVar53 = '\0';
          *(undefined8 *)local_580 = 0x2f2f3a73726d6469;
          *(undefined8 *)(local_580 + 4) = 0x6b6f6f6265636166;
          local_580[8] = L'振';
          local_580[9] = L'浯';
          local_580[10] = L'敭';
          local_580[0xb] = L'瑮';
          *(char *)(local_580 + 0xc) = '/';
          pcVar53[uVar47] = '\0';
          memcpy(pcVar53,local_508,uVar47);
          bVar46 = local_583;
          uVar21 = uVar43 + 0x19;
        }
        if (local_440 != &DAT_1800847c4) {
          free(local_440);
        }
        local_430 = CONCAT11(local_430._1_1_,bVar46);
        if (uVar37 == 0) {
          local_440 = &DAT_1800847c4;
          local_438 = 0;
          pWVar51 = pWVar36;
        }
        else {
          local_438 = CONCAT44(uVar37,uVar21);
          pWVar51 = &DAT_1800847c4;
          local_440 = pWVar36;
        }
        lVar32 = param_1[2];
        lVar38 = (longlong)*(int *)(*(longlong *)(lVar32 + 0x18) + 8);
        local_4c8 = (undefined8 *)
                    FUN_180049f60(*(longlong *)(lVar32 + 0x20),*(int *)(lVar38 + 0x44 + lVar32),
                                  (longlong *)&local_440,*(int *)(lVar38 + 0x70 + lVar32),0x10);
        puVar29 = local_4c8;
        if (pWVar51 != &DAT_1800847c4) {
          free(pWVar51);
          puVar29 = local_4c8;
        }
      }
    }
  }
LAB_180021d53:
  local_528 = 0;
  uVar43 = 0;
  local_583 = local_567;
  if (puVar29 == (undefined8 *)0x0) {
    lVar32 = *(longlong *)(param_1[2] + 0x20);
    piVar24 = (int *)(lVar32 + 0x20);
    *piVar24 = *piVar24 + 1;
    local_564 = *(int *)(lVar32 + 0x20);
  }
  else {
    uVar43 = *(uint *)(puVar29 + 7);
    local_583 = uVar43 == 0;
    local_564 = *(int *)((longlong)puVar29 + 0x34);
    lVar32 = *(longlong *)(puVar29[5] + 0x20);
    local_528 = uVar43;
    if (puVar29[4] != 0) {
      plVar34 = (longlong *)puVar29[3];
      lVar38 = puVar29[2];
      *plVar34 = lVar38;
      *(longlong **)(lVar38 + 8) = plVar34;
      puVar29[4] = 0;
      piVar24 = (int *)(lVar32 + 0x38);
      *piVar24 = *piVar24 + -1;
      piVar24 = (int *)((longlong)*(int *)(puVar29[1] + 4) + 8 + (longlong)puVar29);
      *piVar24 = *piVar24 + -1;
      if (*piVar24 == 0) {
        (**(code **)*puVar29)(puVar29,1);
      }
    }
  }
  bVar56 = false;
  in_stack_fffffffffffffa48 = (undefined2 *)CONCAT71(uVar58,uVar2);
  local_584 = '\0';
  FUN_18001f660(&local_428,(byte *)"manifest_xml",local_548,local_498,uVar2,0,0x7fffffff);
  uVar47 = (ulonglong)local_420;
  local_4c8 = (undefined8 *)uVar47;
  if (local_420 == 0) {
    bVar10 = true;
    in_stack_fffffffffffffa48 =
         (undefined2 *)CONCAT71((int7)((ulonglong)in_stack_fffffffffffffa48 >> 8),uVar2);
    FUN_18001f660(&local_540,(byte *)"playlist",local_548,local_498,uVar2,0,0x7fffffff);
    if (local_428 != &DAT_1800847c4) {
      free(local_428);
    }
    local_418 = (byte)uStack_530;
    local_41c = uStack_534;
    if (uStack_534 == 0) {
      pWVar36 = local_540;
      pWVar51 = &DAT_1800847c4;
    }
    else {
      uVar47 = CONCAT44(uStack_534,local_538);
      pWVar36 = &DAT_1800847c4;
      local_558 = local_540;
      local_428 = local_540;
      local_420 = local_538;
      pWVar51 = local_540;
      local_4c8 = (undefined8 *)uVar47;
      if ((local_538 != 0) &&
         (iVar20 = FUN_180006bd0((longlong *)&local_428,(byte *)":dash:schema:mpd:",0,300,
                                 in_stack_fffffffffffffa48,'\0'), pWVar51 = local_558, -1 < iVar20))
      goto LAB_180021fd7;
    }
    bVar10 = true;
    bVar9 = true;
    in_stack_fffffffffffffa48 =
         (undefined2 *)CONCAT71((int7)((ulonglong)in_stack_fffffffffffffa48 >> 8),uVar2);
    FUN_18001f660(&local_580,(byte *)"dash_manifest",local_548,local_498,uVar2,0,0x7fffffff);
    if (pWVar51 != &DAT_1800847c4) {
      free(pWVar51);
    }
    local_418 = local_570;
    local_41c = uStack_574;
    if (uStack_574 == 0) {
      local_558 = &DAT_1800847c4;
      uVar37 = 0;
      local_428 = &DAT_1800847c4;
      local_4c8 = (undefined8 *)0x0;
      local_41c = 0;
      local_420 = 0;
      pWVar51 = local_580;
    }
    else {
      local_4c8 = (undefined8 *)(ulonglong)local_578;
      local_558 = local_580;
      local_428 = local_580;
      local_420 = local_578;
      pWVar51 = &DAT_1800847c4;
      uVar37 = local_578;
    }
  }
  else {
    local_558 = local_428;
    pWVar36 = local_540;
LAB_180021fd7:
    uVar37 = (uint)uVar47;
    pWVar51 = local_580;
  }
  if (bVar9) {
    bVar9 = false;
    if (pWVar51 != &DAT_1800847c4) {
      free(pWVar51);
      bVar9 = false;
    }
  }
  if (bVar10) {
    bVar10 = false;
    if (pWVar36 != &DAT_1800847c4) {
      free(pWVar36);
      bVar10 = false;
    }
  }
  if ((0x6260204 < local_3e0) && (uVar37 != 0)) {
    in_stack_fffffffffffffa48 =
         (undefined2 *)CONCAT71((int7)((ulonglong)in_stack_fffffffffffffa48 >> 8),local_568);
    bVar56 = FUN_180045010(param_1,(undefined8 *)
                                   (param_1[2] + 0x80 +
                                   (longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 8)),
                           (char *)local_558,&local_4c0,local_568,local_564,uVar43,local_583,'\x01')
    ;
    local_584 = extraout_AL;
  }
  uVar43 = local_528;
  ppuVar41 = local_2b8;
  bVar18 = false;
  if (local_2b8 < local_2b8 + (longlong)local_2b0 * 6) {
    do {
      bVar56 = bVar18;
      puVar28 = FUN_18000c730(&local_4f8,(int *)ppuVar41);
      puVar30 = (ulonglong *)FUN_18000c1c0(local_2e8,(longlong *)puVar28,0);
      bVar46 = (byte)puVar28[2];
      uVar47 = *puVar30;
      local_460 = *puVar28;
      uVar27 = uVar47 >> 0x20;
      uVar37 = (uint)(uVar47 >> 0x20);
      if ((int)uVar37 < 1) {
LAB_18002217c:
        uVar49 = 0;
        local_578 = 0;
        uStack_574 = 0;
        pWVar36 = &DAT_1800847c4;
        local_580 = &DAT_1800847c4;
        uVar21 = 0;
        local_56f = 1;
        uVar37 = uVar21;
        local_570 = bVar46;
      }
      else {
        uVar21 = uVar37 + 0x10;
        pWVar36 = malloc((ulonglong)uVar21);
        if (pWVar36 == (LPCWSTR)0x0) goto LAB_18002217c;
        *(char *)(uVar27 + (longlong)pWVar36) = '\0';
        memcpy(pWVar36,(void *)((uVar47 & 0xffffffff) + local_460),uVar27);
        local_56f = 1;
        local_580 = pWVar36;
        local_578 = uVar37;
        uStack_574 = uVar21;
        local_570 = bVar46;
        if (uVar21 == 0) {
          local_580 = &DAT_1800847c4;
          local_578 = 0;
          uStack_574 = 0;
          uVar21 = 0;
          uVar37 = 0;
          uVar27 = 0;
          if (pWVar36 == &DAT_1800847c4) {
            uVar37 = 0;
            pWVar36 = &DAT_1800847c4;
          }
          else {
            free(pWVar36);
            pWVar36 = &DAT_1800847c4;
            uVar27 = 0;
          }
        }
        uVar49 = (uint)uVar27;
      }
      if (local_4f8 != &DAT_1800847c4) {
        free(local_4f8);
      }
      if (uVar37 == 0) {
        sVar31 = strlen("MP4");
        local_570 = 0;
        uVar49 = (uint)sVar31;
        if (((int)uVar49 < 1) ||
           ((uVar21 < uVar49 + 1 &&
            (uVar37 = FUN_180005e30(&local_580,uVar49 + 1), pWVar36 = local_580, uVar37 == 0)))) {
          uVar49 = 0;
          local_578 = 0;
          *(char *)pWVar36 = '\0';
        }
        else {
          *(char *)((sVar31 & 0xffffffff) + (longlong)pWVar36) = '\0';
          local_578 = uVar49;
          memcpy(pWVar36,&DAT_1800725dc,sVar31 & 0xffffffff);
        }
      }
      uVar47 = FUN_18000f0d0((ulonglong *)&local_580,local_338);
      if ((char)uVar47 == '\0') {
LAB_180022237:
        if (pWVar36 != &DAT_1800847c4) {
          free(pWVar36);
        }
      }
      else {
        in_stack_fffffffffffffa48 =
             (undefined2 *)((ulonglong)in_stack_fffffffffffffa48 & 0xffffffffffff0000);
        plVar34 = FUN_1800499a0(*(longlong *)(param_1[2] + 0x20),param_1[2],ppuVar41,local_564,0,
                                '\x01',(longlong *)0x0);
        uVar47 = local_518;
        pWVar51 = local_520;
        if (plVar34 == (longlong *)0x0) goto LAB_180022237;
        iVar20 = (uint)local_518;
        plVar45 = plVar34 + 0x11;
        *(byte *)(plVar34 + 0x13) = local_510;
        if (((int)(uint)local_518 < 1) ||
           ((*(uint *)((longlong)plVar34 + 0x94) < (uint)local_518 + 1 &&
            (uVar37 = FUN_180005e30(plVar45,(uint)local_518 + 1), uVar37 == 0)))) {
          *(undefined4 *)(plVar34 + 0x12) = 0;
          *(undefined1 *)*plVar45 = 0;
        }
        else {
          pvVar54 = (void *)*plVar45;
          *(int *)(plVar34 + 0x12) = iVar20;
          *(undefined1 *)((uVar47 & 0xffffffff) + (longlong)pvVar54) = 0;
          memcpy(pvVar54,pWVar51,uVar47 & 0xffffffff);
        }
        plVar45 = plVar34 + 0x14;
        *(byte *)(plVar34 + 0x16) = local_570;
        *(uint *)(plVar34 + 7) = uVar43;
        *(undefined4 *)((longlong)plVar34 + 0x4c) = 1;
        if (((int)uVar49 < 1) ||
           ((*(uint *)((longlong)plVar34 + 0xac) < uVar49 + 1 &&
            (uVar37 = FUN_180005e30(plVar45,uVar49 + 1), uVar37 == 0)))) {
          *(undefined4 *)(plVar34 + 0x15) = 0;
          *(undefined1 *)*plVar45 = 0;
        }
        else {
          pvVar54 = (void *)*plVar45;
          *(uint *)(plVar34 + 0x15) = uVar49;
          *(undefined1 *)((ulonglong)uVar49 + (longlong)pvVar54) = 0;
          memcpy(pvVar54,pWVar36,(ulonglong)uVar49);
        }
        if (((uint)local_4b8 != 0) &&
           ((*(byte *)((longlong)plVar34 + 0x51) < local_568 || ((int)plVar34[0x1b] == 0)))) {
          *(byte *)((longlong)plVar34 + 0x51) = local_568;
          FUN_180007870(plVar34 + 0x1a,local_4c0,(uint)local_4b8,local_4b0[0],0);
        }
        uVar33 = FUN_1800084f0(0x51ce);
        in_stack_fffffffffffffa48 = ppuVar41[3];
        FUN_180023520(plVar34 + 0x17,L"%s %s",0xf,uVar33);
        bVar56 = true;
        if (local_583 == 0) {
          FUN_18001c500(local_330,plVar34);
        }
        if (pWVar36 != &DAT_1800847c4) {
          free(pWVar36);
        }
      }
      ppuVar41 = ppuVar41 + 6;
      lVar42 = local_468;
      lVar52 = local_490;
      bVar18 = bVar56;
    } while (ppuVar41 < local_2b8 + (longlong)local_2b0 * 6);
  }
  if (local_584 == '\0') {
    if ((int)local_4c8 != 0) {
      FUN_180022850((longlong)param_1,(longlong *)&local_428);
    }
    if (bVar56 == false) goto LAB_1800226f8;
  }
  lVar32 = param_1[2];
  in_stack_fffffffffffffa48 =
       (undefined2 *)CONCAT71((int7)((ulonglong)in_stack_fffffffffffffa48 >> 8),0x40);
  lVar38 = (longlong)*(int *)(*(longlong *)(lVar32 + 0x18) + 8);
  lVar32 = FUN_180049f60(*(longlong *)(lVar32 + 0x20),*(int *)(lVar38 + 0x44 + lVar32),
                         (longlong *)&local_458,*(int *)(lVar38 + 0x70 + lVar32),0x40);
  if (lVar32 == 0) {
    bVar11 = true;
    lVar38 = 0;
    local_490 = 0;
  }
  else {
    lVar38 = *(longlong *)(lVar32 + 0x28);
    bVar12 = true;
    lVar42 = lVar38;
    local_490 = lVar52;
    local_468 = lVar38;
    if (lVar38 != 0) {
      piVar24 = (int *)((longlong)*(int *)(*(longlong *)(lVar38 + 0x18) + 4) + 0x18 + lVar38);
      *piVar24 = *piVar24 + 1;
      piVar24 = (int *)((longlong)*(int *)(*(longlong *)(lVar38 + 0x18) + 4) + 0x18 + lVar38);
      *piVar24 = *piVar24 + 1;
    }
  }
  lVar52 = local_490;
  if (bVar11) {
    bVar11 = false;
    if (local_490 != 0) {
      piVar24 = (int *)((longlong)*(int *)(*(longlong *)(local_490 + 0x18) + 4) + 0x18 + local_490);
      *piVar24 = *piVar24 + -1;
      bVar11 = false;
      if (*piVar24 == 0) {
        puVar29 = (undefined8 *)
                  ((longlong)*(int *)(*(longlong *)(local_490 + 0x18) + 8) + 0x18 + local_490);
        (**(code **)*puVar29)(puVar29,1);
      }
    }
  }
  if (bVar12) {
    bVar56 = false;
    bVar12 = false;
    if (lVar42 != 0) {
      piVar24 = (int *)((longlong)*(int *)(*(longlong *)(lVar42 + 0x18) + 4) + lVar42 + 0x18);
      *piVar24 = *piVar24 + -1;
      bVar12 = bVar56;
      if (*piVar24 == 0) {
        lVar39 = lVar42;
        if (lVar42 + 0x18 == 0) {
          lVar39 = 0;
        }
        if (lVar39 != 0) {
          puVar29 = (undefined8 *)
                    ((longlong)*(int *)(*(longlong *)(lVar39 + 0x18) + 8) + 0x18 + lVar39);
          (**(code **)*puVar29)(puVar29,1);
        }
      }
    }
  }
  uVar43 = local_564;
  if (lVar32 == 0) {
    iVar20 = 0;
  }
  else {
    iVar20 = *(int *)(lVar32 + 0x34);
  }
  if (local_3d0 != 0) {
    in_stack_fffffffffffffa48 =
         (undefined2 *)CONCAT62((int6)((ulonglong)in_stack_fffffffffffffa48 >> 0x10),0x400);
    FUN_1800499a0(*(longlong *)(param_1[2] + 0x20),param_1[2],&local_3d8,local_564,0x400,' ',
                  (longlong *)0x0);
  }
  if ((int)local_480 != 0) {
    in_stack_fffffffffffffa48 =
         (undefined2 *)CONCAT62((int6)((ulonglong)in_stack_fffffffffffffa48 >> 0x10),0x400);
    FUN_1800499a0(*(longlong *)(param_1[2] + 0x20),param_1[2],&local_488,uVar43,0x400,' ',
                  (longlong *)0x0);
  }
  if ((int)local_450 != 0) {
    in_stack_fffffffffffffa48 =
         (undefined2 *)CONCAT62((int6)((ulonglong)in_stack_fffffffffffffa48 >> 0x10),0x400);
    FUN_1800499a0(*(longlong *)(param_1[2] + 0x20),param_1[2],&local_458,uVar43,0x400,'@',
                  (longlong *)0x0);
  }
  if ((int)local_438 != 0) {
    in_stack_fffffffffffffa48 =
         (undefined2 *)CONCAT62((int6)((ulonglong)in_stack_fffffffffffffa48 >> 0x10),0x400);
    FUN_1800499a0(*(longlong *)(param_1[2] + 0x20),param_1[2],&local_440,uVar43,0x400,'@',
                  (longlong *)0x0);
  }
  if (lVar38 != 0) {
    plVar34 = (longlong *)FUN_180049f10(*(longlong *)(lVar38 + 0x20),lVar38,0x20);
    while (plVar45 = plVar34, plVar45 != (longlong *)0x0) {
      plVar34 = FUN_180028ae0((longlong)plVar45);
      if (*(int *)((longlong)plVar45 + 0x34) == iVar20) {
        FUN_18001f300((longlong)plVar45,param_1[2],uVar43);
      }
    }
    piVar24 = (int *)((longlong)*(int *)(*(longlong *)(lVar38 + 0x18) + 4) + lVar38 + 0x18);
    *piVar24 = *piVar24 + -1;
    if (*piVar24 == 0) {
      if (lVar38 + 0x18 == 0) {
        lVar38 = 0;
      }
      if (lVar38 != 0) {
        puVar29 = (undefined8 *)
                  ((longlong)*(int *)(*(longlong *)(lVar38 + 0x18) + 8) + 0x18 + lVar38);
        (**(code **)*puVar29)(puVar29,1);
      }
    }
  }
LAB_1800226f8:
  if (local_558 != &DAT_1800847c4) {
    free(local_558);
  }
  FUN_180023400((longlong *)&local_2b8);
  if (local_3d8 != &DAT_1800847c4) {
    free(local_3d8);
  }
  if (local_4c0 != &DAT_1800847c4) {
    free(local_4c0);
  }
  if (local_560 != &DAT_1800847c4) {
    free(local_560);
  }
  if (local_4a8 != &DAT_1800847c4) {
    free(local_4a8);
  }
  if (local_488 != &DAT_1800847c4) {
    free(local_488);
  }
  if (local_440 != &DAT_1800847c4) {
    free(local_440);
  }
  if (local_458 != &DAT_1800847c4) {
    free(local_458);
  }
  if (local_520 != &DAT_1800847c4) {
    free(local_520);
  }
  pbVar50 = local_548;
  if (local_548 != (byte *)&DAT_1800847c4) {
LAB_1800227c2:
    free(pbVar50);
  }
LAB_1800227c8:
  puVar44 = local_550;
  if (local_508 != (byte *)&DAT_1800847c4) {
    free(local_508);
    puVar44 = local_550;
  }
LAB_1800227de:
  local_582 = local_582 & local_567;
  if (local_582 == 0) {
LAB_180022804:
    FUN_1800234a0((longlong *)&local_238);
    return;
  }
  uVar47 = local_388 & 0xffffffff;
  uVar43 = local_388._4_4_;
  iVar20 = (int)local_388;
  goto LAB_18001fe35;
}


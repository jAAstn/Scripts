// rea decompile_all
// name: FUN_1800200f0
// address: 0x1800200f0
// body: available
// range: 0x1800200f0-0x180021e5a inclusive
// range: 0x180021e60-0x180023385 inclusive
// non_contiguous: true
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


/* WARNING: Removing unreachable block (ram,0x000180021346) */
/* WARNING: Removing unreachable block (ram,0x00018002135a) */

void FUN_1800200f0(longlong *param_1,char param_2)

{
  undefined8 *puVar1;
  undefined1 uVar2;
  char cVar3;
  LPCWSTR *ppWVar4;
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
  bool bVar18;
  bool bVar19;
  byte bVar20;
  int iVar21;
  uint uVar22;
  int iVar23;
  int iVar24;
  undefined4 uVar25;
  uint uVar26;
  int *piVar27;
  undefined1 (*pauVar28) [16];
  byte *pbVar29;
  ulonglong uVar30;
  ulonglong *puVar31;
  undefined8 *puVar32;
  size_t sVar33;
  longlong lVar34;
  undefined8 uVar35;
  longlong *plVar36;
  uint uVar37;
  longlong lVar38;
  longlong lVar39;
  byte *pbVar40;
  undefined8 **ppuVar41;
  longlong lVar42;
  ulonglong uVar43;
  longlong *plVar44;
  byte bVar45;
  byte *pbVar46;
  char *pcVar47;
  LPCWSTR pWVar48;
  LPCWSTR pWVar49;
  LPCWSTR pWVar50;
  longlong lVar51;
  uint uVar52;
  undefined *puVar53;
  void *pvVar54;
  undefined **ppuVar55;
  bool bVar56;
  bool bVar57;
  LPCWSTR *in_stack_fffffffffffff798;
  undefined7 uVar59;
  ulonglong uVar58;
  bool local_834;
  undefined1 local_833;
  byte local_832;
  undefined8 local_830;
  byte local_828;
  byte local_827;
  LPCWSTR local_820;
  uint local_818;
  uint uStack_814;
  byte local_810;
  undefined1 local_80f;
  uint local_808;
  undefined8 local_800;
  byte local_7f8;
  undefined8 local_7f0;
  uint local_7e8;
  uint local_7e4;
  LPCWSTR local_7e0;
  uint local_7d8;
  uint uStack_7d4;
  undefined4 uStack_7d0;
  LPCWSTR local_7c8;
  undefined8 local_7c0;
  byte local_7b8;
  LPCWSTR local_7b0;
  uint local_7a8;
  uint uStack_7a4;
  byte local_7a0;
  undefined1 uStack_79f;
  undefined2 uStack_79e;
  undefined4 uStack_79c;
  undefined8 *local_798;
  undefined8 local_790;
  undefined2 local_788;
  ulonglong local_780;
  LPCWSTR local_778;
  LPCWSTR local_770;
  undefined8 local_768;
  undefined2 local_760;
  LPCWSTR local_758;
  undefined *local_750;
  byte *local_748;
  LPCWSTR local_740;
  undefined8 local_738;
  byte local_730 [8];
  LPCWSTR local_728;
  longlong local_720;
  longlong local_718;
  undefined8 *local_710;
  undefined8 local_708;
  undefined2 local_700;
  undefined8 *local_6f8;
  undefined8 local_6f0;
  undefined2 local_6e8;
  uint local_6e0;
  byte *local_6d8;
  LPCWSTR local_6d0;
  undefined8 local_6c8;
  undefined2 local_6c0;
  LPCWSTR local_6b8;
  uint local_6b0;
  uint local_6ac;
  byte local_6a8;
  undefined8 local_6a0;
  LPCWSTR local_698;
  uint local_690;
  uint uStack_68c;
  undefined2 local_688;
  undefined8 *local_680;
  uint local_678;
  byte local_670;
  uint local_668;
  ulonglong local_660;
  undefined4 local_658;
  undefined4 local_654;
  uint local_650;
  int iStack_64c;
  undefined8 local_648;
  undefined8 local_640;
  LPCWSTR local_638;
  undefined8 local_630;
  byte local_628;
  undefined1 local_627;
  undefined8 *local_620;
  undefined8 local_618;
  undefined2 local_610;
  int local_608;
  undefined4 uStack_604;
  int local_600;
  int iStack_5fc;
  char *local_5f8;
  undefined8 local_5f0;
  undefined2 local_5e8;
  uint local_5e0;
  uint uStack_5dc;
  uint local_5d8;
  uint uStack_5d4;
  LPCWSTR local_5d0;
  int local_5c8;
  int local_5c4;
  undefined4 uStack_5c0;
  longlong *local_5b8;
  longlong local_5b0;
  ulonglong local_5a8;
  undefined8 *local_5a0;
  uint local_598;
  byte local_594;
  int local_590 [2];
  int local_588 [2];
  int local_580 [2];
  int local_578 [2];
  int local_570 [2];
  int local_568 [2];
  int local_560 [2];
  int local_558 [2];
  int local_550 [2];
  int local_548 [2];
  int local_540 [2];
  uint local_538 [2];
  int local_530 [2];
  uint local_528 [2];
  int local_520 [2];
  int local_518 [4];
  undefined8 **local_508;
  int local_500;
  undefined4 local_4f8;
  undefined8 *local_4f0 [13];
  longlong *local_488;
  int local_480;
  undefined4 local_478;
  longlong local_470 [51];
  undefined1 *local_2d8;
  uint local_2d0;
  undefined4 local_2c8;
  undefined1 local_2c0 [648];
  
  if (param_2 == '\0') {
    uVar43 = 0;
    bVar19 = false;
    bVar18 = false;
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
    bVar57 = false;
    local_5f8 = (char *)&DAT_180089844;
    local_5f0 = 0;
    local_5e8 = 0;
    FUN_18000cf30(&local_5f8,
                  (longlong *)
                  (param_1[2] + 0x80 + (longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 8)),
                  "payloadtype");
    if (((int)local_5f0 == 9) && (iVar21 = strncmp(local_5f8,"secondary",9), iVar21 == 0)) {
      bVar56 = true;
    }
    else {
      bVar56 = false;
    }
    if (local_5f8 != (char *)&DAT_180089844) {
      free(local_5f8);
    }
    if (!bVar56) {
      lVar34 = param_1[2];
      local_5b8 = (longlong *)(DAT_1800898c0 + 0x11f8);
      local_668 = *(uint *)(DAT_1800898c0 + 0x118c);
      local_5b0 = DAT_1800898c0;
      local_827 = 1;
      local_7f8 = 0xd < *(ushort *)
                         (*(longlong *)
                           ((longlong)*(int *)(*(longlong *)(lVar34 + 0x18) + 8) + 0x68 + lVar34) +
                         0x28);
      bVar56 = *(char *)(lVar34 + 0x2e) != '\0';
      uVar2 = *(undefined1 *)(lVar34 + 0x33);
      local_654 = 0xbe;
      if (bVar56) {
        local_654 = 0x8c;
      }
      local_658 = 0xa0;
      if (bVar56) {
        local_658 = 0x7d;
      }
      local_750 = &DAT_180089830;
      if (*(undefined **)(lVar34 + 0x38) != (undefined *)0x0) {
        local_750 = *(undefined **)(lVar34 + 0x38);
      }
      local_2d8 = local_2c0;
      local_2d0 = 0;
      local_488 = local_470;
      local_480 = 0;
      local_2c8 = 0x14;
      local_478 = 0x19;
      lVar42 = local_718;
      lVar51 = local_720;
      local_7e4 = *(uint *)(lVar34 + 0x40);
      iVar21 = 0;
LAB_1800202b1:
      local_778 = (LPCWSTR)((longlong)(local_750 + uVar43) + ((ulonglong)local_7e4 - 5));
      pWVar50 = local_778;
      pWVar49 = (LPCWSTR)(local_750 + uVar43);
LAB_1800202d3:
      do {
        pWVar48 = pWVar49;
        if (pWVar50 <= pWVar48) goto LAB_1800232bd;
        pWVar49 = (LPCWSTR)((longlong)pWVar48 + 1);
        if (((byte)*pWVar48 == 0x22) &&
           (bVar45 = *(byte *)pWVar49, (*(byte *)(&DAT_18006e420 + bVar45) & 0xe) != 0)) {
          uVar37 = (int)pWVar50 - (int)pWVar49;
          pWVar49 = pWVar48 + 1;
          local_808 = uVar37;
          for (pbVar40 = &DAT_1800781c8; bVar20 = *pbVar40, pWVar50 = local_778, bVar20 != 0;
              pbVar40 = pbVar40 + 1) {
            while (bVar20 != bVar45) {
              bVar20 = pbVar40[1];
              pbVar40 = pbVar40 + 1;
              if (bVar20 == 0) goto LAB_1800202d3;
            }
            if (pbVar40 == (byte *)0x0) break;
            iVar24 = (int)pbVar40;
            uVar22 = iVar24 + 0x7ff87e38;
            uVar43 = (ulonglong)uVar22;
            cVar3 = (&UNK_1800781c0)[uVar22];
            local_660 = uVar43;
            if ((int)uVar37 < (int)((int)cVar3 - 1U)) break;
            if ((*(byte *)((longlong)cVar3 + -1 + (longlong)pWVar49) == 0x22) &&
               (iVar23 = strncmp((char *)pWVar49,
                                 (char *)(*(longlong *)(&UNK_180078180 + uVar43 * 8) + 1),
                                 (ulonglong)((int)cVar3 - 1U)), uVar37 = local_808, iVar23 == 0)) {
              pWVar49 = (LPCWSTR)((longlong)pWVar49 + (longlong)cVar3);
              in_stack_fffffffffffff798 =
                   (LPCWSTR *)CONCAT71((int7)((ulonglong)in_stack_fffffffffffff798 >> 8),1);
              piVar27 = FUN_18000aa40(local_518,(byte *)pWVar49,
                                      (longlong)local_778 - (longlong)pWVar49,
                                      (&UNK_180078178)[uVar43] != '\0','\x01');
              uVar37 = (uint)((ulonglong)*(undefined8 *)piVar27 >> 0x20);
              pWVar50 = local_778;
              if (0 < (int)uVar37) {
                uVar52 = (int)*(undefined8 *)piVar27 + ((int)pWVar49 - (int)local_750);
                uVar30 = (ulonglong)uVar52;
                local_830 = (byte *)CONCAT44(uVar37,uVar52);
                pbVar40 = local_830;
                iVar23 = (iVar21 - uVar52) + local_7e4;
                local_640 = CONCAT44(iVar23,uVar52);
                pWVar50 = (LPCWSTR)(ulonglong)uVar37;
                local_778 = (LPCWSTR)&DAT_180089844;
                iVar21 = 0;
                local_7e4 = 0;
                local_832 = 0;
                local_770 = (LPCWSTR)&DAT_180089844;
                local_768 = 0;
                local_760 = 0;
                uVar43 = (ulonglong)local_800 >> 0x20;
                local_800 = (byte *)((ulonglong)local_800 & 0xffffffff00000000);
                bVar56 = false;
                local_650 = uVar52;
                iStack_64c = iVar23;
                if (uVar22 == 0) {
                  local_7f0 = (LPCWSTR)(ulonglong)uVar52;
                  in_stack_fffffffffffff798 =
                       (LPCWSTR *)CONCAT71((int7)((ulonglong)in_stack_fffffffffffff798 >> 8),uVar2);
                  puVar32 = FUN_18001fa40(&local_7b0,(byte *)"__typename",local_750 + uVar52,
                                          (longlong)pWVar50,uVar2,0,0);
                  _strlwr((char *)*puVar32);
                  if (*(int *)((longlong)puVar32 + 0xc) == 0) {
                    pbVar29 = (byte *)&DAT_180089844;
                    iVar21 = 0;
                  }
                  else {
                    pbVar29 = (byte *)*puVar32;
                    iVar21 = *(int *)(puVar32 + 1);
                    *puVar32 = &DAT_180089844;
                    puVar32[1] = 0;
                  }
                  if (local_7b0 != (LPCWSTR)&DAT_180089844) {
                    free(local_7b0);
                  }
                  if (iVar21 == 5) {
                    iVar21 = strncmp((char *)pbVar29,"video",5);
                    if (iVar21 == 0) {
LAB_180020898:
                      pbVar46 = local_830;
                      if (pbVar29 != (byte *)&DAT_180089844) {
                        free(pbVar29);
                      }
                      goto LAB_18002058b;
                    }
                  }
                  else if ((iVar21 == 7) &&
                          (iVar21 = strncmp((char *)pbVar29,"comment",7), iVar21 == 0)) {
                    pbVar46 = local_750 + (longlong)local_7f0;
                    in_stack_fffffffffffff798 =
                         (LPCWSTR *)((ulonglong)in_stack_fffffffffffff798 & 0xffffffffffffff00);
                    piVar27 = FUN_18000a860(local_578,"media",(char *)pbVar46,(longlong)pWVar50,0);
                    pWVar49 = *(LPCWSTR *)piVar27;
                    local_7f0 = pWVar49;
                    if (0 < (int)((ulonglong)pWVar49 >> 0x20)) {
                      in_stack_fffffffffffff798 =
                           (LPCWSTR *)
                           CONCAT71((int7)((ulonglong)in_stack_fffffffffffff798 >> 8),uVar2);
                      puVar32 = FUN_18001fa40(&local_7b0,(byte *)"legacy_fbid",pbVar46,
                                              (longlong)pWVar50,uVar2,0,0);
                      local_832 = *(byte *)(puVar32 + 2);
                      if (*(int *)((longlong)puVar32 + 0xc) == 0) {
                        local_778 = (LPCWSTR)&DAT_180089844;
                        uVar22 = 0;
                      }
                      else {
                        local_778 = (LPCWSTR)*puVar32;
                        uVar22 = *(uint *)(puVar32 + 1);
                        puVar32[1] = 0;
                        *puVar32 = &DAT_180089844;
                      }
                      local_7e4 = uVar22;
                      if (local_7b0 != (LPCWSTR)&DAT_180089844) {
                        free(local_7b0);
                      }
                      if (uVar22 != 0) {
                        local_608 = uVar52 + (int)pWVar49;
                        uStack_604 = local_7f0._4_4_;
                        local_830 = (byte *)CONCAT44(local_7f0._4_4_,local_608);
                        goto LAB_180020898;
                      }
                    }
                  }
                  local_830 = pbVar29;
                  if (pbVar29 == (byte *)&DAT_180089844) goto LAB_180023275;
                  goto LAB_18002326f;
                }
                local_7f0 = pWVar50;
                if ((iVar24 == -0x7ff87e37) || (iVar24 == -0x7ff87e36)) {
                  pbVar29 = local_750 + uVar30;
                  in_stack_fffffffffffff798 =
                       (LPCWSTR *)((ulonglong)in_stack_fffffffffffff798 & 0xffffffff00000000);
                  local_780 = (ulonglong)uVar52;
                  pauVar28 = (undefined1 (*) [16])
                             FUN_18000a1c0((int *)&local_7b0,(byte *)"video_status_type",pbVar29,
                                           (longlong)pWVar50,0,0,'\0');
                  *(uint *)*pauVar28 = *(int *)*pauVar28 + uVar52;
                  uVar35 = *(undefined8 *)pauVar28[1];
                  local_7a0 = (byte)uVar35;
                  uStack_79f = (undefined1)((ulonglong)uVar35 >> 8);
                  uStack_79e = (undefined2)((ulonglong)uVar35 >> 0x10);
                  uStack_79c = (undefined4)((ulonglong)uVar35 >> 0x20);
                  if (SUB164(*pauVar28,4) == 0 || SUB168(*pauVar28,0) < 0) {
                    in_stack_fffffffffffff798 =
                         (LPCWSTR *)((ulonglong)in_stack_fffffffffffff798 & 0xffffffffffffff00);
                    piVar27 = FUN_18000a860(local_588,"media",(char *)pbVar29,(longlong)pWVar50,0);
                    *piVar27 = *piVar27 + uVar52;
                    pbVar46 = *(byte **)piVar27;
                    uVar43 = (ulonglong)uVar52;
                    if ((int)((ulonglong)pbVar46 >> 0x20) < 1) {
LAB_180020680:
                      in_stack_fffffffffffff798 =
                           (LPCWSTR *)((ulonglong)in_stack_fffffffffffff798 & 0xffffffffffffff00);
                      piVar27 = FUN_18000a860(local_580,"playback_video",local_750 + uVar43,
                                              (longlong)pWVar50,0);
                      *piVar27 = *piVar27 + uVar52;
                      pbVar46 = *(byte **)piVar27;
                      if (0 < (int)((ulonglong)pbVar46 >> 0x20)) {
                        in_stack_fffffffffffff798 =
                             (LPCWSTR *)((ulonglong)in_stack_fffffffffffff798 & 0xffffffff00000000);
                        pauVar28 = (undefined1 (*) [16])
                                   FUN_18000a1c0((int *)&local_7b0,(byte *)"video_status_type",
                                                 local_750 + ((ulonglong)pbVar46 & 0xffffffff),
                                                 (ulonglong)pbVar46 >> 0x20,0,0x7fffffff,'\0');
                        *(int *)*pauVar28 = *(int *)*pauVar28 + (int)pbVar46;
                        uVar35 = *(undefined8 *)pauVar28[1];
                        local_7a0 = (byte)uVar35;
                        uStack_79f = (undefined1)((ulonglong)uVar35 >> 8);
                        uStack_79e = (undefined2)((ulonglong)uVar35 >> 0x10);
                        uStack_79c = (undefined4)((ulonglong)uVar35 >> 0x20);
                        if (SUB164(*pauVar28,4) != 0 && -1 < SUB168(*pauVar28,0))
                        goto LAB_18002058b;
                      }
                      pbVar29 = local_750 + uVar43;
                      in_stack_fffffffffffff798 =
                           (LPCWSTR *)((ulonglong)in_stack_fffffffffffff798 & 0xffffffff00000000);
                      pauVar28 = (undefined1 (*) [16])
                                 FUN_18000a1c0((int *)&local_7b0,(byte *)"dash_manifest_url",pbVar29
                                               ,(ulonglong)uVar37,0,0x7fffffff,'\0');
                      *(uint *)*pauVar28 = *(int *)*pauVar28 + uVar52;
                      uVar35 = *(undefined8 *)pauVar28[1];
                      local_7a0 = (byte)uVar35;
                      uStack_79f = (undefined1)((ulonglong)uVar35 >> 8);
                      uStack_79e = (undefined2)((ulonglong)uVar35 >> 0x10);
                      uStack_79c = (undefined4)((ulonglong)uVar35 >> 0x20);
                      if (SUB164(*pauVar28,4) == 0 || SUB168(*pauVar28,0) < 0) {
                        in_stack_fffffffffffff798 =
                             (LPCWSTR *)((ulonglong)in_stack_fffffffffffff798 & 0xffffffff00000000);
                        pauVar28 = (undefined1 (*) [16])
                                   FUN_18000a1c0((int *)&local_7b0,(byte *)"dash_manifest",pbVar29,
                                                 (ulonglong)uVar37,0,0x7fffffff,'\0');
                        *(uint *)*pauVar28 = *(int *)*pauVar28 + uVar52;
                        uVar35 = *(undefined8 *)pauVar28[1];
                        local_7a0 = (byte)uVar35;
                        uStack_79f = (undefined1)((ulonglong)uVar35 >> 8);
                        uStack_79e = (undefined2)((ulonglong)uVar35 >> 0x10);
                        uStack_79c = (undefined4)((ulonglong)uVar35 >> 0x20);
                        if (SUB164(*pauVar28,4) == 0 || SUB168(*pauVar28,0) < 0) {
                          pWVar50 = local_770;
                          if (local_770 == (LPCWSTR)&DAT_180089844) goto LAB_180023296;
                          goto LAB_180023290;
                        }
                      }
                      uVar30 = (ulonglong)uVar52;
                      iVar21 = 4;
                      local_800 = (byte *)CONCAT44(local_800._4_4_,4);
                      local_827 = 0;
                      goto LAB_180020594;
                    }
                    pbVar29 = local_750 + ((ulonglong)pbVar46 & 0xffffffff);
                    in_stack_fffffffffffff798 =
                         (LPCWSTR *)((ulonglong)in_stack_fffffffffffff798 & 0xffffffff00000000);
                    pauVar28 = (undefined1 (*) [16])
                               FUN_18000a1c0((int *)&local_7b0,(byte *)"video_status_type",pbVar29,
                                             (ulonglong)pbVar46 >> 0x20,0,0x7fffffff,'\0');
                    *(int *)*pauVar28 = *(int *)*pauVar28 + (int)pbVar46;
                    uVar35 = *(undefined8 *)pauVar28[1];
                    local_7a0 = (byte)uVar35;
                    uStack_79f = (undefined1)((ulonglong)uVar35 >> 8);
                    uStack_79e = (undefined2)((ulonglong)uVar35 >> 0x10);
                    uStack_79c = (undefined4)((ulonglong)uVar35 >> 0x20);
                    if (SUB164(*pauVar28,4) == 0 || SUB168(*pauVar28,0) < 0) {
                      in_stack_fffffffffffff798 =
                           (LPCWSTR *)((ulonglong)in_stack_fffffffffffff798 & 0xffffffff00000000);
                      pauVar28 = (undefined1 (*) [16])
                                 FUN_18000a1c0((int *)&local_7b0,(byte *)"augments",pbVar29,
                                               (ulonglong)pbVar46 >> 0x20,0,0,'\0');
                      *(int *)*pauVar28 = *(int *)*pauVar28 + (int)pbVar46;
                      uVar35 = *(undefined8 *)pauVar28[1];
                      local_7a0 = (byte)uVar35;
                      uStack_79f = (undefined1)((ulonglong)uVar35 >> 8);
                      uStack_79e = (undefined2)((ulonglong)uVar35 >> 0x10);
                      uStack_79c = (undefined4)((ulonglong)uVar35 >> 0x20);
                      uVar43 = local_780;
                      pWVar50 = local_7f0;
                      if (SUB164(*pauVar28,4) == 0 || SUB168(*pauVar28,0) < 0) goto LAB_180020680;
                      bVar56 = true;
                    }
LAB_18002058b:
                    local_830 = pbVar46;
                    uVar30 = (ulonglong)local_830 & 0xffffffff;
                  }
                  iVar21 = (int)local_800;
                }
                else if ((uVar22 == 5) || (uVar22 == 6)) {
                  local_827 = 0;
                  local_800 = (byte *)CONCAT44((int)uVar43,2);
                  iVar21 = 2;
                }
LAB_180020594:
                uVar43 = (ulonglong)local_830._4_4_;
                local_7e8 = local_830._4_4_;
                local_600 = uVar37 + uVar52;
                iStack_5fc = local_650 + ((iVar23 - uVar37) - uVar52);
                local_728 = (LPCWSTR)CONCAT44(iStack_5fc,local_600);
                local_640 = CONCAT44(iStack_5fc,local_600);
                if (((int)local_830._4_4_ < 1) ||
                   (pbVar29 = malloc((ulonglong)(local_830._4_4_ + 0x10)), pbVar29 == (byte *)0x0))
                {
                  local_830 = (byte *)&DAT_180089844;
                  uVar43 = 0;
                  local_7e8 = 0;
                }
                else {
                  pbVar29[uVar43] = 0;
                  memcpy(pbVar29,local_750 + uVar30,(ulonglong)local_830._4_4_);
                  local_830 = pbVar29;
                }
                in_stack_fffffffffffff798 =
                     (LPCWSTR *)CONCAT71((int7)((ulonglong)in_stack_fffffffffffff798 >> 8),uVar2);
                FUN_18001fa40(&local_7c8,(byte *)"videoId",local_830,uVar43,uVar2,0,0);
                pWVar50 = local_7e0;
                if ((uint)local_7c0 == 0) {
                  bVar15 = true;
                  in_stack_fffffffffffff798 =
                       (LPCWSTR *)CONCAT71((int7)((ulonglong)in_stack_fffffffffffff798 >> 8),uVar2);
                  FUN_18001fa40(&local_7e0,(byte *)"video_id",local_830,uVar43,uVar2,0,0);
                  if (local_7c8 != (LPCWSTR)&DAT_180089844) {
                    free(local_7c8);
                  }
                  local_7b8 = (byte)uStack_7d0;
                  if (uStack_7d4 == 0) {
                    local_7c0 = 0;
                    bVar5 = false;
                    local_7c8 = (LPCWSTR)&DAT_180089844;
                    pWVar50 = local_7e0;
                  }
                  else {
                    local_7c8 = local_7e0;
                    local_7c0 = CONCAT44(uStack_7d4,local_7d8);
                    pWVar50 = (LPCWSTR)&DAT_180089844;
                    if (local_7d8 != 0) goto LAB_180020aa5;
                    bVar5 = false;
                  }
                }
                else {
LAB_180020aa5:
                  bVar5 = true;
                }
                if ((bVar15) && (bVar15 = false, pWVar50 != (LPCWSTR)&DAT_180089844)) {
                  free(pWVar50);
                }
                if (!bVar5) {
                  pWVar50 = local_7e0;
                  if (iVar21 == 0) {
                    bVar16 = true;
                    in_stack_fffffffffffff798 =
                         (LPCWSTR *)
                         CONCAT71((int7)((ulonglong)in_stack_fffffffffffff798 >> 8),uVar2);
                    FUN_18001fa40(&local_7e0,&DAT_180077bcc,local_830,uVar43,uVar2,0,0);
                    if (local_7c8 != (LPCWSTR)&DAT_180089844) {
                      free(local_7c8);
                    }
                    local_7b8 = (byte)uStack_7d0;
                    if (uStack_7d4 == 0) {
                      local_7c8 = (LPCWSTR)&DAT_180089844;
                      local_7c0 = 0;
                      pWVar50 = local_7e0;
                      goto LAB_180020b7a;
                    }
                    pWVar50 = (LPCWSTR)&DAT_180089844;
                    local_7c8 = local_7e0;
                    local_7c0 = CONCAT44(uStack_7d4,local_7d8);
                    if (local_7d8 == 0) goto LAB_180020b7a;
                    bVar5 = true;
                  }
                  else {
LAB_180020b7a:
                    bVar5 = false;
                  }
                  if ((bVar16) && (bVar16 = false, pWVar50 != (LPCWSTR)&DAT_180089844)) {
                    free(pWVar50);
                  }
                  if (bVar5) goto LAB_180020cf3;
                  in_stack_fffffffffffff798 =
                       (LPCWSTR *)CONCAT71((int7)((ulonglong)in_stack_fffffffffffff798 >> 8),uVar2);
                  FUN_18001fa40(&local_7b0,(byte *)"__typename",local_830,uVar43,uVar2,0,0);
                  pWVar50 = local_7b0;
                  pWVar49 = local_7e0;
                  if ((local_7a8 == 5) &&
                     (iVar24 = strncmp((char *)local_7b0,"Video",5), pWVar49 = local_7e0,
                     iVar24 == 0)) {
                    bVar17 = true;
                    in_stack_fffffffffffff798 =
                         (LPCWSTR *)
                         CONCAT71((int7)((ulonglong)in_stack_fffffffffffff798 >> 8),uVar2);
                    FUN_18001fa40(&local_7e0,&DAT_180077bcc,local_830,uVar43,uVar2,0,0);
                    if (local_7c8 != (LPCWSTR)&DAT_180089844) {
                      free(local_7c8);
                    }
                    local_7b8 = (byte)uStack_7d0;
                    if (uStack_7d4 == 0) {
                      local_7c8 = (LPCWSTR)&DAT_180089844;
                      local_7c0 = 0;
                      pWVar49 = local_7e0;
                      goto LAB_180020c97;
                    }
                    pWVar49 = (LPCWSTR)&DAT_180089844;
                    local_7c8 = local_7e0;
                    local_7c0 = CONCAT44(uStack_7d4,local_7d8);
                    if (local_7d8 == 0) goto LAB_180020c97;
                    bVar5 = true;
                  }
                  else {
LAB_180020c97:
                    bVar5 = false;
                  }
                  if ((bVar17) && (bVar17 = false, pWVar49 != (LPCWSTR)&DAT_180089844)) {
                    free(pWVar49);
                  }
                  if (pWVar50 != (LPCWSTR)&DAT_180089844) {
                    free(pWVar50);
                  }
                  if (bVar5) {
                    local_800 = (byte *)((ulonglong)local_800 & 0xffffffff00000000);
                    goto LAB_180020cf3;
                  }
                  in_stack_fffffffffffff798 =
                       (LPCWSTR *)CONCAT71((int7)((ulonglong)in_stack_fffffffffffff798 >> 8),uVar2);
                  FUN_18001fa40(&local_7b0,(byte *)"videoId",local_830,uVar43,uVar2,0,iVar21);
                  if (local_7c8 != (LPCWSTR)&DAT_180089844) {
                    free(local_7c8);
                  }
                  local_7b8 = local_7a0;
                  if (uStack_7a4 == 0) {
                    local_7c0 = 0;
                    local_7c8 = (LPCWSTR)&DAT_180089844;
                    pWVar50 = local_7b0;
LAB_180020dc0:
                    bVar18 = true;
                    in_stack_fffffffffffff798 =
                         (LPCWSTR *)
                         CONCAT71((int7)((ulonglong)in_stack_fffffffffffff798 >> 8),uVar2);
                    FUN_18001fa40(&local_7e0,(byte *)"video_id",local_830,uVar43,uVar2,0,iVar21);
                    if (local_7c8 != (LPCWSTR)&DAT_180089844) {
                      free(local_7c8);
                    }
                    local_7b8 = (byte)uStack_7d0;
                    if (uStack_7d4 == 0) {
                      local_7c8 = (LPCWSTR)&DAT_180089844;
                      local_7c0 = 0;
                      pWVar49 = local_7e0;
                    }
                    else {
                      pWVar49 = (LPCWSTR)&DAT_180089844;
                      local_7c8 = local_7e0;
                      local_7c0 = CONCAT44(uStack_7d4,local_7d8);
                      if (local_7d8 != 0) {
                        bVar5 = true;
                        goto LAB_180020e4b;
                      }
                    }
                    bVar5 = false;
                  }
                  else {
                    pWVar50 = (LPCWSTR)&DAT_180089844;
                    local_7c8 = local_7b0;
                    local_7c0 = CONCAT44(uStack_7a4,local_7a8);
                    if (local_7a8 == 0) goto LAB_180020dc0;
                    bVar5 = true;
                    pWVar49 = local_7e0;
                  }
LAB_180020e4b:
                  if ((bVar18) && (bVar18 = false, pWVar49 != (LPCWSTR)&DAT_180089844)) {
                    free(pWVar49);
                  }
                  if (pWVar50 != (LPCWSTR)&DAT_180089844) {
                    free(pWVar50);
                  }
                  if (bVar5) goto LAB_180020cf3;
LAB_180020e92:
                  if (local_7c8 != (LPCWSTR)&DAT_180089844) {
                    free(local_7c8);
                  }
                  goto joined_r0x000180020ea0;
                }
                if (iVar21 != 0) {
                  local_800 = (byte *)((ulonglong)local_800 & 0xffffffff00000000);
                }
LAB_180020cf3:
                uVar30 = FUN_180023d60((longlong *)&local_2d8,&local_7c8);
                local_6e0 = (uint)uVar30;
                uVar37 = local_6e0;
                if (!bVar56) {
                  uVar37 = ~local_6e0;
                }
                if ((int)uVar37 < 0) goto LAB_180020e92;
                local_6f8 = &DAT_180089844;
                local_6d0 = (LPCWSTR)&DAT_180089844;
                local_758 = (LPCWSTR)&DAT_180089844;
                local_698 = (LPCWSTR)&DAT_180089844;
                local_710 = &DAT_180089844;
                local_780 = 0;
                local_688 = 0;
                bVar5 = false;
                local_833 = 0;
                local_828 = (byte)local_654;
                local_7f0 = (LPCWSTR)0x0;
                local_6f0 = 0;
                local_6e8 = 0;
                local_6c8 = 0;
                local_6c0 = 0;
                local_708 = 0;
                local_700 = 0;
                local_808 = 0;
                local_690 = 0;
                uStack_68c = 0;
                bVar45 = 0;
                local_748 = (byte *)&DAT_180089844;
                uVar30 = 0;
                uVar59 = (undefined7)((ulonglong)in_stack_fffffffffffff798 >> 8);
                FUN_18001fa40(&local_740,&DAT_180077f3c,local_830,uVar43,uVar2,0,(int)local_800);
                if ((uint)local_738 == 0) {
                  FUN_18000a860((int *)&local_648,"savable_title",(char *)local_830,uVar43,0);
                  ppWVar4 = &local_740;
                  if (local_648._4_4_ < 1) {
                    FUN_18000a860((int *)&local_5a8,"savable_description",(char *)local_830,uVar43,0
                                 );
                    local_648 = local_5a8;
                    ppWVar4 = &local_698;
                  }
                  pWVar50 = local_7e0;
                  if (0 < (int)(local_648 >> 0x20)) {
                    bVar19 = true;
                    FUN_18001fa40(&local_7e0,&DAT_180077f6c,local_830 + (local_648 & 0xffffffff),
                                  local_648 >> 0x20,uVar2,0,0);
                    if (*ppWVar4 != (LPCWSTR)&DAT_180089844) {
                      free(*ppWVar4);
                    }
                    *(byte *)(ppWVar4 + 2) = (byte)uStack_7d0;
                    *(uint *)((longlong)ppWVar4 + 0xc) = uStack_7d4;
                    bVar45 = (byte)local_688;
                    if (uStack_7d4 == 0) {
                      ppWVar4[1] = (LPCWSTR)0x0;
                      *ppWVar4 = (LPCWSTR)&DAT_180089844;
                      local_780 = (ulonglong)uStack_68c;
                      local_758 = local_698;
                      local_808 = local_690;
                      pWVar50 = local_7e0;
                    }
                    else {
                      *ppWVar4 = local_7e0;
                      *(uint *)(ppWVar4 + 1) = local_7d8;
                      local_780 = (ulonglong)uStack_68c;
                      local_758 = local_698;
                      local_808 = local_690;
                      pWVar50 = (LPCWSTR)&DAT_180089844;
                    }
                  }
                  if ((bVar19) && (bVar19 = false, pWVar50 != (LPCWSTR)&DAT_180089844)) {
                    free(pWVar50);
                  }
                }
                in_stack_fffffffffffff798 = (LPCWSTR *)CONCAT71(uVar59,uVar2);
                FUN_18001fa40(&local_680,(byte *)"permalink_url",local_830,uVar43,uVar2,0,
                              (int)local_800);
                if (local_678 != 0) {
                  in_stack_fffffffffffff798 =
                       (LPCWSTR *)CONCAT71((int7)((ulonglong)in_stack_fffffffffffff798 >> 8),0x10);
                  lVar34 = param_1[2];
                  lVar38 = (longlong)*(int *)(*(longlong *)(lVar34 + 0x18) + 8);
                  local_7f0 = (LPCWSTR)FUN_18004ba40(*(longlong *)(lVar34 + 0x20),
                                                     *(int *)(lVar38 + 0x44 + lVar34),
                                                     (longlong *)&local_680,
                                                     *(int *)(lVar38 + 0x70 + lVar34),0x10);
                  if (local_7f0 == (LPCWSTR)0x0) {
                    in_stack_fffffffffffff798 =
                         (LPCWSTR *)((ulonglong)in_stack_fffffffffffff798 & 0xffffffffffffff00);
                    puVar31 = (ulonglong *)
                              FUN_18000a860(local_570,"owner",(char *)local_830,uVar43,0);
                    uVar43 = *puVar31;
                    uVar30 = uVar43 >> 0x20;
                    iVar21 = (int)(uVar43 >> 0x20);
                    if (iVar21 < 1) {
LAB_180021202:
                      pbVar29 = (byte *)&DAT_180089844;
                    }
                    else {
                      uVar37 = iVar21 + 0x10;
                      pbVar29 = malloc((ulonglong)uVar37);
                      if (pbVar29 == (byte *)0x0) goto LAB_180021202;
                      pbVar29[uVar30] = 0;
                      memcpy(pbVar29,local_830 + (uVar43 & 0xffffffff),uVar30);
                      if (uVar37 != 0) {
                        bVar5 = false;
                        local_833 = uVar2;
                        local_748 = pbVar29;
                        goto LAB_180021241;
                      }
                    }
                    local_748 = (byte *)&DAT_180089844;
                    bVar5 = true;
                    uVar30 = 0;
                    local_833 = uVar2;
                    if (pbVar29 != (byte *)&DAT_180089844) {
                      free(pbVar29);
                      local_748 = (byte *)&DAT_180089844;
                    }
                  }
                }
LAB_180021241:
                pWVar50 = local_728;
                puVar53 = local_750;
                uVar37 = (uint)uVar30;
                if (((uint)local_738 == 0) || (bVar5)) {
                  if ((int)local_660 - 1U < 2) {
                    local_800 = pbVar40;
                  }
                  else {
                    in_stack_fffffffffffff798 =
                         (LPCWSTR *)((ulonglong)in_stack_fffffffffffff798 & 0xffffffffffffff00);
                    piVar27 = FUN_18000a860(local_568,"tahoe_sidepane_renderer",
                                            local_750 + ((ulonglong)local_728 & 0xffffffff),
                                            (ulonglong)local_728 >> 0x20,0);
                    *piVar27 = *piVar27 + (int)pWVar50;
                    pbVar40 = *(byte **)piVar27;
                    local_800 = pbVar40;
                    if (0 < (int)((ulonglong)pbVar40 >> 0x20)) {
                      in_stack_fffffffffffff798 =
                           (LPCWSTR *)((ulonglong)in_stack_fffffffffffff798 & 0xffffffffffffff00);
                      piVar27 = FUN_18000a860(local_560,"video",
                                              puVar53 + ((ulonglong)pbVar40 & 0xffffffff),
                                              (ulonglong)pbVar40 >> 0x20,0);
                      *piVar27 = *piVar27 + (int)pbVar40;
                      pbVar40 = *(byte **)piVar27;
                      local_800 = pbVar40;
                      if ((int)((ulonglong)pbVar40 >> 0x20) < 1) {
LAB_18002133b:
                        bVar6 = false;
                      }
                      else {
                        in_stack_fffffffffffff798 =
                             (LPCWSTR *)
                             CONCAT71((int7)((ulonglong)in_stack_fffffffffffff798 >> 8),uVar2);
                        FUN_18001fa40(&local_7b0,&DAT_180077bcc,
                                      puVar53 + ((ulonglong)pbVar40 & 0xffffffff),
                                      (ulonglong)pbVar40 >> 0x20,uVar2,0,0);
                        if (((uint)local_7c0 == local_7a8) &&
                           (iVar21 = strncmp((char *)local_7c8,(char *)local_7b0,
                                             local_7c0 & 0xffffffff), iVar21 == 0))
                        goto LAB_18002133b;
                        bVar6 = true;
                      }
                      puVar53 = local_750;
                      if (bVar6) goto LAB_180021368;
                    }
                  }
                  if (local_800._4_4_ < 1) goto LAB_180021368;
                  if (bVar5) {
                    in_stack_fffffffffffff798 =
                         (LPCWSTR *)((ulonglong)in_stack_fffffffffffff798 & 0xffffffffffffff00);
                    puVar31 = (ulonglong *)
                              FUN_18000a860(local_558,"video_owner",
                                            puVar53 + ((ulonglong)pbVar40 & 0xffffffff),
                                            (ulonglong)pbVar40 >> 0x20,0);
                    uVar43 = *puVar31;
                    uVar30 = uVar43 >> 0x20;
                    iVar21 = (int)(uVar43 >> 0x20);
                    if (iVar21 < 1) {
LAB_180021465:
                      local_800 = (byte *)&DAT_180089844;
                      uVar37 = 0;
                      uVar30 = 0;
                    }
                    else {
                      uVar37 = iVar21 + 0x10;
                      local_800 = malloc((ulonglong)uVar37);
                      if (local_800 == (byte *)0x0) goto LAB_180021465;
                      local_800[uVar30] = 0;
                      memcpy(local_800,
                             puVar53 + ((ulonglong)pbVar40 & 0xffffffff) + (uVar43 & 0xffffffff),
                             uVar30);
                    }
                    pbVar29 = local_800;
                    if (local_748 != (byte *)&DAT_180089844) {
                      free(local_748);
                    }
                    if (uVar37 == 0) {
                      local_748 = (byte *)&DAT_180089844;
LAB_1800214bf:
                      bVar57 = true;
                      pcVar47 = local_750 + ((ulonglong)pbVar40 & 0xffffffff);
                      in_stack_fffffffffffff798 =
                           (LPCWSTR *)((ulonglong)in_stack_fffffffffffff798 & 0xffffffffffffff00);
                      puVar31 = (ulonglong *)
                                FUN_18000a860(local_550,"owner",pcVar47,(ulonglong)pbVar40 >> 0x20,0
                                             );
                      uVar43 = *puVar31;
                      uVar30 = uVar43 >> 0x20;
                      iVar21 = (int)(uVar43 >> 0x20);
                      if (iVar21 < 1) {
LAB_18002153f:
                        uVar30 = 0;
                        local_6d8 = (byte *)&DAT_180089844;
                        uVar22 = 0;
                      }
                      else {
                        uVar22 = iVar21 + 0x10;
                        local_6d8 = malloc((ulonglong)uVar22);
                        if (local_6d8 == (byte *)0x0) goto LAB_18002153f;
                        local_6d8[uVar30] = 0;
                        memcpy(local_6d8,pcVar47 + (uVar43 & 0xffffffff),uVar30);
                      }
                      pbVar29 = local_6d8;
                      uVar37 = 0;
                      if (local_748 != (byte *)&DAT_180089844) {
                        free(local_748);
                      }
                      if (uVar22 == 0) {
                        local_748 = (byte *)&DAT_180089844;
                      }
                      else {
                        uVar37 = (uint)uVar30;
                        local_6d8 = (byte *)&DAT_180089844;
                        local_748 = pbVar29;
                      }
                    }
                    else {
                      uVar37 = (uint)uVar30;
                      local_800 = (byte *)&DAT_180089844;
                      local_748 = pbVar29;
                      if (uVar37 == 0) goto LAB_1800214bf;
                    }
                    pbVar29 = local_800;
                    if ((bVar57) && (bVar57 = false, local_6d8 != (byte *)&DAT_180089844)) {
                      free(local_6d8);
                    }
                    local_833 = uVar2;
                    if (pbVar29 != (byte *)&DAT_180089844) {
                      free(pbVar29);
                    }
                  }
                  puVar53 = local_750;
                  if ((uint)local_738 != 0) goto LAB_180021368;
                  in_stack_fffffffffffff798 =
                       (LPCWSTR *)((ulonglong)in_stack_fffffffffffff798 & 0xffffffffffffff00);
                  puVar31 = (ulonglong *)
                            FUN_18000a860(local_548,"title",
                                          local_750 + ((ulonglong)pbVar40 & 0xffffffff),
                                          (ulonglong)pbVar40 >> 0x20,0);
                  *(int *)puVar31 = (int)*puVar31 + (int)pbVar40;
                  uVar43 = *puVar31;
                  if ((int)(uVar43 >> 0x20) < 1) {
LAB_1800216a2:
                    if ((uint)local_738 != 0) goto LAB_180021368;
                  }
                  else {
                    in_stack_fffffffffffff798 =
                         (LPCWSTR *)
                         CONCAT71((int7)((ulonglong)in_stack_fffffffffffff798 >> 8),uVar2);
                    FUN_18001fa40(&local_7b0,&DAT_180077f6c,puVar53 + (uVar43 & 0xffffffff),
                                  uVar43 >> 0x20,uVar2,0,0);
                    if (local_740 != (LPCWSTR)&DAT_180089844) {
                      free(local_740);
                    }
                    local_730[0] = local_7a0;
                    if (uStack_7a4 != 0) {
                      local_740 = local_7b0;
                      local_738 = CONCAT44(uStack_7a4,local_7a8);
                      goto LAB_1800216a2;
                    }
                    local_740 = (LPCWSTR)&DAT_180089844;
                    local_738 = 0;
                    if (local_7b0 != (LPCWSTR)&DAT_180089844) {
                      free(local_7b0);
                      goto LAB_1800216a2;
                    }
                  }
                  in_stack_fffffffffffff798 =
                       (LPCWSTR *)((ulonglong)in_stack_fffffffffffff798 & 0xffffffffffffff00);
                  puVar31 = (ulonglong *)
                            FUN_18000a860(local_540,"message",
                                          puVar53 + ((ulonglong)pbVar40 & 0xffffffff),
                                          (ulonglong)pbVar40 >> 0x20,0);
                  *(int *)puVar31 = (int)*puVar31 + (int)pbVar40;
                  uVar43 = *puVar31;
                  if ((int)(uVar43 >> 0x20) < 1) goto LAB_180021368;
                  uVar22 = 0;
                  in_stack_fffffffffffff798 =
                       (LPCWSTR *)CONCAT71((int7)((ulonglong)in_stack_fffffffffffff798 >> 8),uVar2);
                  FUN_18001fa40(&local_7b0,&DAT_180077f6c,puVar53 + (uVar43 & 0xffffffff),
                                uVar43 >> 0x20,uVar2,0,2);
                  if (local_758 != (LPCWSTR)&DAT_180089844) {
                    free(local_758);
                  }
                  bVar45 = local_7a0;
                  if (uStack_7a4 == 0) {
                    pWVar50 = (LPCWSTR)&DAT_180089844;
                    local_758 = (LPCWSTR)&DAT_180089844;
                    uVar52 = 0;
                    if (local_7b0 != (LPCWSTR)&DAT_180089844) {
                      free(local_7b0);
                      uVar52 = 0;
                    }
                  }
                  else {
                    local_758 = local_7b0;
                    pWVar50 = local_7b0;
                    uVar52 = uStack_7a4;
                    uVar22 = local_7a8;
                  }
                }
                else {
LAB_180021368:
                  pWVar50 = local_758;
                  uVar52 = (uint)local_780;
                  uVar22 = local_808;
                }
                pWVar49 = pWVar50;
                if (((uint)local_738 != 0) || (uVar22 != 0)) {
                  if ((uint)local_738 == 0) {
                    if (local_740 != (LPCWSTR)&DAT_180089844) {
                      free(local_740);
                    }
                    if (uVar52 == 0) {
                      local_740 = (LPCWSTR)&DAT_180089844;
                      local_738 = 0;
                    }
                    else {
                      local_738 = CONCAT44(uVar52,uVar22);
                      local_758 = (LPCWSTR)&DAT_180089844;
                      pWVar49 = (LPCWSTR)&DAT_180089844;
                      local_740 = pWVar50;
                    }
                    local_828 = (byte)local_658;
                    local_730[0] = bVar45;
                  }
                  FUN_18000f1d0((longlong *)&local_740);
                  FUN_180006730((longlong *)&local_740,10,0x20);
                  FUN_1800071e0((longlong *)&local_740);
                }
                if (bVar56) {
                  if ((uint)local_738 != 0) {
                    uVar43 = (ulonglong)local_6e0;
                    uVar37 = local_2d0;
                    if ((local_2d0 <= local_6e0) && (uVar37 = local_6e0 + 1, 0x13 < local_6e0)) {
                      FUN_180024130((longlong *)&local_2d8,local_6e0 + 1);
                      uVar37 = local_2d0;
                    }
                    local_2d0 = uVar37;
                    iVar21 = *(int *)(local_2d8 + uVar43 * 0x20 + 0x18);
                    plVar36 = local_488;
                    if (local_488 != local_488 + (longlong)local_480 * 2) {
                      do {
                        if ((int)plVar36[1] == iVar21) {
                          lVar34 = *plVar36;
                          if (((uint)local_738 != 0) &&
                             ((*(byte *)(lVar34 + 0x51) < local_828 ||
                              (*(int *)(lVar34 + 0xd8) == 0)))) {
                            *(byte *)(lVar34 + 0x51) = local_828;
                            in_stack_fffffffffffff798 =
                                 (LPCWSTR *)
                                 ((ulonglong)in_stack_fffffffffffff798 & 0xffffffff00000000);
                            FUN_180007aa0((longlong *)(lVar34 + 0xd0),local_740,(uint)local_738,
                                          local_730[0],0);
                          }
                        }
                        plVar36 = plVar36 + 2;
                        lVar42 = local_718;
                        lVar51 = local_720;
                      } while (plVar36 != local_488 + (longlong)local_480 * 2);
                    }
                  }
                  if (local_680 != &DAT_180089844) {
                    free(local_680);
                  }
                  if (local_740 != (LPCWSTR)&DAT_180089844) {
                    free(local_740);
                  }
                  if (local_748 != (byte *)&DAT_180089844) {
                    free(local_748);
                  }
                  if (pWVar49 != (LPCWSTR)&DAT_180089844) goto LAB_1800218b9;
                  goto LAB_1800218bf;
                }
                if (uVar37 != 0) {
                  uVar59 = (undefined7)((ulonglong)in_stack_fffffffffffff798 >> 8);
                  FUN_18001fa40(&local_7b0,&DAT_180077bcc,local_748,(ulonglong)uVar37,local_833,0,0)
                  ;
                  in_stack_fffffffffffff798 = (LPCWSTR *)CONCAT71(uVar59,local_833);
                  FUN_18001fa40(&local_7e0,(byte *)"uri_token",local_748,(ulonglong)uVar37,local_833
                                ,0,0);
                  uVar43 = (ulonglong)local_7d8;
                  pWVar49 = local_820;
                  pWVar50 = local_7e0;
                  if (local_7d8 == 0) {
                    bVar7 = true;
                    puVar31 = (ulonglong *)FUN_18000c760(local_538,(longlong *)&local_680);
                    bVar45 = local_670;
                    local_810 = local_670;
                    local_80f = 0;
                    uVar43 = *puVar31;
                    pvVar54 = (void *)((uVar43 & 0xffffffff) + (longlong)local_680);
                    uVar37 = (uint)(uVar43 >> 0x20);
                    if ((int)uVar37 < 1) {
LAB_1800219f8:
                      local_818 = 0;
                      uStack_814 = 0;
                      pWVar49 = (LPCWSTR)&DAT_180089844;
                      local_820 = (LPCWSTR)&DAT_180089844;
                    }
                    else {
                      uStack_814 = uVar37 + 0x10;
                      pWVar49 = malloc((ulonglong)uStack_814);
                      if (pWVar49 == (LPCWSTR)0x0) goto LAB_1800219f8;
                      *(byte *)((uVar43 >> 0x20) + (longlong)pWVar49) = 0;
                      local_820 = pWVar49;
                      local_818 = uVar37;
                      memcpy(pWVar49,pvVar54,uVar43 >> 0x20);
                    }
                    puVar31 = (ulonglong *)FUN_180006f60(&local_820,local_530,0,'/');
                    uStack_7d0 = CONCAT31(uStack_7d0._1_3_,bVar45);
                    uVar30 = *puVar31;
                    uVar43 = uVar30 >> 0x20;
                    iVar21 = (int)(uVar30 >> 0x20);
                    if ((iVar21 < 1) ||
                       ((uVar37 = iVar21 + 1, uStack_7d4 < uVar37 &&
                        (uVar37 = FUN_180006060(&local_7e0,uVar37), uVar37 == 0)))) {
                      uVar43 = 0;
                      *(byte *)local_7e0 = 0;
                      pWVar50 = local_7e0;
                    }
                    else {
                      pWVar50 = local_7e0;
                      *(byte *)((longlong)local_7e0 + uVar43) = 0;
                      memcpy(local_7e0,(byte *)((uVar30 & 0xffffffff) + (longlong)pWVar49),uVar43);
                    }
                  }
                  if (bVar7) {
                    bVar7 = false;
                    if (pWVar49 != (LPCWSTR)&DAT_180089844) {
                      free(pWVar49);
                      bVar7 = false;
                    }
                  }
                  pWVar49 = local_7b0;
                  if (((local_7a8 != 0) && ((uint)uVar43 != 0)) &&
                     ((local_7a8 != (uint)uVar43 ||
                      (iVar21 = strncmp((char *)local_7b0,(char *)pWVar50,(ulonglong)local_7a8),
                      iVar21 != 0)))) {
                    uVar37 = local_678;
                    puVar32 = local_680;
                    uVar43 = (ulonglong)local_678;
                    local_700 = CONCAT11(local_700._1_1_,local_670);
                    if ((int)local_678 < 1) {
LAB_180021b2c:
                      local_708 = local_708 & 0xffffffff00000000;
                      *(undefined1 *)local_710 = 0;
                    }
                    else {
                      if ((local_708._4_4_ < local_678 + 1) &&
                         (uVar22 = FUN_180006060(&local_710,local_678 + 1), uVar22 == 0))
                      goto LAB_180021b2c;
                      local_708 = CONCAT44(local_708._4_4_,uVar37);
                      *(undefined1 *)((longlong)local_710 + uVar43) = 0;
                      memcpy(local_710,puVar32,uVar43);
                    }
                    iVar21 = FUN_1800068f0((longlong *)&local_710,(char *)pWVar50,(char *)pWVar49);
                    if (iVar21 == 0) {
                      local_708 = local_708 & 0xffffffff00000000;
                      *(undefined1 *)local_710 = 0;
                    }
                    else {
                      in_stack_fffffffffffff798 =
                           (LPCWSTR *)
                           CONCAT71((int7)((ulonglong)in_stack_fffffffffffff798 >> 8),0x10);
                      lVar34 = param_1[2];
                      lVar38 = (longlong)*(int *)(*(longlong *)(lVar34 + 0x18) + 8);
                      local_7f0 = (LPCWSTR)FUN_18004ba40(*(longlong *)(lVar34 + 0x20),
                                                         *(int *)(lVar38 + 0x44 + lVar34),
                                                         (longlong *)&local_710,
                                                         *(int *)(lVar38 + 0x70 + lVar34),0x10);
                    }
                  }
                  if (pWVar50 != (LPCWSTR)&DAT_180089844) {
                    free(pWVar50);
                  }
                  if (pWVar49 != (LPCWSTR)&DAT_180089844) {
                    free(pWVar49);
                  }
                }
                uVar30 = (ulonglong)local_7e8;
                local_508 = local_4f0;
                local_500 = 0;
                local_4f8 = 2;
                uVar59 = (undefined7)((ulonglong)in_stack_fffffffffffff798 >> 8);
                FUN_18000a860((int *)&local_6a0,"progressive_urls",(char *)local_830,uVar30,1);
                uVar43 = local_6a0;
                iVar21 = local_6a0._4_4_;
                if (0 < local_6a0._4_4_) {
                  iVar24 = (int)local_6a0;
                  puVar31 = (ulonglong *)
                            FUN_18000aa40(local_590,local_830 + (local_6a0 & 0xffffffff),
                                          local_6a0 >> 0x20,0,'\0');
                  *(int *)puVar31 = (int)*puVar31 + iVar24;
                  uVar30 = *puVar31;
                  if (0 < (int)(uVar30 >> 0x20)) {
                    while( true ) {
                      FUN_18001fa40(&local_820,(byte *)"progressive_url",
                                    local_830 + (uVar30 & 0xffffffff),uVar30 >> 0x20,uVar2,0,
                                    0x7fffffff);
                      uVar58 = CONCAT71(uVar59,uVar2);
                      FUN_18001fa40(&local_7b0,(byte *)"quality",local_830 + (uVar30 & 0xffffffff),
                                    uVar30 >> 0x20,uVar2,0,0x7fffffff);
                      pWVar50 = local_7b0;
                      if ((local_818 != 0) &&
                         (uVar25 = FUN_1800446d0(&local_820), (char)uVar25 != '\0')) {
                        local_628 = local_810;
                        local_627 = 0;
                        if (uStack_814 == 0) {
                          local_638 = (LPCWSTR)&DAT_180089844;
                          local_630 = 0;
                        }
                        else {
                          local_638 = local_820;
                          local_630 = CONCAT44(uStack_814,local_818);
                          local_818 = 0;
                          uStack_814 = 0;
                          local_820 = (LPCWSTR)&DAT_180089844;
                        }
                        _strupr((char *)pWVar50);
                        local_618 = 0;
                        uVar58 = uVar58 & 0xffffffff00000000;
                        local_620 = &DAT_180089844;
                        local_610 = 0xff;
                        FUN_180007aa0((longlong *)&local_620,pWVar50,local_7a8,local_7a0,0);
                        FUN_180023f00((longlong *)&local_508,&local_638);
                        if (local_620 != &DAT_180089844) {
                          free((void *)((longlong)local_620 + -4));
                        }
                        if (local_638 != (LPCWSTR)&DAT_180089844) {
                          free(local_638);
                        }
                      }
                      if (pWVar50 != (LPCWSTR)&DAT_180089844) {
                        free(pWVar50);
                      }
                      if (local_820 != (LPCWSTR)&DAT_180089844) {
                        free(local_820);
                      }
                      uVar59 = (undefined7)(uVar58 >> 8);
                      iVar24 = (int)(uVar30 >> 0x20);
                      uVar37 = (int)uVar30 + iVar24;
                      uStack_5dc = (((int)uVar43 - iVar24) - (int)uVar30) + iVar21;
                      uVar43 = CONCAT44(uStack_5dc,uVar37);
                      local_6a0 = uVar43;
                      local_5e0 = uVar37;
                      puVar31 = (ulonglong *)
                                FUN_18000aa40(local_590,local_830 + uVar37,(ulonglong)uStack_5dc,0,
                                              '\0');
                      *(uint *)puVar31 = (int)*puVar31 + uVar37;
                      uVar30 = *puVar31;
                      lVar42 = local_718;
                      lVar51 = local_720;
                      if ((int)(uVar30 >> 0x20) < 1) break;
                      iVar21 = local_6a0._4_4_;
                    }
                  }
                  goto LAB_18002220e;
                }
                ppuVar55 = &PTR_s_playable_url_quality_hd_1800880b8;
                uVar37 = 0;
                goto LAB_180021e62;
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
    if (local_820 != (LPCWSTR)&DAT_180089844) {
      free(local_820);
    }
    uVar37 = uVar37 + 1;
    ppuVar55 = ppuVar55 + 5;
    lVar42 = local_718;
    lVar51 = local_720;
    if (1 < uVar37) break;
LAB_180021e62:
    FUN_18001fa40(&local_820,ppuVar55[-1],local_830,uVar30,uVar2,0,0x7fffffff);
    pWVar50 = local_7e0;
    pWVar49 = local_638;
    if (local_818 == 0) {
      bVar10 = true;
      FUN_18001fa40(&local_638,*ppuVar55,local_830,uVar30,uVar2,0,0x7fffffff);
      if (local_820 != (LPCWSTR)&DAT_180089844) {
        free(local_820);
      }
      local_810 = local_628;
      uStack_814 = local_630._4_4_;
      if (local_630._4_4_ == 0) {
        local_820 = (LPCWSTR)&DAT_180089844;
        local_818 = 0;
        uStack_814 = 0;
        pWVar49 = local_638;
      }
      else {
        pWVar49 = (LPCWSTR)&DAT_180089844;
        local_820 = local_638;
        local_818 = (uint)local_630;
        pWVar50 = local_7e0;
        if ((uint)local_630 != 0) goto LAB_180022055;
      }
      bVar10 = true;
      bVar9 = true;
      FUN_18001fa40(&local_7e0,ppuVar55[1],local_830,uVar30,uVar2,0,0x7fffffff);
      if (local_820 != (LPCWSTR)&DAT_180089844) {
        free(local_820);
      }
      local_810 = (byte)uStack_7d0;
      uStack_814 = uStack_7d4;
      if (uStack_7d4 == 0) {
        local_818 = 0;
        uStack_814 = 0;
        local_820 = (LPCWSTR)&DAT_180089844;
        pWVar50 = local_7e0;
      }
      else {
        pWVar50 = (LPCWSTR)&DAT_180089844;
        local_820 = local_7e0;
        local_818 = local_7d8;
        if (local_7d8 != 0) goto LAB_180022055;
      }
      bVar10 = true;
      bVar9 = true;
      bVar8 = true;
      FUN_18001fa40(&local_7b0,ppuVar55[2],local_830,uVar30,uVar2,0,0x7fffffff);
      if (local_820 != (LPCWSTR)&DAT_180089844) {
        free(local_820);
      }
      local_810 = local_7a0;
      uStack_814 = uStack_7a4;
      if (uStack_7a4 == 0) {
        local_820 = (LPCWSTR)&DAT_180089844;
        local_818 = 0;
        uStack_814 = 0;
      }
      else {
        local_820 = local_7b0;
        local_818 = local_7a8;
        local_7b0 = (LPCWSTR)&DAT_180089844;
      }
    }
LAB_180022055:
    if ((bVar8) && (bVar8 = false, local_7b0 != (LPCWSTR)&DAT_180089844)) {
      free(local_7b0);
    }
    if ((bVar9) && (bVar9 = false, pWVar50 != (LPCWSTR)&DAT_180089844)) {
      free(pWVar50);
    }
    if ((bVar10) && (bVar10 = false, pWVar49 != (LPCWSTR)&DAT_180089844)) {
      free(pWVar49);
    }
    if ((local_818 != 0) && (uVar25 = FUN_1800446d0(&local_820), (char)uVar25 != '\0')) {
      local_7a0 = local_810;
      uStack_79f = 0;
      uStack_7a4 = uStack_814;
      if (uStack_814 == 0) {
        local_7b0 = (LPCWSTR)&DAT_180089844;
        local_7a8 = 0;
        uStack_7a4 = 0;
      }
      else {
        local_7b0 = local_820;
        local_7a8 = local_818;
        local_818 = 0;
        uStack_814 = 0;
        local_820 = (LPCWSTR)&DAT_180089844;
      }
      puVar53 = ppuVar55[3];
      if (puVar53 == (undefined *)0x0) {
        local_788 = 0xff;
LAB_18002218a:
        local_798 = &DAT_180089844;
        local_790 = 0;
      }
      else {
        uVar43 = 0xffffffffffffffff;
        do {
          uVar43 = uVar43 + 1;
        } while (*(short *)(puVar53 + uVar43 * 2) != 0);
        local_788 = 0xff;
        iVar21 = (int)uVar43;
        if (iVar21 < 1) goto LAB_18002218a;
        local_790._4_4_ = iVar21 * 2 + 0x20;
        pvVar54 = malloc((ulonglong)(iVar21 * 2 + 0x24));
        local_798 = (undefined8 *)((longlong)pvVar54 + 4);
        if (pvVar54 == (void *)0x0) {
          local_798 = (undefined8 *)0x0;
        }
        if (local_798 == (undefined8 *)0x0) goto LAB_18002218a;
        local_790 = CONCAT44(local_790._4_4_,iVar21);
        *(undefined2 *)((longlong)local_798 + (uVar43 & 0xffffffff) * 2) = 0;
        memcpy(local_798,puVar53,(ulonglong)(uint)(iVar21 * 2));
      }
      FUN_180023f00((longlong *)&local_508,&local_7b0);
      if (local_798 != &DAT_180089844) {
        free((void *)((longlong)local_798 + -4));
      }
      if (local_7b0 != (LPCWSTR)&DAT_180089844) {
        free(local_7b0);
      }
    }
  }
LAB_18002220e:
  pWVar50 = local_7f0;
  if (local_7f0 == (LPCWSTR)0x0) {
    puVar32 = (undefined8 *)(**(code **)(*param_1 + 0x30))(param_1,&local_7b0,&local_7c8);
    if (local_6f8 != &DAT_180089844) {
      free(local_6f8);
    }
    local_6e8 = CONCAT11(local_6e8._1_1_,*(undefined1 *)(puVar32 + 2));
    if (*(int *)((longlong)puVar32 + 0xc) == 0) {
      local_6f8 = &DAT_180089844;
      local_6f0 = 0;
    }
    else {
      local_6f8 = (undefined8 *)*puVar32;
      local_6f0 = CONCAT44(*(int *)((longlong)puVar32 + 0xc),*(undefined4 *)(puVar32 + 1));
      *puVar32 = &DAT_180089844;
      puVar32[1] = 0;
    }
    if (local_7b0 != (LPCWSTR)&DAT_180089844) {
      free(local_7b0);
    }
    lVar34 = param_1[2];
    lVar38 = (longlong)*(int *)(*(longlong *)(lVar34 + 0x18) + 8);
    pWVar50 = (LPCWSTR)FUN_18004ba40(*(longlong *)(lVar34 + 0x20),*(int *)(lVar38 + 0x44 + lVar34),
                                     (longlong *)&local_6f8,*(int *)(lVar38 + 0x70 + lVar34),0x10);
    local_7f0 = pWVar50;
    if (pWVar50 != (LPCWSTR)0x0) goto LAB_180022488;
    ppuVar41 = local_508;
    if (local_508 < local_508 + (longlong)local_500 * 6) {
      do {
        local_7f0 = (LPCWSTR)0x0;
        lVar34 = param_1[2];
        lVar38 = (longlong)*(int *)(*(longlong *)(lVar34 + 0x18) + 8);
        pWVar50 = (LPCWSTR)FUN_18004ba40(*(longlong *)(lVar34 + 0x20),
                                         *(int *)(lVar38 + 0x44 + lVar34),(longlong *)ppuVar41,
                                         *(int *)(lVar38 + 0x70 + lVar34),0x10);
        local_7f0 = pWVar50;
        if (pWVar50 != (LPCWSTR)0x0) goto LAB_180022488;
        ppuVar41 = ppuVar41 + 6;
      } while (ppuVar41 < local_508 + (longlong)local_500 * 6);
    }
    uVar37 = local_7e4;
    uVar43 = (ulonglong)local_7e4;
    if (local_7e4 != 0) {
      local_818 = 0;
      uStack_814 = 0;
      local_810 = local_832;
      local_820 = (LPCWSTR)&DAT_180089844;
      local_80f = 0;
      if ((local_7e4 + 0x1a == 0) ||
         (uVar26 = FUN_180006060(&local_820,local_7e4 + 0x1a), pWVar50 = local_820,
         bVar45 = local_810, uVar52 = local_818, uVar22 = uStack_814, uVar26 != 0)) {
        uVar22 = uStack_814;
        pWVar50 = local_820;
        pbVar40 = (byte *)((longlong)local_820 + 0x19);
        *pbVar40 = 0;
        *(undefined8 *)local_820 = 0x2f2f3a73726d6469;
        *(undefined8 *)(local_820 + 4) = 0x6b6f6f6265636166;
        local_820[8] = L'振';
        local_820[9] = L'浯';
        local_820[10] = L'敭';
        local_820[0xb] = L'瑮';
        *(byte *)(local_820 + 0xc) = 0x2f;
        pbVar40[uVar43] = 0;
        memcpy(pbVar40,local_778,uVar43);
        bVar45 = local_832;
        uVar52 = uVar37 + 0x19;
      }
      if (local_6d0 != (LPCWSTR)&DAT_180089844) {
        free(local_6d0);
      }
      local_6c0 = CONCAT11(local_6c0._1_1_,bVar45);
      if (uVar22 == 0) {
        local_6d0 = (LPCWSTR)&DAT_180089844;
        local_6c8 = 0;
        if (pWVar50 != (LPCWSTR)&DAT_180089844) {
          free(pWVar50);
        }
      }
      else {
        local_6c8 = CONCAT44(uVar22,uVar52);
        local_6d0 = pWVar50;
      }
      lVar34 = param_1[2];
      lVar38 = (longlong)*(int *)(*(longlong *)(lVar34 + 0x18) + 8);
      pWVar50 = (LPCWSTR)FUN_18004ba40(*(longlong *)(lVar34 + 0x20),*(int *)(lVar38 + 0x44 + lVar34)
                                       ,(longlong *)&local_6d0,*(int *)(lVar38 + 0x70 + lVar34),0x10
                                      );
      local_7f0 = pWVar50;
      if (pWVar50 != (LPCWSTR)0x0) goto LAB_180022488;
    }
    uVar43 = (ulonglong)local_7e8;
    FUN_18001fa40(&local_5d0,(byte *)"first_frame_thumbnail",local_830,uVar43,uVar2,0,0);
    if (local_770 != (LPCWSTR)&DAT_180089844) {
      free(local_770);
    }
    local_760 = CONCAT11(local_760._1_1_,(undefined1)uStack_5c0);
    if (local_5c4 != 0) {
      local_770 = local_5d0;
      local_768 = CONCAT44(local_5c4,local_5c8);
      local_5d0 = (LPCWSTR)&DAT_180089844;
      iVar21 = local_5c8;
LAB_1800225b8:
      if (iVar21 == 0) goto LAB_1800225c0;
LAB_180022677:
      FUN_18000d4f0((longlong *)&local_770,(byte *)0x0);
      puVar31 = (ulonglong *)FUN_18000ef10(local_528,(int *)&local_770,'\0');
      bVar45 = (byte)local_760;
      uVar43 = *puVar31;
      pbVar40 = (byte *)((uVar43 & 0xffffffff) + (longlong)local_770);
      uVar30 = uVar43 >> 0x20;
      iVar21 = (int)(uVar43 >> 0x20);
      if ((iVar21 < 1) ||
         (puVar32 = malloc((ulonglong)(iVar21 + 0x10)), puVar32 == (undefined8 *)0x0)) {
        uVar30 = 0;
        puVar32 = &DAT_180089844;
        uVar37 = 0x19;
LAB_180022729:
        local_80f = 0;
        local_810 = bVar45;
        uStack_814 = 0;
        local_818 = 0;
        local_820 = (LPCWSTR)&DAT_180089844;
        uVar52 = FUN_180006060(&local_820,uVar37);
        pWVar50 = local_820;
        uVar22 = local_818;
        bVar20 = local_810;
        uVar37 = uStack_814;
        if (uVar52 != 0) goto LAB_180022741;
      }
      else {
        *(undefined1 *)(uVar30 + (longlong)puVar32) = 0;
        memcpy(puVar32,pbVar40,uVar30);
        local_810 = bVar45;
        local_820 = (LPCWSTR)&DAT_180089844;
        uVar37 = iVar21 + 0x19;
        local_818 = 0;
        uStack_814 = 0;
        local_80f = 0;
        if (uVar37 != 0) goto LAB_180022729;
LAB_180022741:
        uVar37 = uStack_814;
        pWVar50 = local_820;
        *(byte *)(local_820 + 0xc) = 0;
        *(undefined8 *)local_820 = 0x2f2f3a73726d6469;
        *(undefined8 *)(local_820 + 4) = 0x6b6f6f6265636166;
        local_820[8] = L'瀯';
        local_820[9] = L'獯';
        local_820[10] = L'整';
        local_820[0xb] = L'⽲';
        *(byte *)((longlong)(local_820 + 0xc) + uVar30) = 0;
        memcpy(local_820 + 0xc,puVar32,uVar30);
        uVar22 = (int)uVar30 + 0x18;
        bVar20 = bVar45;
      }
      if (local_770 != (LPCWSTR)&DAT_180089844) {
        free(local_770);
      }
      local_760 = CONCAT11(local_760._1_1_,bVar20);
      if (uVar37 == 0) {
        local_770 = (LPCWSTR)&DAT_180089844;
        local_768 = 0;
        if (pWVar50 != (LPCWSTR)&DAT_180089844) {
          free(pWVar50);
        }
      }
      else {
        local_768 = CONCAT44(uVar37,uVar22);
        local_770 = pWVar50;
      }
      if (puVar32 != &DAT_180089844) {
        free(puVar32);
      }
      lVar34 = param_1[2];
      lVar38 = (longlong)*(int *)(*(longlong *)(lVar34 + 0x18) + 8);
      pWVar50 = (LPCWSTR)FUN_18004ba40(*(longlong *)(lVar34 + 0x20),*(int *)(lVar38 + 0x44 + lVar34)
                                       ,(longlong *)&local_770,*(int *)(lVar38 + 0x70 + lVar34),0x10
                                      );
      goto LAB_180022488;
    }
    local_770 = (LPCWSTR)&DAT_180089844;
    local_768 = 0;
    if (local_5d0 != (LPCWSTR)&DAT_180089844) {
      free(local_5d0);
      iVar21 = (int)local_768;
      goto LAB_1800225b8;
    }
LAB_1800225c0:
    FUN_18000a860((int *)&local_5d8,"preferred_thumbnail",(char *)local_830,uVar43,0);
    if ((int)uStack_5d4 < 1) {
LAB_18002266d:
      pWVar50 = local_7f0;
      if ((int)local_768 != 0) goto LAB_180022677;
    }
    else {
      FUN_18001fa40(&local_7b0,&DAT_180078054,local_830 + local_5d8,(ulonglong)uStack_5d4,uVar2,0,
                    0x7fffffff);
      if (local_770 != (LPCWSTR)&DAT_180089844) {
        free(local_770);
      }
      local_760 = CONCAT11(local_760._1_1_,local_7a0);
      if (uStack_7a4 != 0) {
        local_770 = local_7b0;
        local_768 = CONCAT44(uStack_7a4,local_7a8);
        goto LAB_18002266d;
      }
      local_770 = (LPCWSTR)&DAT_180089844;
      local_768 = 0;
      pWVar50 = local_7f0;
      if (local_7b0 != (LPCWSTR)&DAT_180089844) {
        free(local_7b0);
        goto LAB_18002266d;
      }
    }
  }
  else {
LAB_180022488:
    uVar43 = (ulonglong)local_7e8;
  }
  local_7e4 = 0;
  uVar37 = 0;
  local_832 = local_7f8;
  if (pWVar50 == (LPCWSTR)0x0) {
    lVar34 = *(longlong *)(param_1[2] + 0x20);
    piVar27 = (int *)(lVar34 + 0x20);
    *piVar27 = *piVar27 + 1;
    local_808 = *(uint *)(lVar34 + 0x20);
  }
  else {
    local_808 = *(uint *)(pWVar50 + 0x1a);
    uVar37 = *(uint *)(pWVar50 + 0x1c);
    local_832 = uVar37 == 0;
    lVar34 = *(longlong *)(*(longlong *)(pWVar50 + 0x14) + 0x20);
    local_7e4 = uVar37;
    if (*(longlong *)(pWVar50 + 0x10) != 0) {
      plVar36 = *(longlong **)(pWVar50 + 0xc);
      lVar38 = *(longlong *)(pWVar50 + 8);
      *plVar36 = lVar38;
      *(longlong **)(lVar38 + 8) = plVar36;
      pWVar50[0x10] = L'\0';
      pWVar50[0x11] = L'\0';
      pWVar50[0x12] = L'\0';
      pWVar50[0x13] = L'\0';
      piVar27 = (int *)(lVar34 + 0x38);
      *piVar27 = *piVar27 + -1;
      pbVar40 = (byte *)((longlong)*(int *)(*(longlong *)(pWVar50 + 4) + 4) + 8 + (longlong)pWVar50)
      ;
      *(int *)pbVar40 = *(int *)pbVar40 + -1;
      if (*(int *)pbVar40 == 0) {
        (*(code *)**(undefined8 **)pWVar50)(pWVar50,1);
      }
    }
  }
  bVar56 = false;
  local_834 = false;
  bVar5 = false;
  in_stack_fffffffffffff798 = (LPCWSTR *)CONCAT71(uVar59,uVar2);
  FUN_18001fa40(&local_6b8,(byte *)"manifest_xml",local_830,uVar43,uVar2,0,0x7fffffff);
  uVar30 = (ulonglong)local_6b0;
  local_780 = uVar30;
  if (local_6b0 == 0) {
    bVar12 = true;
    in_stack_fffffffffffff798 =
         (LPCWSTR *)CONCAT71((int7)((ulonglong)in_stack_fffffffffffff798 >> 8),uVar2);
    FUN_18001fa40(&local_7e0,(byte *)"playlist",local_830,uVar43,uVar2,0,0x7fffffff);
    if (local_6b8 != (LPCWSTR)&DAT_180089844) {
      free(local_6b8);
    }
    local_6a8 = (byte)uStack_7d0;
    local_6ac = uStack_7d4;
    if (uStack_7d4 == 0) {
      pWVar50 = local_7e0;
      pWVar49 = (LPCWSTR)&DAT_180089844;
    }
    else {
      uVar30 = CONCAT44(uStack_7d4,local_7d8);
      pWVar50 = (LPCWSTR)&DAT_180089844;
      local_7f0 = local_7e0;
      local_6b8 = local_7e0;
      local_6b0 = local_7d8;
      pWVar49 = local_7e0;
      local_780 = uVar30;
      if ((local_7d8 != 0) &&
         (iVar21 = FUN_180006e00((longlong *)&local_6b8,(byte *)":dash:schema:mpd:",0,300,
                                 in_stack_fffffffffffff798,'\0'), pWVar49 = local_7f0, -1 < iVar21))
      goto LAB_180022a43;
    }
    bVar12 = true;
    bVar11 = true;
    in_stack_fffffffffffff798 =
         (LPCWSTR *)CONCAT71((int7)((ulonglong)in_stack_fffffffffffff798 >> 8),uVar2);
    FUN_18001fa40(&local_820,(byte *)"dash_manifest",local_830,(ulonglong)local_7e8,uVar2,0,
                  0x7fffffff);
    if (pWVar49 != (LPCWSTR)&DAT_180089844) {
      free(pWVar49);
    }
    local_6a8 = local_810;
    local_6ac = uStack_814;
    if (uStack_814 == 0) {
      local_7f0 = (LPCWSTR)&DAT_180089844;
      uVar22 = 0;
      local_6b8 = (LPCWSTR)&DAT_180089844;
      local_780 = 0;
      local_6ac = 0;
      local_6b0 = 0;
      pWVar49 = local_820;
    }
    else {
      local_780 = (ulonglong)local_818;
      local_7f0 = local_820;
      local_6b8 = local_820;
      local_6b0 = local_818;
      pWVar49 = (LPCWSTR)&DAT_180089844;
      uVar22 = local_818;
    }
  }
  else {
    local_7f0 = local_6b8;
    pWVar50 = local_7e0;
LAB_180022a43:
    uVar22 = (uint)uVar30;
    pWVar49 = local_820;
  }
  if (bVar11) {
    bVar11 = false;
    if (pWVar49 != (LPCWSTR)&DAT_180089844) {
      free(pWVar49);
      bVar11 = false;
    }
  }
  if (bVar12) {
    bVar12 = false;
    if (pWVar50 != (LPCWSTR)&DAT_180089844) {
      free(pWVar50);
      bVar12 = false;
    }
  }
  if ((0x6260204 < local_668) && (uVar22 != 0)) {
    in_stack_fffffffffffff798 = &local_740;
    local_834 = FUN_180046e20(param_1,(longlong *)&local_488,
                              (undefined8 *)
                              (param_1[2] + 0x80 +
                              (longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 8)),
                              (char *)local_7f0,in_stack_fffffffffffff798,local_828,local_808,uVar37
                              ,local_832,'\x01');
  }
  uVar22 = local_7e4;
  uVar37 = local_808;
  ppuVar41 = local_508;
  if (local_508 < local_508 + (longlong)local_500 * 6) {
    do {
      puVar31 = FUN_18000c840(&local_7b0,(int *)ppuVar41);
      piVar27 = FUN_18000c2d0(local_520,(longlong *)puVar31,0);
      local_80f = 1;
      local_728 = *(LPCWSTR *)piVar27;
      local_660 = *puVar31;
      local_810 = (byte)puVar31[2];
      uVar43 = (ulonglong)local_728 >> 0x20;
      uVar52 = (uint)((ulonglong)local_728 >> 0x20);
      if ((int)uVar52 < 1) {
LAB_180022bc2:
        uVar43 = 0;
        pWVar50 = (LPCWSTR)&DAT_180089844;
        local_820 = (LPCWSTR)&DAT_180089844;
        uVar26 = 0;
        local_818 = 0;
        uStack_814 = 0;
      }
      else {
        uVar26 = uVar52 + 0x10;
        uStack_814 = uVar26;
        pWVar50 = malloc((ulonglong)uVar26);
        if (pWVar50 == (LPCWSTR)0x0) goto LAB_180022bc2;
        *(byte *)((longlong)pWVar50 + uVar43) = 0;
        local_820 = pWVar50;
        local_818 = uVar52;
        memcpy(pWVar50,(void *)(((ulonglong)local_728 & 0xffffffff) + local_660),uVar43);
      }
      uVar52 = (uint)uVar43;
      if (local_7b0 != (LPCWSTR)&DAT_180089844) {
        free(local_7b0);
      }
      if (uVar52 == 0) {
        sVar33 = strlen("MP4");
        local_810 = (byte)uVar43;
        uVar52 = (uint)sVar33;
        if (((int)uVar52 < 1) ||
           ((uVar26 < uVar52 + 1 &&
            (uVar26 = FUN_180006060(&local_820,uVar52 + 1), pWVar50 = local_820, uVar26 == 0)))) {
          uVar52 = 0;
          local_818 = 0;
          *(byte *)pWVar50 = 0;
        }
        else {
          *(byte *)((longlong)pWVar50 + (sVar33 & 0xffffffff)) = 0;
          local_818 = uVar52;
          memcpy(pWVar50,&DAT_18007687c,sVar33 & 0xffffffff);
        }
      }
      uVar43 = FUN_18000f460((ulonglong *)&local_820,local_5b8);
      if ((char)uVar43 == '\0') {
LAB_180022c6f:
        bVar56 = bVar5;
        if (pWVar50 != (LPCWSTR)&DAT_180089844) {
          free(pWVar50);
        }
      }
      else {
        in_stack_fffffffffffff798 =
             (LPCWSTR *)((ulonglong)in_stack_fffffffffffff798 & 0xffffffffffff0000);
        puVar32 = FUN_18004b480(*(longlong *)(param_1[2] + 0x20),param_1[2],ppuVar41,uVar37,0,'\x01'
                                ,(longlong *)0x0);
        uVar43 = local_7c0;
        if (puVar32 == (undefined8 *)0x0) goto LAB_180022c6f;
        iVar21 = (uint)local_7c0;
        puVar1 = puVar32 + 0x11;
        local_728 = local_7c8;
        *(byte *)(puVar32 + 0x13) = local_7b8;
        if (((int)(uint)local_7c0 < 1) ||
           ((*(uint *)((longlong)puVar32 + 0x94) < (uint)local_7c0 + 1 &&
            (uVar26 = FUN_180006060(puVar1,(uint)local_7c0 + 1), uVar26 == 0)))) {
          *(undefined4 *)(puVar32 + 0x12) = 0;
          *(undefined1 *)*puVar1 = 0;
        }
        else {
          pvVar54 = (void *)*puVar1;
          *(int *)(puVar32 + 0x12) = iVar21;
          *(undefined1 *)((uVar43 & 0xffffffff) + (longlong)pvVar54) = 0;
          memcpy(pvVar54,local_728,uVar43 & 0xffffffff);
        }
        puVar1 = puVar32 + 0x14;
        *(byte *)(puVar32 + 0x16) = local_810;
        *(uint *)(puVar32 + 7) = uVar22;
        *(undefined4 *)((longlong)puVar32 + 0x4c) = 1;
        if (((int)uVar52 < 1) ||
           ((*(uint *)((longlong)puVar32 + 0xac) < uVar52 + 1 &&
            (uVar26 = FUN_180006060(puVar1,uVar52 + 1), uVar26 == 0)))) {
          *(undefined4 *)(puVar32 + 0x15) = 0;
          *(undefined1 *)*puVar1 = 0;
        }
        else {
          pvVar54 = (void *)*puVar1;
          *(uint *)(puVar32 + 0x15) = uVar52;
          *(undefined1 *)((ulonglong)uVar52 + (longlong)pvVar54) = 0;
          memcpy(pvVar54,pWVar50,(ulonglong)uVar52);
        }
        if (((uint)local_738 != 0) &&
           ((*(byte *)((longlong)puVar32 + 0x51) < local_828 || (*(int *)(puVar32 + 0x1b) == 0)))) {
          *(byte *)((longlong)puVar32 + 0x51) = local_828;
          FUN_180007aa0(puVar32 + 0x1a,local_740,(uint)local_738,local_730[0],0);
        }
        uVar35 = FUN_180008730(0x51ce);
        in_stack_fffffffffffff798 = (LPCWSTR *)ppuVar41[3];
        FUN_180024100(puVar32 + 0x17,L"%s %s",0xf,uVar35);
        local_594 = local_832;
        local_598 = uVar37;
        local_5a0 = puVar32;
        FUN_180023e90((longlong *)&local_488,&local_5a0);
        bVar56 = true;
        if (pWVar50 != (LPCWSTR)&DAT_180089844) {
          free(pWVar50);
        }
      }
      ppuVar41 = ppuVar41 + 6;
      lVar42 = local_718;
      lVar51 = local_720;
      bVar5 = bVar56;
    } while (ppuVar41 < local_508 + (longlong)local_500 * 6);
  }
  if (local_834 == false) {
    if ((int)local_780 != 0) {
      FUN_180023390((longlong)param_1,(longlong *)&local_6b8);
    }
    if (!bVar56) goto LAB_1800231fa;
  }
  lVar34 = param_1[2];
  in_stack_fffffffffffff798 =
       (LPCWSTR *)CONCAT71((int7)((ulonglong)in_stack_fffffffffffff798 >> 8),0x40);
  lVar38 = (longlong)*(int *)(*(longlong *)(lVar34 + 0x18) + 8);
  lVar34 = FUN_18004ba40(*(longlong *)(lVar34 + 0x20),*(int *)(lVar38 + 0x44 + lVar34),
                         (longlong *)&local_6f8,*(int *)(lVar38 + 0x70 + lVar34),0x40);
  if (lVar34 == 0) {
    bVar13 = true;
    lVar38 = 0;
    local_720 = 0;
  }
  else {
    lVar38 = *(longlong *)(lVar34 + 0x28);
    bVar14 = true;
    lVar42 = lVar38;
    local_720 = lVar51;
    local_718 = lVar38;
    if (lVar38 != 0) {
      piVar27 = (int *)((longlong)*(int *)(*(longlong *)(lVar38 + 0x18) + 4) + 0x18 + lVar38);
      *piVar27 = *piVar27 + 1;
      piVar27 = (int *)((longlong)*(int *)(*(longlong *)(lVar38 + 0x18) + 4) + 0x18 + lVar38);
      *piVar27 = *piVar27 + 1;
    }
  }
  lVar51 = local_720;
  if (bVar13) {
    bVar13 = false;
    if (local_720 != 0) {
      piVar27 = (int *)((longlong)*(int *)(*(longlong *)(local_720 + 0x18) + 4) + 0x18 + local_720);
      *piVar27 = *piVar27 + -1;
      bVar13 = false;
      if (*piVar27 == 0) {
        puVar32 = (undefined8 *)
                  ((longlong)*(int *)(*(longlong *)(local_720 + 0x18) + 8) + 0x18 + local_720);
        (**(code **)*puVar32)(puVar32,1);
      }
    }
  }
  if (bVar14) {
    bVar56 = false;
    bVar14 = false;
    if (lVar42 != 0) {
      piVar27 = (int *)((longlong)*(int *)(*(longlong *)(lVar42 + 0x18) + 4) + lVar42 + 0x18);
      *piVar27 = *piVar27 + -1;
      bVar14 = bVar56;
      if (*piVar27 == 0) {
        lVar39 = lVar42;
        if (lVar42 + 0x18 == 0) {
          lVar39 = 0;
        }
        if (lVar39 != 0) {
          puVar32 = (undefined8 *)
                    ((longlong)*(int *)(*(longlong *)(lVar39 + 0x18) + 8) + 0x18 + lVar39);
          (**(code **)*puVar32)(puVar32,1);
        }
      }
    }
  }
  uVar37 = local_808;
  if (lVar34 == 0) {
    iVar21 = 0;
  }
  else {
    iVar21 = *(int *)(lVar34 + 0x34);
  }
  if (local_678 != 0) {
    in_stack_fffffffffffff798 =
         (LPCWSTR *)CONCAT62((int6)((ulonglong)in_stack_fffffffffffff798 >> 0x10),0x400);
    FUN_18004b480(*(longlong *)(param_1[2] + 0x20),param_1[2],&local_680,local_808,0x400,' ',
                  (longlong *)0x0);
  }
  if ((int)local_708 != 0) {
    in_stack_fffffffffffff798 =
         (LPCWSTR *)CONCAT62((int6)((ulonglong)in_stack_fffffffffffff798 >> 0x10),0x400);
    FUN_18004b480(*(longlong *)(param_1[2] + 0x20),param_1[2],&local_710,uVar37,0x400,' ',
                  (longlong *)0x0);
  }
  if ((int)local_6f0 != 0) {
    in_stack_fffffffffffff798 =
         (LPCWSTR *)CONCAT62((int6)((ulonglong)in_stack_fffffffffffff798 >> 0x10),0x400);
    FUN_18004b480(*(longlong *)(param_1[2] + 0x20),param_1[2],&local_6f8,uVar37,0x400,'@',
                  (longlong *)0x0);
  }
  if ((int)local_6c8 != 0) {
    in_stack_fffffffffffff798 =
         (LPCWSTR *)CONCAT62((int6)((ulonglong)in_stack_fffffffffffff798 >> 0x10),0x400);
    FUN_18004b480(*(longlong *)(param_1[2] + 0x20),param_1[2],(undefined8 **)&local_6d0,uVar37,0x400
                  ,'@',(longlong *)0x0);
  }
  if ((int)local_768 != 0) {
    in_stack_fffffffffffff798 =
         (LPCWSTR *)CONCAT62((int6)((ulonglong)in_stack_fffffffffffff798 >> 0x10),0x400);
    FUN_18004b480(*(longlong *)(param_1[2] + 0x20),param_1[2],(undefined8 **)&local_770,uVar37,0x400
                  ,'@',(longlong *)0x0);
  }
  if (lVar38 != 0) {
    plVar36 = (longlong *)FUN_18004b9f0(*(longlong *)(lVar38 + 0x20),lVar38,0x20);
    while (plVar44 = plVar36, plVar44 != (longlong *)0x0) {
      plVar36 = FUN_180029440((longlong)plVar44,0);
      if (*(int *)((longlong)plVar44 + 0x34) == iVar21) {
        FUN_18001f6e0((longlong)plVar44,param_1[2],uVar37);
      }
    }
  }
  uVar43 = local_7c0;
  pWVar50 = local_7c8;
  uVar22 = (uint)local_7c0;
  uVar30 = local_7c0 & 0xffffffff;
  local_7a0 = local_7b8;
  uStack_79f = 0;
  if ((int)(uint)local_7c0 < 1) {
LAB_18002317d:
    local_7b0 = (LPCWSTR)&DAT_180089844;
    local_7a8 = 0;
    uStack_7a4 = 0;
  }
  else {
    uStack_7a4 = (uint)local_7c0 + 0x10;
    local_7b0 = malloc((ulonglong)uStack_7a4);
    if (local_7b0 == (LPCWSTR)0x0) goto LAB_18002317d;
    local_7a8 = uVar22;
    *(byte *)((longlong)local_7b0 + uVar30) = 0;
    memcpy(local_7b0,pWVar50,uVar43 & 0xffffffff);
  }
  local_798 = (undefined8 *)CONCAT44(local_798._4_4_,uVar37);
  FUN_180023de0((longlong *)&local_2d8,&local_7b0);
  if (local_7b0 != (LPCWSTR)&DAT_180089844) {
    free(local_7b0);
  }
  if (lVar38 != 0) {
    piVar27 = (int *)((longlong)*(int *)(*(longlong *)(lVar38 + 0x18) + 4) + lVar38 + 0x18);
    *piVar27 = *piVar27 + -1;
    if (*piVar27 == 0) {
      if (lVar38 + 0x18 == 0) {
        lVar38 = 0;
      }
      if (lVar38 != 0) {
        puVar32 = (undefined8 *)
                  ((longlong)*(int *)(*(longlong *)(lVar38 + 0x18) + 8) + 0x18 + lVar38);
        (**(code **)*puVar32)(puVar32,1);
      }
    }
  }
LAB_1800231fa:
  if (local_7f0 != (LPCWSTR)&DAT_180089844) {
    free(local_7f0);
  }
  FUN_180023fe0((longlong *)&local_508);
  if (local_680 != &DAT_180089844) {
    free(local_680);
  }
  if (local_740 != (LPCWSTR)&DAT_180089844) {
    free(local_740);
  }
  if (local_748 != (byte *)&DAT_180089844) {
    free(local_748);
  }
  pWVar49 = local_758;
  if (local_758 != (LPCWSTR)&DAT_180089844) {
LAB_1800218b9:
    free(pWVar49);
  }
LAB_1800218bf:
  if (local_710 != &DAT_180089844) {
    free(local_710);
  }
  if (local_6d0 != (LPCWSTR)&DAT_180089844) {
    free(local_6d0);
  }
  if (local_6f8 != &DAT_180089844) {
    free(local_6f8);
  }
  if (local_7c8 != (LPCWSTR)&DAT_180089844) {
    free(local_7c8);
  }
joined_r0x000180020ea0:
  if (local_830 != (byte *)&DAT_180089844) {
LAB_18002326f:
    free(local_830);
  }
LAB_180023275:
  if (local_770 != (LPCWSTR)&DAT_180089844) {
    free(local_770);
  }
  pWVar50 = local_778;
  if (local_778 != (LPCWSTR)&DAT_180089844) {
LAB_180023290:
    free(pWVar50);
  }
LAB_180023296:
  local_827 = local_827 & local_7f8;
  if (local_827 == 0) {
LAB_1800232bd:
    lVar34 = local_5b0;
    plVar36 = local_488;
    if (local_488 != local_488 + (longlong)local_480 * 2) {
      do {
        if (*(char *)((longlong)plVar36 + 0xc) == '\0') {
          FUN_18001cc70(lVar34,(longlong *)*plVar36);
        }
        plVar36 = plVar36 + 2;
      } while (plVar36 != local_488 + (longlong)local_480 * 2);
    }
    do {
      iVar21 = local_480 + -1;
      bVar57 = local_480 != 0;
      local_480 = iVar21;
    } while (bVar57);
    if ((local_488 != local_470) && (local_488 != (longlong *)0x0)) {
      free(local_488);
    }
    FUN_180024080((longlong *)&local_2d8);
    return;
  }
  uVar43 = local_640 & 0xffffffff;
  local_7e4 = local_640._4_4_;
  iVar21 = (int)local_640;
  goto LAB_1800202b1;
}


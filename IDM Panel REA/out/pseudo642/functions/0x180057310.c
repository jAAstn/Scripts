// rea decompile_all
// name: FUN_180057310
// address: 0x180057310
// body: available
// range: 0x180057310-0x18005869d inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


/* WARNING: Type propagation algorithm not settling */
/* WARNING: Globals starting with '_' overlap smaller symbols at the same address */

undefined1
FUN_180057310(longlong param_1,int param_2,undefined4 param_3,undefined8 *param_4,longlong *param_5,
             char param_6)

{
  int *piVar1;
  byte bVar2;
  undefined1 uVar3;
  int iVar4;
  uint uVar5;
  int iVar6;
  longlong lVar7;
  undefined8 *puVar8;
  void *_Dst;
  undefined8 uVar9;
  LPCWSTR pWVar10;
  undefined2 *puVar11;
  char *pcVar12;
  longlong *plVar13;
  char *pcVar14;
  ulonglong uVar15;
  ulonglong uVar16;
  size_t sVar17;
  void *pvVar18;
  uint uVar19;
  uint uVar20;
  ulonglong uVar21;
  uint uVar22;
  undefined *puVar23;
  char *pcVar24;
  undefined2 *puVar25;
  char cVar26;
  uint uVar27;
  int aiStackY_350 [32];
  undefined8 uStackY_2d0;
  undefined8 in_stack_fffffffffffffd58;
  byte local_278;
  LPCWSTR local_270;
  undefined8 local_268;
  undefined2 local_260;
  char local_257;
  undefined2 *local_250;
  undefined8 local_248;
  undefined2 local_240;
  LPCWSTR local_238;
  undefined2 *local_230;
  uint local_228;
  uint local_224;
  undefined2 local_220;
  undefined2 *local_218;
  undefined8 local_210;
  undefined2 local_208;
  char *local_200;
  undefined8 local_1f8;
  undefined1 local_1f0;
  undefined1 local_1ef;
  LPCWSTR local_1e8;
  uint local_1e0;
  byte local_1d8;
  uint local_1d0 [4];
  uint local_1c0;
  int local_1bc;
  int local_1b8;
  uint local_1b4;
  int local_1a8;
  longlong *local_1a0;
  int local_198 [8];
  int local_178;
  byte *local_170 [3];
  undefined4 *local_158;
  undefined8 local_150;
  char *local_148;
  void *local_140;
  char *local_138;
  char *local_130;
  uint local_128;
  undefined4 local_124;
  undefined4 *local_120;
  undefined4 local_118;
  char **local_110;
  undefined4 local_108;
  char *local_100;
  char *local_f8;
  uint local_f0;
  undefined4 *local_e8;
  undefined1 local_e0;
  char *local_d8;
  uint local_d0;
  char *local_c8;
  char *local_c0;
  undefined8 local_b8;
  undefined1 local_b0;
  undefined8 local_a8;
  undefined1 local_a0;
  undefined8 local_98;
  undefined1 local_90;
  undefined8 local_88;
  undefined1 local_80;
  undefined8 local_78;
  undefined1 local_70;
  undefined8 local_68;
  longlong local_58;
  undefined2 *local_50 [3];
  
  lVar7 = DAT_180084840;
  local_1a0 = (longlong *)(DAT_180084840 + 0x20b8);
  local_218 = &DAT_1800847c4;
  local_210 = 0;
  local_208 = 0;
  if ((DAT_180085919 == '\0') || (*(longlong *)(DAT_180084840 + 0x20b8) == 0)) goto LAB_18005858c;
  if (param_6 == '\0') {
    uStackY_2d0 = 0x1800573b8;
    iVar4 = FUN_180006bd0(param_5,(byte *)"()=>{",0,0xffffffff,in_stack_fffffffffffffd58,'\0');
    if (-1 < iVar4) {
      uStackY_2d0 = 0x1800573d5;
      lVar7 = FUN_180049680(lVar7 + 0x1138,param_1,param_2);
      if (lVar7 != 0) {
        piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar7 + 0x18) + 4) + 0x18 + lVar7);
        *piVar1 = *piVar1 + 1;
        uStackY_2d0 = 0x18005740f;
        FUN_180056d10((longlong *)&local_230,&DAT_18008a0c0,
                      (ulonglong)(*(int *)(param_4 + 1) + 0x43),*param_4);
        local_110 = &local_100;
        local_158 = (undefined4 *)&DAT_1800847c4;
        local_150 = 0;
        local_148 = (char *)((ulonglong)local_148 & 0xffffffffffff0000);
        local_140 = (void *)0x0;
        local_130 = (char *)0x0;
        local_138 = (char *)0x0;
        local_128 = local_128 & 0xffffff00;
        local_124 = 0;
        local_120 = (undefined4 *)0x20000009a;
        local_118 = 0x21;
        local_108 = 0;
        local_100 = (char *)((ulonglong)local_100 & 0xffffffffffffff00);
        local_f8 = (char *)0x0;
        local_f0 = local_f0 & 0xffffff00;
        local_e8 = (undefined4 *)0x0;
        local_e0 = 0;
        local_d8 = (char *)0x0;
        local_d0 = local_d0 & 0xffffff00;
        local_c8 = (char *)0x0;
        local_c0 = (char *)((ulonglong)local_c0 & 0xffffffffffffff00);
        local_b8 = 0;
        local_b0 = 0;
        local_a8 = 0;
        local_a0 = 0;
        local_98 = 0;
        local_90 = 0;
        local_88 = 0;
        local_80 = 0;
        local_78 = 0;
        local_70 = 0;
        local_68 = 0;
        uStackY_2d0 = 0x18005750c;
        puVar8 = malloc(0x60);
        if (puVar8 == (undefined8 *)0x0) {
          if (local_140 != (void *)0x0) {
            uStackY_2d0 = 0x180057719;
            free(local_140);
          }
          if (local_158 != (undefined4 *)&DAT_1800847c4) {
            uStackY_2d0 = 0x18005772f;
            free(local_158);
          }
          if (local_230 != &DAT_1800847c4) {
            uStackY_2d0 = 0x18005773e;
            free(local_230);
          }
          piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar7 + 0x18) + 4) + 0x18 + lVar7);
          *piVar1 = *piVar1 + -1;
          if (*piVar1 == 0) {
            puVar8 = (undefined8 *)
                     ((longlong)*(int *)(*(longlong *)(lVar7 + 0x18) + 8) + 0x18 + lVar7);
            uStackY_2d0 = 0x18005776a;
            (**(code **)*puVar8)(puVar8,1);
          }
        }
        else {
          puVar8[3] = 0;
          puVar8[2] = 0;
          puVar8[1] = 0;
          *puVar8 = PluginClient::WaitItem::vftable;
          *(undefined4 *)(puVar8 + 4) = 0;
          *(undefined4 *)((longlong)puVar8 + 0x24) = local_120._0_4_;
          puVar8[5] = 1;
          puVar8[6] = 0;
          *(undefined4 *)(puVar8 + 7) = *(undefined4 *)(param_1 + 0x34);
          *puVar8 = FetchItem::vftable;
          *(int *)(puVar8 + 8) = param_2;
          *(undefined4 *)((longlong)puVar8 + 0x44) = param_3;
          uVar22 = *(uint *)(param_4 + 1);
          pvVar18 = (void *)*param_4;
          *(undefined1 *)(puVar8 + 0xb) = *(undefined1 *)(param_4 + 2);
          *(undefined1 *)((longlong)puVar8 + 0x59) = 0;
          if ((int)uVar22 < 1) {
LAB_1800575b4:
            puVar8[10] = 0;
            puVar8[9] = &DAT_1800847c4;
          }
          else {
            *(uint *)((longlong)puVar8 + 0x54) = uVar22 + 0x10;
            uStackY_2d0 = 0x180057593;
            _Dst = malloc((ulonglong)(uVar22 + 0x10));
            puVar8[9] = _Dst;
            if (_Dst == (void *)0x0) goto LAB_1800575b4;
            *(uint *)(puVar8 + 10) = uVar22;
            *(undefined1 *)((longlong)_Dst + (ulonglong)uVar22) = 0;
            uStackY_2d0 = 0x1800575b2;
            memcpy(_Dst,pvVar18,(ulonglong)uVar22);
          }
          uStackY_2d0 = 0x1800575d5;
          FUN_180042920((longlong)&local_158,6,&local_230);
          uStackY_2d0 = 0x1800575f5;
          FUN_180042920((longlong)&local_158,0x36,
                        (undefined2 **)
                        ((longlong)*(int *)(*(longlong *)(lVar7 + 0x18) + 0xc) + 0xa0 + lVar7));
          uStackY_2d0 = 0x180057615;
          FUN_180042920((longlong)&local_158,0x7a,
                        (undefined2 **)
                        ((longlong)*(int *)(*(longlong *)(lVar7 + 0x18) + 8) + 0x98 + lVar7));
          uStackY_2d0 = 0x180057628;
          bVar2 = FUN_18001c070(DAT_180084840,(longlong *)&local_158,puVar8);
          if (bVar2 != 0) {
            if (*(longlong *)(lVar7 + 0x60) != 0) {
              *(undefined1 *)(*(longlong *)(lVar7 + 0x60) + 8) = 1;
            }
            if (local_140 != (void *)0x0) {
              uStackY_2d0 = 0x18005764b;
              free(local_140);
            }
            if (local_158 != (undefined4 *)&DAT_1800847c4) {
              uStackY_2d0 = 0x180057661;
              free(local_158);
            }
            if (local_230 != &DAT_1800847c4) {
              uStackY_2d0 = 0x180057670;
              free(local_230);
            }
            piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar7 + 0x18) + 4) + 0x18 + lVar7);
            *piVar1 = *piVar1 + -1;
            if (*piVar1 == 0) {
              puVar8 = (undefined8 *)
                       ((longlong)*(int *)(*(longlong *)(lVar7 + 0x18) + 8) + 0x18 + lVar7);
              uStackY_2d0 = 0x180057698;
              (**(code **)*puVar8)(puVar8,1);
            }
            uVar3 = 1;
            goto LAB_180058603;
          }
          if (local_140 != (void *)0x0) {
            uStackY_2d0 = 0x1800576b1;
            free(local_140);
          }
          if (local_158 != (undefined4 *)&DAT_1800847c4) {
            uStackY_2d0 = 0x1800576c7;
            free(local_158);
          }
          if (local_230 != &DAT_1800847c4) {
            uStackY_2d0 = 0x1800576d6;
            free(local_230);
          }
          piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar7 + 0x18) + 4) + 0x18 + lVar7);
          *piVar1 = *piVar1 + -1;
          if (*piVar1 == 0) {
            puVar8 = (undefined8 *)
                     ((longlong)*(int *)(*(longlong *)(lVar7 + 0x18) + 8) + 0x18 + lVar7);
            uStackY_2d0 = 0x180057702;
            (**(code **)*puVar8)(puVar8,1);
          }
        }
      }
LAB_18005858c:
      puVar23 = &DAT_180074cd8;
      if (*(int *)(DAT_180084840 + 0x20a8) != 0) {
        puVar23 = &DAT_1800721a4;
      }
      uStackY_2d0 = 0x1800585d6;
      FUN_180029ca0((longlong *)(DAT_180084840 + 0x20a0),"%s%u:%s",0x11,puVar23);
      lVar7 = DAT_180084840;
      plVar13 = (longlong *)(DAT_180084840 + 0x2168);
      if (*(char *)(DAT_180084840 + 0x2188) != '\0') {
        *(undefined1 *)(DAT_180084840 + 0x2188) = 0;
        uStackY_2d0 = 0x1800585f3;
        FUN_180035770(plVar13);
      }
      uStackY_2d0 = 0x180058601;
      FUN_180042070((undefined8 *)(lVar7 + 0x2438),'\x01');
      uVar3 = 0;
      goto LAB_180058603;
    }
  }
  local_150 = CONCAT71(local_150._1_7_,1);
  local_158 = &DAT_18008a6e0;
  local_140 = (void *)CONCAT44(local_140._4_4_,7);
  local_148 = "$$lgFge";
  local_138 = "$$r=new %1($$s,true)";
  local_130 = "https://google.com/";
  local_120 = &DAT_18008a708;
  local_110 = (char **)0x180076bc8;
  local_100 = "$$r=%2(%3(%4,$$s))";
  local_f8 = 
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ01234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ01234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ0123"
  ;
  local_e8 = &DAT_18008a730;
  local_d8 = "$$lgAsa";
  local_c8 = "%1(%2,$$r=$$newStream($$lgFge,\'n\',$$s));$$r=$$r.$$v";
  local_c0 = "ABCDEFGHIJKLMNOP";
  local_128 = 0x13;
  local_118 = CONCAT31(local_118._1_3_,2);
  local_108 = 7;
  local_f0 = 0x68;
  local_e0 = 1;
  local_d0 = 7;
  local_b8 = CONCAT44(local_b8._4_4_,0x10);
  local_278 = 0;
  do {
    uVar15 = (ulonglong)local_278;
    uVar22 = 0;
    piVar1 = (&local_158)[uVar15 * 7];
    uStackY_2d0 = 0x180057898;
    uVar9 = FUN_1800641e0(piVar1,(char *)*param_5,6,(int *)local_1d0,0);
    piVar1[8] = (int)uVar9;
    if ((int)uVar9 != 0) goto LAB_18005858c;
    pcVar12 = (&local_138)[uVar15 * 7];
    if (pcVar12 == (char *)0x0) {
      local_220 = 0;
LAB_180057901:
      puVar11 = &DAT_1800847c4;
      local_224 = 0;
      local_230 = &DAT_1800847c4;
      local_238 = (LPCWSTR)0x0;
      local_228 = 0;
      pWVar10 = (LPCWSTR)0x0;
    }
    else {
      uStackY_2d0 = 0x1800578b9;
      pWVar10 = (LPCWSTR)strlen(pcVar12);
      local_220 = 0;
      uVar27 = (uint)pWVar10;
      if ((int)uVar27 < 1) goto LAB_180057901;
      local_224 = uVar27 + 0x10;
      uStackY_2d0 = 0x1800578d6;
      local_238 = pWVar10;
      puVar11 = malloc((ulonglong)local_224);
      if (puVar11 == (undefined2 *)0x0) goto LAB_180057901;
      *(undefined1 *)((longlong)puVar11 + ((ulonglong)pWVar10 & 0xffffffff)) = 0;
      uStackY_2d0 = 0x1800578f9;
      local_230 = puVar11;
      local_228 = uVar27;
      memcpy(puVar11,pcVar12,(ulonglong)pWVar10 & 0xffffffff);
    }
    uStackY_2d0 = 0x180057937;
    uVar5 = FUN_180006aa0((longlong *)&local_230,0x25,0,0xffffffff,'\0');
    uVar27 = (uint)pWVar10;
    while (-1 < (int)uVar5) {
      uVar19 = uVar5 + 1;
      uVar27 = (uint)pWVar10;
      uVar20 = uVar19 + uVar27;
      if (-1 < (int)uVar19) {
        uVar20 = uVar19;
      }
      if (((&DAT_18006a4d0)[(ulonglong)*(byte *)((ulonglong)uVar20 + (longlong)puVar11) * 4] & 0x10)
          == 0) break;
      if ((int)uVar19 < 0) {
        uVar19 = uVar19 + uVar27;
      }
      iVar4 = aiStackY_350[(longlong)*(char *)((ulonglong)uVar19 + (longlong)puVar11) * 2];
      iVar6 = aiStackY_350[(longlong)*(char *)((ulonglong)uVar19 + (longlong)puVar11) * 2 + 1];
      pWVar10 = (LPCWSTR)0x0;
      if (-1 < iVar4) {
        pWVar10 = (LPCWSTR)((longlong)iVar4 + *param_5);
      }
      uStackY_2d0 = 0x1800579a9;
      FUN_180006970((longlong *)&local_230,uVar5,2,pWVar10,iVar6 - iVar4,0);
      uStackY_2d0 = 0x1800579c9;
      uVar5 = FUN_180006aa0((longlong *)&local_230,0x25,(uVar5 - 2) + (iVar6 - iVar4),0xffffffff,
                            '\0');
      pWVar10 = (LPCWSTR)(ulonglong)local_228;
      local_238 = pWVar10;
      puVar11 = local_230;
      uVar27 = local_228;
    }
    uVar5 = local_1d0[(ulonglong)*(byte *)(&local_150 + uVar15 * 7) * 2];
    uVar19 = (int)param_5[1] - uVar5;
    if (((int)uVar19 < 0) ||
       (uVar20 = local_1d0[(ulonglong)*(byte *)(&local_150 + uVar15 * 7) * 2 + 1] - uVar5,
       uVar19 <= local_1d0[(ulonglong)*(byte *)(&local_150 + uVar15 * 7) * 2 + 1] - uVar5)) {
      uVar20 = uVar19;
    }
    lVar7 = *param_5;
    local_1f0 = (char)param_5[2];
    local_1ef = 0;
    if ((int)uVar20 < 1) {
LAB_180057a61:
      local_200 = (char *)&DAT_1800847c4;
      pcVar12 = (char *)&DAT_1800847c4;
      local_1f8 = 0;
    }
    else {
      uStackY_2d0 = 0x180057a36;
      local_1f8._4_4_ = uVar20 + 0x10;
      pcVar12 = malloc((ulonglong)(uVar20 + 0x10));
      if (pcVar12 == (char *)0x0) goto LAB_180057a61;
      local_1f8 = CONCAT44(local_1f8._4_4_,uVar20);
      pcVar12[uVar20] = '\0';
      uStackY_2d0 = 0x180057a58;
      local_200 = pcVar12;
      memcpy(pcVar12,(void *)((int)uVar5 + lVar7),(ulonglong)uVar20);
      uVar22 = uVar20;
    }
    if (uVar22 != 0) {
      local_58 = (longlong)&local_130 + uVar15 * 0x38;
      local_257 = -0x37;
      do {
        local_257 = local_257 + -1;
        if (local_257 == '\0') {
          if (pcVar12 != (char *)&DAT_1800847c4) {
LAB_18005867c:
            uStackY_2d0 = 0x180058682;
            free(pcVar12);
          }
LAB_180058682:
          puVar11 = local_230;
          if (local_230 != &DAT_1800847c4) {
LAB_18005857f:
            uStackY_2d0 = 0x180058585;
            free(puVar11);
          }
          goto LAB_18005858c;
        }
        uStackY_2d0 = 0x180057ac4;
        FUN_1800066c0((longlong *)&local_200,"$","\\$");
        pcVar12 = local_200;
        uStackY_2d0 = 0x180057ae6;
        FUN_180056d10((longlong *)local_170,&DAT_18008a550,0x52,local_200);
        local_198[0] = 0;
        uStackY_2d0 = 0x180057afc;
        local_178 = FUN_180061290(local_198,local_170[0],1);
        if (local_198[0] == 0) {
LAB_180058665:
          if (local_170[0] != (byte *)&DAT_1800847c4) {
            uStackY_2d0 = 0x180058674;
            free(local_170[0]);
          }
          if (pcVar12 != (char *)&DAT_1800847c4) goto LAB_18005867c;
          goto LAB_180058682;
        }
        uStackY_2d0 = 0x180057b24;
        uVar9 = FUN_1800641e0(local_198,(char *)*param_5,6,(int *)local_1d0,0);
        local_178 = (int)uVar9;
        if (local_178 != 0) {
LAB_180058656:
          if (local_198[0] != 0) {
            uStackY_2d0 = 0x180058665;
            FUN_180062380(local_198);
          }
          goto LAB_180058665;
        }
        uVar22 = local_1b8;
        uVar27 = local_1b4;
        if (-1 < (int)local_1d0[2]) {
          uVar22 = local_1d0[2];
          uVar27 = local_1d0[3];
        }
        if (((int)local_1c0 < 0) && (local_1a8 < 0)) {
          cVar26 = '\0';
        }
        else {
          cVar26 = '\x01';
        }
        uStackY_2d0 = 0x180057b70;
        iVar4 = FUN_18000b150(param_5,uVar27,cVar26);
        if (iVar4 < 1) goto LAB_180058656;
        uStackY_2d0 = 0x180057b97;
        iVar6 = FUN_180006aa0((longlong *)&local_200,0x2e,0,0xffffffff,'\0');
        pcVar24 = "var %.*s;\n%.*s";
        if (-1 < iVar6) {
          pcVar24 = "%.*s;\n%.*s";
        }
        uVar22 = (iVar4 - uVar22) + uVar27;
        uStackY_2d0 = 0x180057bef;
        plVar13 = FUN_180056d10((longlong *)&local_270,pcVar24,
                                (ulonglong)((uint)local_210 + 10 + uVar22),(ulonglong)uVar22);
        if (local_218 != &DAT_1800847c4) {
          uStackY_2d0 = 0x180057c01;
          free(local_218);
        }
        local_208 = CONCAT11(local_208._1_1_,(char)plVar13[2]);
        if (*(int *)((longlong)plVar13 + 0xc) == 0) {
          local_218 = &DAT_1800847c4;
          local_210 = 0;
        }
        else {
          local_218 = (undefined2 *)*plVar13;
          local_210 = CONCAT44(*(int *)((longlong)plVar13 + 0xc),(int)plVar13[1]);
          plVar13[1] = 0;
          *plVar13 = (longlong)&DAT_1800847c4;
        }
        if (local_270 != &DAT_1800847c4) {
          uStackY_2d0 = 0x180057c46;
          free(local_270);
        }
        puVar25 = &DAT_1800847c4;
        local_250 = &DAT_1800847c4;
        uVar15 = 0;
        local_248 = 0;
        local_240 = 0;
        iVar6 = 0;
        if (cVar26 != '\0') {
          uStackY_2d0 = 0x180057c93;
          local_1d0[0] = uVar27;
          local_1d0[1] = iVar4 + uVar27;
          uVar9 = FUN_1800641e0(&DAT_18008a758,(char *)*param_5,6,(int *)local_1d0,4);
          _DAT_18008a778 = (int)uVar9;
          if (_DAT_18008a778 == 0) {
            uVar22 = (uint)local_1f8;
            uVar16 = local_1f8 & 0xffffffff;
            _DAT_18008a778 = 0;
            do {
              uVar5 = local_1bc - local_1c0;
              if ((int)local_1c0 < 0) {
                pcVar24 = (char *)0x0;
              }
              else {
                pcVar24 = (char *)((longlong)(int)local_1c0 + *param_5);
              }
              if (uVar22 == uVar5) {
                uStackY_2d0 = 0x180057ce2;
                iVar6 = strncmp(pcVar12,pcVar24,uVar16);
                if (iVar6 != 0) goto LAB_180057cea;
              }
              else {
LAB_180057cea:
                if ((int)uVar15 != 0) {
                  uVar19 = (int)uVar15 + 2;
                  uVar21 = uVar15;
                  if (local_248._4_4_ < uVar19) {
                    uStackY_2d0 = 0x180057d00;
                    uVar19 = FUN_180005e30(&local_250,uVar19);
                    uVar15 = local_248 & 0xffffffff;
                    uVar21 = uVar15;
                    puVar25 = local_250;
                    if (uVar19 == 0) goto LAB_180057d1d;
                  }
                  uVar19 = (int)uVar21 + 1;
                  uVar15 = (ulonglong)uVar19;
                  local_248 = CONCAT44(local_248._4_4_,uVar19);
                  *(undefined1 *)(uVar21 + (longlong)puVar25) = 0x2c;
                  *(undefined1 *)(uVar15 + (longlong)puVar25) = 0;
                }
LAB_180057d1d:
                if (0 < (int)uVar5) {
                  uVar19 = uVar5 + 1 + (int)uVar15;
                  if (local_248._4_4_ < uVar19) {
                    uStackY_2d0 = 0x180057d35;
                    uVar19 = FUN_180005e30(&local_250,uVar19);
                    uVar15 = local_248 & 0xffffffff;
                    puVar25 = local_250;
                    if (uVar19 == 0) goto LAB_180057d5a;
                  }
                  pvVar18 = (void *)(uVar15 + (longlong)puVar25);
                  uVar19 = (int)uVar15 + uVar5;
                  uVar15 = (ulonglong)uVar19;
                  local_248 = CONCAT44(local_248._4_4_,uVar19);
                  *(undefined1 *)((ulonglong)uVar5 + (longlong)pvVar18) = 0;
                  uStackY_2d0 = 0x180057d5a;
                  memcpy(pvVar18,pcVar24,(ulonglong)uVar5);
                }
LAB_180057d5a:
                pcVar14 = pcVar24 + uVar5;
                for (; pcVar24 < pcVar14; pcVar24 = pcVar24 + 1) {
                  if (*pcVar24 == '.') {
                    uVar5 = (int)uVar15 + 3;
                    uVar21 = uVar15;
                    if (local_248._4_4_ < uVar5) {
                      uStackY_2d0 = 0x180057d85;
                      uVar5 = FUN_180005e30(&local_250,uVar5);
                      uVar15 = local_248 & 0xffffffff;
                      uVar21 = uVar15;
                      puVar25 = local_250;
                      if (uVar5 == 0) break;
                    }
                    uVar5 = (int)uVar21 + 2;
                    uVar15 = (ulonglong)uVar5;
                    local_248 = CONCAT44(local_248._4_4_,uVar5);
                    *(undefined1 *)(uVar21 + 2 + (longlong)puVar25) = 0;
                    *(undefined2 *)(uVar21 + (longlong)puVar25) = 0x2928;
                    break;
                  }
                }
              }
              local_1d0[0] = local_1d0[1];
              uStackY_2d0 = 0x180057dd8;
              local_1d0[1] = iVar4 + uVar27;
              uVar9 = FUN_1800641e0(&DAT_18008a758,(char *)*param_5,6,(int *)local_1d0,4);
              _DAT_18008a778 = (int)uVar9;
            } while (_DAT_18008a778 == 0);
            iVar6 = 0;
            if ((int)uVar15 != 0) {
              uVar22 = (int)uVar15 + 3;
              if (local_248._4_4_ < uVar22) {
                uStackY_2d0 = 0x180057dfc;
                uVar22 = FUN_180005e30(&local_250,uVar22);
                uVar15 = local_248 & 0xffffffff;
                puVar25 = local_250;
                iVar6 = (int)local_248;
                if (uVar22 == 0) goto LAB_180057e1a;
              }
              iVar6 = (int)uVar15 + 2;
              *(undefined1 *)(uVar15 + 2 + (longlong)puVar25) = 0;
              *(undefined2 *)(uVar15 + (longlong)puVar25) = 0xa3b;
            }
          }
        }
LAB_180057e1a:
        puVar11 = local_230;
        uVar27 = (uint)local_238;
        uStackY_2d0 = 0x180057e89;
        FUN_180056d10((longlong *)&local_1e8,&DAT_18008a690,
                      (ulonglong)((uint)local_210 + 0xc1 + *(int *)(local_58 + 8) + iVar6 + uVar27),
                      &DAT_18008a610);
        local_270 = &DAT_1800847c4;
        local_268 = 0;
        local_260 = 0xff;
        uStackY_2d0 = 0x180057ec4;
        FUN_180007870((longlong *)&local_270,local_1e8,local_1e0,local_1d8,0);
        pWVar10 = local_270;
        uStackY_2d0 = 0x180057ed5;
        uVar15 = FUN_180003ff0(local_1a0);
        if (pWVar10 != &DAT_1800847c4) {
          uStackY_2d0 = 0x180057ee8;
          free(pWVar10 + -2);
        }
        if ((char)uVar15 != '\0') {
          local_270 = &DAT_1800847c4;
          local_268 = 0;
          local_260 = 0;
          uVar22 = 0;
          if ((0 < (int)(local_1e0 + 200)) && (local_1e0 + 0xc9 != 0)) {
            uStackY_2d0 = 0x180057f29;
            FUN_180005e30(&local_270,local_1e0 + 0xc9);
            uVar22 = (uint)local_268;
          }
          uVar16 = 0;
          local_1d0[0] = 0;
          uStackY_2d0 = 0x180057f5b;
          local_1d0[1] = local_1e0;
          uVar9 = FUN_1800641e0(&DAT_18008a780,(char *)local_1e8,6,(int *)local_1d0,4);
          _DAT_18008a7a0 = (int)uVar9;
          if (_DAT_18008a7a0 == 0) {
            _DAT_18008a7a0 = 0;
            do {
              uVar27 = (uint)uVar16;
              if ((int)local_1c0 < 0) {
                uVar5 = local_1d0[0] - uVar27;
                if (local_1e0 < uVar27) {
                  puVar11 = &DAT_1800847c4;
                }
                else {
                  puVar11 = (undefined2 *)(uVar16 + (longlong)local_1e8);
                }
                if (0 < (int)uVar5) {
                  uVar19 = uVar22 + 1 + uVar5;
                  uVar27 = uVar22;
                  if (local_268._4_4_ < uVar19) {
                    uStackY_2d0 = 0x1800580dc;
                    uVar19 = FUN_180005e30(&local_270,uVar19);
                    uVar22 = (uint)local_268;
                    uVar27 = (uint)local_268;
                    if (uVar19 == 0) goto LAB_180058100;
                  }
                  uVar22 = uVar27 + uVar5;
                  local_268 = CONCAT44(local_268._4_4_,uVar22);
                  *(undefined1 *)
                   ((ulonglong)uVar5 + (longlong)((ulonglong)uVar27 + (longlong)local_270)) = 0;
                  uStackY_2d0 = 0x180058100;
                  memcpy((void *)((ulonglong)uVar27 + (longlong)local_270),puVar11,(ulonglong)uVar5)
                  ;
                }
LAB_180058100:
                if (uVar22 + 3 <= local_268._4_4_) {
LAB_18005811b:
                  *(undefined1 *)((ulonglong)uVar22 + 2 + (longlong)local_270) = 0;
                  *(undefined2 *)((ulonglong)uVar22 + (longlong)local_270) = 0x7b7d;
                  goto LAB_180058132;
                }
                uStackY_2d0 = 0x180058113;
                uVar22 = FUN_180005e30(&local_270,uVar22 + 3);
                if (uVar22 != 0) {
                  uVar22 = (uint)local_268;
                  goto LAB_18005811b;
                }
LAB_180058188:
                uVar22 = (uint)local_268;
              }
              else {
                uVar5 = local_1d0[1] - uVar27;
                if (local_1e0 < uVar27) {
                  puVar11 = &DAT_1800847c4;
                }
                else {
                  puVar11 = (undefined2 *)(uVar16 + (longlong)local_1e8);
                }
                puVar25 = (undefined2 *)((longlong)local_1e8 + (ulonglong)local_1c0);
                if (local_1e0 < local_1c0) {
                  puVar25 = &DAT_1800847c4;
                }
                uVar27 = local_1bc - local_1c0;
                if (0 < (int)uVar5) {
                  uVar20 = uVar22 + 1 + uVar5;
                  uVar19 = uVar22;
                  if (local_268._4_4_ < uVar20) {
                    uStackY_2d0 = 0x180057fc4;
                    uVar20 = FUN_180005e30(&local_270,uVar20);
                    uVar22 = (uint)local_268;
                    uVar19 = (uint)local_268;
                    if (uVar20 == 0) goto LAB_180057fe8;
                  }
                  uVar22 = uVar19 + uVar5;
                  local_268 = CONCAT44(local_268._4_4_,uVar22);
                  *(undefined1 *)
                   ((longlong)((ulonglong)uVar19 + (longlong)local_270) + (ulonglong)uVar5) = 0;
                  uStackY_2d0 = 0x180057fe8;
                  memcpy((void *)((ulonglong)uVar19 + (longlong)local_270),puVar11,(ulonglong)uVar5)
                  ;
                }
LAB_180057fe8:
                if (local_268._4_4_ < uVar22 + 0xb) {
                  uStackY_2d0 = 0x180057ffb;
                  uVar5 = FUN_180005e30(&local_270,uVar22 + 0xb);
                  uVar22 = (uint)local_268;
                  if (uVar5 != 0) goto LAB_180058007;
                }
                else {
LAB_180058007:
                  local_268 = CONCAT44(local_268._4_4_,uVar22 + 10);
                  builtin_strncpy((char *)((ulonglong)uVar22 + (longlong)local_270),"$$catcher(",0xb
                                 );
                  uVar22 = uVar22 + 10;
                }
                if (0 < (int)uVar27) {
                  uVar19 = uVar27 + 1 + uVar22;
                  uVar5 = uVar22;
                  if (local_268._4_4_ < uVar19) {
                    uStackY_2d0 = 0x18005804b;
                    uVar19 = FUN_180005e30(&local_270,uVar19);
                    uVar22 = (uint)local_268;
                    uVar5 = (uint)local_268;
                    if (uVar19 == 0) goto LAB_180058071;
                  }
                  uVar22 = uVar5 + uVar27;
                  local_268 = CONCAT44(local_268._4_4_,uVar22);
                  *(undefined1 *)
                   ((ulonglong)uVar27 + (longlong)((ulonglong)uVar5 + (longlong)local_270)) = 0;
                  uStackY_2d0 = 0x180058071;
                  memcpy((void *)((ulonglong)uVar5 + (longlong)local_270),puVar25,(ulonglong)uVar27)
                  ;
                }
LAB_180058071:
                if (local_268._4_4_ < uVar22 + 3) {
                  uStackY_2d0 = 0x180058084;
                  uVar22 = FUN_180005e30(&local_270,uVar22 + 3);
                  if (uVar22 == 0) goto LAB_180058188;
                  uVar22 = (uint)local_268;
                }
                *(undefined1 *)((ulonglong)uVar22 + 2 + (longlong)local_270) = 0;
                *(undefined2 *)((ulonglong)uVar22 + (longlong)local_270) = 0x3b29;
LAB_180058132:
                local_268 = CONCAT44(local_268._4_4_,uVar22 + 2);
                uVar22 = uVar22 + 2;
              }
              uVar27 = local_1d0[1];
              uVar16 = (ulonglong)local_1d0[1];
              local_1d0[0] = local_1d0[1];
              local_1d0[1] = local_1e0;
              uStackY_2d0 = 0x180058164;
              uVar9 = FUN_1800641e0(&DAT_18008a780,(char *)local_1e8,6,(int *)local_1d0,4);
              _DAT_18008a7a0 = (int)uVar9;
            } while (_DAT_18008a7a0 == 0);
            puVar25 = local_250;
            if (uVar27 <= local_1e0) goto LAB_180058192;
            puVar11 = &DAT_1800847c4;
          }
          else {
LAB_180058192:
            uVar27 = (uint)uVar16;
            puVar11 = (undefined2 *)(uVar16 + (longlong)local_1e8);
          }
          uVar27 = local_1e0 - uVar27;
          if (0 < (int)uVar27) {
            uVar19 = uVar22 + 1 + uVar27;
            uVar5 = uVar22;
            if (local_268._4_4_ < uVar19) {
              uStackY_2d0 = 0x1800581b4;
              uVar19 = FUN_180005e30(&local_270,uVar19);
              uVar22 = (uint)local_268;
              uVar5 = (uint)local_268;
              if (uVar19 == 0) goto LAB_1800581d4;
            }
            uVar22 = uVar5 + uVar27;
            *(undefined1 *)((ulonglong)uVar27 + (longlong)((ulonglong)uVar5 + (longlong)local_270))
                 = 0;
            uStackY_2d0 = 0x1800581d4;
            memcpy((void *)((ulonglong)uVar5 + (longlong)local_270),puVar11,(ulonglong)uVar27);
          }
LAB_1800581d4:
          local_250 = &DAT_1800847c4;
          local_248 = 0;
          local_240 = 0xff;
          uStackY_2d0 = 0x180058208;
          FUN_180007870((longlong *)&local_250,local_270,uVar22,(byte)local_260,0);
          puVar11 = local_250;
          uStackY_2d0 = 0x180058219;
          uVar16 = FUN_180003ff0(local_1a0);
          if (puVar11 != &DAT_1800847c4) {
            uStackY_2d0 = 0x18005822b;
            free(puVar11 + -2);
          }
          if ((char)uVar16 != '\0') {
            if (local_270 != &DAT_1800847c4) {
              uStackY_2d0 = 0x18005837b;
              free(local_270);
            }
            if (local_1e8 != &DAT_1800847c4) {
              uStackY_2d0 = 0x18005838a;
              free(local_1e8);
            }
            if (puVar25 != &DAT_1800847c4) {
              uStackY_2d0 = 0x180058398;
              free(puVar25);
            }
            if (local_198[0] != 0) {
              uStackY_2d0 = 0x1800583a7;
              FUN_180062380(local_198);
            }
            if (local_170[0] != (byte *)&DAT_1800847c4) {
              uStackY_2d0 = 0x1800583b6;
              free(local_170[0]);
            }
            uVar27 = (uint)local_238;
            pcVar12 = local_200;
            break;
          }
          if (local_270 != &DAT_1800847c4) {
            uStackY_2d0 = 0x180058244;
            free(local_270);
          }
          uVar27 = (uint)local_238;
          puVar11 = local_230;
        }
        uStackY_2d0 = 0x18005825c;
        plVar13 = FUN_1800042d0((longlong)local_1a0,(longlong *)local_50);
        if (local_200 != (char *)&DAT_1800847c4) {
          uStackY_2d0 = 0x180058278;
          free(local_200);
        }
        local_1f0 = (char)plVar13[2];
        if (*(int *)((longlong)plVar13 + 0xc) == 0) {
          local_200 = (char *)&DAT_1800847c4;
          local_1f8 = 0;
          iVar4 = 0;
        }
        else {
          local_200 = (char *)*plVar13;
          iVar4 = (int)plVar13[1];
          plVar13[1] = 0;
          *plVar13 = (longlong)&DAT_1800847c4;
          local_1f8 = CONCAT44(*(int *)((longlong)plVar13 + 0xc),iVar4);
        }
        pcVar12 = local_200;
        if (local_50[0] != &DAT_1800847c4) {
          uStackY_2d0 = 0x1800582cb;
          free(local_50[0]);
        }
        if (iVar4 == 0) {
          if ((char)uVar15 == '\0') {
            if (local_1e8 != &DAT_1800847c4) {
              uStackY_2d0 = 0x18005853d;
              free(local_1e8);
            }
            if (puVar25 != &DAT_1800847c4) {
              uStackY_2d0 = 0x18005854b;
              free(puVar25);
            }
            if (local_198[0] != 0) {
              uStackY_2d0 = 0x18005855a;
              FUN_180062380(local_198);
            }
            if (local_170[0] != (byte *)&DAT_1800847c4) {
              uStackY_2d0 = 0x180058569;
              free(local_170[0]);
            }
            if (pcVar12 != (char *)&DAT_1800847c4) {
              uStackY_2d0 = 0x180058577;
              free(pcVar12);
            }
            if (puVar11 != &DAT_1800847c4) goto LAB_18005857f;
            goto LAB_18005858c;
          }
          if (local_1e8 != &DAT_1800847c4) {
            uStackY_2d0 = 0x1800583e9;
            free(local_1e8);
          }
          if (puVar25 != &DAT_1800847c4) {
            uStackY_2d0 = 0x1800583f7;
            free(puVar25);
          }
          if (local_198[0] != 0) {
            uStackY_2d0 = 0x180058406;
            FUN_180062380(local_198);
          }
          if (local_170[0] != (byte *)&DAT_1800847c4) {
            uStackY_2d0 = 0x180058415;
            free(local_170[0]);
          }
          break;
        }
        if ((local_1a0[3] != 0) && (*(int *)(local_1a0[3] + 0x38) == -0x7ff5fe4a)) {
          uStackY_2d0 = 0x18005830b;
          FUN_180006970((longlong *)&local_200,0,0,L"⹧",0xffffffff,0);
          pcVar12 = local_200;
          iVar4 = (uint)local_1f8;
        }
        if (local_1e8 != &DAT_1800847c4) {
          uStackY_2d0 = 0x180058328;
          free(local_1e8);
        }
        if (puVar25 != &DAT_1800847c4) {
          uStackY_2d0 = 0x180058336;
          free(puVar25);
        }
        if (local_198[0] != 0) {
          uStackY_2d0 = 0x180058345;
          FUN_180062380(local_198);
        }
        if (local_170[0] != (byte *)&DAT_1800847c4) {
          uStackY_2d0 = 0x180058354;
          free(local_170[0]);
        }
        if (iVar4 == 0) break;
      } while( true );
    }
    puVar11 = local_230;
    uStackY_2d0 = 0x180058465;
    FUN_180029ca0((longlong *)&local_218,"function %s($$s){var $$r;%s;return $$r}\n",
                  (ulonglong)(*(int *)(&local_140 + (ulonglong)local_278 * 7) + 0x1e + uVar27),
                  (&local_148)[(ulonglong)local_278 * 7]);
    if (pcVar12 != (char *)&DAT_1800847c4) {
      uStackY_2d0 = 0x180058473;
      free(pcVar12);
    }
    if (puVar11 != &DAT_1800847c4) {
      uStackY_2d0 = 0x180058481;
      free(puVar11);
    }
    local_278 = local_278 + 1;
  } while (local_278 < 3);
  uStackY_2d0 = 0x1800584b5;
  FUN_180006970((longlong *)&local_218,0,0,(LPCWSTR)&DAT_18008a6d0,0xffffffff,0);
  uStackY_2d0 = 0x1800584c2;
  sVar17 = strlen("var $$$=[$$lgFvt,$$lgAsa];\n");
  iVar4 = (int)sVar17;
  if (0 < iVar4) {
    uVar22 = (uint)local_210 + 1 + iVar4;
    if (local_210._4_4_ < uVar22) {
      uStackY_2d0 = 0x1800584e1;
      uVar22 = FUN_180005e30(&local_218,uVar22);
      if (uVar22 == 0) goto LAB_18005850b;
    }
    uVar15 = (ulonglong)(uint)local_210;
    local_210 = CONCAT44(local_210._4_4_,(uint)local_210 + iVar4);
    *(undefined1 *)((sVar17 & 0xffffffff) + (longlong)(uVar15 + (longlong)local_218)) = 0;
    uStackY_2d0 = 0x18005850b;
    memcpy((void *)(uVar15 + (longlong)local_218),"var $$$=[$$lgFvt,$$lgAsa];\n",sVar17 & 0xffffffff
          );
  }
LAB_18005850b:
  uStackY_2d0 = 0x180058523;
  uVar15 = FUN_1800570b0((short)param_3,0,param_4,&local_218);
  uVar3 = (undefined1)uVar15;
LAB_180058603:
  if (local_218 != &DAT_1800847c4) {
    uStackY_2d0 = 0x180058649;
    free(local_218);
  }
  return uVar3;
}


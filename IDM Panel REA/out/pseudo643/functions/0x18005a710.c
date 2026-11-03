// rea decompile_all
// name: FUN_18005a710
// address: 0x18005a710
// body: available
// range: 0x18005a710-0x18005baad inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


/* WARNING: Type propagation algorithm not settling */
/* WARNING: Globals starting with '_' overlap smaller symbols at the same address */

undefined1
FUN_18005a710(longlong param_1,int param_2,undefined4 param_3,undefined8 *param_4,longlong *param_5,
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
  char *pcVar11;
  longlong *plVar12;
  char *pcVar13;
  ulonglong uVar14;
  ulonglong uVar15;
  size_t sVar16;
  void *pvVar17;
  uint uVar18;
  uint uVar19;
  ulonglong uVar20;
  uint uVar21;
  undefined *puVar22;
  char *pcVar23;
  undefined8 *puVar24;
  undefined4 uVar25;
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
  undefined8 *local_250;
  undefined8 local_248;
  undefined2 local_240;
  LPCWSTR local_238;
  undefined8 *local_230;
  uint local_228;
  uint local_224;
  undefined2 local_220;
  undefined8 *local_218;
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
  undefined8 *local_158;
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
  undefined8 *local_50 [3];
  
  lVar7 = DAT_1800898c0;
  local_1a0 = (longlong *)(DAT_1800898c0 + 0x20c8);
  local_218 = &DAT_180089844;
  local_210 = 0;
  local_208 = 0;
  if ((DAT_180089999 == '\0') || (*(longlong *)(DAT_1800898c0 + 0x20c8) == 0)) goto LAB_18005b99c;
  if (param_6 == '\0') {
    uStackY_2d0 = 0x18005a7b9;
    iVar4 = FUN_180006e00(param_5,(byte *)"()=>{",0,0xffffffff,in_stack_fffffffffffffd58,'\0');
    if (-1 < iVar4) {
      uStackY_2d0 = 0x18005a7d6;
      lVar7 = FUN_18004b160(lVar7 + 0x1130,param_1,param_2);
      if (lVar7 != 0) {
        piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar7 + 0x18) + 4) + 0x18 + lVar7);
        *piVar1 = *piVar1 + 1;
        uStackY_2d0 = 0x18005a810;
        FUN_18005a250((longlong *)&local_230,&DAT_18008ded0,
                      (ulonglong)(*(int *)(param_4 + 1) + 0x43),*param_4);
        local_110 = &local_100;
        local_158 = &DAT_180089844;
        local_150 = 0;
        local_148 = (char *)((ulonglong)local_148 & 0xffffffffffff0000);
        local_140 = (void *)0x0;
        local_130 = (char *)0x0;
        local_138 = (char *)0x0;
        local_128 = local_128 & 0xffffff00;
        uVar25 = 0;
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
        uStackY_2d0 = 0x18005a90d;
        puVar8 = malloc(0x68);
        if (puVar8 == (undefined8 *)0x0) {
          if (local_140 != (void *)0x0) {
            uStackY_2d0 = 0x18005ab2b;
            free(local_140);
          }
          if (local_158 != &DAT_180089844) {
            uStackY_2d0 = 0x18005ab41;
            free(local_158);
          }
          if (local_230 != &DAT_180089844) {
            uStackY_2d0 = 0x18005ab50;
            free(local_230);
          }
          piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar7 + 0x18) + 4) + 0x18 + lVar7);
          *piVar1 = *piVar1 + -1;
          if (*piVar1 == 0) {
            puVar8 = (undefined8 *)
                     ((longlong)*(int *)(*(longlong *)(lVar7 + 0x18) + 8) + 0x18 + lVar7);
            uStackY_2d0 = 0x18005ab7c;
            (**(code **)*puVar8)(puVar8,1);
          }
        }
        else {
          puVar8[3] = 0;
          puVar8[2] = 0;
          puVar8[1] = 0;
          *puVar8 = PluginWaitItem::vftable;
          *(undefined4 *)(puVar8 + 4) = 0;
          *(undefined4 *)((longlong)puVar8 + 0x24) = local_120._0_4_;
          *(undefined4 *)(puVar8 + 5) = 1;
          puVar8[6] = param_1;
          *(undefined4 *)(puVar8 + 7) = 0;
          puVar8[8] = 0;
          if (param_1 != 0) {
            uVar25 = *(undefined4 *)(param_1 + 0x3c);
          }
          *(undefined4 *)((longlong)puVar8 + 0x2c) = uVar25;
          *puVar8 = FetchItem::vftable;
          *(int *)(puVar8 + 9) = param_2;
          *(undefined4 *)((longlong)puVar8 + 0x4c) = param_3;
          uVar21 = *(uint *)(param_4 + 1);
          pvVar17 = (void *)*param_4;
          *(undefined1 *)(puVar8 + 0xc) = *(undefined1 *)(param_4 + 2);
          *(undefined1 *)((longlong)puVar8 + 0x61) = 0;
          if ((int)uVar21 < 1) {
LAB_18005a9c6:
            puVar8[0xb] = 0;
            puVar8[10] = &DAT_180089844;
          }
          else {
            *(uint *)((longlong)puVar8 + 0x5c) = uVar21 + 0x10;
            uStackY_2d0 = 0x18005a9a5;
            _Dst = malloc((ulonglong)(uVar21 + 0x10));
            puVar8[10] = _Dst;
            if (_Dst == (void *)0x0) goto LAB_18005a9c6;
            *(uint *)(puVar8 + 0xb) = uVar21;
            *(undefined1 *)((longlong)_Dst + (ulonglong)uVar21) = 0;
            uStackY_2d0 = 0x18005a9c4;
            memcpy(_Dst,pvVar17,(ulonglong)uVar21);
          }
          uStackY_2d0 = 0x18005a9e7;
          FUN_1800444c0((longlong)&local_158,6,&local_230);
          uStackY_2d0 = 0x18005aa07;
          FUN_1800444c0((longlong)&local_158,0x36,
                        (undefined8 **)
                        ((longlong)*(int *)(*(longlong *)(lVar7 + 0x18) + 0xc) + 0xa0 + lVar7));
          uStackY_2d0 = 0x18005aa27;
          FUN_1800444c0((longlong)&local_158,0x7a,
                        (undefined8 **)
                        ((longlong)*(int *)(*(longlong *)(lVar7 + 0x18) + 8) + 0x98 + lVar7));
          uStackY_2d0 = 0x18005aa3a;
          bVar2 = FUN_18001c780(DAT_1800898c0,(longlong *)&local_158,puVar8);
          if (bVar2 != 0) {
            if (*(longlong *)(lVar7 + 0x60) != 0) {
              *(undefined1 *)(*(longlong *)(lVar7 + 0x60) + 8) = 1;
            }
            if (local_140 != (void *)0x0) {
              uStackY_2d0 = 0x18005aa5d;
              free(local_140);
            }
            if (local_158 != &DAT_180089844) {
              uStackY_2d0 = 0x18005aa73;
              free(local_158);
            }
            if (local_230 != &DAT_180089844) {
              uStackY_2d0 = 0x18005aa82;
              free(local_230);
            }
            piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar7 + 0x18) + 4) + 0x18 + lVar7);
            *piVar1 = *piVar1 + -1;
            if (*piVar1 == 0) {
              puVar8 = (undefined8 *)
                       ((longlong)*(int *)(*(longlong *)(lVar7 + 0x18) + 8) + 0x18 + lVar7);
              uStackY_2d0 = 0x18005aaaa;
              (**(code **)*puVar8)(puVar8,1);
            }
            uVar3 = 1;
            goto LAB_18005ba13;
          }
          if (local_140 != (void *)0x0) {
            uStackY_2d0 = 0x18005aac3;
            free(local_140);
          }
          if (local_158 != &DAT_180089844) {
            uStackY_2d0 = 0x18005aad9;
            free(local_158);
          }
          if (local_230 != &DAT_180089844) {
            uStackY_2d0 = 0x18005aae8;
            free(local_230);
          }
          piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar7 + 0x18) + 4) + 0x18 + lVar7);
          *piVar1 = *piVar1 + -1;
          if (*piVar1 == 0) {
            puVar8 = (undefined8 *)
                     ((longlong)*(int *)(*(longlong *)(lVar7 + 0x18) + 8) + 0x18 + lVar7);
            uStackY_2d0 = 0x18005ab14;
            (**(code **)*puVar8)(puVar8,1);
          }
        }
      }
LAB_18005b99c:
      puVar22 = &DAT_180079110;
      if (*(int *)(DAT_1800898c0 + 0x20b8) != 0) {
        puVar22 = &DAT_18007638c;
      }
      uStackY_2d0 = 0x18005b9e6;
      FUN_18002a660((longlong *)(DAT_1800898c0 + 0x20b0),"%s%u:%s",0x11,puVar22);
      lVar7 = DAT_1800898c0;
      plVar12 = (longlong *)(DAT_1800898c0 + 0x2100);
      if (*(char *)(DAT_1800898c0 + 0x2120) != '\0') {
        *(undefined1 *)(DAT_1800898c0 + 0x2120) = 0;
        uStackY_2d0 = 0x18005ba03;
        FUN_180036620(plVar12);
      }
      uStackY_2d0 = 0x18005ba11;
      FUN_180043ae0((longlong *)(lVar7 + 0x23e8),'\x01');
      uVar3 = 0;
      goto LAB_18005ba13;
    }
  }
  local_150 = CONCAT71(local_150._1_7_,1);
  local_158 = (undefined8 *)&DAT_18008e4f0;
  local_140 = (void *)CONCAT44(local_140._4_4_,7);
  local_148 = "$$lgFge";
  local_138 = "$$r=new %1($$s,true)";
  local_130 = "https://google.com/";
  local_120 = &DAT_18008e518;
  local_110 = (char **)0x18007b268;
  local_100 = "$$r=%2(%3(%4,$$s))";
  local_f8 = 
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ01234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ01234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ0123"
  ;
  local_e8 = &DAT_18008e540;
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
    uVar14 = (ulonglong)local_278;
    uVar21 = 0;
    piVar1 = (int *)(&local_158)[uVar14 * 7];
    uStackY_2d0 = 0x18005aca8;
    uVar9 = FUN_180067b20(piVar1,(char *)*param_5,6,(int *)local_1d0,0);
    piVar1[8] = (int)uVar9;
    if ((int)uVar9 != 0) goto LAB_18005b99c;
    pcVar11 = (&local_138)[uVar14 * 7];
    if (pcVar11 == (char *)0x0) {
      local_220 = 0;
LAB_18005ad11:
      puVar8 = &DAT_180089844;
      local_224 = 0;
      local_230 = &DAT_180089844;
      local_238 = (LPCWSTR)0x0;
      local_228 = 0;
      pWVar10 = (LPCWSTR)0x0;
    }
    else {
      uStackY_2d0 = 0x18005acc9;
      pWVar10 = (LPCWSTR)strlen(pcVar11);
      local_220 = 0;
      uVar27 = (uint)pWVar10;
      if ((int)uVar27 < 1) goto LAB_18005ad11;
      local_224 = uVar27 + 0x10;
      uStackY_2d0 = 0x18005ace6;
      local_238 = pWVar10;
      puVar8 = malloc((ulonglong)local_224);
      if (puVar8 == (undefined8 *)0x0) goto LAB_18005ad11;
      *(undefined1 *)((longlong)puVar8 + ((ulonglong)pWVar10 & 0xffffffff)) = 0;
      uStackY_2d0 = 0x18005ad09;
      local_230 = puVar8;
      local_228 = uVar27;
      memcpy(puVar8,pcVar11,(ulonglong)pWVar10 & 0xffffffff);
    }
    uStackY_2d0 = 0x18005ad47;
    uVar5 = FUN_180006cd0((longlong *)&local_230,0x25,0,0xffffffff,'\0');
    uVar27 = (uint)pWVar10;
    while (-1 < (int)uVar5) {
      uVar18 = uVar5 + 1;
      uVar27 = (uint)pWVar10;
      uVar19 = uVar18 + uVar27;
      if (-1 < (int)uVar18) {
        uVar19 = uVar18;
      }
      if ((*(byte *)(&DAT_18006e420 + *(byte *)((ulonglong)uVar19 + (longlong)puVar8)) & 0x10) == 0)
      break;
      if ((int)uVar18 < 0) {
        uVar18 = uVar18 + uVar27;
      }
      iVar4 = aiStackY_350[(longlong)*(char *)((ulonglong)uVar18 + (longlong)puVar8) * 2];
      iVar6 = aiStackY_350[(longlong)*(char *)((ulonglong)uVar18 + (longlong)puVar8) * 2 + 1];
      pWVar10 = (LPCWSTR)0x0;
      if (-1 < iVar4) {
        pWVar10 = (LPCWSTR)((longlong)iVar4 + *param_5);
      }
      uStackY_2d0 = 0x18005adb9;
      FUN_180006ba0((longlong *)&local_230,uVar5,2,pWVar10,iVar6 - iVar4,0);
      uStackY_2d0 = 0x18005add9;
      uVar5 = FUN_180006cd0((longlong *)&local_230,0x25,(uVar5 - 2) + (iVar6 - iVar4),0xffffffff,
                            '\0');
      pWVar10 = (LPCWSTR)(ulonglong)local_228;
      local_238 = pWVar10;
      puVar8 = local_230;
      uVar27 = local_228;
    }
    uVar5 = local_1d0[(ulonglong)*(byte *)(&local_150 + uVar14 * 7) * 2];
    uVar18 = (int)param_5[1] - uVar5;
    if (((int)uVar18 < 0) ||
       (uVar19 = local_1d0[(ulonglong)*(byte *)(&local_150 + uVar14 * 7) * 2 + 1] - uVar5,
       uVar18 <= local_1d0[(ulonglong)*(byte *)(&local_150 + uVar14 * 7) * 2 + 1] - uVar5)) {
      uVar19 = uVar18;
    }
    lVar7 = *param_5;
    local_1f0 = (char)param_5[2];
    local_1ef = 0;
    if ((int)uVar19 < 1) {
LAB_18005ae71:
      local_200 = (char *)&DAT_180089844;
      pcVar11 = (char *)&DAT_180089844;
      local_1f8 = 0;
    }
    else {
      uStackY_2d0 = 0x18005ae46;
      local_1f8._4_4_ = uVar19 + 0x10;
      pcVar11 = malloc((ulonglong)(uVar19 + 0x10));
      if (pcVar11 == (char *)0x0) goto LAB_18005ae71;
      local_1f8 = CONCAT44(local_1f8._4_4_,uVar19);
      pcVar11[uVar19] = '\0';
      uStackY_2d0 = 0x18005ae68;
      local_200 = pcVar11;
      memcpy(pcVar11,(void *)((int)uVar5 + lVar7),(ulonglong)uVar19);
      uVar21 = uVar19;
    }
    if (uVar21 != 0) {
      local_58 = (longlong)&local_130 + uVar14 * 0x38;
      local_257 = -0x37;
      do {
        local_257 = local_257 + -1;
        if (local_257 == '\0') {
          if (pcVar11 != (char *)&DAT_180089844) {
LAB_18005ba8c:
            uStackY_2d0 = 0x18005ba92;
            free(pcVar11);
          }
LAB_18005ba92:
          puVar8 = local_230;
          if (local_230 != &DAT_180089844) {
LAB_18005b98f:
            uStackY_2d0 = 0x18005b995;
            free(puVar8);
          }
          goto LAB_18005b99c;
        }
        uStackY_2d0 = 0x18005aed4;
        FUN_1800068f0((longlong *)&local_200,"$","\\$");
        pcVar11 = local_200;
        uStackY_2d0 = 0x18005aef6;
        FUN_18005a250((longlong *)local_170,&DAT_18008e360,0x58,local_200);
        local_198[0] = 0;
        uStackY_2d0 = 0x18005af0c;
        local_178 = FUN_180064bd0(local_198,local_170[0],1);
        if (local_198[0] == 0) {
LAB_18005ba75:
          if (local_170[0] != (byte *)&DAT_180089844) {
            uStackY_2d0 = 0x18005ba84;
            free(local_170[0]);
          }
          if (pcVar11 != (char *)&DAT_180089844) goto LAB_18005ba8c;
          goto LAB_18005ba92;
        }
        uStackY_2d0 = 0x18005af34;
        uVar9 = FUN_180067b20(local_198,(char *)*param_5,6,(int *)local_1d0,0);
        local_178 = (int)uVar9;
        if (local_178 != 0) {
LAB_18005ba66:
          if (local_198[0] != 0) {
            uStackY_2d0 = 0x18005ba75;
            FUN_180065cc0(local_198);
          }
          goto LAB_18005ba75;
        }
        uVar21 = local_1b8;
        uVar27 = local_1b4;
        if (-1 < (int)local_1d0[2]) {
          uVar21 = local_1d0[2];
          uVar27 = local_1d0[3];
        }
        if (((int)local_1c0 < 0) && (local_1a8 < 0)) {
          cVar26 = '\0';
        }
        else {
          cVar26 = '\x01';
        }
        uStackY_2d0 = 0x18005af80;
        iVar4 = FUN_18000b390(param_5,uVar27,cVar26);
        if (iVar4 < 1) goto LAB_18005ba66;
        uStackY_2d0 = 0x18005afa7;
        iVar6 = FUN_180006cd0((longlong *)&local_200,0x2e,0,0xffffffff,'\0');
        pcVar23 = "var %.*s;\n%.*s";
        if (-1 < iVar6) {
          pcVar23 = "%.*s;\n%.*s";
        }
        uVar21 = (iVar4 - uVar21) + uVar27;
        uStackY_2d0 = 0x18005afff;
        plVar12 = FUN_18005a250((longlong *)&local_270,pcVar23,
                                (ulonglong)((uint)local_210 + 10 + uVar21),(ulonglong)uVar21);
        if (local_218 != &DAT_180089844) {
          uStackY_2d0 = 0x18005b011;
          free(local_218);
        }
        local_208 = CONCAT11(local_208._1_1_,(char)plVar12[2]);
        if (*(int *)((longlong)plVar12 + 0xc) == 0) {
          local_218 = &DAT_180089844;
          local_210 = 0;
        }
        else {
          local_218 = (undefined8 *)*plVar12;
          local_210 = CONCAT44(*(int *)((longlong)plVar12 + 0xc),(int)plVar12[1]);
          plVar12[1] = 0;
          *plVar12 = (longlong)&DAT_180089844;
        }
        if (local_270 != (LPCWSTR)&DAT_180089844) {
          uStackY_2d0 = 0x18005b056;
          free(local_270);
        }
        puVar24 = &DAT_180089844;
        local_250 = &DAT_180089844;
        uVar14 = 0;
        local_248 = 0;
        local_240 = 0;
        iVar6 = 0;
        if (cVar26 != '\0') {
          uStackY_2d0 = 0x18005b0a3;
          local_1d0[0] = uVar27;
          local_1d0[1] = iVar4 + uVar27;
          uVar9 = FUN_180067b20(&DAT_18008e568,(char *)*param_5,6,(int *)local_1d0,4);
          _DAT_18008e588 = (int)uVar9;
          if (_DAT_18008e588 == 0) {
            uVar21 = (uint)local_1f8;
            uVar15 = local_1f8 & 0xffffffff;
            _DAT_18008e588 = 0;
            do {
              uVar5 = local_1bc - local_1c0;
              if ((int)local_1c0 < 0) {
                pcVar23 = (char *)0x0;
              }
              else {
                pcVar23 = (char *)((longlong)(int)local_1c0 + *param_5);
              }
              if (uVar21 == uVar5) {
                uStackY_2d0 = 0x18005b0f2;
                iVar6 = strncmp(pcVar11,pcVar23,uVar15);
                if (iVar6 != 0) goto LAB_18005b0fa;
              }
              else {
LAB_18005b0fa:
                if ((int)uVar14 != 0) {
                  uVar18 = (int)uVar14 + 2;
                  uVar20 = uVar14;
                  if (local_248._4_4_ < uVar18) {
                    uStackY_2d0 = 0x18005b110;
                    uVar18 = FUN_180006060(&local_250,uVar18);
                    uVar14 = local_248 & 0xffffffff;
                    uVar20 = uVar14;
                    puVar24 = local_250;
                    if (uVar18 == 0) goto LAB_18005b12d;
                  }
                  uVar18 = (int)uVar20 + 1;
                  uVar14 = (ulonglong)uVar18;
                  local_248 = CONCAT44(local_248._4_4_,uVar18);
                  *(undefined1 *)(uVar20 + (longlong)puVar24) = 0x2c;
                  *(undefined1 *)(uVar14 + (longlong)puVar24) = 0;
                }
LAB_18005b12d:
                if (0 < (int)uVar5) {
                  uVar18 = uVar5 + 1 + (int)uVar14;
                  if (local_248._4_4_ < uVar18) {
                    uStackY_2d0 = 0x18005b145;
                    uVar18 = FUN_180006060(&local_250,uVar18);
                    uVar14 = local_248 & 0xffffffff;
                    puVar24 = local_250;
                    if (uVar18 == 0) goto LAB_18005b16a;
                  }
                  pvVar17 = (void *)(uVar14 + (longlong)puVar24);
                  uVar18 = (int)uVar14 + uVar5;
                  uVar14 = (ulonglong)uVar18;
                  local_248 = CONCAT44(local_248._4_4_,uVar18);
                  *(undefined1 *)((ulonglong)uVar5 + (longlong)pvVar17) = 0;
                  uStackY_2d0 = 0x18005b16a;
                  memcpy(pvVar17,pcVar23,(ulonglong)uVar5);
                }
LAB_18005b16a:
                pcVar13 = pcVar23 + uVar5;
                for (; pcVar23 < pcVar13; pcVar23 = pcVar23 + 1) {
                  if (*pcVar23 == '.') {
                    uVar5 = (int)uVar14 + 3;
                    uVar20 = uVar14;
                    if (local_248._4_4_ < uVar5) {
                      uStackY_2d0 = 0x18005b195;
                      uVar5 = FUN_180006060(&local_250,uVar5);
                      uVar14 = local_248 & 0xffffffff;
                      uVar20 = uVar14;
                      puVar24 = local_250;
                      if (uVar5 == 0) break;
                    }
                    uVar5 = (int)uVar20 + 2;
                    uVar14 = (ulonglong)uVar5;
                    local_248 = CONCAT44(local_248._4_4_,uVar5);
                    *(undefined1 *)(uVar20 + 2 + (longlong)puVar24) = 0;
                    *(undefined2 *)(uVar20 + (longlong)puVar24) = 0x2928;
                    break;
                  }
                }
              }
              local_1d0[0] = local_1d0[1];
              uStackY_2d0 = 0x18005b1e8;
              local_1d0[1] = iVar4 + uVar27;
              uVar9 = FUN_180067b20(&DAT_18008e568,(char *)*param_5,6,(int *)local_1d0,4);
              _DAT_18008e588 = (int)uVar9;
            } while (_DAT_18008e588 == 0);
            iVar6 = 0;
            if ((int)uVar14 != 0) {
              uVar21 = (int)uVar14 + 3;
              if (local_248._4_4_ < uVar21) {
                uStackY_2d0 = 0x18005b20c;
                uVar21 = FUN_180006060(&local_250,uVar21);
                uVar14 = local_248 & 0xffffffff;
                puVar24 = local_250;
                iVar6 = (int)local_248;
                if (uVar21 == 0) goto LAB_18005b22a;
              }
              iVar6 = (int)uVar14 + 2;
              *(undefined1 *)(uVar14 + 2 + (longlong)puVar24) = 0;
              *(undefined2 *)(uVar14 + (longlong)puVar24) = 0xa3b;
            }
          }
        }
LAB_18005b22a:
        puVar8 = local_230;
        uVar27 = (uint)local_238;
        uStackY_2d0 = 0x18005b296;
        FUN_18005a250((longlong *)&local_1e8,&DAT_18008e4a0,
                      (ulonglong)(uVar27 + 0xc1 + (uint)local_210 + *(int *)(local_58 + 8) + iVar6),
                      &DAT_18008e420);
        local_270 = (LPCWSTR)&DAT_180089844;
        local_268 = 0;
        local_260 = 0xff;
        uStackY_2d0 = 0x18005b2d1;
        FUN_180007aa0((longlong *)&local_270,local_1e8,local_1e0,local_1d8,0);
        pWVar10 = local_270;
        uStackY_2d0 = 0x18005b2e2;
        uVar14 = FUN_180004260(local_1a0);
        if (pWVar10 != (LPCWSTR)&DAT_180089844) {
          uStackY_2d0 = 0x18005b2f5;
          free(pWVar10 + -2);
        }
        if ((char)uVar14 != '\0') {
          local_270 = (LPCWSTR)&DAT_180089844;
          local_268 = 0;
          local_260 = 0;
          uVar21 = 0;
          if ((0 < (int)(local_1e0 + 200)) && (local_1e0 + 0xc9 != 0)) {
            uStackY_2d0 = 0x18005b336;
            FUN_180006060(&local_270,local_1e0 + 0xc9);
            uVar21 = (uint)local_268;
          }
          uVar15 = 0;
          local_1d0[0] = 0;
          uStackY_2d0 = 0x18005b368;
          local_1d0[1] = local_1e0;
          uVar9 = FUN_180067b20(&DAT_18008e590,(char *)local_1e8,6,(int *)local_1d0,4);
          _DAT_18008e5b0 = (int)uVar9;
          if (_DAT_18008e5b0 == 0) {
            _DAT_18008e5b0 = 0;
            do {
              uVar27 = (uint)uVar15;
              if ((int)local_1c0 < 0) {
                uVar5 = local_1d0[0] - uVar27;
                if (local_1e0 < uVar27) {
                  puVar8 = &DAT_180089844;
                }
                else {
                  puVar8 = (undefined8 *)(uVar15 + (longlong)local_1e8);
                }
                if (0 < (int)uVar5) {
                  uVar18 = uVar21 + 1 + uVar5;
                  uVar27 = uVar21;
                  if (local_268._4_4_ < uVar18) {
                    uStackY_2d0 = 0x18005b4ec;
                    uVar18 = FUN_180006060(&local_270,uVar18);
                    uVar21 = (uint)local_268;
                    uVar27 = (uint)local_268;
                    if (uVar18 == 0) goto LAB_18005b510;
                  }
                  uVar21 = uVar27 + uVar5;
                  local_268 = CONCAT44(local_268._4_4_,uVar21);
                  *(undefined1 *)
                   ((ulonglong)uVar5 + (longlong)((ulonglong)uVar27 + (longlong)local_270)) = 0;
                  uStackY_2d0 = 0x18005b510;
                  memcpy((void *)((ulonglong)uVar27 + (longlong)local_270),puVar8,(ulonglong)uVar5);
                }
LAB_18005b510:
                if (uVar21 + 3 <= local_268._4_4_) {
LAB_18005b52b:
                  *(undefined1 *)((ulonglong)uVar21 + 2 + (longlong)local_270) = 0;
                  *(undefined2 *)((ulonglong)uVar21 + (longlong)local_270) = 0x7b7d;
                  goto LAB_18005b542;
                }
                uStackY_2d0 = 0x18005b523;
                uVar21 = FUN_180006060(&local_270,uVar21 + 3);
                if (uVar21 != 0) {
                  uVar21 = (uint)local_268;
                  goto LAB_18005b52b;
                }
LAB_18005b598:
                uVar21 = (uint)local_268;
              }
              else {
                uVar5 = local_1d0[1] - uVar27;
                if (local_1e0 < uVar27) {
                  puVar8 = &DAT_180089844;
                }
                else {
                  puVar8 = (undefined8 *)(uVar15 + (longlong)local_1e8);
                }
                puVar24 = (undefined8 *)((longlong)local_1e8 + (ulonglong)local_1c0);
                if (local_1e0 < local_1c0) {
                  puVar24 = &DAT_180089844;
                }
                uVar27 = local_1bc - local_1c0;
                if (0 < (int)uVar5) {
                  uVar19 = uVar21 + 1 + uVar5;
                  uVar18 = uVar21;
                  if (local_268._4_4_ < uVar19) {
                    uStackY_2d0 = 0x18005b3d4;
                    uVar19 = FUN_180006060(&local_270,uVar19);
                    uVar21 = (uint)local_268;
                    uVar18 = (uint)local_268;
                    if (uVar19 == 0) goto LAB_18005b3f8;
                  }
                  uVar21 = uVar18 + uVar5;
                  local_268 = CONCAT44(local_268._4_4_,uVar21);
                  *(undefined1 *)
                   ((longlong)((ulonglong)uVar18 + (longlong)local_270) + (ulonglong)uVar5) = 0;
                  uStackY_2d0 = 0x18005b3f8;
                  memcpy((void *)((ulonglong)uVar18 + (longlong)local_270),puVar8,(ulonglong)uVar5);
                }
LAB_18005b3f8:
                if (local_268._4_4_ < uVar21 + 0xb) {
                  uStackY_2d0 = 0x18005b40b;
                  uVar5 = FUN_180006060(&local_270,uVar21 + 0xb);
                  uVar21 = (uint)local_268;
                  if (uVar5 != 0) goto LAB_18005b417;
                }
                else {
LAB_18005b417:
                  local_268 = CONCAT44(local_268._4_4_,uVar21 + 10);
                  builtin_strncpy((char *)((ulonglong)uVar21 + (longlong)local_270),"$$catcher(",0xb
                                 );
                  uVar21 = uVar21 + 10;
                }
                if (0 < (int)uVar27) {
                  uVar18 = uVar27 + 1 + uVar21;
                  uVar5 = uVar21;
                  if (local_268._4_4_ < uVar18) {
                    uStackY_2d0 = 0x18005b45b;
                    uVar18 = FUN_180006060(&local_270,uVar18);
                    uVar21 = (uint)local_268;
                    uVar5 = (uint)local_268;
                    if (uVar18 == 0) goto LAB_18005b481;
                  }
                  uVar21 = uVar5 + uVar27;
                  local_268 = CONCAT44(local_268._4_4_,uVar21);
                  *(undefined1 *)
                   ((ulonglong)uVar27 + (longlong)((ulonglong)uVar5 + (longlong)local_270)) = 0;
                  uStackY_2d0 = 0x18005b481;
                  memcpy((void *)((ulonglong)uVar5 + (longlong)local_270),puVar24,(ulonglong)uVar27)
                  ;
                }
LAB_18005b481:
                if (local_268._4_4_ < uVar21 + 3) {
                  uStackY_2d0 = 0x18005b494;
                  uVar21 = FUN_180006060(&local_270,uVar21 + 3);
                  if (uVar21 == 0) goto LAB_18005b598;
                  uVar21 = (uint)local_268;
                }
                *(undefined1 *)((ulonglong)uVar21 + 2 + (longlong)local_270) = 0;
                *(undefined2 *)((ulonglong)uVar21 + (longlong)local_270) = 0x3b29;
LAB_18005b542:
                local_268 = CONCAT44(local_268._4_4_,uVar21 + 2);
                uVar21 = uVar21 + 2;
              }
              uVar27 = local_1d0[1];
              uVar15 = (ulonglong)local_1d0[1];
              local_1d0[0] = local_1d0[1];
              local_1d0[1] = local_1e0;
              uStackY_2d0 = 0x18005b574;
              uVar9 = FUN_180067b20(&DAT_18008e590,(char *)local_1e8,6,(int *)local_1d0,4);
              _DAT_18008e5b0 = (int)uVar9;
            } while (_DAT_18008e5b0 == 0);
            puVar24 = local_250;
            if (uVar27 <= local_1e0) goto LAB_18005b5a2;
            puVar8 = &DAT_180089844;
          }
          else {
LAB_18005b5a2:
            uVar27 = (uint)uVar15;
            puVar8 = (undefined8 *)(uVar15 + (longlong)local_1e8);
          }
          uVar27 = local_1e0 - uVar27;
          if (0 < (int)uVar27) {
            uVar18 = uVar21 + 1 + uVar27;
            uVar5 = uVar21;
            if (local_268._4_4_ < uVar18) {
              uStackY_2d0 = 0x18005b5c4;
              uVar18 = FUN_180006060(&local_270,uVar18);
              uVar21 = (uint)local_268;
              uVar5 = (uint)local_268;
              if (uVar18 == 0) goto LAB_18005b5e4;
            }
            uVar21 = uVar5 + uVar27;
            *(undefined1 *)((ulonglong)uVar27 + (longlong)((ulonglong)uVar5 + (longlong)local_270))
                 = 0;
            uStackY_2d0 = 0x18005b5e4;
            memcpy((void *)((ulonglong)uVar5 + (longlong)local_270),puVar8,(ulonglong)uVar27);
          }
LAB_18005b5e4:
          local_250 = &DAT_180089844;
          local_248 = 0;
          local_240 = 0xff;
          uStackY_2d0 = 0x18005b618;
          FUN_180007aa0((longlong *)&local_250,local_270,uVar21,(byte)local_260,0);
          puVar8 = local_250;
          uStackY_2d0 = 0x18005b629;
          uVar15 = FUN_180004260(local_1a0);
          if (puVar8 != &DAT_180089844) {
            uStackY_2d0 = 0x18005b63b;
            free((void *)((longlong)puVar8 + -4));
          }
          if ((char)uVar15 != '\0') {
            if (local_270 != (LPCWSTR)&DAT_180089844) {
              uStackY_2d0 = 0x18005b78b;
              free(local_270);
            }
            if (local_1e8 != (LPCWSTR)&DAT_180089844) {
              uStackY_2d0 = 0x18005b79a;
              free(local_1e8);
            }
            if (puVar24 != &DAT_180089844) {
              uStackY_2d0 = 0x18005b7a8;
              free(puVar24);
            }
            if (local_198[0] != 0) {
              uStackY_2d0 = 0x18005b7b7;
              FUN_180065cc0(local_198);
            }
            if (local_170[0] != (byte *)&DAT_180089844) {
              uStackY_2d0 = 0x18005b7c6;
              free(local_170[0]);
            }
            uVar27 = (uint)local_238;
            pcVar11 = local_200;
            break;
          }
          if (local_270 != (LPCWSTR)&DAT_180089844) {
            uStackY_2d0 = 0x18005b654;
            free(local_270);
          }
          uVar27 = (uint)local_238;
          puVar8 = local_230;
        }
        uStackY_2d0 = 0x18005b66c;
        plVar12 = FUN_180004540((longlong)local_1a0,(longlong *)local_50);
        if (local_200 != (char *)&DAT_180089844) {
          uStackY_2d0 = 0x18005b688;
          free(local_200);
        }
        local_1f0 = (char)plVar12[2];
        if (*(int *)((longlong)plVar12 + 0xc) == 0) {
          local_200 = (char *)&DAT_180089844;
          local_1f8 = 0;
          iVar4 = 0;
        }
        else {
          local_200 = (char *)*plVar12;
          iVar4 = (int)plVar12[1];
          plVar12[1] = 0;
          *plVar12 = (longlong)&DAT_180089844;
          local_1f8 = CONCAT44(*(int *)((longlong)plVar12 + 0xc),iVar4);
        }
        pcVar11 = local_200;
        if (local_50[0] != &DAT_180089844) {
          uStackY_2d0 = 0x18005b6db;
          free(local_50[0]);
        }
        if (iVar4 == 0) {
          if ((char)uVar14 == '\0') {
            if (local_1e8 != (LPCWSTR)&DAT_180089844) {
              uStackY_2d0 = 0x18005b94d;
              free(local_1e8);
            }
            if (puVar24 != &DAT_180089844) {
              uStackY_2d0 = 0x18005b95b;
              free(puVar24);
            }
            if (local_198[0] != 0) {
              uStackY_2d0 = 0x18005b96a;
              FUN_180065cc0(local_198);
            }
            if (local_170[0] != (byte *)&DAT_180089844) {
              uStackY_2d0 = 0x18005b979;
              free(local_170[0]);
            }
            if (pcVar11 != (char *)&DAT_180089844) {
              uStackY_2d0 = 0x18005b987;
              free(pcVar11);
            }
            if (puVar8 != &DAT_180089844) goto LAB_18005b98f;
            goto LAB_18005b99c;
          }
          if (local_1e8 != (LPCWSTR)&DAT_180089844) {
            uStackY_2d0 = 0x18005b7f9;
            free(local_1e8);
          }
          if (puVar24 != &DAT_180089844) {
            uStackY_2d0 = 0x18005b807;
            free(puVar24);
          }
          if (local_198[0] != 0) {
            uStackY_2d0 = 0x18005b816;
            FUN_180065cc0(local_198);
          }
          if (local_170[0] != (byte *)&DAT_180089844) {
            uStackY_2d0 = 0x18005b825;
            free(local_170[0]);
          }
          break;
        }
        if ((local_1a0[3] != 0) && (*(int *)(local_1a0[3] + 0x38) == -0x7ff5fe4a)) {
          uStackY_2d0 = 0x18005b71b;
          FUN_180006ba0((longlong *)&local_200,0,0,L"⹧",0xffffffff,0);
          pcVar11 = local_200;
          iVar4 = (uint)local_1f8;
        }
        if (local_1e8 != (LPCWSTR)&DAT_180089844) {
          uStackY_2d0 = 0x18005b738;
          free(local_1e8);
        }
        if (puVar24 != &DAT_180089844) {
          uStackY_2d0 = 0x18005b746;
          free(puVar24);
        }
        if (local_198[0] != 0) {
          uStackY_2d0 = 0x18005b755;
          FUN_180065cc0(local_198);
        }
        if (local_170[0] != (byte *)&DAT_180089844) {
          uStackY_2d0 = 0x18005b764;
          free(local_170[0]);
        }
        if (iVar4 == 0) break;
      } while( true );
    }
    puVar8 = local_230;
    uStackY_2d0 = 0x18005b875;
    FUN_18002a660((longlong *)&local_218,"function %s($$s){var $$r;%s;return $$r}\n",
                  (ulonglong)(*(int *)(&local_140 + (ulonglong)local_278 * 7) + 0x1e + uVar27),
                  (&local_148)[(ulonglong)local_278 * 7]);
    if (pcVar11 != (char *)&DAT_180089844) {
      uStackY_2d0 = 0x18005b883;
      free(pcVar11);
    }
    if (puVar8 != &DAT_180089844) {
      uStackY_2d0 = 0x18005b891;
      free(puVar8);
    }
    local_278 = local_278 + 1;
  } while (local_278 < 3);
  uStackY_2d0 = 0x18005b8c5;
  FUN_180006ba0((longlong *)&local_218,0,0,(LPCWSTR)&DAT_18008e4e0,0xffffffff,0);
  uStackY_2d0 = 0x18005b8d2;
  sVar16 = strlen("var $$$=[$$lgFvt,$$lgAsa];\n");
  iVar4 = (int)sVar16;
  if (0 < iVar4) {
    uVar21 = (uint)local_210 + 1 + iVar4;
    if (local_210._4_4_ < uVar21) {
      uStackY_2d0 = 0x18005b8f1;
      uVar21 = FUN_180006060(&local_218,uVar21);
      if (uVar21 == 0) goto LAB_18005b91b;
    }
    uVar14 = (ulonglong)(uint)local_210;
    local_210 = CONCAT44(local_210._4_4_,(uint)local_210 + iVar4);
    *(undefined1 *)((sVar16 & 0xffffffff) + (longlong)(uVar14 + (longlong)local_218)) = 0;
    uStackY_2d0 = 0x18005b91b;
    memcpy((void *)(uVar14 + (longlong)local_218),"var $$$=[$$lgFvt,$$lgAsa];\n",sVar16 & 0xffffffff
          );
  }
LAB_18005b91b:
  uStackY_2d0 = 0x18005b933;
  uVar14 = FUN_18005a4b0((short)param_3,0,param_4,&local_218);
  uVar3 = (undefined1)uVar14;
LAB_18005ba13:
  if (local_218 != &DAT_180089844) {
    uStackY_2d0 = 0x18005ba59;
    free(local_218);
  }
  return uVar3;
}


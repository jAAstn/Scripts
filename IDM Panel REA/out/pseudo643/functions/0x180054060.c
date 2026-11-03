// rea decompile_all
// name: FUN_180054060
// address: 0x180054060
// body: available
// range: 0x180054060-0x180054a84 inclusive
// range: 0x180054a90-0x1800563a6 inclusive
// non_contiguous: true
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


/* WARNING: Globals starting with '_' overlap smaller symbols at the same address */

ulonglong FUN_180054060(ulonglong param_1,int param_2,undefined8 *param_3,char param_4,int param_5)

{
  int *piVar1;
  void *_Dst;
  ulonglong *puVar2;
  undefined8 **ppuVar3;
  char cVar4;
  bool bVar5;
  bool bVar6;
  uint uVar7;
  uint uVar8;
  int iVar9;
  undefined8 *in_RAX;
  undefined8 *extraout_RAX;
  undefined8 *puVar10;
  size_t sVar11;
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
  longlong extraout_RAX_19;
  longlong extraout_RAX_20;
  longlong extraout_RAX_21;
  longlong extraout_RAX_22;
  longlong *plVar12;
  longlong extraout_RAX_23;
  longlong extraout_RAX_24;
  longlong extraout_RAX_25;
  longlong extraout_RAX_26;
  undefined8 **ppuVar13;
  uint *puVar14;
  undefined4 extraout_var;
  undefined8 *extraout_RAX_27;
  undefined8 *extraout_RAX_28;
  undefined8 *extraout_RAX_29;
  undefined8 *extraout_RAX_30;
  undefined4 extraout_var_00;
  undefined8 *extraout_RAX_31;
  ushort uVar15;
  void *pvVar16;
  uint uVar17;
  ulonglong uVar18;
  _SYSTEMTIME *p_Var19;
  undefined1 *_Dst_00;
  undefined8 *puVar20;
  longlong lVar21;
  int iVar22;
  ulonglong uVar23;
  undefined8 uVar24;
  longlong lVar25;
  LPCWSTR pWVar26;
  byte bVar27;
  char *pcVar28;
  char *pcVar29;
  undefined4 uVar30;
  undefined4 uVar31;
  undefined8 local_res8;
  int local_res10;
  undefined8 *local_res18;
  _SYSTEMTIME local_2d8;
  uint local_2c8;
  undefined8 local_2c0;
  undefined8 uStack_2b8;
  undefined1 local_2b0;
  undefined1 local_2af;
  uint local_2a8;
  undefined8 local_2a0;
  ulonglong uStack_298;
  ushort local_290;
  LPCWSTR local_288;
  undefined8 local_280;
  undefined2 local_278;
  uint *local_270;
  ulonglong uStack_268;
  undefined8 local_260;
  size_t local_258;
  uint local_248;
  undefined4 local_244;
  undefined1 local_240;
  undefined4 local_23c;
  undefined *local_238;
  undefined8 local_230;
  undefined8 local_228;
  undefined8 local_220;
  undefined8 local_218;
  undefined4 local_210;
  longlong local_208;
  char *local_200;
  int local_1f8;
  char *local_1e8;
  ulonglong uStack_1e0;
  undefined8 *local_1d8;
  undefined8 local_1d0;
  undefined2 local_1c8;
  char *local_1c0;
  undefined8 **local_1b8;
  undefined8 *local_1a8;
  uint uStack_1a0;
  undefined4 uStack_19c;
  undefined8 *local_198;
  uint local_190;
  char local_188;
  longlong local_180;
  uint uStack_178;
  undefined4 uStack_174;
  undefined8 *local_168;
  undefined8 local_160;
  undefined2 local_158;
  void *local_150;
  undefined8 local_148;
  undefined8 local_140;
  undefined1 local_138;
  undefined4 local_134;
  undefined4 local_130;
  undefined4 local_12c;
  uint local_128;
  undefined8 *local_120;
  undefined4 local_118;
  undefined1 local_110 [8];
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
  undefined1 local_b0;
  undefined8 local_a8;
  undefined1 local_a0;
  undefined8 local_98;
  undefined1 local_90;
  undefined8 local_88;
  undefined1 local_80;
  undefined8 local_78;
  undefined *local_68 [5];
  undefined *local_40;
  
  local_res18 = param_3;
  local_res8 = param_1;
  if (*(char *)(param_1 + 0x29) != '\0') {
    if ((undefined8 *)*param_3 != &DAT_180089844) {
      local_res10 = param_2;
      free((undefined8 *)*param_3);
      in_RAX = extraout_RAX;
    }
    goto LAB_180056394;
  }
  if (param_2 == 0) {
    in_RAX = *(undefined8 **)(param_1 + 0x10);
    lVar25 = in_RAX[4];
    piVar1 = (int *)(lVar25 + 0x20);
    *piVar1 = *piVar1 + 1;
    param_2 = *(int *)(lVar25 + 0x20);
  }
  local_res10 = param_2;
  if ((*(int *)(param_3 + 1) == 0) && ('\0' < *(char *)(param_1 + 0x28))) {
    uVar8 = *(uint *)(param_1 + 0xb0);
    pvVar16 = *(void **)(param_1 + 0xa8);
    *(undefined1 *)(param_3 + 2) = *(undefined1 *)(param_1 + 0xb8);
    if (((int)uVar8 < 1) ||
       ((*(uint *)((longlong)param_3 + 0xc) < uVar8 + 1 &&
        (uVar7 = FUN_180006060(param_3,uVar8 + 1), uVar7 == 0)))) {
      in_RAX = (undefined8 *)*param_3;
      *(undefined4 *)(param_3 + 1) = 0;
      *(undefined1 *)in_RAX = 0;
    }
    else {
      _Dst = (void *)*param_3;
      *(uint *)(param_3 + 1) = uVar8;
      *(undefined1 *)((ulonglong)uVar8 + (longlong)_Dst) = 0;
      in_RAX = memcpy(_Dst,pvVar16,(ulonglong)uVar8);
    }
  }
  lVar25 = DAT_1800898c0;
  if ((*(int *)(param_3 + 1) == 0) || (0xc < *(byte *)(param_1 + 0x28))) {
    if (param_4 == '\0') {
      iVar9 = FUN_180058950(param_1,param_2);
      in_RAX = (undefined8 *)CONCAT44(extraout_var_00,iVar9);
    }
    goto LAB_180056375;
  }
  if ((DAT_180090294 & 1) == 0) {
    DAT_180090294 = DAT_180090294 | 1;
    DAT_1800902a0 = 0x5c;
    _DAT_1800902b0 = 0x25;
    _DAT_1800902a8 = &DAT_18008b118;
    _DAT_1800902d8 = "WEB_CREATOR";
    _DAT_1800902b8 = &DAT_18008b2e0;
    _DAT_1800902e8 = &DAT_18007ae8c;
    _DAT_1800902c0 = 0x275;
    _DAT_1800902f8 = "1.20260708.06.00";
    _DAT_1800902c8 = 0;
    _DAT_180090408 = &DAT_18008b9a0;
    _DAT_1800902d0 = 0;
    _DAT_180090438 = &DAT_18007aecc;
    _DAT_180090448 = "2.20260918.01.00";
    _DAT_1800902e0 = 0xb;
    _DAT_1800902f0 = 2;
    _DAT_180090300 = 0x10;
    _DAT_180090308 = "Windows";
    _DAT_180090310 = 7;
    _DAT_180090318 = &DAT_18007aeb0;
    _DAT_180090320 = 4;
    _DAT_180090328 = 0;
    _DAT_180090330 = 0;
    _DAT_180090338 = 0;
    _DAT_180090340 = 0;
    DAT_180090348 = 0xc;
    _DAT_180090350 = 0;
    _DAT_180090358 = 0;
    _DAT_180090360 = 0;
    _DAT_180090368 = 0;
    _DAT_180090370 = 0;
    _DAT_180090378 = 0;
    _DAT_180090380 = "WEB_EMBEDDED_PLAYER";
    _DAT_180090388 = 0x13;
    _DAT_180090390 = 0;
    _DAT_180090398 = 0;
    _DAT_1800903a0 = 0;
    _DAT_1800903a8 = 0;
    _DAT_1800903b0 = 0;
    _DAT_1800903b8 = 0;
    _DAT_1800903c0 = 0;
    _DAT_1800903c8 = 0;
    _DAT_1800903d0 = 0;
    _DAT_1800903d8 = 0;
    _DAT_1800903e0 = 0;
    _DAT_1800903e8 = 0;
    DAT_1800903f0 = 0x1c;
    _DAT_1800903f8 = &DAT_18008b118;
    _DAT_180090400 = 0x25;
    _DAT_180090410 = 0x4f5;
    _DAT_180090418 = 0;
    _DAT_180090420 = 0;
    _DAT_180090428 = "WEB_EMBEDDED_PLAYER";
    _DAT_180090430 = 0x13;
    _DAT_180090440 = 2;
    _DAT_180090450 = 0x10;
    _DAT_180090458 = "Windows";
    _DAT_180090460 = 7;
    _DAT_180090468 = &DAT_18007aeb0;
    _DAT_180090470 = 4;
    _DAT_180090478 = 0;
    _DAT_180090480 = 0;
    _DAT_180090488 = 0;
    _DAT_180090490 = 0;
    DAT_180090498 = 0x8d;
    _DAT_1800904a0 = &DAT_18008b118;
    _DAT_1800904a8 = 0x25;
    _DAT_1800904b0 = &DAT_18008b2e0;
    _DAT_1800904b8 = 0x275;
    _DAT_1800904f0 = "5.20260114";
    _DAT_1800904c8 = 0x32;
    _DAT_180090578 = "VISIONOS";
    _DAT_1800904c0 = &DAT_18008c190;
    _DAT_180090588 = &DAT_18007af14;
    _DAT_1800904d0 = "TVHTML5";
    _DAT_180090598 = &DAT_18007af18;
    _DAT_1800904d8 = 7;
    _DAT_1800905a8 = "visionOS";
    _DAT_1800904e0 = &DAT_18007aef0;
    _DAT_1800905b8 = "26.5.23O471";
    _DAT_1800905c8 = "Apple";
    _DAT_1800905d8 = "RealityDevice17,1";
    _DAT_1800906b8 = &DAT_18008c2d0;
    _DAT_1800904e8 = 1;
    _DAT_1800904f8 = 10;
    _DAT_180090500 = 0;
    _DAT_180090508 = 0;
    _DAT_180090510 = 0;
    _DAT_180090518 = 0;
    _DAT_180090520 = 0;
    _DAT_180090528 = 0;
    _DAT_180090530 = 0;
    _DAT_180090538 = 0;
    DAT_180090540 = 0;
    _DAT_180090548 = &DAT_18008b118;
    _DAT_180090550 = 0x25;
    _DAT_180090558 = &DAT_18008b2e0;
    _DAT_180090560 = 0x275;
    _DAT_180090568 = &DAT_18008c250;
    _DAT_180090570 = 0x74;
    _DAT_180090580 = 8;
    _DAT_180090590 = 3;
    _DAT_1800905a0 = 4;
    _DAT_1800905b0 = 8;
    _DAT_1800905c0 = 0xb;
    _DAT_1800905d0 = 5;
    _DAT_1800905e0 = 0x11;
    DAT_1800905e8 = 0x80;
    _DAT_1800905f0 = 0;
    _DAT_1800905f8 = 0;
    _DAT_180090600 = 0;
    _DAT_180090608 = 0;
    _DAT_180090610 = &DAT_18008c250;
    _DAT_180090618 = 0x74;
    _DAT_180090620 = &DAT_18007af5c;
    _DAT_180090628 = 3;
    _DAT_180090630 = 0;
    _DAT_180090638 = 0;
    _DAT_180090640 = 0;
    _DAT_180090648 = 0;
    _DAT_180090650 = 0;
    _DAT_180090658 = 0;
    _DAT_180090660 = 0;
    _DAT_180090668 = 0;
    _DAT_180090670 = 0;
    _DAT_180090678 = 0;
    _DAT_180090680 = 0;
    _DAT_180090688 = 0;
    DAT_180090690 = 0x88;
    _DAT_180090698 = &DAT_18008b118;
    _DAT_1800906a0 = 0x25;
    _DAT_1800906a8 = &DAT_18008b2e0;
    _DAT_1800906b0 = 0x275;
    _DAT_1800906c0 = 0x6f;
    _DAT_1800906c8 = "ANDROID_VR";
    _DAT_1800906d0 = 10;
    _DAT_1800906d8 = &DAT_18007af6c;
    _DAT_1800906e8 = "1.65.12";
    _DAT_1800906f8 = "Android";
    _DAT_180090708 = &DAT_18007af80;
    _DAT_180090718 = "Oculus";
    _DAT_180090728 = "Quest 3";
    _DAT_180090790 = "7.20260114.12.00";
    _DAT_1800908e0 = "7.20260114.12.00";
    _DAT_1800906e0 = 2;
    _DAT_1800906f0 = 7;
    _DAT_180090700 = 7;
    _DAT_180090710 = 3;
    _DAT_180090720 = 6;
    _DAT_180090730 = 7;
    DAT_180090738 = 0x83;
    _DAT_180090740 = &DAT_18008b118;
    _DAT_180090748 = 0x25;
    _DAT_180090750 = &DAT_18008bea0;
    _DAT_180090758 = 0x2ec;
    _DAT_180090760 = &DAT_18008c190;
    _DAT_180090768 = 0x32;
    _DAT_180090770 = "TVHTML5";
    _DAT_180090778 = 7;
    _DAT_180090780 = &DAT_18007aef0;
    _DAT_180090788 = 1;
    _DAT_180090798 = 0x10;
    _DAT_1800907a0 = 0;
    _DAT_1800907a8 = 0;
    _DAT_1800907b0 = 0;
    _DAT_1800907b8 = 0;
    _DAT_1800907c0 = 0;
    _DAT_1800907c8 = 0;
    _DAT_1800907d0 = 0;
    _DAT_1800907d8 = 0;
    DAT_1800907e0 = 0x81;
    _DAT_1800907e8 = 0;
    _DAT_1800907f0 = 0;
    _DAT_1800907f8 = 0;
    _DAT_180090800 = 0;
    _DAT_180090808 = &DAT_18008c190;
    _DAT_180090810 = 0x32;
    _DAT_180090818 = "TVHTML5";
    _DAT_180090820 = 7;
    _DAT_180090828 = 0;
    _DAT_180090830 = 0;
    _DAT_180090838 = 0;
    _DAT_180090840 = 0;
    _DAT_180090848 = 0;
    _DAT_180090850 = 0;
    _DAT_180090858 = 0;
    _DAT_180090860 = 0;
    _DAT_180090868 = 0;
    _DAT_180090870 = 0;
    _DAT_180090878 = 0;
    _DAT_180090880 = 0;
    DAT_180090888 = 0x83;
    _DAT_180090890 = &DAT_18008b118;
    _DAT_180090898 = 0x25;
    _DAT_1800908a0 = &DAT_18008bea0;
    _DAT_1800908a8 = 0x2ec;
    _DAT_1800908b0 = &DAT_18008c190;
    _DAT_1800908b8 = 0x32;
    _DAT_1800908c0 = "TVHTML5";
    _DAT_1800908c8 = 7;
    _DAT_1800908d0 = &DAT_18007aef0;
    _DAT_1800908d8 = 1;
    _DAT_1800908e8 = 0x10;
    _DAT_1800908f0 = 0;
    _DAT_1800908f8 = 0;
    _DAT_180090900 = 0;
    _DAT_180090908 = 0;
    _DAT_180090910 = 0;
    _DAT_180090978 = &DAT_18007afac;
    _DAT_180090918 = 0;
    _DAT_180090988 = "2.20260918.00.00";
    _DAT_180090920 = 0;
    _DAT_180090928 = 0;
    DAT_180090930 = 8;
    _DAT_180090938 = &DAT_18008b118;
    _DAT_180090940 = 0x25;
    _DAT_180090948 = &DAT_18008b2e0;
    _DAT_180090950 = 0x275;
    _DAT_180090958 = &DAT_18008c1d0;
    _DAT_180090960 = 0x7f;
    _DAT_180090968 = &DAT_18007af5c;
    _DAT_180090970 = 3;
    _DAT_180090980 = 1;
    _DAT_180090990 = 0x10;
    _DAT_180090998 = 0;
    _DAT_1800909a0 = 0;
    _DAT_1800909a8 = 0;
    _DAT_1800909b0 = 0;
    _DAT_1800909b8 = 0;
    _DAT_1800909c0 = 0;
    _DAT_1800909c8 = 0;
    _DAT_1800909d0 = 0;
    DAT_1800909d8 = 0;
    _DAT_1800909e0 = 0;
    _DAT_1800909e8 = 0;
    _DAT_1800909f0 = 0;
    _DAT_1800909f8 = 0;
    _DAT_180090a00 = &DAT_18008c1d0;
    _DAT_180090a08 = 0x7f;
    _DAT_180090a10 = &DAT_18007af5c;
    _DAT_180090a18 = 3;
    _DAT_180090a20 = 0;
    _DAT_180090a28 = 0;
    _DAT_180090a30 = 0;
    _DAT_180090a38 = 0;
    _DAT_180090a40 = 0;
    _DAT_180090a48 = 0;
    _DAT_180090a50 = 0;
    _DAT_180090a58 = 0;
    _DAT_180090a60 = 0;
    _DAT_180090a68 = 0;
    _DAT_180090a70 = 0;
    _DAT_180090a78 = 0;
  }
  bVar27 = 0xc0;
  if (*(char *)(param_1 + 0x18c) != '\0') {
    bVar27 = 0x80;
  }
  param_5 = *(int *)(DAT_1800898c0 + 0x1198);
  do {
    if (param_5 == 0) {
      do {
        cVar4 = *(char *)(param_1 + 0x28);
        in_RAX = (undefined8 *)(longlong)cVar4;
        if ('\f' < cVar4) goto LAB_180056375;
        uVar8 = (int)cVar4 + 1;
        *(char *)(param_1 + 0x28) = (char)uVar8;
      } while (((&DAT_1800902a0)[(longlong)in_RAX * 0xa8] & bVar27) != 0);
    }
    else {
      uVar7 = (uint)*(byte *)(param_1 + 0x28);
      do {
        uVar8 = uVar7 + 1;
        cVar4 = (char)uVar7;
        uVar7 = uVar8 & 0xff;
      } while ((*(byte *)((longlong)&param_5 + ((longlong)(int)cVar4 >> 3)) >> ((int)cVar4 & 7U) & 1
               ) == 0);
      *(char *)(param_1 + 0x28) = (char)uVar8;
    }
    in_RAX = (undefined8 *)(ulonglong)uVar8;
    cVar4 = (char)uVar8;
    if ('\f' < cVar4) goto LAB_180056375;
    pcVar28 = (char *)(param_1 + 0xd8);
  } while ((*pcVar28 == '\0') &&
          (local_1c0 = pcVar28, ((&DAT_1800901f8)[(longlong)cVar4 * 0xa8] & 2) != 0));
  lVar21 = (longlong)cVar4 * 0xa8;
  local_208 = lVar21 + -0xa8;
  plVar12 = (longlong *)(param_1 + 0x10);
  if (((&DAT_1800901f8)[lVar21] & 1) == 0) {
    pcVar28 = (char *)(*(longlong *)
                        ((longlong)*(int *)(*(longlong *)(*plVar12 + 0x18) + 8) + 0x68 + *plVar12) +
                      0x360);
  }
  local_160 = 0;
  *(byte *)(param_1 + 0x2a) = (byte)(&DAT_1800901f8)[lVar21] >> 4 & 1;
  in_RAX = (undefined8 *)local_110;
  local_168 = &DAT_180089844;
  local_158 = 0;
  local_150 = (void *)0x0;
  local_140 = 0;
  local_148 = 0;
  local_138 = 0;
  local_134 = 0;
  local_130 = 0x9a;
  local_12c = 2;
  local_128 = 0x21;
  local_118 = 0;
  local_110[0] = 0;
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
  local_b0 = 0;
  local_a8 = 0;
  local_a0 = 0;
  local_98 = 0;
  local_90 = 0;
  local_88 = 0;
  local_80 = 0;
  local_78 = 0;
  local_1c0 = pcVar28;
  local_120 = in_RAX;
  if (*(int *)(&DAT_180090208 + lVar21) == 0) {
    if (cVar4 == '\x02') {
      FUN_18005a250((longlong *)&local_200,&DAT_18008b178,0x3c,*param_3);
      FUN_1800444c0((longlong)&local_168,6,(undefined8 **)&local_200);
      FUN_1800444c0((longlong)&local_168,0x36,
                    (undefined8 **)
                    ((longlong)*(int *)(*(longlong *)(*plVar12 + 0x18) + 0xc) + 0xa0 + *plVar12));
      FUN_1800443f0((longlong)&local_168,0x32,&DAT_18008b1a8,0x17);
      FUN_1800444c0((longlong)&local_168,0x33,
                    (undefined8 **)
                    ((longlong)*(int *)(*(longlong *)(*plVar12 + 0x18) + 0xc) + 0x58 + *plVar12));
      FUN_1800444c0((longlong)&local_168,0x7a,
                    (undefined8 **)
                    ((longlong)*(int *)(*(longlong *)(*plVar12 + 0x18) + 8) + 0x98 + *plVar12));
      if (*(uint *)(DAT_1800898c0 + 0x118c) < 0x62b0b00) {
        ppuVar13 = (undefined8 **)
                   FUN_18005a250((longlong *)&local_1d8,"Referer: %s\r\n",0x26,&DAT_18008b1a8);
        FUN_1800444c0((longlong)&local_168,0x3b,ppuVar13);
        if (local_1d8 != &DAT_180089844) {
          free(local_1d8);
        }
      }
      plVar12 = (longlong *)(param_1 + 0x10);
      if (local_200 != (char *)&DAT_180089844) {
        free(local_200);
      }
      goto LAB_18005630f;
    }
    if (cVar4 == '\t') {
      FUN_180044390((longlong)&local_168,0x10);
      FUN_1800443f0((longlong)&local_168,6,&DAT_18008b0f8,0x1a);
      ppuVar13 = (undefined8 **)(param_1 + 0xc0);
      local_2d8._0_8_ = *(undefined8 *)(&DAT_1800902c8 + local_208);
      uVar23 = *(ulonglong *)(&DAT_1800902d0 + local_208);
      *(undefined1 *)(param_1 + 0xd0) = 0;
      iVar9 = (int)uVar23;
      local_2d8._8_8_ = uVar23;
      if ((iVar9 < 1) ||
         ((*(uint *)(param_1 + 0xcc) < iVar9 + 1U &&
          (uVar8 = FUN_180006060(ppuVar13,iVar9 + 1U), uVar8 == 0)))) {
        *(undefined4 *)(param_1 + 200) = 0;
        *(undefined1 *)*ppuVar13 = 0;
      }
      else {
        puVar20 = *ppuVar13;
        *(int *)(param_1 + 200) = iVar9;
        *(undefined1 *)((longlong)puVar20 + (uVar23 & 0xffffffff)) = 0;
        memcpy(puVar20,(void *)local_2d8._0_8_,uVar23 & 0xffffffff);
      }
      FUN_1800444c0((longlong)&local_168,0x36,ppuVar13);
      ppuVar13 = (undefined8 **)
                 ((longlong)*(int *)(*(longlong *)(*(longlong *)(param_1 + 0x10) + 0x18) + 8) + 0x98
                 + *(longlong *)(param_1 + 0x10));
LAB_1800562fe:
      plVar12 = (longlong *)(param_1 + 0x10);
      FUN_1800444c0((longlong)&local_168,0x7a,ppuVar13);
      goto LAB_18005630f;
    }
    if ((cVar4 == '\x06') || (cVar4 == '\f')) {
      plVar12 = (longlong *)(param_1 + 0x90);
      if (*(int *)(param_1 + 0x98) == 0) {
        *(undefined1 *)(param_1 + 0x28) = 0xff;
        goto LAB_180056375;
      }
      puVar14 = FUN_18000cc60((uint *)&local_res8,plVar12,&DAT_18008b048,"source");
      in_RAX = FUN_18000ce00(&local_200,plVar12,puVar14);
      if (local_1f8 == 0x11) {
        iVar9 = strncmp(local_200,"yt_live_broadcast",0x11);
        in_RAX = (undefined8 *)CONCAT44(extraout_var,iVar9);
        if (iVar9 != 0) goto LAB_18005609b;
        bVar5 = true;
      }
      else {
LAB_18005609b:
        bVar5 = false;
      }
      if (local_200 != (char *)&DAT_180089844) {
        free(local_200);
        in_RAX = extraout_RAX_27;
      }
      if (bVar5) goto LAB_1800560b1;
      FUN_18000cc60((uint *)&local_res8,plVar12,&DAT_18008b048,"n");
      if (local_res8._4_4_ < 1) {
LAB_18005624d:
        local_128 = local_128 | 0x20;
        FUN_1800444c0((longlong)&local_168,6,(undefined8 **)(param_1 + 0x90));
        ppuVar13 = (undefined8 **)(param_1 + 0xc0);
        local_2d8._0_8_ = *(undefined8 *)(&DAT_1800902c8 + local_208);
        uVar8 = (uint)*(ulonglong *)(&DAT_1800902d0 + local_208);
        local_2d8._8_8_ = *(undefined8 *)(&DAT_1800902d0 + local_208);
        *(undefined1 *)(param_1 + 0xd0) = 0;
        if (((int)uVar8 < 1) ||
           ((*(uint *)(param_1 + 0xcc) < uVar8 + 1 &&
            (uVar7 = FUN_180006060(ppuVar13,uVar8 + 1), uVar7 == 0)))) {
          *(undefined4 *)(param_1 + 200) = 0;
          *(undefined1 *)*ppuVar13 = 0;
        }
        else {
          puVar20 = *ppuVar13;
          *(uint *)(param_1 + 200) = uVar8;
          *(undefined1 *)((longlong)puVar20 + (ulonglong)uVar8) = 0;
          memcpy(puVar20,(void *)local_2d8._0_8_,(ulonglong)uVar8);
        }
        FUN_1800444c0((longlong)&local_168,0x36,ppuVar13);
        ppuVar13 = (undefined8 **)
                   (*(longlong *)(param_1 + 0x10) + 0x98 +
                   (longlong)*(int *)(*(longlong *)(*(longlong *)(param_1 + 0x10) + 0x18) + 8));
        goto LAB_1800562fe;
      }
      FUN_18000ce00(&local_288,plVar12,(uint *)&local_res8);
      if ((uint)local_280 == 0) {
LAB_18005623e:
        if (local_288 != (LPCWSTR)&DAT_180089844) {
          free(local_288);
        }
        goto LAB_18005624d;
      }
      in_RAX = (undefined8 *)(DAT_1800898c0 + 0x2098);
      puVar20 = (undefined8 *)*in_RAX;
      if ((puVar20 != in_RAX) && (puVar20 != (undefined8 *)0x0)) {
        while (*(short *)((longlong)puVar20 + 0x66) != *(short *)(param_1 + 0x188)) {
          in_RAX = (undefined8 *)*puVar20;
          if ((in_RAX == (undefined8 *)puVar20[2]) ||
             (puVar20 = in_RAX, in_RAX == (undefined8 *)0x0)) goto LAB_180056167;
        }
        if (*(int *)((longlong)puVar20 + 0x3c) != 0) {
          FUN_1800042b0((longlong *)
                        (*(longlong *)(*(longlong *)(*(longlong *)(param_1 + 0x10) + 0x20) + 0x18) +
                        0x20c8),*(LPCWSTR *)((longlong)puVar20 + 0x34),(longlong *)&local_288,
                        &PTR_DAT_180088028);
          GetSystemTime((LPSYSTEMTIME)&local_2a0);
          uVar15 = ((WORD)local_2a0 - 0x7d1) * 0xc + local_2a0._2_2_;
          in_RAX = (undefined8 *)(ulonglong)uVar15;
          uVar15 = uVar15 * 0x1f + -0x20 + local_2a0._6_2_;
          if (*(ushort *)((longlong)puVar20 + 0x6a) < uVar15) {
            *(ushort *)((longlong)puVar20 + 0x6a) = uVar15;
            in_RAX = (undefined8 *)FUN_18005c0f0((longlong)puVar20,(byte *)0x0,0,'\0');
          }
          if ((uint)local_280 != 0) {
            FUN_180006ba0((longlong *)(param_1 + 0x90),(uint)local_res8,local_res8 >> 0x20,local_288
                          ,(uint)local_280,(byte)local_278);
            goto LAB_18005623e;
          }
        }
      }
LAB_180056167:
      if (local_288 != (LPCWSTR)&DAT_180089844) {
        free(local_288);
        in_RAX = extraout_RAX_30;
      }
      goto LAB_1800560b5;
    }
  }
  else {
    bVar27 = (&DAT_1800901f8)[lVar21];
    if ((bVar27 & 8) == 0) {
      local_1b8 = (undefined8 **)(pcVar28 + 0x68);
    }
    else {
      local_1b8 = (undefined8 **)
                  ((longlong)*(int *)(*(longlong *)(*plVar12 + 0x18) + 0xc) + 0x58 + *plVar12);
    }
    puVar20 = (undefined8 *)(&DAT_180090250 + lVar21);
    uVar30 = *(undefined4 *)puVar20;
    uVar31 = *(undefined4 *)(lVar21 + 0x180090254);
    local_1e8 = (char *)*puVar20;
    local_2d8._0_8_ = *puVar20;
    piVar1 = (int *)(lVar21 + 0x180090258);
    iVar9 = *piVar1;
    uStack_1e0 = *(ulonglong *)piVar1;
    local_2d8._8_8_ = *(undefined8 *)piVar1;
    local_180 = 0;
    local_258 = 0;
    uStack_178 = 0;
    local_2a0 = (undefined8 *)0x0;
    uStack_298 = uStack_298 & 0xffffffff00000000;
    local_1a8 = (undefined8 *)0x0;
    local_2c0 = (LPCWSTR)0x0;
    local_2c8 = 0;
    uStack_2b8 = uStack_2b8 & 0xffffffff00000000;
    local_270 = (uint *)0x0;
    uStack_268 = uStack_268 & 0xffffffff00000000;
    if ((bVar27 & 4) != 0) {
      uVar7 = FUN_180006cd0((longlong *)
                            (*(longlong *)
                              ((longlong)*(int *)(*(longlong *)(*plVar12 + 0x18) + 8) + 0x68 +
                              *plVar12) + 0x2f0),0x2f,0,0xffffffff,'\0');
      lVar25 = *(longlong *)
                ((longlong)*(int *)(*(longlong *)(*plVar12 + 0x18) + 8) + 0x68 + *plVar12);
      uVar8 = *(uint *)(lVar25 + 0x2f8);
      if ((int)uVar8 < 0) {
        uStack_178 = 0;
      }
      else {
        uStack_178 = uVar7;
        if (uVar8 <= uVar7) {
          uStack_178 = uVar8;
        }
      }
      local_180 = *(longlong *)(lVar25 + 0x2f0);
      uVar7 = uVar7 + 1;
      iVar22 = 0;
      if (-1 < (int)(uVar8 - uVar7)) {
        iVar22 = uVar8 - uVar7;
      }
      if (uVar8 < uVar7) {
        local_2a0 = &DAT_180089844;
      }
      else {
        local_2a0 = (undefined8 *)((ulonglong)uVar7 + local_180);
      }
      uStack_298 = CONCAT44(uStack_298._4_4_,iVar22);
      lVar25 = DAT_1800898c0;
    }
    if (*(char *)(param_1 + 0x28) == '\x03') {
      local_270 = (uint *)&DAT_18008b1a8;
      local_258 = strlen(&DAT_18008b1a8);
      uStack_268 = CONCAT44(uStack_268._4_4_,(int)local_258);
    }
    else if (*(char *)(param_1 + 0x28) == '\a') {
      iVar22 = *(int *)(lVar25 + 0x11a8);
      if (iVar22 == 0) {
        uVar24._4_2_ = (short)uVar31;
        uVar24._6_2_ = (short)((uint)uVar31 >> 0x10);
        uVar24._0_2_ = (short)uVar30;
        uVar24._2_2_ = (short)((uint)uVar30 >> 0x10);
      }
      else {
        uVar24 = *(undefined8 *)(lVar25 + 0x11a0);
        uStack_1e0 = CONCAT44(uStack_1e0._4_4_,iVar22);
        uVar23 = uStack_1e0;
        uStack_1e0._0_2_ = (undefined2)iVar22;
        uStack_1e0._2_2_ = (undefined2)((uint)iVar22 >> 0x10);
        local_2d8.wHour = (undefined2)uStack_1e0;
        local_2d8.wMinute = uStack_1e0._2_2_;
        local_2d8.wSecond = uStack_1e0._4_2_;
        local_2d8.wMilliseconds = uStack_1e0._6_2_;
        iVar9 = iVar22;
        local_2d8._0_8_ = uVar24;
        local_1e8 = (char *)uVar24;
        uStack_1e0 = uVar23;
      }
      FUN_180004c30((longlong *)(param_1 + 0xc0),*(char **)(&DAT_180090220 + lVar21),
                    (ulonglong)(uint)(*(int *)(lVar21 + 0x180090228) + iVar9),uVar24);
      local_2c0 = *(LPCWSTR *)(param_1 + 0xc0);
      local_2c8 = *(uint *)(param_1 + 200);
      uStack_2b8 = CONCAT44(uStack_2b8._4_4_,local_2c8);
      local_1a8 = (undefined8 *)local_2c0;
    }
    if ((int)local_2c8 < 1) {
      puVar20 = (undefined8 *)(&DAT_180090220 + lVar21);
      local_1a8 = (undefined8 *)*puVar20;
      local_2c0 = (LPCWSTR)*puVar20;
      local_1e8 = (char *)*puVar20;
      puVar2 = (ulonglong *)(lVar21 + 0x180090228);
      uVar8 = *(uint *)puVar2;
      uStack_19c = *(undefined4 *)(lVar21 + 0x18009022c);
      uStack_2b8 = *puVar2;
      uStack_1e0 = *puVar2;
      puVar20 = (undefined8 *)(param_1 + 0xc0);
      *(undefined1 *)(param_1 + 0xd0) = 0;
      uStack_1a0 = uVar8;
      if (((int)uVar8 < 1) ||
         ((*(uint *)(param_1 + 0xcc) < uVar8 + 1 &&
          (uVar7 = FUN_180006060(puVar20,uVar8 + 1), uVar7 == 0)))) {
        *(undefined4 *)(param_1 + 200) = 0;
        *(undefined1 *)*puVar20 = 0;
      }
      else {
        pvVar16 = (void *)*puVar20;
        *(uint *)(param_1 + 200) = uVar8;
        *(undefined1 *)((ulonglong)uVar8 + (longlong)pvVar16) = 0;
        memcpy(pvVar16,local_1a8,(ulonglong)uVar8);
      }
      lVar25 = *(longlong *)(param_1 + 0x10);
      lVar21 = (longlong)*(int *)(*(longlong *)(lVar25 + 0x18) + 0xc);
      local_2c8 = (uint)uStack_1e0;
      if ((int)(uint)uStack_1e0 < 1) {
        local_2c0 = *(LPCWSTR *)(lVar21 + 0xa0 + lVar25);
        local_2c8 = *(uint *)(lVar21 + 0xa8 + lVar25);
        uStack_2b8 = CONCAT44(uStack_2b8._4_4_,local_2c8);
        local_1a8 = (undefined8 *)local_2c0;
        goto LAB_180054ed3;
      }
      local_1a8 = (undefined8 *)local_1e8;
    }
    else {
LAB_180054ed3:
      local_1e8 = (char *)local_2c0;
      uStack_1e0 = uStack_2b8;
    }
    if (((int)(uint)local_258 < 1) && ((bVar27 & 4) != 0)) {
      lVar25 = *(longlong *)(param_1 + 0x10);
      lVar21 = (longlong)*(int *)(*(longlong *)(lVar25 + 0x18) + 0xc);
      local_270 = *(uint **)(lVar21 + 0x28 + lVar25);
      uVar8 = *(uint *)(lVar21 + 0x30 + lVar25);
      local_258 = (size_t)uVar8;
      uStack_268 = CONCAT44(uStack_268._4_4_,uVar8);
    }
    uVar8 = 0;
    local_1d8 = &DAT_180089844;
    local_1d0 = 0;
    ppuVar13 = (undefined8 **)(pcVar28 + 0x80);
    local_1c8 = 0;
    FUN_180007980(&local_1d8,*(uint *)(param_1 + 0x188));
    local_278 = 0;
    local_280._4_4_ = 0x2a;
    local_288 = malloc(0x2a);
    if (local_288 == (LPCWSTR)0x0) {
      local_288 = (LPCWSTR)&DAT_180089844;
      local_280 = 0;
    }
    else {
      *(undefined1 *)(local_288 + 0xd) = 0;
      uVar24 = uRam000000018008b100;
      uVar8 = 0x1a;
      local_280 = CONCAT44(local_280._4_4_,0x1a);
      *(undefined8 *)local_288 = _DAT_18008b0f8;
      *(undefined8 *)(local_288 + 4) = uVar24;
      *(undefined8 *)(local_288 + 8) = DAT_18008b108;
      local_288[0xc] = DAT_18008b110;
    }
    pWVar26 = local_288;
    local_2a8 = uVar8;
    uVar7 = FUN_180006e90(&local_288,0x2f,0xffffffff);
    if (uVar7 < uVar8) {
      local_280 = CONCAT44(local_280._4_4_,uVar7);
      *(undefined1 *)((ulonglong)uVar7 + (longlong)pWVar26) = 0;
      local_2a8 = uVar7;
    }
    FUN_180006f60((undefined8 *)(param_1 + 0x1c0),(int *)&local_260,0,'|');
    FUN_180006f60((undefined8 *)(param_1 + 0x1c0),(int *)&local_2c0,1,'|');
    puVar20 = local_260;
    puVar10 = (undefined8 *)local_2c0;
    if (local_2c0._4_4_ < 1) {
      local_260 = (undefined8 *)0x0;
      puVar10 = puVar20;
    }
    pcVar29 = pcVar28;
    if ((((*(int *)(pcVar28 + 0x88) == 0) || (*(char *)(param_1 + 0x28) == '\x04')) ||
        (*(char *)(param_1 + 0x28) == '\v')) &&
       (iVar9 = (int)((ulonglong)puVar10 >> 0x20), 0 < iVar9)) {
      lVar25 = *(longlong *)(param_1 + 0x1c0);
      local_2b0 = *(undefined1 *)(param_1 + 0x1d0);
      local_2af = 0;
      if (iVar9 < 1) {
LAB_180055087:
        local_2c0 = (LPCWSTR)&DAT_180089844;
        uStack_2b8 = 0;
      }
      else {
        uStack_2b8._4_4_ = iVar9 + 0x10U;
        local_2c0 = malloc((ulonglong)(iVar9 + 0x10U));
        if (local_2c0 == (LPCWSTR)0x0) goto LAB_180055087;
        uStack_2b8 = CONCAT44(uStack_2b8._4_4_,iVar9);
        *(undefined1 *)(((ulonglong)puVar10 >> 0x20) + (longlong)local_2c0) = 0;
        memcpy(local_2c0,(void *)(lVar25 + ((ulonglong)puVar10 & 0xffffffff)),
               (ulonglong)puVar10 >> 0x20);
      }
      ppuVar3 = local_1b8;
      local_68[0] = &DAT_18008ae58;
      uVar8 = 0;
      pcVar28[0x88] = '\0';
      pcVar28[0x89] = '\0';
      pcVar28[0x8a] = '\0';
      pcVar28[0x8b] = '\0';
      local_68[1] = &DAT_18008ae90;
      uVar23 = 0;
      local_68[2] = &DAT_18008ae60;
      local_68[3] = &DAT_18008aea0;
      local_68[4] = &DAT_18008ae78;
      local_40 = &DAT_18008aeb0;
      *(undefined1 *)*ppuVar13 = 0;
      do {
        FUN_18000d840((longlong *)&local_200,ppuVar3,local_68[uVar23 * 2],(byte *)0x0,'\0');
        if ((local_1f8 != 0) &&
           ((local_1f8 != 7 || (iVar9 = strncmp(local_200,"EXPIRED",7), iVar9 != 0)))) {
          uVar8 = uVar8 & 0xff | 1 << ((uint)uVar23 & 0x1f);
          FUN_1800563b0((longlong *)&local_198,&local_200,&local_288,&local_2c0);
          if ((*(int *)(pcVar28 + 0x88) != 0) &&
             ((uVar7 = *(int *)(pcVar28 + 0x88) + 2, uVar7 <= *(uint *)(pcVar28 + 0x8c) ||
              (uVar7 = FUN_180006060(ppuVar13,uVar7), uVar7 != 0)))) {
            *(undefined1 *)((ulonglong)*(uint *)(pcVar28 + 0x88) + (longlong)*ppuVar13) = 0x20;
            *(int *)(pcVar28 + 0x88) = *(int *)(pcVar28 + 0x88) + 1;
            *(undefined1 *)((ulonglong)*(uint *)(pcVar28 + 0x88) + (longlong)*ppuVar13) = 0;
          }
          pcVar29 = local_68[uVar23 * 2 + 1];
          if (pcVar29 != (char *)0x0) {
            sVar11 = strlen(pcVar29);
            iVar9 = (int)sVar11;
            if ((0 < iVar9) &&
               ((uVar7 = *(int *)(pcVar28 + 0x88) + 1 + iVar9, uVar7 <= *(uint *)(pcVar28 + 0x8c) ||
                (uVar7 = FUN_180006060(ppuVar13,uVar7), uVar7 != 0)))) {
              pvVar16 = (void *)((longlong)*ppuVar13 + (ulonglong)*(uint *)(pcVar28 + 0x88));
              *(uint *)(pcVar28 + 0x88) = *(uint *)(pcVar28 + 0x88) + iVar9;
              *(undefined1 *)((sVar11 & 0xffffffff) + (longlong)pvVar16) = 0;
              memcpy(pvVar16,pcVar29,sVar11 & 0xffffffff);
            }
          }
          if ((*(int *)(pcVar28 + 0x88) + 2U <= *(uint *)(pcVar28 + 0x8c)) ||
             (uVar7 = FUN_180006060(ppuVar13,*(int *)(pcVar28 + 0x88) + 2U), uVar7 != 0)) {
            *(undefined1 *)((ulonglong)*(uint *)(pcVar28 + 0x88) + (longlong)*ppuVar13) = 0x20;
            *(int *)(pcVar28 + 0x88) = *(int *)(pcVar28 + 0x88) + 1;
            *(undefined1 *)((ulonglong)*(uint *)(pcVar28 + 0x88) + (longlong)*ppuVar13) = 0;
          }
          uVar7 = local_190;
          puVar20 = local_198;
          uVar18 = (ulonglong)local_190;
          if (0 < (int)local_190) {
            uVar17 = local_190 * 3;
            if (((int)local_188 << 8 | (int)pcVar28[0x90]) != 0x102) {
              uVar17 = local_190;
            }
            uVar17 = *(int *)(pcVar28 + 0x88) + 1 + uVar17;
            if ((uVar17 <= *(uint *)(pcVar28 + 0x8c)) ||
               (uVar17 = FUN_180006060(ppuVar13,uVar17), uVar17 != 0)) {
              pvVar16 = (void *)((longlong)*ppuVar13 + (ulonglong)*(uint *)(pcVar28 + 0x88));
              *(uint *)(pcVar28 + 0x88) = uVar7 + *(uint *)(pcVar28 + 0x88);
              *(undefined1 *)((longlong)pvVar16 + uVar18) = 0;
              memcpy(pvVar16,puVar20,uVar18);
            }
          }
          if (((char)uVar23 == '\x02') && ((uVar8 & 1) == 0)) {
            if ((*(int *)(pcVar28 + 0x88) + 2U <= *(uint *)(pcVar28 + 0x8c)) ||
               (uVar7 = FUN_180006060(ppuVar13,*(int *)(pcVar28 + 0x88) + 2U), uVar7 != 0)) {
              *(undefined1 *)((ulonglong)*(uint *)(pcVar28 + 0x88) + (longlong)*ppuVar13) = 0x20;
              *(int *)(pcVar28 + 0x88) = *(int *)(pcVar28 + 0x88) + 1;
              *(undefined1 *)((ulonglong)*(uint *)(pcVar28 + 0x88) + (longlong)*ppuVar13) = 0;
            }
            sVar11 = strlen(&DAT_18008ae90);
            iVar9 = (int)sVar11;
            if ((0 < iVar9) &&
               ((uVar7 = *(int *)(pcVar28 + 0x88) + 1 + iVar9, uVar7 <= *(uint *)(pcVar28 + 0x8c) ||
                (uVar7 = FUN_180006060(ppuVar13,uVar7), uVar7 != 0)))) {
              pvVar16 = (void *)((longlong)*ppuVar13 + (ulonglong)*(uint *)(pcVar28 + 0x88));
              *(uint *)(pcVar28 + 0x88) = iVar9 + *(uint *)(pcVar28 + 0x88);
              *(undefined1 *)((longlong)pvVar16 + (sVar11 & 0xffffffff)) = 0;
              memcpy(pvVar16,&DAT_18008ae90,sVar11 & 0xffffffff);
            }
            if ((*(int *)(pcVar28 + 0x88) + 2U <= *(uint *)(pcVar28 + 0x8c)) ||
               (uVar7 = FUN_180006060(ppuVar13,*(int *)(pcVar28 + 0x88) + 2U), uVar7 != 0)) {
              *(undefined1 *)((ulonglong)*(uint *)(pcVar28 + 0x88) + (longlong)*ppuVar13) = 0x20;
              *(int *)(pcVar28 + 0x88) = *(int *)(pcVar28 + 0x88) + 1;
              *(undefined1 *)((ulonglong)*(uint *)(pcVar28 + 0x88) + (longlong)*ppuVar13) = 0;
            }
            uVar7 = local_190;
            puVar20 = local_198;
            uVar18 = (ulonglong)local_190;
            if (0 < (int)local_190) {
              uVar17 = local_190 * 3;
              if (((int)local_188 << 8 | (int)pcVar28[0x90]) != 0x102) {
                uVar17 = local_190;
              }
              uVar17 = *(int *)(pcVar28 + 0x88) + 1 + uVar17;
              if ((uVar17 <= *(uint *)(pcVar28 + 0x8c)) ||
                 (uVar17 = FUN_180006060(ppuVar13,uVar17), uVar17 != 0)) {
                pvVar16 = (void *)((longlong)*ppuVar13 + (ulonglong)*(uint *)(pcVar28 + 0x88));
                *(uint *)(pcVar28 + 0x88) = uVar7 + *(uint *)(pcVar28 + 0x88);
                *(undefined1 *)((longlong)pvVar16 + uVar18) = 0;
                memcpy(pvVar16,puVar20,uVar18);
              }
            }
          }
          if (local_198 != &DAT_180089844) {
            free(local_198);
          }
        }
        if (local_200 != (char *)&DAT_180089844) {
          free(local_200);
        }
        param_1 = local_res8;
        bVar27 = (char)uVar23 + 1;
        uVar23 = (ulonglong)bVar27;
      } while (bVar27 < 3);
      param_3 = local_res18;
      pcVar29 = local_1c0;
      if (local_2c0 != (LPCWSTR)&DAT_180089844) {
        free(local_2c0);
        param_3 = local_res18;
        pcVar29 = local_1c0;
      }
    }
    local_248 = 4;
    local_23c = 0;
    local_230 = 0;
    local_228 = 0;
    local_220 = 0;
    local_218 = 0;
    local_210 = 0;
    local_244 = 0x28;
    local_240 = 0;
    local_238 = &DAT_180089838;
    FUN_180003790((longlong)&local_248,0x20);
    local_2c0 = (LPCWSTR)*param_3;
    uStack_2b8 = CONCAT44(uStack_2b8._4_4_,*(undefined4 *)(param_3 + 1));
    FUN_180003630(&local_248,"vid",(undefined1 *)&param_5);
    if (extraout_RAX_00 != 0) {
      if ((char)param_5 == '\0') {
        *(undefined4 *)(extraout_RAX_00 + 0x10) = 0x646976;
      }
      *(LPCWSTR *)(extraout_RAX_00 + 0x18) = local_2c0;
      *(ulonglong *)(extraout_RAX_00 + 0x20) = uStack_2b8;
    }
    local_2c0 = local_288;
    uStack_2b8 = CONCAT44(uStack_2b8._4_4_,local_2a8);
    FUN_180003630(&local_248,"ori",(undefined1 *)&param_5);
    puVar20 = local_1d8;
    if (extraout_RAX_01 != 0) {
      if ((char)param_5 == '\0') {
        *(undefined4 *)(extraout_RAX_01 + 0x10) = 0x69726f;
      }
      *(LPCWSTR *)(extraout_RAX_01 + 0x18) = local_2c0;
      *(ulonglong *)(extraout_RAX_01 + 0x20) = uStack_2b8;
    }
    local_2c0 = (LPCWSTR)local_1d8;
    uStack_2b8 = CONCAT44(uStack_2b8._4_4_,(undefined4)local_1d0);
    FUN_180003630(&local_248,"sts",(undefined1 *)&param_5);
    if (extraout_RAX_02 != 0) {
      if ((char)param_5 == '\0') {
        *(undefined4 *)(extraout_RAX_02 + 0x10) = 0x737473;
      }
      *(LPCWSTR *)(extraout_RAX_02 + 0x18) = local_2c0;
      *(ulonglong *)(extraout_RAX_02 + 0x20) = uStack_2b8;
    }
    FUN_180003630(&local_248,"uag",(undefined1 *)&param_5);
    if (extraout_RAX_03 != 0) {
      if ((char)param_5 == '\0') {
        *(undefined4 *)(extraout_RAX_03 + 0x10) = 0x676175;
      }
      *(char **)(extraout_RAX_03 + 0x18) = local_1e8;
      *(ulonglong *)(extraout_RAX_03 + 0x20) = uStack_1e0;
    }
    FUN_180003630(&local_248,"brn",(undefined1 *)&param_5);
    if (extraout_RAX_04 != 0) {
      if ((char)param_5 == '\0') {
        *(undefined4 *)(extraout_RAX_04 + 0x10) = 0x6e7262;
      }
      *(longlong *)(extraout_RAX_04 + 0x18) = local_180;
      *(ulonglong *)(extraout_RAX_04 + 0x20) = CONCAT44(uStack_174,uStack_178);
    }
    FUN_180003630(&local_248,"brv",(undefined1 *)&param_5);
    if (extraout_RAX_05 != 0) {
      if ((char)param_5 == '\0') {
        *(undefined4 *)(extraout_RAX_05 + 0x10) = 0x767262;
      }
      *(undefined8 **)(extraout_RAX_05 + 0x18) = local_2a0;
      *(ulonglong *)(extraout_RAX_05 + 0x20) = uStack_298;
    }
    FUN_180003630(&local_248,"cln",(undefined1 *)&param_5);
    lVar25 = local_208;
    if (extraout_RAX_06 != 0) {
      if ((char)param_5 == '\0') {
        *(undefined4 *)(extraout_RAX_06 + 0x10) = 0x6e6c63;
      }
      uVar24 = *(undefined8 *)(&DAT_1800902e0 + local_208);
      *(undefined8 *)(extraout_RAX_06 + 0x18) = *(undefined8 *)(&DAT_1800902d8 + local_208);
      *(undefined8 *)(extraout_RAX_06 + 0x20) = uVar24;
    }
    FUN_180003630(&local_248,"clc",(undefined1 *)&param_5);
    if (extraout_RAX_07 != 0) {
      if ((char)param_5 == '\0') {
        *(undefined4 *)(extraout_RAX_07 + 0x10) = 0x636c63;
      }
      uVar24 = *(undefined8 *)(&DAT_1800902f0 + lVar25);
      *(undefined8 *)(extraout_RAX_07 + 0x18) = *(undefined8 *)(&DAT_1800902e8 + lVar25);
      *(undefined8 *)(extraout_RAX_07 + 0x20) = uVar24;
    }
    FUN_180003630(&local_248,"clv",(undefined1 *)&param_5);
    if (extraout_RAX_08 != 0) {
      if ((char)param_5 == '\0') {
        *(undefined4 *)(extraout_RAX_08 + 0x10) = 0x766c63;
      }
      *(undefined8 *)(extraout_RAX_08 + 0x18) = local_2d8._0_8_;
      *(undefined8 *)(extraout_RAX_08 + 0x20) = local_2d8._8_8_;
    }
    FUN_180003630(&local_248,"osn",(undefined1 *)&param_5);
    if (extraout_RAX_09 != 0) {
      if ((char)param_5 == '\0') {
        *(undefined4 *)(extraout_RAX_09 + 0x10) = 0x6e736f;
      }
      uVar24 = *(undefined8 *)(&DAT_180090310 + lVar25);
      *(undefined8 *)(extraout_RAX_09 + 0x18) = *(undefined8 *)(&DAT_180090308 + lVar25);
      *(undefined8 *)(extraout_RAX_09 + 0x20) = uVar24;
    }
    FUN_180003630(&local_248,"osv",(undefined1 *)&param_5);
    if (extraout_RAX_10 != 0) {
      if ((char)param_5 == '\0') {
        *(undefined4 *)(extraout_RAX_10 + 0x10) = 0x76736f;
      }
      uVar24 = *(undefined8 *)(&DAT_180090320 + lVar25);
      *(undefined8 *)(extraout_RAX_10 + 0x18) = *(undefined8 *)(&DAT_180090318 + lVar25);
      *(undefined8 *)(extraout_RAX_10 + 0x20) = uVar24;
    }
    FUN_180003630(&local_248,"dmk",(undefined1 *)&param_5);
    if (extraout_RAX_11 != 0) {
      if ((char)param_5 == '\0') {
        *(undefined4 *)(extraout_RAX_11 + 0x10) = 0x6b6d64;
      }
      uVar24 = *(undefined8 *)(&DAT_180090330 + lVar25);
      *(undefined8 *)(extraout_RAX_11 + 0x18) = *(undefined8 *)(&DAT_180090328 + lVar25);
      *(undefined8 *)(extraout_RAX_11 + 0x20) = uVar24;
    }
    FUN_180003630(&local_248,"dmd",(undefined1 *)&param_5);
    if (extraout_RAX_12 != 0) {
      if ((char)param_5 == '\0') {
        *(undefined4 *)(extraout_RAX_12 + 0x10) = 0x646d64;
      }
      uVar24 = *(undefined8 *)(&DAT_180090340 + lVar25);
      *(undefined8 *)(extraout_RAX_12 + 0x18) = *(undefined8 *)(&DAT_180090338 + lVar25);
      *(undefined8 *)(extraout_RAX_12 + 0x20) = uVar24;
    }
    local_2d8._0_8_ = *(undefined8 *)(pcVar29 + 0x20);
    local_2d8._8_4_ = *(undefined4 *)(pcVar29 + 0x28);
    FUN_180003630(&local_248,"exp",(undefined1 *)&param_5);
    if (extraout_RAX_13 != 0) {
      if ((char)param_5 == '\0') {
        *(undefined4 *)(extraout_RAX_13 + 0x10) = 0x707865;
      }
      *(undefined8 *)(extraout_RAX_13 + 0x18) = local_2d8._0_8_;
      *(undefined8 *)(extraout_RAX_13 + 0x20) = local_2d8._8_8_;
    }
    local_2d8._0_8_ = *(undefined8 *)(pcVar29 + 0x38);
    local_2d8._8_4_ = *(undefined4 *)(pcVar29 + 0x40);
    FUN_180003630(&local_248,"rol",(undefined1 *)&param_5);
    if (extraout_RAX_14 != 0) {
      if ((char)param_5 == '\0') {
        *(undefined4 *)(extraout_RAX_14 + 0x10) = 0x6c6f72;
      }
      *(undefined8 *)(extraout_RAX_14 + 0x18) = local_2d8._0_8_;
      *(undefined8 *)(extraout_RAX_14 + 0x20) = local_2d8._8_8_;
    }
    local_2d8._0_8_ = *(undefined8 *)(pcVar29 + 0x50);
    local_2d8._8_4_ = *(undefined4 *)(pcVar29 + 0x58);
    FUN_180003630(&local_248,"rmh",(undefined1 *)&param_5);
    if (extraout_RAX_15 != 0) {
      if ((char)param_5 == '\0') {
        *(undefined4 *)(extraout_RAX_15 + 0x10) = 0x686d72;
      }
      *(undefined8 *)(extraout_RAX_15 + 0x18) = local_2d8._0_8_;
      *(undefined8 *)(extraout_RAX_15 + 0x20) = local_2d8._8_8_;
    }
    local_2d8._0_8_ = *(undefined8 *)(pcVar29 + 8);
    local_2d8._8_4_ = *(undefined4 *)(pcVar29 + 0x10);
    FUN_180003630(&local_248,"vis",(undefined1 *)&param_5);
    if (extraout_RAX_16 != 0) {
      if ((char)param_5 == '\0') {
        *(undefined4 *)(extraout_RAX_16 + 0x10) = 0x736976;
      }
      *(undefined8 *)(extraout_RAX_16 + 0x18) = local_2d8._0_8_;
      *(undefined8 *)(extraout_RAX_16 + 0x20) = local_2d8._8_8_;
    }
    local_2d8.wHour = 3;
    local_2d8.wMinute = 0;
    local_2d8._0_8_ = &DAT_18007b014;
    FUN_180003630(&local_248,"tzn",(undefined1 *)&param_5);
    if (extraout_RAX_17 != 0) {
      if ((char)param_5 == '\0') {
        *(undefined4 *)(extraout_RAX_17 + 0x10) = 0x6e7a74;
      }
      *(undefined8 *)(extraout_RAX_17 + 0x18) = local_2d8._0_8_;
      *(undefined8 *)(extraout_RAX_17 + 0x20) = local_2d8._8_8_;
    }
    local_2d8.wHour = 1;
    local_2d8.wMinute = 0;
    local_2d8._0_8_ = &DAT_180078784;
    FUN_180003630(&local_248,"tzo",(undefined1 *)&param_5);
    if (extraout_RAX_18 != 0) {
      if ((char)param_5 == '\0') {
        *(undefined4 *)(extraout_RAX_18 + 0x10) = 0x6f7a74;
      }
      *(undefined8 *)(extraout_RAX_18 + 0x18) = local_2d8._0_8_;
      *(undefined8 *)(extraout_RAX_18 + 0x20) = local_2d8._8_8_;
    }
    iVar9 = *(int *)(param_1 + 0x68);
    if (iVar9 != 0) {
      local_2d8._0_8_ = *(undefined8 *)(param_1 + 0x60);
      local_2d8.wHour = (short)iVar9;
      local_2d8.wMinute = (short)((uint)iVar9 >> 0x10);
      FUN_180003630(&local_248,"ehf",(undefined1 *)&param_5);
      if (extraout_RAX_19 != 0) {
        if ((char)param_5 == '\0') {
          *(undefined4 *)(extraout_RAX_19 + 0x10) = 0x666865;
        }
        *(undefined8 *)(extraout_RAX_19 + 0x18) = local_2d8._0_8_;
        *(undefined8 *)(extraout_RAX_19 + 0x20) = local_2d8._8_8_;
      }
    }
    iVar9 = *(int *)(param_1 + 0x80);
    if (iVar9 != 0) {
      local_2d8._0_8_ = *(undefined8 *)(param_1 + 0x78);
      local_2d8.wHour = (short)iVar9;
      local_2d8.wMinute = (short)((uint)iVar9 >> 0x10);
      FUN_180003630(&local_248,"epc",(undefined1 *)&param_5);
      if (extraout_RAX_20 != 0) {
        if ((char)param_5 == '\0') {
          *(undefined4 *)(extraout_RAX_20 + 0x10) = 0x637065;
        }
        *(undefined8 *)(extraout_RAX_20 + 0x18) = local_2d8._0_8_;
        *(undefined8 *)(extraout_RAX_20 + 0x20) = local_2d8._8_8_;
      }
    }
    p_Var19 = (_SYSTEMTIME *)&local_2a0;
    if (*(char *)(param_1 + 0x18c) == '\0') {
      local_2d8.wHour = 5;
      local_2d8.wMinute = 0;
      local_2d8._0_8_ = "false";
      p_Var19 = &local_2d8;
    }
    else {
      uStack_298 = CONCAT44(uStack_298._4_4_,4);
      local_2a0 = (undefined8 *)&DAT_18007ade0;
    }
    FUN_180003630(&local_248,"log",(undefined1 *)&param_5);
    if (extraout_RAX_21 != 0) {
      if ((char)param_5 == '\0') {
        *(undefined4 *)(extraout_RAX_21 + 0x10) = 0x676f6c;
      }
      uVar24 = *(undefined8 *)&p_Var19->wHour;
      *(undefined8 *)(extraout_RAX_21 + 0x18) = *(undefined8 *)p_Var19;
      *(undefined8 *)(extraout_RAX_21 + 0x20) = uVar24;
    }
    if (*(char *)(param_1 + 0x18c) != '\0') {
      iVar9 = *(int *)(param_1 + 0x198);
      if (iVar9 == 0) {
        local_2d8._0_8_ = &DAT_180078784;
        local_2d8.wHour = 1;
        local_2d8.wMinute = 0;
      }
      else {
        local_2d8._0_8_ = *(undefined8 *)(param_1 + 400);
        local_2d8.wHour = (short)iVar9;
        local_2d8.wMinute = (short)((uint)iVar9 >> 0x10);
      }
      FUN_180003630(&local_248,"usr",(undefined1 *)&param_5);
      if (extraout_RAX_22 != 0) {
        if ((char)param_5 == '\0') {
          *(undefined4 *)(extraout_RAX_22 + 0x10) = 0x727375;
        }
        *(undefined8 *)(extraout_RAX_22 + 0x18) = local_2d8._0_8_;
        *(undefined8 *)(extraout_RAX_22 + 0x20) = local_2d8._8_8_;
      }
    }
    if (0 < local_260._4_4_) {
      plVar12 = FUN_180059e50((uint *)&local_260,&local_2a0,(longlong *)(param_1 + 0x1c0));
      FUN_180003630(&local_248,"pid",(undefined1 *)&param_5);
      if (extraout_RAX_23 != 0) {
        if ((char)param_5 == '\0') {
          *(undefined4 *)(extraout_RAX_23 + 0x10) = 0x646970;
        }
        lVar21 = plVar12[1];
        *(longlong *)(extraout_RAX_23 + 0x18) = *plVar12;
        *(longlong *)(extraout_RAX_23 + 0x20) = lVar21;
      }
    }
    iVar9 = *(int *)(pcVar28 + 0x88);
    if (iVar9 != 0) {
      local_2d8._0_8_ = *ppuVar13;
      local_2d8.wHour = (short)iVar9;
      local_2d8.wMinute = (short)((uint)iVar9 >> 0x10);
      FUN_180003630(&local_248,"aut",(undefined1 *)&param_5);
      if (extraout_RAX_24 != 0) {
        if ((char)param_5 == '\0') {
          *(undefined4 *)(extraout_RAX_24 + 0x10) = 0x747561;
        }
        *(undefined8 *)(extraout_RAX_24 + 0x18) = local_2d8._0_8_;
        *(undefined8 *)(extraout_RAX_24 + 0x20) = local_2d8._8_8_;
      }
    }
    if (((*(uint *)(DAT_1800898c0 + 0x118c) < 0x62b0b00) && (0 < (int)(uint)local_258)) &&
       (FUN_180003630(&local_248,"ref",(undefined1 *)&param_5), extraout_RAX_25 != 0)) {
      if ((char)param_5 == '\0') {
        *(undefined4 *)(extraout_RAX_25 + 0x10) = 0x666572;
      }
      *(uint **)(extraout_RAX_25 + 0x18) = local_270;
      *(ulonglong *)(extraout_RAX_25 + 0x20) = uStack_268;
    }
    if (*(char *)(param_1 + 0x28) == '\a') {
      local_2d8.wHour = 2;
      local_2d8.wMinute = 0;
      local_2d8._0_8_ = &DAT_18007b03c;
      FUN_180003630(&local_248,"asv",(undefined1 *)&param_5);
      if (extraout_RAX_26 != 0) {
        if ((char)param_5 == '\0') {
          *(undefined4 *)(extraout_RAX_26 + 0x10) = 0x767361;
        }
        *(undefined8 *)(extraout_RAX_26 + 0x18) = local_2d8._0_8_;
        *(undefined8 *)(extraout_RAX_26 + 0x20) = local_2d8._8_8_;
      }
    }
    local_2d8.wHour = 0x11f;
    local_2d8.wMinute = 0;
    local_2d8._0_8_ = &DAT_18008b1c0;
    FUN_180059e80((longlong *)&local_1d8,(longlong *)&local_2d8,&local_248);
    FUN_180059e80((longlong *)&local_200,(longlong *)(&DAT_1800902b8 + lVar25),&local_248);
    FUN_180044390((longlong)&local_168,0x10);
    uVar8 = local_2a8;
    local_2d8._0_8_ = *(undefined8 *)(&DAT_1800902a8 + lVar25);
    local_2d8._8_8_ = *(undefined8 *)(&DAT_1800902b0 + lVar25);
    uVar23 = *(ulonglong *)(&DAT_1800902b0 + lVar25);
    uVar18 = (ulonglong)local_2a8;
    local_2a0 = &DAT_180089844;
    uStack_298 = 0;
    iVar9 = (int)uVar23 + local_2a8;
    local_290 = 0;
    uVar7 = FUN_180006060(&local_2a0,iVar9 + 1);
    if (uVar7 != 0) {
      _Dst_00 = (undefined1 *)(uVar18 + (longlong)local_2a0);
      local_290 = local_290 & 0xff00;
      *_Dst_00 = 0;
      memcpy(local_2a0,local_288,(ulonglong)uVar8);
      uVar23 = uVar23 & 0xffffffff;
      uStack_298 = CONCAT44(uStack_298._4_4_,iVar9);
      _Dst_00[uVar23] = 0;
      memcpy(_Dst_00,(void *)local_2d8._0_8_,uVar23);
    }
    FUN_1800444c0((longlong)&local_168,6,(undefined8 **)&local_2a0);
    if (local_2a0 != &DAT_180089844) {
      free(local_2a0);
    }
    FUN_1800443f0((longlong)&local_168,0x36,local_1a8,local_2c8);
    FUN_1800443f0((longlong)&local_168,0x32,local_270,(uint)local_258);
    FUN_1800444c0((longlong)&local_168,0x39,(undefined8 **)&local_288);
    FUN_1800444c0((longlong)&local_168,0x33,local_1b8);
    FUN_1800444c0((longlong)&local_168,0x3c,ppuVar13);
    FUN_1800443f0((longlong)&local_168,0x3a,"application/json",0x10);
    FUN_1800444c0((longlong)&local_168,0xe,(undefined8 **)&local_200);
    FUN_1800444c0((longlong)&local_168,0x3b,&local_1d8);
    FUN_1800444c0((longlong)&local_168,0x7a,
                  (undefined8 **)
                  ((longlong)*(int *)(*(longlong *)(*(longlong *)(param_1 + 0x10) + 0x18) + 8) +
                   0x98 + *(longlong *)(param_1 + 0x10)));
    if (local_200 != (char *)&DAT_180089844) {
      free(local_200);
    }
    if (local_1d8 != &DAT_180089844) {
      free(local_1d8);
    }
    local_270 = &local_248;
    uStack_268 = 0;
    FUN_18005a2a0((longlong *)&local_270);
    bVar5 = FUN_18005a3c0(-1);
    bVar6 = FUN_18005a3c0(uStack_268);
    while (bVar6 != bVar5) {
      FUN_18005a2a0((longlong *)&local_270);
      bVar6 = FUN_18005a3c0(uStack_268);
    }
    FUN_180003a20((longlong)&local_248);
    if (local_288 != (LPCWSTR)&DAT_180089844) {
      free(local_288);
    }
    if (puVar20 != &DAT_180089844) {
      free(puVar20);
    }
    plVar12 = (longlong *)(param_1 + 0x10);
    param_3 = local_res18;
LAB_18005630f:
    lVar25 = *plVar12;
    in_RAX = (undefined8 *)
             FUN_18001c6d0(DAT_1800898c0,(longlong *)&local_168,
                           *(longlong *)
                            ((longlong)*(int *)(*(longlong *)(lVar25 + 0x18) + 8) + 0x68 + lVar25),
                           local_res10,lVar25);
    if ((char)in_RAX == '\0') {
LAB_1800560b1:
      *(undefined1 *)(param_1 + 0x28) = 0xff;
    }
    else {
      in_RAX = *(undefined8 **)(*plVar12 + 0x18);
      piVar1 = (int *)((longlong)*(int *)((longlong)in_RAX + 4) + 0x18 + *plVar12);
      *piVar1 = *piVar1 + 1;
      *(undefined1 *)(param_1 + 0x29) = 1;
    }
LAB_1800560b5:
    if (local_150 != (void *)0x0) {
      free(local_150);
      in_RAX = extraout_RAX_28;
    }
    if (local_168 != &DAT_180089844) {
      free(local_168);
      in_RAX = extraout_RAX_29;
    }
  }
LAB_180056375:
  if ((undefined8 *)*param_3 != &DAT_180089844) {
    free((undefined8 *)*param_3);
    in_RAX = extraout_RAX_31;
  }
LAB_180056394:
  return (ulonglong)in_RAX & 0xffffffffffffff00;
}


// rea decompile_all
// name: FUN_180018160
// address: 0x180018160
// body: available
// range: 0x180018160-0x180018907 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180018160(longlong param_1)

{
  undefined8 *puVar1;
  longlong *plVar2;
  undefined4 *puVar3;
  undefined8 uVar4;
  wchar_t *pwVar5;
  uint uVar6;
  wchar_t *pwVar7;
  undefined8 *puVar8;
  longlong lVar9;
  ulonglong uVar10;
  int *piVar11;
  
  uVar10 = 0;
  if (*(int *)(param_1 + 0x11d0) == 0) {
    puVar1 = (undefined8 *)(param_1 + 0x11c8);
    *(undefined1 *)(param_1 + 0x11d8) = 0;
    if ((*(uint *)(param_1 + 0x11d4) < 0xda) && (uVar6 = FUN_180006060(puVar1,0xda), uVar6 == 0)) {
      *(undefined4 *)(param_1 + 0x11d0) = 0;
      *(undefined1 *)*puVar1 = 0;
    }
    else {
      puVar1 = (undefined8 *)*puVar1;
      *(undefined4 *)(param_1 + 0x11d0) = 0xd9;
      *(undefined1 *)((longlong)puVar1 + 0xd9) = 0;
      *puVar1 = 0x417c5a377c504733;
      puVar1[1] = 0x417c2a31417c2a30;
      puVar1[2] = 0x417c4543417c4341;
      puVar1[3] = 0x417c4b50417c4649;
      puVar1[4] = 0x417c4653417c4a52;
      puVar1[5] = 0x427c4e49427c4956;
      puVar1[6] = 0x467c4558457c325a;
      puVar1[7] = 0x477c5a477c43414c;
      puVar1[8] = 0x7c474d497c50495a;
      puVar1[9] = 0x7c485a4c7c4f5349;
      puVar1[10] = 0x7c56344d7c41344d;
      puVar1[0xb] = 0x7c564f4d7c564b4d;
      puVar1[0xc] = 0x7c34504d7c33504d;
      puVar1[0xd] = 0x7c45504d7c41504d;
      puVar1[0xe] = 0x47504d7c4745504d;
      puVar1[0xf] = 0x55534d7c49534d7c;
      puVar1[0x10] = 0x56474f7c47474f7c;
      puVar1[0x11] = 0x4a4c507c4644507c;
      puVar1[0x12] = 0x5450507c5350507c;
      puVar1[0x13] = 0x7c2a30527c54517c;
      puVar1[0x14] = 0x527c41527c2a3152;
      puVar1[0x15] = 0x45537c4d527c5241;
      puVar1[0x16] = 0x49537c5449537c41;
      puVar1[0x17] = 0x547c5241547c5854;
      puVar1[0x18] = 0x7c464649547c4649;
      puVar1[0x19] = 0x7c414d577c564157;
      puVar1[0x1a] = 0x495a7c5a7c564d57;
      *(undefined1 *)(puVar1 + 0x1b) = 0x50;
    }
  }
  if (*(int *)(param_1 + 0x11e8) == 0) {
    puVar1 = (undefined8 *)(param_1 + 0x11e0);
    *(undefined1 *)(param_1 + 0x11f0) = 0;
    if ((*(uint *)(param_1 + 0x11ec) < 0x38) && (uVar6 = FUN_180006060(puVar1,0x38), uVar6 == 0)) {
      *(undefined4 *)(param_1 + 0x11e8) = 0;
      *(undefined1 *)*puVar1 = 0;
    }
    else {
      puVar1 = (undefined8 *)*puVar1;
      *(undefined4 *)(param_1 + 0x11e8) = 0x37;
      *(undefined1 *)((longlong)puVar1 + 0x37) = 0;
      *puVar1 = 0x4a7c534a7c535343;
      puVar1[1] = 0x7c4c52437c4e4f53;
      puVar1[2] = 0x4e50417c5053434f;
      puVar1[3] = 0x43497c4649477c47;
      puVar1[4] = 0x4a7c4745504a7c4f;
      puVar1[5] = 0x537c474e507c4750;
      *(undefined4 *)(puVar1 + 6) = 0x577c4756;
      *(undefined2 *)((longlong)puVar1 + 0x34) = 0x4245;
      *(undefined1 *)((longlong)puVar1 + 0x36) = 0x50;
    }
  }
  if (*(int *)(param_1 + 0x1200) == 0) {
    puVar1 = (undefined8 *)(param_1 + 0x11f8);
    *(undefined1 *)(param_1 + 0x1208) = 0;
    if ((*(uint *)(param_1 + 0x1204) < 0x62) && (uVar6 = FUN_180006060(puVar1,0x62), uVar6 == 0)) {
      *(undefined4 *)(param_1 + 0x1200) = 0;
      *(undefined1 *)*puVar1 = 0;
    }
    else {
      puVar1 = (undefined8 *)*puVar1;
      *(undefined4 *)(param_1 + 0x1200) = 0x61;
      *(undefined1 *)((longlong)puVar1 + 0x61) = 0;
      *puVar1 = 0x7c4653417c504733;
      puVar1[1] = 0x7c5634467c495641;
      puVar1[2] = 0x7c41344d7c564c46;
      puVar1[3] = 0x7c564b4d7c56344d;
      puVar1[4] = 0x7c33504d7c564f4d;
      puVar1[5] = 0x4745504d7c34504d;
      puVar1[6] = 0x47474f7c47504d7c;
      puVar1[7] = 0x7c54517c56474f7c;
      puVar1[8] = 0x53547c4d527c4152;
      puVar1[9] = 0x5653547c4153547c;
      puVar1[10] = 0x4245577c5641577c;
      puVar1[0xb] = 0x4d577c414d577c4d;
      *(undefined1 *)(puVar1 + 0xc) = 0x56;
    }
  }
  if (*(int *)(param_1 + 0x1218) == 0) {
    puVar1 = (undefined8 *)(param_1 + 0x1210);
    *(undefined1 *)(param_1 + 0x1220) = 0;
    if ((*(uint *)(param_1 + 0x121c) < 0x1f) && (uVar6 = FUN_180006060(puVar1,0x1f), uVar6 == 0)) {
      *(undefined4 *)(param_1 + 0x1218) = 0;
      *(undefined1 *)*puVar1 = 0;
    }
    else {
      puVar1 = (undefined8 *)*puVar1;
      *(undefined4 *)(param_1 + 0x1218) = 0x1e;
      *(undefined1 *)((longlong)puVar1 + 0x1e) = 0;
      *puVar1 = 0x7c5a477c4e4f534a;
      puVar1[1] = 0x49427c325a427c5a;
      puVar1[2] = 0x5a477c50495a7c4e;
      *(undefined4 *)(puVar1 + 3) = 0x4c7c5049;
      *(undefined2 *)((longlong)puVar1 + 0x1c) = 0x485a;
    }
  }
  if (*(int *)(param_1 + 0x1230) == 0) {
    puVar1 = (undefined8 *)(param_1 + 0x1228);
    *(undefined1 *)(param_1 + 0x1238) = 0;
    if ((*(uint *)(param_1 + 0x1234) < 0x8b) && (uVar6 = FUN_180006060(puVar1,0x8b), uVar6 == 0)) {
      *(undefined4 *)(param_1 + 0x1230) = 0;
      *(undefined1 *)*puVar1 = 0;
    }
    else {
      *(undefined4 *)(param_1 + 0x1230) = 0x8a;
      builtin_strncpy((char *)*puVar1,
                      "application/download|application/force-download|application/x-msdownload|application/octet-stream|binary/octet-stream|text/plain|text/html"
                      ,0x8b);
    }
  }
  if (*(int *)(param_1 + 0x1248) == 0) {
    puVar1 = (undefined8 *)(param_1 + 0x1240);
    *(undefined1 *)(param_1 + 0x1250) = 0;
    if ((*(uint *)(param_1 + 0x124c) < 0x85) && (uVar6 = FUN_180006060(puVar1,0x85), uVar6 == 0)) {
      *(undefined4 *)(param_1 + 0x1248) = 0;
      *(undefined1 *)*puVar1 = 0;
    }
    else {
      *(undefined4 *)(param_1 + 0x1248) = 0x84;
      builtin_strncpy((char *)*puVar1,
                      "CAB|CLASS|SWF|XAP|NSPlayer/*|Windows-Media-Player/*|RMA/*|SlingMediaClient/*|DivXWebPlayer/*|DivXPlusWebPlayer/*|DivX|veoh-*|*Player"
                      ,0x85);
    }
  }
  if (*(int *)(param_1 + 0x12d8) == 0) {
    puVar1 = (undefined8 *)(param_1 + 0x12d0);
    *(undefined1 *)(param_1 + 0x12e0) = 0;
    if ((*(uint *)(param_1 + 0x12dc) < 0x37) && (uVar6 = FUN_180006060(puVar1,0x37), uVar6 == 0)) {
      *(undefined4 *)(param_1 + 0x12d8) = 0;
      *(undefined1 *)*puVar1 = 0;
    }
    else {
      puVar1 = (undefined8 *)*puVar1;
      *(undefined4 *)(param_1 + 0x12d8) = 0x36;
      *(undefined1 *)((longlong)puVar1 + 0x36) = 0;
      *puVar1 = 0x7c4d54487c545854;
      puVar1[1] = 0x5353437c4c4d5448;
      puVar1[2] = 0x474e50417c534a7c;
      puVar1[3] = 0x4f43497c4649477c;
      puVar1[4] = 0x504a7c4745504a7c;
      puVar1[5] = 0x56537c474e507c47;
      *(undefined4 *)(puVar1 + 6) = 0x45577c47;
      *(undefined2 *)((longlong)puVar1 + 0x34) = 0x5042;
    }
  }
  if (*(int *)(param_1 + 0x12f0) == 0) {
    puVar1 = (undefined8 *)(param_1 + 0x12e8);
    *(undefined1 *)(param_1 + 0x12f8) = 0;
    if ((*(uint *)(param_1 + 0x12f4) < 0x11) && (uVar6 = FUN_180006060(puVar1,0x11), uVar6 == 0)) {
      *(undefined4 *)(param_1 + 0x12f0) = 0;
      *(undefined1 *)*puVar1 = 0;
    }
    else {
      *(undefined4 *)(param_1 + 0x12f0) = 0x10;
      builtin_strncpy((char *)*puVar1,"/*-internal-*/**",0x11);
    }
  }
  if (*(int *)(param_1 + 0x1398) == 0) {
    plVar2 = (longlong *)(param_1 + 0x1390);
    if ((*(uint *)(param_1 + 0x139c) < 0x43c) && (uVar6 = FUN_180007a20(plVar2,0x43c), uVar6 == 0))
    {
      *(undefined4 *)(param_1 + 0x1398) = 0;
      *(undefined2 *)*plVar2 = 0;
    }
    else {
      puVar1 = (undefined8 *)*plVar2;
      *(undefined4 *)(param_1 + 0x1398) = 0x21d;
      lVar9 = 8;
      *(undefined2 *)((longlong)puVar1 + 0x43a) = 0;
      pwVar5 = 
      L"chrome|new_chrome|old_chrome|gcswf32|MicrosoftEdgeCP|msedge|browser|UCBrowser|centbrowser|maelstrom|citrio|chromodo|iexplore|firefox|palemoon|plugin-container|Safari|WebKit2WebProcess|FlashPlayerPlugin_*|MozillaFirebird|fastbrowser|gsfbwsr|iron|k-meleon|MYIE|Spider-Man*|NETSCAPE|msn6|msn|waol|AOLDesktop|aolbrowser|NetCaptor|alhlp|dragon|Maxthon|TheWorld|seamonkey|flock|orca|avant|webfreer|navigator|sbrowser|SBRender|epic|qupzilla|torch|vivaldi|scout|SZBrowser|AvastBrowser|brave|slimjet|Sleipnir|iridium|waterfox|whale|cliqz|2345Explorer"
      ;
      do {
        pwVar7 = pwVar5;
        puVar8 = puVar1;
        uVar4 = *(undefined8 *)(pwVar7 + 4);
        *puVar8 = *(undefined8 *)pwVar7;
        puVar8[1] = uVar4;
        uVar4 = *(undefined8 *)(pwVar7 + 0xc);
        puVar8[2] = *(undefined8 *)(pwVar7 + 8);
        puVar8[3] = uVar4;
        uVar4 = *(undefined8 *)(pwVar7 + 0x14);
        puVar8[4] = *(undefined8 *)(pwVar7 + 0x10);
        puVar8[5] = uVar4;
        uVar4 = *(undefined8 *)(pwVar7 + 0x1c);
        puVar8[6] = *(undefined8 *)(pwVar7 + 0x18);
        puVar8[7] = uVar4;
        uVar4 = *(undefined8 *)(pwVar7 + 0x24);
        puVar8[8] = *(undefined8 *)(pwVar7 + 0x20);
        puVar8[9] = uVar4;
        uVar4 = *(undefined8 *)(pwVar7 + 0x2c);
        puVar8[10] = *(undefined8 *)(pwVar7 + 0x28);
        puVar8[0xb] = uVar4;
        uVar4 = *(undefined8 *)(pwVar7 + 0x34);
        puVar8[0xc] = *(undefined8 *)(pwVar7 + 0x30);
        puVar8[0xd] = uVar4;
        uVar4 = *(undefined8 *)(pwVar7 + 0x3c);
        puVar8[0xe] = *(undefined8 *)(pwVar7 + 0x38);
        puVar8[0xf] = uVar4;
        lVar9 = lVar9 + -1;
        puVar1 = puVar8 + 0x10;
        pwVar5 = pwVar7 + 0x40;
      } while (lVar9 != 0);
      uVar4 = *(undefined8 *)(pwVar7 + 0x44);
      puVar8[0x10] = *(undefined8 *)(pwVar7 + 0x40);
      puVar8[0x11] = uVar4;
      uVar4 = *(undefined8 *)(pwVar7 + 0x4c);
      puVar8[0x12] = *(undefined8 *)(pwVar7 + 0x48);
      puVar8[0x13] = uVar4;
      uVar4 = *(undefined8 *)(pwVar7 + 0x54);
      puVar8[0x14] = *(undefined8 *)(pwVar7 + 0x50);
      puVar8[0x15] = uVar4;
      puVar8[0x16] = *(undefined8 *)(pwVar7 + 0x58);
      *(wchar_t *)(puVar8 + 0x17) = pwVar7[0x5c];
    }
  }
  if (*(int *)(param_1 + 0x1350) == 0) {
    plVar2 = (longlong *)(param_1 + 0x1348);
    if ((*(uint *)(param_1 + 0x1354) < 0x334) && (uVar6 = FUN_180007a20(plVar2,0x334), uVar6 == 0))
    {
      *(undefined4 *)(param_1 + 0x1350) = 0;
      *(undefined2 *)*plVar2 = 0;
    }
    else {
      puVar1 = (undefined8 *)*plVar2;
      *(undefined4 *)(param_1 + 0x1350) = 0x199;
      lVar9 = 6;
      *(undefined2 *)((longlong)puVar1 + 0x332) = 0;
      pwVar5 = 
      L"idman|services|svchost|lsass|wininit|mnmsrvc|wermgr|dexplore|msfeedssync|dap|regetdx|regetjr|regetpro|ida|fdgo|flashget|NetAnts|NetLeech|stardown|getright|navapw32|vpc32|SymProxySvc|morpheus|LuComServer*|ccApp|avguard|avgupd|ccSvcHst|update|zlclient|icq|qip|pcictlui|prevx|vsmon|iswupde|roadie|npswf32_flashutil|avgmfapx|divxwebplayerinstaller|getplusplus_adobe|SDKSetup|streamtransport|setupdownloader|windbg"
      ;
      do {
        puVar8 = puVar1;
        pwVar7 = pwVar5;
        uVar4 = *(undefined8 *)(pwVar7 + 4);
        *puVar8 = *(undefined8 *)pwVar7;
        puVar8[1] = uVar4;
        uVar4 = *(undefined8 *)(pwVar7 + 0xc);
        puVar8[2] = *(undefined8 *)(pwVar7 + 8);
        puVar8[3] = uVar4;
        uVar4 = *(undefined8 *)(pwVar7 + 0x14);
        puVar8[4] = *(undefined8 *)(pwVar7 + 0x10);
        puVar8[5] = uVar4;
        uVar4 = *(undefined8 *)(pwVar7 + 0x1c);
        puVar8[6] = *(undefined8 *)(pwVar7 + 0x18);
        puVar8[7] = uVar4;
        uVar4 = *(undefined8 *)(pwVar7 + 0x24);
        puVar8[8] = *(undefined8 *)(pwVar7 + 0x20);
        puVar8[9] = uVar4;
        uVar4 = *(undefined8 *)(pwVar7 + 0x2c);
        puVar8[10] = *(undefined8 *)(pwVar7 + 0x28);
        puVar8[0xb] = uVar4;
        uVar4 = *(undefined8 *)(pwVar7 + 0x34);
        puVar8[0xc] = *(undefined8 *)(pwVar7 + 0x30);
        puVar8[0xd] = uVar4;
        uVar4 = *(undefined8 *)(pwVar7 + 0x3c);
        puVar8[0xe] = *(undefined8 *)(pwVar7 + 0x38);
        puVar8[0xf] = uVar4;
        lVar9 = lVar9 + -1;
        pwVar5 = pwVar7 + 0x40;
        puVar1 = puVar8 + 0x10;
      } while (lVar9 != 0);
      uVar4 = *(undefined8 *)(pwVar7 + 0x44);
      puVar8[0x10] = *(undefined8 *)(pwVar7 + 0x40);
      puVar8[0x11] = uVar4;
      uVar4 = *(undefined8 *)(pwVar7 + 0x4c);
      puVar8[0x12] = *(undefined8 *)(pwVar7 + 0x48);
      puVar8[0x13] = uVar4;
      uVar4 = *(undefined8 *)(pwVar7 + 0x54);
      puVar8[0x14] = *(undefined8 *)(pwVar7 + 0x50);
      puVar8[0x15] = uVar4;
      *(wchar_t *)(puVar8 + 0x16) = pwVar7[0x58];
    }
  }
  if (*(int *)(param_1 + 0x1380) == 0) {
    puVar1 = (undefined8 *)(param_1 + 0x1378);
    if ((*(uint *)(param_1 + 0x1384) < 8) && (uVar6 = FUN_180007a20(puVar1,8), uVar6 == 0)) {
      *(undefined4 *)(param_1 + 0x1380) = 0;
      *(undefined2 *)*puVar1 = 0;
    }
    else {
      puVar3 = (undefined4 *)*puVar1;
      *(undefined4 *)(param_1 + 0x1380) = 3;
      *(undefined2 *)((longlong)puVar3 + 6) = 0;
      *puVar3 = 0x6f0074;
      *(undefined2 *)(puVar3 + 1) = 0x72;
    }
  }
  piVar11 = (int *)(param_1 + 0x1418);
  *(undefined4 *)(param_1 + 0x1260) = 0;
  **(undefined1 **)(param_1 + 0x1258) = 0;
  *(undefined4 *)(param_1 + 0x1278) = 0;
  **(undefined1 **)(param_1 + 0x1270) = 0;
  *(undefined4 *)(param_1 + 0x1290) = 0;
  **(undefined1 **)(param_1 + 0x1288) = 0;
  *(undefined4 *)(param_1 + 0x1308) = 0;
  **(undefined1 **)(param_1 + 0x1300) = 0;
  *(undefined4 *)(param_1 + 0x1320) = 0;
  **(undefined2 **)(param_1 + 0x1318) = 0;
  *(undefined4 *)(param_1 + 0x1338) = 0;
  **(undefined2 **)(param_1 + 0x1330) = 0;
  *(undefined4 *)(param_1 + 0x1368) = 0;
  **(undefined2 **)(param_1 + 0x1360) = 0;
  *(undefined4 *)(param_1 + 0x13b0) = 0;
  **(undefined2 **)(param_1 + 0x13a8) = 0;
  *(undefined4 *)(param_1 + 0x13c8) = 0;
  **(undefined2 **)(param_1 + 0x13c0) = 0;
  *(undefined4 *)(param_1 + 0x13e0) = 0;
  **(undefined2 **)(param_1 + 0x13d8) = 0;
  *(undefined4 *)(param_1 + 0x11a8) = 0;
  **(undefined1 **)(param_1 + 0x11a0) = 0;
  *(undefined8 *)(param_1 + 0x1194) = 0;
  *(undefined4 *)(param_1 + 0x119c) = 4;
  *(undefined1 *)(param_1 + 0x11b8) = 0;
  *(undefined4 *)(param_1 + 0x11ba) = 0x10000;
  *(undefined4 *)(param_1 + 0x11bf) = 0x1000100;
  *(undefined2 *)(param_1 + 0x11c3) = 0x101;
  *(undefined1 *)(param_1 + 0x11c5) = 1;
  *(undefined2 *)(param_1 + 0x2090) = 0;
  DAT_180089866 = 0;
  do {
    if (*piVar11 == 0) {
      return;
    }
    FUN_180007180((undefined8 *)(uVar10 * 0x20 + 0x1410 + param_1));
    uVar6 = (int)uVar10 + 1;
    uVar10 = (ulonglong)uVar6;
    piVar11 = piVar11 + 8;
  } while ((int)uVar6 < 100);
  return;
}


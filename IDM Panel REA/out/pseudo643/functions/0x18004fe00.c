// rea decompile_all
// name: FUN_18004fe00
// address: 0x18004fe00
// body: available
// range: 0x18004fe00-0x180050379 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8
FUN_18004fe00(longlong *param_1,longlong param_2,ulonglong param_3,undefined8 param_4,int param_5)

{
  char cVar1;
  int iVar2;
  undefined *puVar3;
  int iVar4;
  uint uVar5;
  char *in_RAX;
  ulonglong *puVar6;
  byte *pbVar7;
  byte *pbVar8;
  longlong *plVar9;
  char *pcVar10;
  longlong lVar11;
  undefined4 extraout_var;
  byte bVar12;
  uint uVar13;
  ulonglong uVar14;
  uint uVar15;
  byte *pbVar16;
  byte *pbVar17;
  ulonglong uVar18;
  int local_68;
  int iStack_64;
  undefined8 local_50;
  int local_48 [2];
  char *local_40;
  undefined8 local_38;
  undefined *local_30;
  
  if (param_5 != 0) goto switchD_18004fe65_caseD_5;
  in_RAX = (char *)param_1[2];
  if (in_RAX[0x33] < '\0') goto LAB_180050373;
  uVar15 = (int)param_1[4] - 2;
  in_RAX = (char *)(ulonglong)uVar15;
  if (9 < uVar15) goto switchD_18004fe65_caseD_5;
  in_RAX = (char *)(longlong)(int)uVar15;
  switch(uVar15) {
  default:
    param_5 = 0;
    uVar15 = (uint)param_3;
    puVar6 = (ulonglong *)
             FUN_18000b6b0((int *)&local_50,"script",param_2,(ulonglong)*(uint *)(param_1 + 3),
                           uVar15);
    uVar14 = *puVar6;
    iVar4 = (int)(uVar14 >> 0x20);
    while (iVar2 = (int)(uVar14 >> 0x20), 0 < iVar4) {
      uVar13 = iVar2 + (int)uVar14;
      puVar6 = (ulonglong *)FUN_18000b6b0(local_48,"/script",param_2,(ulonglong)uVar13,uVar15);
      uVar18 = *puVar6;
      param_5 = (int)(uVar18 >> 0x20);
      if (param_5 < 1) break;
      pbVar17 = (byte *)((uVar18 & 0xffffffff) + param_2);
      pbVar16 = (byte *)((ulonglong)uVar13 + param_2);
      pbVar7 = FUN_1800094d0(pbVar16,(byte *)"\\u003cembed",pbVar17);
      if (pbVar7 != (byte *)0x0) {
        pbVar7 = pbVar7 + 6;
        pbVar8 = FUN_1800094d0(pbVar7,(byte *)"\\u003e",pbVar17);
        if (pbVar8 != (byte *)0x0) {
          plVar9 = FUN_18000ac00((longlong *)&local_40,pbVar7,(int)pbVar8 - (int)pbVar7,
                                 *(undefined1 *)(param_1[2] + 0x33));
          FUN_1800514b0(param_1,plVar9);
          if (local_40 != (char *)&DAT_180089844) {
            free(local_40);
          }
        }
      }
      pbVar7 = pbVar17;
      pcVar10 = FUN_1800093b0((char *)pbVar16,"ytInitialPlayerResponse",(char *)pbVar17);
      lVar11 = 0x17;
      if (pcVar10 == (char *)0x0) {
        pcVar10 = FUN_1800093b0((char *)pbVar16,"yt.playerConfig",(char *)pbVar7);
        lVar11 = 0xf;
        if (pcVar10 != (char *)0x0) goto LAB_18004ffd1;
        pcVar10 = FUN_1800093b0((char *)pbVar16,"ytplayer.config",(char *)pbVar7);
        lVar11 = 0xf;
        if (pcVar10 != (char *)0x0) goto LAB_18004ffd1;
        pcVar10 = FUN_1800093b0((char *)pbVar16,"\'PLAYER_CONFIG\'",(char *)pbVar7);
        lVar11 = 0xf;
        if (pcVar10 != (char *)0x0) goto LAB_18004ffd1;
      }
      else {
LAB_18004ffd1:
        uVar13 = DAT_180088030;
        puVar3 = PTR_DAT_180088028;
        uVar14 = (ulonglong)DAT_180088030;
        local_30._0_2_ = (ushort)DAT_180088038;
        if ((int)DAT_180088030 < 1) {
LAB_180050026:
          local_40 = (char *)&DAT_180089844;
          local_38 = (char *)0x0;
        }
        else {
          local_38._4_4_ = DAT_180088030 + 0x10;
          local_40 = malloc((ulonglong)(DAT_180088030 + 0x10));
          if (local_40 == (char *)0x0) goto LAB_180050026;
          local_38 = (char *)CONCAT44(local_38._4_4_,uVar13);
          local_40[uVar14] = '\0';
          memcpy(local_40,puVar3,(ulonglong)uVar13);
        }
        FUN_180051910(param_1,(byte *)(pcVar10 + lVar11),
                      (longlong)pbVar17 - (longlong)(pcVar10 + lVar11),0x8c,0,&local_40,0,0);
      }
      local_68 = (int)uVar18;
      puVar6 = (ulonglong *)
               FUN_18000b6b0((int *)&local_50,"script",param_2,(ulonglong)(uint)(local_68 + param_5)
                             ,uVar15);
      uVar14 = *puVar6;
      iVar4 = (int)(uVar14 >> 0x20);
    }
    uVar13 = *(uint *)(param_1[2] + 0x50);
    in_RAX = (char *)0x0;
    if (-1 < (int)uVar13) {
      uVar18 = param_1[3] & 0xffffffff;
      if ((ulonglong)param_1[3] <= (ulonglong)uVar13) {
        uVar18 = (ulonglong)uVar13;
      }
      puVar6 = (ulonglong *)FUN_18000b6b0((int *)&local_50,"embed",param_2,uVar18,uVar15);
      uVar18 = *puVar6;
      in_RAX = (char *)(uVar18 >> 0x20);
      if (0 < (int)(uVar18 >> 0x20)) {
        in_RAX = (char *)(uVar18 >> 0x20);
        do {
          iVar4 = (int)in_RAX;
          uVar13 = iVar4 - 2;
          local_30 = (undefined *)
                     (CONCAT71((int7)((ulonglong)local_30 >> 8),*(undefined1 *)(param_1[2] + 0x33))
                     & 0xffffffffffff00ff);
          if (iVar4 + -2 < 1) {
LAB_180050152:
            pcVar10 = (char *)&DAT_180089844;
            local_40 = (char *)&DAT_180089844;
            local_38 = (char *)0x0;
          }
          else {
            local_38._4_4_ = iVar4 + 0xeU;
            pcVar10 = malloc((ulonglong)(iVar4 + 0xeU));
            if (pcVar10 == (char *)0x0) goto LAB_180050152;
            local_38 = (char *)CONCAT44(local_38._4_4_,uVar13);
            pcVar10[uVar13] = '\0';
            local_40 = pcVar10;
            memcpy(pcVar10,(void *)((uVar18 & 0xffffffff) + 1 + param_2),(ulonglong)uVar13);
          }
          FUN_1800514b0(param_1,(longlong *)&local_40);
          if (pcVar10 != (char *)&DAT_180089844) {
            free(pcVar10);
          }
          iStack_64 = (int)(uVar18 >> 0x20);
          puVar6 = (ulonglong *)
                   FUN_18000b6b0((int *)&local_50,"embed",param_2,
                                 (ulonglong)(uint)(iStack_64 + (int)uVar18),uVar15);
          uVar18 = *puVar6;
          in_RAX = (char *)(uVar18 >> 0x20);
        } while ((int)(uVar18 >> 0x20) != 0 && -1 < (longlong)uVar18);
      }
    }
    if ((iVar2 < 1) || (0 < param_5)) {
      pcVar10 = (char *)(param_2 + -1 + param_3);
      in_RAX = (char *)(param_1[3] + param_2);
      if (in_RAX <= pcVar10) {
        do {
          cVar1 = *pcVar10;
          iVar4 = 0;
          if ((cVar1 != '<') && (iVar4 = 1, cVar1 != '>')) {
            iVar4 = -1;
          }
          in_RAX = (char *)0x0;
          if (-1 < iVar4) {
            if (cVar1 == '<') {
              param_3 = (longlong)pcVar10 - param_2;
            }
            break;
          }
          pcVar10 = pcVar10 + -1;
          in_RAX = (char *)(param_1[3] + param_2);
        } while (in_RAX <= pcVar10);
      }
    }
    else {
      param_3 = uVar14 & 0xffffffff;
    }
    break;
  case 3:
  case 7:
  case 8:
    goto switchD_18004fe65_caseD_5;
  case 4:
  case 5:
  case 6:
    local_40 = "swfcfg";
    local_38 = "player";
    bVar12 = 7 < (int)param_1[4];
    local_30 = &DAT_18008af90;
    do {
      puVar6 = (ulonglong *)
               FUN_18000a860(local_48,(&local_40)[bVar12],(char *)(param_1[3] + param_2),
                             param_3 - param_1[3],0);
      uVar15 = DAT_180088030;
      puVar3 = PTR_DAT_180088028;
      local_50 = *puVar6;
      in_RAX = (char *)(local_50 >> 0x20);
      iVar4 = (int)(local_50 >> 0x20);
      if (0 < iVar4) goto LAB_1800502b5;
      bVar12 = bVar12 + 1;
    } while (bVar12 < 3);
    if (iVar4 == 0 || (longlong)local_50 < 0) {
      param_3 = param_3 - 0xe;
    }
    else {
LAB_1800502b5:
      uVar14 = (ulonglong)DAT_180088030;
      uVar13 = (int)param_1[3] + (int)local_50;
      local_30._0_2_ = (ushort)DAT_180088038;
      if ((int)DAT_180088030 < 1) {
LAB_18005030b:
        local_38 = (char *)0x0;
        local_40 = (char *)&DAT_180089844;
      }
      else {
        local_38._4_4_ = DAT_180088030 + 0x10;
        local_40 = malloc((ulonglong)(DAT_180088030 + 0x10));
        if (local_40 == (char *)0x0) goto LAB_18005030b;
        local_38 = (char *)CONCAT44(local_38._4_4_,uVar15);
        local_40[uVar14] = '\0';
        memcpy(local_40,puVar3,(ulonglong)uVar15);
      }
      uVar15 = local_50._4_4_;
      uVar5 = FUN_180051910(param_1,(byte *)((ulonglong)uVar13 + param_2),(ulonglong)local_50._4_4_,
                            0xb4,0,&local_40,0,0);
      in_RAX = (char *)CONCAT44(extraout_var,uVar5);
      if ((*(int *)((longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 8) + 0xd0 + param_1[2]) !=
           0) && ((char)uVar5 != '\0')) {
LAB_180050373:
        return (ulonglong)in_RAX & 0xffffffffffffff00;
      }
      param_3 = (ulonglong)(uVar15 + uVar13);
    }
  }
  param_1[3] = param_3;
switchD_18004fe65_caseD_5:
  return CONCAT71((int7)((ulonglong)in_RAX >> 8),1);
}


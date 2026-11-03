// rea decompile_all
// name: FUN_18004d710
// address: 0x18004d710
// body: available
// range: 0x18004d710-0x18004dfbe inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 * FUN_18004d710(undefined8 *param_1,longlong param_2,int param_3)

{
  int *piVar1;
  char *pcVar2;
  undefined *puVar3;
  void *pvVar4;
  bool bVar5;
  bool bVar6;
  int iVar7;
  uint uVar8;
  uint uVar9;
  undefined8 *_Dst;
  ulonglong uVar10;
  longlong lVar11;
  longlong lVar12;
  undefined8 *puVar13;
  undefined8 **ppuVar14;
  longlong lVar15;
  longlong lVar16;
  ulonglong uVar17;
  undefined8 *puVar18;
  char *pcVar19;
  undefined *puVar20;
  undefined8 local_res8;
  ulonglong local_res10;
  uint local_res18 [2];
  undefined8 *local_68;
  undefined8 local_60;
  undefined1 local_58;
  undefined1 local_57;
  undefined8 *local_50;
  uint local_48;
  undefined1 local_40;
  
  uVar9 = 0;
  local_res18[0] = 0;
  param_1[2] = param_2;
  *(int *)(param_1 + 4) = param_3;
  param_1[6] = &DAT_180089844;
  param_1[7] = 0;
  *(undefined1 *)(param_1 + 1) = 0;
  *(undefined2 *)((longlong)param_1 + 10) = 1;
  *param_1 = YouTubeParser::vftable;
  param_1[3] = 0;
  *(undefined4 *)((longlong)param_1 + 0x24) = 0;
  *(undefined2 *)(param_1 + 5) = 0;
  *(undefined4 *)((longlong)param_1 + 0x2c) = 0;
  *(undefined2 *)(param_1 + 8) = 0;
  param_1[9] = &DAT_180089844;
  param_1[10] = 0;
  *(undefined2 *)(param_1 + 0xb) = 0;
  param_1[0xc] = &DAT_180089844;
  param_1[0xd] = 0;
  *(undefined2 *)(param_1 + 0xe) = 0;
  param_1[0xf] = &DAT_180089844;
  param_1[0x10] = 0;
  *(undefined2 *)(param_1 + 0x11) = 0;
  param_1[0x12] = &DAT_180089844;
  param_1[0x13] = 0;
  *(undefined2 *)(param_1 + 0x14) = 0;
  param_1[0x15] = &DAT_180089844;
  param_1[0x16] = 0;
  *(undefined2 *)(param_1 + 0x17) = 0;
  param_1[0x18] = &DAT_180089844;
  param_1[0x19] = 0;
  *(undefined2 *)(param_1 + 0x1a) = 0;
  *(undefined1 *)(param_1 + 0x1b) = 0;
  *(undefined2 *)(param_1 + 0x1e) = 0;
  param_1[0x1c] = &DAT_180089844;
  param_1[0x1d] = 0;
  param_1[0x1f] = &DAT_180089844;
  param_1[0x20] = 0;
  *(undefined2 *)(param_1 + 0x21) = 0;
  param_1[0x22] = &DAT_180089844;
  param_1[0x23] = 0;
  *(undefined2 *)(param_1 + 0x24) = 0;
  param_1[0x25] = &DAT_180089844;
  param_1[0x26] = 0;
  *(undefined2 *)(param_1 + 0x27) = 0;
  param_1[0x28] = &DAT_180089844;
  param_1[0x29] = 0;
  *(undefined2 *)(param_1 + 0x2a) = 0;
  param_1[0x2b] = &DAT_180089844;
  param_1[0x2c] = 0;
  *(undefined2 *)(param_1 + 0x2d) = 0;
  param_1[0x2e] = &DAT_180089844;
  param_1[0x2f] = 0;
  *(undefined2 *)(param_1 + 0x30) = 0;
  *(undefined4 *)(param_1 + 0x31) = 0;
  *(undefined1 *)((longlong)param_1 + 0x18c) = 0;
  param_1[0x32] = &DAT_180089844;
  param_1[0x33] = 0;
  *(undefined2 *)(param_1 + 0x34) = 0;
  param_1[0x35] = &DAT_180089844;
  param_1[0x36] = 0;
  *(undefined2 *)(param_1 + 0x37) = 0;
  param_1[0x38] = &DAT_180089844;
  param_1[0x39] = 0;
  *(undefined2 *)(param_1 + 0x3a) = 0;
  param_1[0x3b] = &DAT_180089844;
  param_1[0x3c] = 0;
  *(undefined2 *)(param_1 + 0x3d) = 0;
  param_1[0x3e] = &DAT_180089844;
  param_1[0x3f] = 0;
  *(undefined2 *)(param_1 + 0x40) = 0;
  param_1[0x41] = &DAT_180089844;
  param_1[0x42] = 0;
  *(undefined2 *)(param_1 + 0x43) = 0;
  param_1[0x44] = &DAT_180089844;
  param_1[0x45] = 0;
  *(undefined2 *)(param_1 + 0x46) = 0;
  *(bool *)((longlong)param_1 + 0x2a) = (param_3 - 0xcU & 0xfffffffb) != 0;
  *(undefined1 *)((longlong)param_1 + 0x2b) = *(undefined1 *)(DAT_1800898c0 + 0x119c);
  switch(*(undefined4 *)(param_1 + 4)) {
  case 1:
  case 2:
  case 3:
  case 4:
  case 0xc:
    FUN_180028050(param_2,'\0');
    break;
  case 5:
  case 0xb:
  case 0xd:
    break;
  case 6:
  case 7:
  case 8:
    if (*(longlong *)((longlong)*(int *)(*(longlong *)(param_2 + 0x18) + 8) + 0xe8 + param_2) == 0)
    {
      lVar12 = *(int *)(*(longlong *)(param_2 + 0x18) + 0xc) + param_2;
      if (*(int *)(lVar12 + 0x30) == 0) {
        FUN_1800301d0(&local_68,(longlong *)(lVar12 + 0x160),"X-SPF-Referer",0xd);
        bVar6 = false;
        bVar5 = true;
        local_res8 = local_68;
        puVar13 = local_68;
        puVar18 = local_50;
        uVar8 = (uint)local_60;
      }
      else {
        uVar8 = *(uint *)(lVar12 + 0x30);
        pvVar4 = *(void **)(lVar12 + 0x28);
        local_58 = *(undefined1 *)(lVar12 + 0x38);
        if (0 < (int)uVar8) {
          local_res8 = malloc((ulonglong)(uVar8 + 0x10));
          if (local_res8 != (undefined8 *)0x0) {
            *(undefined1 *)((ulonglong)uVar8 + (longlong)local_res8) = 0;
            memcpy(local_res8,pvVar4,(ulonglong)uVar8);
            bVar6 = true;
            bVar5 = false;
            puVar13 = local_68;
            puVar18 = local_res8;
            goto LAB_18004da22;
          }
        }
        local_res8 = &DAT_180089844;
        bVar6 = true;
        bVar5 = false;
        puVar13 = local_68;
        puVar18 = &DAT_180089844;
        uVar8 = uVar9;
      }
LAB_18004da22:
      local_57 = 0;
      if ((int)uVar8 < 1) {
LAB_18004da67:
        local_60 = 0;
        _Dst = &DAT_180089844;
        local_68 = &DAT_180089844;
      }
      else {
        local_60._4_4_ = uVar8 + 0x10;
        _Dst = malloc((ulonglong)local_60._4_4_);
        if (_Dst == (undefined8 *)0x0) goto LAB_18004da67;
        local_60 = CONCAT44(local_60._4_4_,uVar8);
        *(undefined1 *)((ulonglong)uVar8 + (longlong)_Dst) = 0;
        local_68 = _Dst;
        memcpy(_Dst,local_res8,(ulonglong)uVar8);
      }
      if ((bVar5) && (puVar13 != &DAT_180089844)) {
        free(puVar13);
      }
      if ((bVar6) && (puVar18 != &DAT_180089844)) {
        free(puVar18);
      }
      lVar12 = param_1[2];
      lVar11 = (longlong)*(int *)(*(longlong *)(lVar12 + 0x18) + 8);
      lVar12 = FUN_18004b1b0(*(longlong *)(lVar12 + 0x20),*(int *)(lVar11 + 0x44 + lVar12),&local_68
                             ,*(int *)(lVar11 + 0x70 + lVar12));
      if ((lVar12 != 0) &&
         (lVar12 = *(longlong *)
                    ((longlong)*(int *)(*(longlong *)(lVar12 + 0x18) + 8) + 0xe8 + lVar12),
         lVar12 != 0)) {
        lVar15 = (longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 8) + param_1[2];
        lVar11 = *(longlong *)(lVar15 + 0xe8);
        if (lVar12 != lVar11) {
          if (lVar11 != 0) {
            piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar11 + 0x18) + 4) + 0x18 + lVar11);
            *piVar1 = *piVar1 + -1;
            if (*piVar1 == 0) {
              puVar13 = (undefined8 *)
                        ((longlong)*(int *)(*(longlong *)(lVar11 + 0x18) + 8) + lVar11 + 0x18);
              (**(code **)*puVar13)(puVar13,1);
            }
          }
          *(longlong *)(lVar15 + 0xe8) = lVar12;
          piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar12 + 0x18) + 4) + 0x18 + lVar12);
          *piVar1 = *piVar1 + 1;
        }
      }
      if (_Dst != &DAT_180089844) {
        free(_Dst);
      }
    }
    FUN_18000d4f0((longlong *)
                  ((longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 8) + param_1[2] + 0x80),
                  (byte *)"spf|pbj|frags|pp|prefetch|feature|start_radio|list|index|t|rv");
    FUN_180028050(param_1[2],'\0');
    break;
  case 9:
    lVar12 = (longlong)*(int *)(*(longlong *)(param_2 + 0x18) + 0xc);
    if (((*(longlong *)(lVar12 + 0x180 + param_2) != 0) &&
        (*(int *)(lVar12 + 0xc0 + param_2) == 0x10)) &&
       (iVar7 = _strnicmp(*(char **)(lVar12 + 0xb8 + param_2),"application/json",0x10), iVar7 == 0))
    {
      lVar12 = (longlong)*(int *)(*(longlong *)(param_2 + 0x18) + 0xc);
      pcVar2 = *(char **)(lVar12 + 0x178 + param_2);
      pcVar19 = &DAT_180089830;
      if (pcVar2 != (char *)0x0) {
        pcVar19 = pcVar2;
      }
      FUN_18000a860((int *)&local_res8,&DAT_18008b0a8,pcVar19,
                    *(longlong *)(lVar12 + 0x180 + param_2),0);
      if (0 < local_res8._4_4_) {
        uVar17 = (ulonglong)local_res8 >> 0x20;
        uVar10 = (ulonglong)local_res8 & 0xffffffff;
        puVar3 = *(undefined **)
                  ((longlong)*(int *)(*(longlong *)(param_2 + 0x18) + 0xc) + 0x178 + param_2);
        puVar20 = &DAT_180089830;
        if (puVar3 != (undefined *)0x0) {
          puVar20 = puVar3;
        }
        local_res8 = (undefined8 *)uVar17;
        local_res10 = uVar10;
        FUN_18001fa40(&local_68,(byte *)"currentUrl",puVar20 + uVar10,uVar17,2,0,0x7fffffff);
        puVar3 = *(undefined **)
                  ((longlong)*(int *)(*(longlong *)(param_2 + 0x18) + 0xc) + 0x178 + param_2);
        puVar20 = &DAT_180089830;
        if (puVar3 != (undefined *)0x0) {
          puVar20 = puVar3;
        }
        FUN_18001fa40(&local_50,(byte *)"referer",puVar20 + uVar10,uVar17,2,0,0x7fffffff);
        puVar13 = local_68;
        if ((uint)local_60 != 0) {
          if (local_48 == 0) {
            lVar12 = param_1[2];
            lVar11 = *(int *)(*(longlong *)(lVar12 + 0x18) + 0xc) + lVar12;
            if (*(int *)(lVar11 + 0x30) == 0) {
              ppuVar14 = (undefined8 **)
                         ((longlong)*(int *)(*(longlong *)(lVar12 + 0x18) + 8) + 0x80 + lVar12);
            }
            else {
              ppuVar14 = (undefined8 **)(lVar11 + 0x28);
            }
          }
          else {
            ppuVar14 = &local_50;
          }
          uVar10 = FUN_18000c3c0((longlong *)&local_68,(longlong *)ppuVar14);
          puVar13 = local_68;
          if ((char)uVar10 != '\0') {
            puVar18 = (undefined8 *)
                      (param_1[2] + 0x80 + (longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 8))
            ;
            *(undefined1 *)(puVar18 + 2) = local_58;
            iVar7 = (int)local_60;
            if ((iVar7 < 1) ||
               ((*(uint *)((longlong)puVar18 + 0xc) < iVar7 + 1U &&
                (uVar8 = FUN_180006060(puVar18,iVar7 + 1U), uVar8 == 0)))) {
              *(undefined4 *)(puVar18 + 1) = 0;
              *(undefined1 *)*puVar18 = 0;
            }
            else {
              pvVar4 = (void *)*puVar18;
              *(int *)(puVar18 + 1) = iVar7;
              *(undefined1 *)((local_60 & 0xffffffff) + (longlong)pvVar4) = 0;
              memcpy(pvVar4,puVar13,local_60 & 0xffffffff);
            }
            FUN_18000d4f0((longlong *)
                          ((longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 8) +
                          param_1[2] + 0x80),
                          (byte *)"spf|pbj|frags|pp|prefetch|feature|start_radio|list|index|t|rv");
            FUN_180028050(param_1[2],'\0');
            uVar17 = (ulonglong)local_res8;
          }
        }
        puVar3 = *(undefined **)
                  ((longlong)*(int *)(*(longlong *)(param_2 + 0x18) + 0xc) + 0x178 + param_2);
        puVar20 = &DAT_180089830;
        if (puVar3 != (undefined *)0x0) {
          puVar20 = puVar3;
        }
        puVar18 = FUN_18001fa40(&local_68,&DAT_18008ad30,puVar20 + local_res10,uVar17,0,0,0x7fffffff
                               );
        local_res18[0] = 0;
        if ((*(uint *)(puVar18 + 1) != 0) &&
           (iVar7 = FUN_18000f360((byte *)*puVar18,(int *)local_res18,*(uint *)(puVar18 + 1),10),
           iVar7 != 0)) {
          uVar9 = local_res18[0];
        }
        *(uint *)(param_1 + 0x31) = uVar9;
        if (local_68 != &DAT_180089844) {
          free(local_68);
        }
        if (local_50 != &DAT_180089844) {
          free(local_50);
        }
        if (puVar13 != &DAT_180089844) {
          free(puVar13);
        }
      }
    }
    break;
  case 10:
    *(undefined1 *)(param_2 + 0x2c) = 0;
    lVar12 = param_1[2];
    lVar15 = (longlong)*(int *)(*(longlong *)(lVar12 + 0x18) + 8);
    lVar11 = *(longlong *)(lVar15 + 0xe8 + lVar12);
    if ((((lVar11 != 0) ||
         (lVar11 = FUN_18004b350(*(longlong *)(lVar12 + 0x20),*(int *)(lVar15 + 0x44 + lVar12),
                                 &PTR_DAT_180088028,*(int *)(lVar15 + 0x70 + lVar12)), lVar11 != 0))
        && (lVar12 = FUN_1800015f8(*(longlong **)(lVar11 + 0x60),0,0x180088100,0x1800882b8,0),
           lVar12 != 0)) && (*(int *)(lVar12 + 0x20) < 6)) {
      lVar15 = param_1[2];
      lVar16 = (longlong)*(int *)(*(longlong *)(lVar15 + 0x18) + 8);
      if (*(longlong *)(lVar16 + 0xe8 + lVar15) == 0) {
        *(longlong *)(lVar16 + 0xe8 + lVar15) = lVar11;
        piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar11 + 0x18) + 4) + 0x18 + lVar11);
        *piVar1 = *piVar1 + 1;
      }
      if (*(int *)(lVar12 + 0x198) == 0) {
        FUN_1800301d0(&local_50,
                      (longlong *)
                      (param_1[2] + 0x160 +
                      (longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 0xc)),&DAT_18008ade8,0xf
                     );
        if (local_48 != 0) {
          puVar13 = (undefined8 *)(lVar12 + 400);
          *(undefined1 *)(lVar12 + 0x1a0) = local_40;
          if (((int)local_48 < 1) ||
             ((*(uint *)(lVar12 + 0x19c) < local_48 + 1 &&
              (uVar9 = FUN_180006060(puVar13,local_48 + 1), uVar9 == 0)))) {
            *(undefined4 *)(lVar12 + 0x198) = 0;
            *(undefined1 *)*puVar13 = 0;
          }
          else {
            pvVar4 = (void *)*puVar13;
            *(uint *)(lVar12 + 0x198) = local_48;
            *(undefined1 *)((ulonglong)local_48 + (longlong)pvVar4) = 0;
            memcpy(pvVar4,local_50,(ulonglong)local_48);
          }
          *(undefined1 *)(lVar12 + 0x18c) = 1;
        }
        if (local_50 != &DAT_180089844) {
          free(local_50);
        }
      }
    }
    break;
  case 0xe:
    FUN_18000cf30((undefined8 *)
                  (param_2 + 0x28 + (longlong)*(int *)(*(longlong *)(param_2 + 0x18) + 0xc)),
                  (longlong *)
                  (param_2 + 0x80 + (longlong)*(int *)(*(longlong *)(param_2 + 0x18) + 8)),"eurl");
    break;
  default:
    goto switchD_18004d960_default;
  }
switchD_18004d960_default:
  return param_1;
}


// rea decompile_all
// name: FUN_18004b950
// address: 0x18004b950
// body: available
// range: 0x18004b950-0x18004c0ef inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 * FUN_18004b950(undefined8 *param_1,longlong param_2,undefined4 param_3)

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
  undefined2 *_Dst;
  ulonglong uVar10;
  longlong lVar11;
  longlong lVar12;
  undefined2 **ppuVar13;
  longlong lVar14;
  longlong lVar15;
  ulonglong uVar16;
  undefined8 *puVar17;
  char *pcVar18;
  undefined *puVar19;
  undefined2 *puVar20;
  undefined2 *_Memory;
  undefined8 local_res8;
  ulonglong local_res10;
  uint local_res18 [2];
  undefined2 *local_68;
  undefined8 local_60;
  undefined1 local_58;
  undefined1 local_57;
  undefined2 *local_50;
  uint local_48;
  undefined1 local_40;
  
  uVar9 = 0;
  local_res18[0] = 0;
  *(undefined4 *)(param_1 + 4) = param_3;
  *param_1 = YouTubeParser::vftable;
  param_1[2] = param_2;
  param_1[6] = &DAT_1800847c4;
  param_1[7] = 0;
  *(undefined1 *)(param_1 + 1) = 0;
  *(undefined2 *)((longlong)param_1 + 10) = 1;
  param_1[3] = 0;
  *(undefined1 *)((longlong)param_1 + 0x24) = 0;
  *(undefined4 *)((longlong)param_1 + 0x26) = 0;
  *(undefined2 *)(param_1 + 8) = 0;
  param_1[9] = &DAT_1800847c4;
  param_1[10] = 0;
  *(undefined2 *)(param_1 + 0xb) = 0;
  param_1[0xc] = &DAT_1800847c4;
  param_1[0xd] = 0;
  *(undefined2 *)(param_1 + 0xe) = 0;
  *(undefined4 *)(param_1 + 0xf) = 0;
  *(undefined1 *)((longlong)param_1 + 0x7c) = 1;
  param_1[0x10] = &DAT_1800847c4;
  param_1[0x11] = 0;
  *(undefined2 *)(param_1 + 0x12) = 0;
  param_1[0x13] = &DAT_1800847c4;
  param_1[0x14] = 0;
  *(undefined2 *)(param_1 + 0x15) = 0;
  param_1[0x16] = &DAT_1800847c4;
  param_1[0x17] = 0;
  *(undefined2 *)(param_1 + 0x18) = 0;
  param_1[0x19] = &DAT_1800847c4;
  param_1[0x1a] = 0;
  *(undefined2 *)(param_1 + 0x1b) = 0;
  param_1[0x1c] = &DAT_1800847c4;
  param_1[0x1d] = 0;
  *(undefined2 *)(param_1 + 0x1e) = 0;
  param_1[0x1f] = &DAT_1800847c4;
  param_1[0x20] = 0;
  *(undefined2 *)(param_1 + 0x21) = 0;
  param_1[0x22] = &DAT_1800847c4;
  param_1[0x23] = 0;
  *(undefined2 *)(param_1 + 0x24) = 0;
  switch(*(undefined4 *)(param_1 + 4)) {
  case 1:
  case 2:
  case 3:
  case 4:
  case 0xc:
    FUN_1800276c0(param_2,'\0');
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
        FUN_18002f4c0(&local_68,(longlong *)(lVar12 + 0x148),"X-SPF-Referer",0xd);
        bVar6 = false;
        bVar5 = true;
        local_res8 = local_68;
        puVar20 = local_68;
        _Memory = local_50;
        uVar8 = (uint)local_60;
      }
      else {
        uVar8 = *(uint *)(lVar12 + 0x30);
        pvVar4 = *(void **)(lVar12 + 0x28);
        local_58 = *(undefined1 *)(lVar12 + 0x38);
        if (0 < (int)uVar8) {
          local_res8 = malloc((ulonglong)(uVar8 + 0x10));
          if (local_res8 != (undefined2 *)0x0) {
            *(undefined1 *)((longlong)local_res8 + (ulonglong)uVar8) = 0;
            memcpy(local_res8,pvVar4,(ulonglong)uVar8);
            bVar6 = true;
            bVar5 = false;
            puVar20 = local_68;
            _Memory = local_res8;
            goto LAB_18004bb52;
          }
        }
        local_res8 = &DAT_1800847c4;
        bVar6 = true;
        bVar5 = false;
        puVar20 = local_68;
        _Memory = &DAT_1800847c4;
        uVar8 = uVar9;
      }
LAB_18004bb52:
      local_57 = 0;
      if ((int)uVar8 < 1) {
LAB_18004bb97:
        local_60 = 0;
        _Dst = &DAT_1800847c4;
        local_68 = &DAT_1800847c4;
      }
      else {
        local_60._4_4_ = uVar8 + 0x10;
        _Dst = malloc((ulonglong)local_60._4_4_);
        if (_Dst == (undefined2 *)0x0) goto LAB_18004bb97;
        local_60 = CONCAT44(local_60._4_4_,uVar8);
        *(undefined1 *)((longlong)_Dst + (ulonglong)uVar8) = 0;
        local_68 = _Dst;
        memcpy(_Dst,local_res8,(ulonglong)uVar8);
      }
      if ((bVar5) && (puVar20 != &DAT_1800847c4)) {
        free(puVar20);
      }
      if ((bVar6) && (_Memory != &DAT_1800847c4)) {
        free(_Memory);
      }
      lVar12 = param_1[2];
      lVar11 = (longlong)*(int *)(*(longlong *)(lVar12 + 0x18) + 8);
      lVar12 = FUN_1800496d0(*(longlong *)(lVar12 + 0x20),*(int *)(lVar11 + 0x44 + lVar12),&local_68
                             ,*(int *)(lVar11 + 0x70 + lVar12));
      if ((lVar12 != 0) &&
         (lVar12 = *(longlong *)
                    ((longlong)*(int *)(*(longlong *)(lVar12 + 0x18) + 8) + 0xe8 + lVar12),
         lVar12 != 0)) {
        lVar14 = (longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 8) + param_1[2];
        lVar11 = *(longlong *)(lVar14 + 0xe8);
        if (lVar12 != lVar11) {
          if (lVar11 != 0) {
            piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar11 + 0x18) + 4) + 0x18 + lVar11);
            *piVar1 = *piVar1 + -1;
            if (*piVar1 == 0) {
              puVar17 = (undefined8 *)
                        ((longlong)*(int *)(*(longlong *)(lVar11 + 0x18) + 8) + lVar11 + 0x18);
              (**(code **)*puVar17)(puVar17,1);
            }
          }
          *(longlong *)(lVar14 + 0xe8) = lVar12;
          piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar12 + 0x18) + 4) + 0x18 + lVar12);
          *piVar1 = *piVar1 + 1;
        }
      }
      if (_Dst != &DAT_1800847c4) {
        free(_Dst);
      }
    }
    FUN_18000d3d0((longlong *)
                  ((longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 8) + param_1[2] + 0x80),
                  (byte *)"spf|pbj|frags|pp|prefetch|feature|start_radio|list|index|t|rv");
    FUN_1800276c0(param_1[2],'\0');
    break;
  case 9:
    lVar12 = (longlong)*(int *)(*(longlong *)(param_2 + 0x18) + 0xc);
    if (((*(longlong *)(lVar12 + 0x168 + param_2) != 0) &&
        (*(int *)(lVar12 + 0xc0 + param_2) == 0x10)) &&
       (iVar7 = _strnicmp(*(char **)(lVar12 + 0xb8 + param_2),"application/json",0x10), iVar7 == 0))
    {
      lVar12 = (longlong)*(int *)(*(longlong *)(param_2 + 0x18) + 0xc);
      pcVar2 = *(char **)(lVar12 + 0x160 + param_2);
      pcVar18 = &DAT_1800847b0;
      if (pcVar2 != (char *)0x0) {
        pcVar18 = pcVar2;
      }
      FUN_18000a620((int *)&local_res8,&DAT_180086f00,pcVar18,
                    *(longlong *)(lVar12 + 0x168 + param_2),0);
      if (0 < local_res8._4_4_) {
        uVar16 = (ulonglong)local_res8 >> 0x20;
        uVar10 = (ulonglong)local_res8 & 0xffffffff;
        puVar3 = *(undefined **)
                  ((longlong)*(int *)(*(longlong *)(param_2 + 0x18) + 0xc) + 0x160 + param_2);
        puVar19 = &DAT_1800847b0;
        if (puVar3 != (undefined *)0x0) {
          puVar19 = puVar3;
        }
        local_res8 = (undefined2 *)uVar16;
        local_res10 = uVar10;
        FUN_18001f660(&local_68,(byte *)"currentUrl",puVar19 + uVar10,uVar16,2,0,0x7fffffff);
        puVar3 = *(undefined **)
                  ((longlong)*(int *)(*(longlong *)(param_2 + 0x18) + 0xc) + 0x160 + param_2);
        puVar19 = &DAT_1800847b0;
        if (puVar3 != (undefined *)0x0) {
          puVar19 = puVar3;
        }
        FUN_18001f660(&local_50,(byte *)"referer",puVar19 + uVar10,uVar16,2,0,0x7fffffff);
        puVar20 = local_68;
        if ((uint)local_60 != 0) {
          if (local_48 == 0) {
            lVar12 = param_1[2];
            lVar11 = *(int *)(*(longlong *)(lVar12 + 0x18) + 0xc) + lVar12;
            if (*(int *)(lVar11 + 0x30) == 0) {
              ppuVar13 = (undefined2 **)
                         ((longlong)*(int *)(*(longlong *)(lVar12 + 0x18) + 8) + 0x80 + lVar12);
            }
            else {
              ppuVar13 = (undefined2 **)(lVar11 + 0x28);
            }
          }
          else {
            ppuVar13 = &local_50;
          }
          uVar10 = FUN_18000c2b0((longlong *)&local_68,(longlong *)ppuVar13);
          puVar20 = local_68;
          if ((char)uVar10 != '\0') {
            puVar17 = (undefined8 *)
                      (param_1[2] + 0x80 + (longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 8))
            ;
            *(undefined1 *)(puVar17 + 2) = local_58;
            iVar7 = (int)local_60;
            if ((iVar7 < 1) ||
               ((*(uint *)((longlong)puVar17 + 0xc) < iVar7 + 1U &&
                (uVar8 = FUN_180005e30(puVar17,iVar7 + 1U), uVar8 == 0)))) {
              *(undefined4 *)(puVar17 + 1) = 0;
              *(undefined1 *)*puVar17 = 0;
            }
            else {
              pvVar4 = (void *)*puVar17;
              *(int *)(puVar17 + 1) = iVar7;
              *(undefined1 *)((longlong)pvVar4 + (local_60 & 0xffffffff)) = 0;
              memcpy(pvVar4,puVar20,local_60 & 0xffffffff);
            }
            FUN_18000d3d0((longlong *)
                          ((longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 8) +
                          param_1[2] + 0x80),
                          (byte *)"spf|pbj|frags|pp|prefetch|feature|start_radio|list|index|t|rv");
            FUN_1800276c0(param_1[2],'\0');
            uVar16 = (ulonglong)local_res8;
          }
        }
        puVar3 = *(undefined **)
                  ((longlong)*(int *)(*(longlong *)(param_2 + 0x18) + 0xc) + 0x160 + param_2);
        puVar19 = &DAT_1800847b0;
        if (puVar3 != (undefined *)0x0) {
          puVar19 = puVar3;
        }
        puVar17 = FUN_18001f660(&local_68,&DAT_180086bf0,puVar19 + local_res10,uVar16,0,0,0x7fffffff
                               );
        local_res18[0] = 0;
        if ((*(uint *)(puVar17 + 1) != 0) &&
           (iVar7 = FUN_18000f650((byte *)*puVar17,(int *)local_res18,*(uint *)(puVar17 + 1),10),
           iVar7 != 0)) {
          uVar9 = local_res18[0];
        }
        *(uint *)(param_1 + 0xf) = uVar9;
        if (local_68 != &DAT_1800847c4) {
          free(local_68);
        }
        if (local_50 != &DAT_1800847c4) {
          free(local_50);
        }
        if (puVar20 != &DAT_1800847c4) {
          free(puVar20);
        }
      }
    }
    break;
  case 10:
    *(undefined1 *)(param_2 + 0x2c) = 0;
    lVar12 = param_1[2];
    lVar14 = (longlong)*(int *)(*(longlong *)(lVar12 + 0x18) + 8);
    lVar11 = *(longlong *)(lVar14 + 0xe8 + lVar12);
    if ((((lVar11 != 0) ||
         (lVar11 = FUN_180049870(*(longlong *)(lVar12 + 0x20),*(int *)(lVar14 + 0x44 + lVar12),
                                 &PTR_DAT_180083030,*(int *)(lVar14 + 0x70 + lVar12)), lVar11 != 0))
        && (lVar12 = FUN_1800015f8(*(longlong **)(lVar11 + 0x60),0,0x180083100,0x180083268,0),
           lVar12 != 0)) && (*(int *)(lVar12 + 0x20) < 6)) {
      lVar14 = param_1[2];
      lVar15 = (longlong)*(int *)(*(longlong *)(lVar14 + 0x18) + 8);
      if (*(longlong *)(lVar15 + 0xe8 + lVar14) == 0) {
        *(longlong *)(lVar15 + 0xe8 + lVar14) = lVar11;
        piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar11 + 0x18) + 4) + 0x18 + lVar11);
        *piVar1 = *piVar1 + 1;
      }
      if (*(int *)(lVar12 + 0x88) == 0) {
        FUN_18002f4c0(&local_50,
                      (longlong *)
                      (param_1[2] + 0x148 +
                      (longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 0xc)),&DAT_180086c88,0xf
                     );
        if (local_48 != 0) {
          puVar17 = (undefined8 *)(lVar12 + 0x80);
          *(undefined1 *)(lVar12 + 0x90) = local_40;
          if (((int)local_48 < 1) ||
             ((*(uint *)(lVar12 + 0x8c) < local_48 + 1 &&
              (uVar9 = FUN_180005e30(puVar17,local_48 + 1), uVar9 == 0)))) {
            *(undefined4 *)(lVar12 + 0x88) = 0;
            *(undefined1 *)*puVar17 = 0;
          }
          else {
            pvVar4 = (void *)*puVar17;
            *(uint *)(lVar12 + 0x88) = local_48;
            *(undefined1 *)((longlong)pvVar4 + (ulonglong)local_48) = 0;
            memcpy(pvVar4,local_50,(ulonglong)local_48);
          }
          *(undefined1 *)(lVar12 + 0x7c) = 1;
        }
        if (local_50 != &DAT_1800847c4) {
          free(local_50);
        }
      }
    }
    break;
  case 0xe:
    FUN_18000ce10((undefined8 *)
                  (param_2 + 0x28 + (longlong)*(int *)(*(longlong *)(param_2 + 0x18) + 0xc)),
                  (longlong *)
                  (param_2 + 0x80 + (longlong)*(int *)(*(longlong *)(param_2 + 0x18) + 8)),"eurl");
    break;
  default:
    goto switchD_18004ba8c_default;
  }
switchD_18004ba8c_default:
  return param_1;
}


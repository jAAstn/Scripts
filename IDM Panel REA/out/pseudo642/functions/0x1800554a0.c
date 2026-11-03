// rea decompile_all
// name: FUN_1800554a0
// address: 0x1800554a0
// body: available
// range: 0x1800554a0-0x180055b51 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


/* WARNING: Function: __chkstk replaced with injection: alloca_probe */

int FUN_1800554a0(longlong param_1,int param_2)

{
  int *piVar1;
  char cVar2;
  byte bVar3;
  byte bVar4;
  char cVar5;
  longlong *plVar6;
  longlong lVar7;
  size_t sVar8;
  ulonglong uVar9;
  longlong lVar10;
  longlong lVar11;
  int *piVar12;
  undefined2 *puVar13;
  longlong *plVar14;
  longlong lVar15;
  int iVar16;
  int iVar17;
  uint uVar18;
  char *pcVar19;
  longlong lVar20;
  bool bVar21;
  int local_1fe4;
  undefined2 *local_1fe0;
  undefined8 local_1fd8;
  undefined2 local_1fd0;
  undefined2 *local_1fc8;
  undefined8 local_1fc0;
  undefined2 local_1fb8;
  longlong local_1fb0;
  int local_1fa8;
  longlong *local_1fa0;
  longlong local_1f98;
  byte abStack_1f8f [23];
  undefined8 local_1f78;
  char local_1f6f [919];
  longlong local_1bd8 [5];
  longlong alStack_1bb0 [877];
  undefined8 uStack_48;
  
  uStack_48 = 0x1800554c7;
  memset(&local_1f98,0,0x3c0);
  memset(local_1bd8,0,0x1b88);
  lVar20 = DAT_180084840;
  local_1fb0 = DAT_180084840;
  local_1fa8 = 0;
  cVar2 = *(char *)(DAT_180084840 + 0x11aa);
  local_1fa0 = (longlong *)(DAT_180084840 + 0x11e8);
  puVar13 = &DAT_1800847c4;
  local_1fe0 = &DAT_1800847c4;
  local_1fe4 = 0;
  local_1fd8 = 0;
  local_1fd0 = 0;
  plVar6 = (longlong *)
           FUN_180049f10(*(longlong *)(*(longlong *)(param_1 + 0x10) + 0x20),
                         *(longlong *)(param_1 + 0x10),0xf);
  iVar17 = 0;
  while (plVar6 != (longlong *)0x0) {
    if (((((*(int *)((longlong)plVar6 + 0x34) == param_2) && ((*(byte *)(plVar6 + 8) & 8) == 0)) &&
         (lVar7 = FUN_1800015f8((longlong *)plVar6[0x1d],0,0x180083128,0x180083240,0), lVar7 != 0))
        && (bVar3 = *(byte *)(lVar7 + 0x34), *(char *)(lVar7 + 0x35) == '\0')) &&
       (((bVar3 == 0 || (*(char *)(lVar20 + 0x11a9) != '\0')) &&
        ((iVar17 = *(int *)(lVar7 + 0x30), iVar17 - 1U < 0x370 &&
         (piVar12 = *(int **)(&DAT_180088530 + (longlong)iVar17 * 8), piVar12 != (int *)0x0)))))) {
      iVar16 = *piVar12;
      local_1bd8[iVar17] = (longlong)plVar6;
      if (((cVar2 == '\0') && (*(byte *)((longlong)piVar12 + 9) < 0x1e)) &&
         ((iVar16 < 0x81 || (*(char *)((longlong)piVar12 + 0xe) != '\0')))) {
        pcVar19 = *(char **)(piVar12 + 4);
        lVar20 = 0;
        if (0x1e < *(ushort *)(lVar7 + 0x3a)) {
          lVar20 = 0x10;
        }
        bVar4 = *(byte *)((longlong)piVar12 + 10);
        plVar14 = (longlong *)
                  ((longlong)&local_1f98 +
                  lVar20 + (ulonglong)*(byte *)((longlong)piVar12 + 9) * 0x20);
        if (pcVar19 == (char *)0x0) {
          local_1fb8 = 0x100;
LAB_1800556c6:
          puVar13 = &DAT_1800847c4;
          local_1fc0 = 0;
          local_1fc8 = &DAT_1800847c4;
        }
        else {
          sVar8 = strlen(pcVar19);
          local_1fb8 = 0x100;
          iVar17 = (int)sVar8;
          if (iVar17 < 1) goto LAB_1800556c6;
          local_1fc0._4_4_ = iVar17 + 0x10U;
          puVar13 = malloc((ulonglong)(iVar17 + 0x10U));
          if (puVar13 == (undefined2 *)0x0) goto LAB_1800556c6;
          local_1fc0 = CONCAT44(local_1fc0._4_4_,iVar17);
          *(undefined1 *)((longlong)puVar13 + (sVar8 & 0xffffffff)) = 0;
          local_1fc8 = puVar13;
          memcpy(puVar13,pcVar19,sVar8 & 0xffffffff);
        }
        uVar9 = FUN_18000f0d0((ulonglong *)&local_1fc8,local_1fa0);
        cVar5 = (char)uVar9;
        if (puVar13 != &DAT_1800847c4) {
          free(puVar13);
        }
        bVar21 = bVar3 < *(byte *)((longlong)plVar14 + 10);
        if ((bVar3 == *(byte *)((longlong)plVar14 + 10)) &&
           (bVar21 = *(byte *)((longlong)plVar14 + 0xb) <= bVar4,
           bVar4 == *(byte *)((longlong)plVar14 + 0xb))) {
          bVar21 = (0x80 < iVar16) < *(byte *)((longlong)plVar14 + 9);
        }
        lVar20 = local_1fb0;
        puVar13 = local_1fe0;
        if (*plVar14 != 0) {
          if ((char)plVar14[1] == '\0') {
            if (cVar5 != '\0') goto LAB_180055756;
          }
          else if (cVar5 == '\0') goto LAB_180055781;
          if (!bVar21) goto LAB_180055781;
        }
LAB_180055756:
        *plVar14 = (longlong)piVar12;
        *(bool *)((longlong)plVar14 + 9) = 0x80 < iVar16;
        *(byte *)((longlong)plVar14 + 10) = bVar3;
        *(char *)(plVar14 + 1) = cVar5;
        *(byte *)((longlong)plVar14 + 0xb) = bVar4;
      }
LAB_180055781:
      if (((int)local_1fd8 == 0) && (*(int *)((longlong)plVar6 + 0x44) != 0)) {
        local_1fc0 = 0;
        local_1fc8 = &DAT_1800847c4;
        local_1fb8 = 0;
        FUN_18000ce10(&local_1fc8,plVar6 + 0xb,"n");
        if (puVar13 != &DAT_1800847c4) {
          free(puVar13);
        }
        local_1fd0 = CONCAT11(local_1fd0._1_1_,(undefined1)local_1fb8);
        if (local_1fc0._4_4_ == 0) {
          puVar13 = &DAT_1800847c4;
          local_1fe0 = &DAT_1800847c4;
          local_1fd8 = 0;
          if (local_1fc8 != &DAT_1800847c4) {
            free(local_1fc8);
          }
        }
        else {
          local_1fe0 = local_1fc8;
          local_1fd8 = local_1fc0;
          puVar13 = local_1fc8;
        }
      }
    }
    plVar6 = FUN_180028ae0((longlong)plVar6);
    iVar17 = local_1fa8;
  }
  iVar16 = iVar17;
  if (cVar2 == '\0') {
    uVar18 = 2;
    pcVar19 = local_1f6f;
    do {
      piVar12 = *(int **)(pcVar19 + -9);
      if ((piVar12 != (int *)0x0) && (lVar20 = local_1bd8[*piVar12], *(short *)(lVar20 + 0x40) != 0)
         ) {
        lVar11 = FUN_1800015f8(*(longlong **)(lVar20 + 0xe8),0,0x180083128,0x180083240,0);
        lVar7 = 0;
        lVar15 = lVar20;
        if ((*pcVar19 != '\0') && (*(int *)(lVar11 + 0x40) == 0)) {
          piVar1 = piVar12 + 2;
          bVar21 = false;
          do {
            if ((0x36f < piVar12[1] - 1U) ||
               (piVar12 = *(int **)(&DAT_180088530 + (longlong)piVar12[1] * 8),
               piVar12 == (int *)0x0)) break;
            if ((local_1bd8[*piVar12] != 0) &&
               ((bVar21 = (char)piVar12[2] == (char)*piVar1, bVar21 || (lVar7 == 0)))) {
              lVar7 = local_1bd8[*piVar12];
            }
          } while (!bVar21);
          iVar17 = local_1fe4;
          if (lVar7 == 0) goto LAB_180055af1;
          FUN_180055be0(lVar20,lVar7);
          FUN_180055eb0(param_1,lVar20,(longlong *)&local_1fe0,'\0');
          lVar15 = lVar7;
        }
        FUN_180055eb0(param_1,lVar15,(longlong *)&local_1fe0,'\0');
        if (*(short *)(lVar20 + 0x40) != 0) {
          *(uint *)(lVar20 + 0x40) = *(uint *)(lVar20 + 0x40) & 0xfffffffd;
          if ((short)*(uint *)(lVar20 + 0x40) == 0) {
            iVar16 = iVar16 + 1;
          }
          else if ((*(uint *)(lVar20 + 0x40) & 0xff7f) == 0) {
            iVar17 = iVar17 + 1;
            local_1fe4 = iVar17;
          }
        }
      }
LAB_180055af1:
      uVar18 = uVar18 + 1;
      pcVar19 = pcVar19 + 0x10;
    } while (uVar18 < 0x3c);
  }
  else {
    uVar18 = 5;
    lVar20 = 0;
    do {
      lVar7 = *(longlong *)((longlong)alStack_1bb0 + lVar20);
      if ((((lVar7 != 0) && (*(short *)(lVar7 + 0x40) != 0)) && (uVar18 - 1 < 0x370)) &&
         ((piVar12 = *(int **)((longlong)&DAT_180088558 + lVar20), piVar12 != (int *)0x0 &&
          ((*(byte *)((longlong)piVar12 + 9) < 0x1e || (*(int *)(DAT_180084840 + 0x119c) < 0)))))) {
        lVar10 = FUN_1800015f8(*(longlong **)(lVar7 + 0xe8),0,0x180083128,0x180083240,0);
        lVar15 = 0;
        lVar11 = lVar7;
        if ((0x80 < (int)uVar18) &&
           ((*(byte *)((longlong)piVar12 + 9) < 0x1e && (*(int *)(lVar10 + 0x40) == 0)))) {
          piVar1 = piVar12 + 2;
          bVar21 = false;
          do {
            if ((0x36f < piVar12[1] - 1U) ||
               (piVar12 = *(int **)(&DAT_180088530 + (longlong)piVar12[1] * 8),
               piVar12 == (int *)0x0)) break;
            if ((local_1bd8[*piVar12] != 0) &&
               ((bVar21 = (char)piVar12[2] == (char)*piVar1, bVar21 || (lVar15 == 0)))) {
              lVar15 = local_1bd8[*piVar12];
            }
          } while (!bVar21);
          if (lVar15 == 0) goto LAB_1800559a6;
          FUN_180055be0(lVar7,lVar15);
          FUN_180055eb0(param_1,lVar7,(longlong *)&local_1fe0,'\0');
          lVar11 = lVar15;
        }
        FUN_180055eb0(param_1,lVar11,(longlong *)&local_1fe0,'\0');
        if (*(short *)(lVar7 + 0x40) != 0) {
          *(uint *)(lVar7 + 0x40) = *(uint *)(lVar7 + 0x40) & 0xfffffffd;
          if ((short)*(uint *)(lVar7 + 0x40) == 0) {
            iVar16 = iVar16 + 1;
          }
          else if ((*(uint *)(lVar7 + 0x40) & 0xff7f) == 0) {
            iVar17 = iVar17 + 1;
          }
        }
      }
LAB_1800559a6:
      uVar18 = uVar18 + 1;
      lVar20 = lVar20 + 8;
    } while (uVar18 < 0x371);
  }
  if (iVar16 != 0) {
    FUN_1800281e0(*(longlong *)(param_1 + 0x10),(longlong *)0x0,param_2,0);
  }
  if (local_1fe0 != &DAT_1800847c4) {
    free(local_1fe0);
  }
  return iVar16 + iVar17;
}


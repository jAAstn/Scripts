// rea decompile_all
// name: FUN_180058950
// address: 0x180058950
// body: available
// range: 0x180058950-0x180059011 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


/* WARNING: Function: __chkstk replaced with injection: alloca_probe */

int FUN_180058950(longlong param_1,int param_2)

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
  int *piVar10;
  undefined8 *puVar11;
  longlong *plVar12;
  longlong *plVar13;
  int iVar14;
  int iVar15;
  uint uVar16;
  char *pcVar17;
  longlong lVar18;
  bool bVar19;
  int local_2004;
  undefined8 *local_2000;
  undefined8 local_1ff8;
  undefined2 local_1ff0;
  undefined8 *local_1fe8;
  undefined8 local_1fe0;
  undefined2 local_1fd8;
  longlong local_1fd0;
  int local_1fc8;
  longlong *local_1fc0;
  longlong local_1fb8;
  byte abStack_1faf [23];
  undefined8 local_1f98;
  char local_1f8f [951];
  longlong local_1bd8 [5];
  longlong alStack_1bb0 [877];
  undefined8 uStack_48;
  
  uStack_48 = 0x180058977;
  memset(&local_1fb8,0,0x3e0);
  memset(local_1bd8,0,0x1b88);
  lVar18 = DAT_1800898c0;
  local_1fd0 = DAT_1800898c0;
  local_1fc8 = 0;
  cVar2 = *(char *)(DAT_1800898c0 + 0x11be);
  local_1fc0 = (longlong *)(DAT_1800898c0 + 0x11f8);
  puVar11 = &DAT_180089844;
  local_2000 = &DAT_180089844;
  local_2004 = 0;
  local_1ff8 = 0;
  local_1ff0 = 0;
  plVar6 = (longlong *)
           FUN_18004b9f0(*(longlong *)(*(longlong *)(param_1 + 0x10) + 0x20),
                         *(longlong *)(param_1 + 0x10),0xf);
  iVar15 = 0;
  while (plVar6 != (longlong *)0x0) {
    if (((((*(int *)((longlong)plVar6 + 0x34) == param_2) && ((*(byte *)(plVar6 + 8) & 8) == 0)) &&
         (lVar7 = FUN_1800015f8((longlong *)plVar6[0x1d],0,0x180088128,0x180088290,0), lVar7 != 0))
        && (bVar3 = *(byte *)(lVar7 + 0x34), *(char *)(lVar7 + 0x35) == '\0')) &&
       (((bVar3 == 0 || (*(char *)(lVar18 + 0x11bd) != '\0')) &&
        ((iVar15 = *(int *)(lVar7 + 0x30), iVar15 - 1U < 0x370 &&
         (piVar10 = *(int **)(&DAT_18008c340 + (longlong)iVar15 * 8), piVar10 != (int *)0x0)))))) {
      iVar14 = *piVar10;
      local_1bd8[iVar15] = (longlong)plVar6;
      if (((cVar2 == '\0') && (*(byte *)((longlong)piVar10 + 9) < 0x1f)) &&
         ((iVar14 < 0x81 || (*(char *)((longlong)piVar10 + 0xe) != '\0')))) {
        pcVar17 = *(char **)(piVar10 + 4);
        lVar18 = 0;
        if (0x1e < *(ushort *)(lVar7 + 0x3a)) {
          lVar18 = 0x10;
        }
        bVar4 = *(byte *)((longlong)piVar10 + 10);
        plVar12 = (longlong *)
                  ((longlong)&local_1fb8 +
                  lVar18 + (ulonglong)*(byte *)((longlong)piVar10 + 9) * 0x20);
        if (pcVar17 == (char *)0x0) {
          local_1fd8 = 0x100;
LAB_180058b76:
          puVar11 = &DAT_180089844;
          local_1fe0 = 0;
          local_1fe8 = &DAT_180089844;
        }
        else {
          sVar8 = strlen(pcVar17);
          local_1fd8 = 0x100;
          iVar15 = (int)sVar8;
          if (iVar15 < 1) goto LAB_180058b76;
          local_1fe0._4_4_ = iVar15 + 0x10U;
          puVar11 = malloc((ulonglong)(iVar15 + 0x10U));
          if (puVar11 == (undefined8 *)0x0) goto LAB_180058b76;
          local_1fe0 = CONCAT44(local_1fe0._4_4_,iVar15);
          *(undefined1 *)((longlong)puVar11 + (sVar8 & 0xffffffff)) = 0;
          local_1fe8 = puVar11;
          memcpy(puVar11,pcVar17,sVar8 & 0xffffffff);
        }
        uVar9 = FUN_18000f460((ulonglong *)&local_1fe8,local_1fc0);
        cVar5 = (char)uVar9;
        if (puVar11 != &DAT_180089844) {
          free(puVar11);
        }
        bVar19 = bVar3 < *(byte *)((longlong)plVar12 + 10);
        if ((bVar3 == *(byte *)((longlong)plVar12 + 10)) &&
           (bVar19 = *(byte *)((longlong)plVar12 + 0xb) <= bVar4,
           bVar4 == *(byte *)((longlong)plVar12 + 0xb))) {
          bVar19 = (0x80 < iVar14) < *(byte *)((longlong)plVar12 + 9);
        }
        lVar18 = local_1fd0;
        puVar11 = local_2000;
        if (*plVar12 != 0) {
          if ((char)plVar12[1] == '\0') {
            if (cVar5 != '\0') goto LAB_180058c06;
          }
          else if (cVar5 == '\0') goto LAB_180058c31;
          if (!bVar19) goto LAB_180058c31;
        }
LAB_180058c06:
        *plVar12 = (longlong)piVar10;
        *(bool *)((longlong)plVar12 + 9) = 0x80 < iVar14;
        *(byte *)((longlong)plVar12 + 10) = bVar3;
        *(char *)(plVar12 + 1) = cVar5;
        *(byte *)((longlong)plVar12 + 0xb) = bVar4;
      }
LAB_180058c31:
      if (((int)local_1ff8 == 0) && (*(int *)((longlong)plVar6 + 0x44) != 0)) {
        local_1fe0 = 0;
        local_1fe8 = &DAT_180089844;
        local_1fd8 = 0;
        FUN_18000cf30(&local_1fe8,plVar6 + 0xb,"n");
        if (puVar11 != &DAT_180089844) {
          free(puVar11);
        }
        local_1ff0 = CONCAT11(local_1ff0._1_1_,(undefined1)local_1fd8);
        if (local_1fe0._4_4_ == 0) {
          puVar11 = &DAT_180089844;
          local_2000 = &DAT_180089844;
          local_1ff8 = 0;
          if (local_1fe8 != &DAT_180089844) {
            free(local_1fe8);
          }
        }
        else {
          local_2000 = local_1fe8;
          local_1ff8 = local_1fe0;
          puVar11 = local_1fe8;
        }
      }
    }
    plVar6 = FUN_180029440((longlong)plVar6,0);
    iVar15 = local_1fc8;
  }
  iVar14 = iVar15;
  if (cVar2 == '\0') {
    uVar16 = 2;
    pcVar17 = local_1f8f;
    do {
      piVar10 = *(int **)(pcVar17 + -9);
      if ((piVar10 != (int *)0x0) &&
         (plVar6 = (longlong *)local_1bd8[*piVar10], (short)plVar6[8] != 0)) {
        lVar18 = FUN_1800015f8((longlong *)plVar6[0x1d],0,0x180088128,0x180088290,0);
        plVar12 = (longlong *)0x0;
        plVar13 = plVar6;
        if ((*pcVar17 != '\0') && (*(int *)(lVar18 + 0x40) == 0)) {
          piVar1 = piVar10 + 2;
          bVar19 = false;
          do {
            if ((0x36f < piVar10[1] - 1U) ||
               (piVar10 = *(int **)(&DAT_18008c340 + (longlong)piVar10[1] * 8),
               piVar10 == (int *)0x0)) break;
            if (((longlong *)local_1bd8[*piVar10] != (longlong *)0x0) &&
               ((bVar19 = (char)piVar10[2] == (char)*piVar1, bVar19 || (plVar12 == (longlong *)0x0))
               )) {
              plVar12 = (longlong *)local_1bd8[*piVar10];
            }
          } while (!bVar19);
          iVar15 = local_2004;
          if (plVar12 == (longlong *)0x0) goto LAB_180058fb1;
          FUN_1800590a0((longlong)plVar6,plVar12);
          FUN_180059390(param_1,(longlong)plVar6,(longlong *)&local_2000,'\0');
          plVar13 = plVar12;
        }
        FUN_180059390(param_1,(longlong)plVar13,(longlong *)&local_2000,'\0');
        if ((short)plVar6[8] != 0) {
          *(uint *)(plVar6 + 8) = *(uint *)(plVar6 + 8) & 0xfffffffd;
          if ((short)*(uint *)(plVar6 + 8) == 0) {
            iVar14 = iVar14 + 1;
          }
          else if ((*(uint *)(plVar6 + 8) & 0xff7f) == 0) {
            iVar15 = iVar15 + 1;
            local_2004 = iVar15;
          }
        }
      }
LAB_180058fb1:
      uVar16 = uVar16 + 1;
      pcVar17 = pcVar17 + 0x10;
    } while (uVar16 < 0x3e);
  }
  else {
    uVar16 = 5;
    lVar18 = 0;
    do {
      plVar6 = *(longlong **)((longlong)alStack_1bb0 + lVar18);
      if ((((plVar6 != (longlong *)0x0) && ((short)plVar6[8] != 0)) && (uVar16 - 1 < 0x370)) &&
         ((piVar10 = *(int **)((longlong)&DAT_18008c368 + lVar18), piVar10 != (int *)0x0 &&
          ((*(byte *)((longlong)piVar10 + 9) < 0x1f || (*(int *)(DAT_1800898c0 + 0x1194) < 0)))))) {
        lVar7 = FUN_1800015f8((longlong *)plVar6[0x1d],0,0x180088128,0x180088290,0);
        plVar12 = (longlong *)0x0;
        plVar13 = plVar6;
        if ((0x80 < (int)uVar16) &&
           ((*(byte *)((longlong)piVar10 + 9) < 0x1f && (*(int *)(lVar7 + 0x40) == 0)))) {
          piVar1 = piVar10 + 2;
          bVar19 = false;
          do {
            if ((0x36f < piVar10[1] - 1U) ||
               (piVar10 = *(int **)(&DAT_18008c340 + (longlong)piVar10[1] * 8),
               piVar10 == (int *)0x0)) break;
            if (((longlong *)local_1bd8[*piVar10] != (longlong *)0x0) &&
               ((bVar19 = (char)piVar10[2] == (char)*piVar1, bVar19 || (plVar12 == (longlong *)0x0))
               )) {
              plVar12 = (longlong *)local_1bd8[*piVar10];
            }
          } while (!bVar19);
          if (plVar12 == (longlong *)0x0) goto LAB_180058e66;
          FUN_1800590a0((longlong)plVar6,plVar12);
          FUN_180059390(param_1,(longlong)plVar6,(longlong *)&local_2000,'\0');
          plVar13 = plVar12;
        }
        FUN_180059390(param_1,(longlong)plVar13,(longlong *)&local_2000,'\0');
        if ((short)plVar6[8] != 0) {
          *(uint *)(plVar6 + 8) = *(uint *)(plVar6 + 8) & 0xfffffffd;
          if ((short)*(uint *)(plVar6 + 8) == 0) {
            iVar14 = iVar14 + 1;
          }
          else if ((*(uint *)(plVar6 + 8) & 0xff7f) == 0) {
            iVar15 = iVar15 + 1;
          }
        }
      }
LAB_180058e66:
      uVar16 = uVar16 + 1;
      lVar18 = lVar18 + 8;
    } while (uVar16 < 0x371);
  }
  if (iVar14 != 0) {
    FUN_180028b70(*(longlong *)(param_1 + 0x10),(longlong *)0x0,param_2,0);
  }
  if (local_2000 != &DAT_180089844) {
    free(local_2000);
  }
  return iVar14 + iVar15;
}


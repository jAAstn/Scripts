// rea decompile_all
// name: FUN_1800013b8
// address: 0x1800013b8
// body: available
// range: 0x1800013b8-0x1800015f7 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


int * FUN_1800013b8(longlong param_1,longlong param_2,longlong param_3,longlong param_4,
                   longlong param_5,longlong param_6)

{
  char cVar1;
  char cVar2;
  uint uVar3;
  uint uVar4;
  char *pcVar5;
  byte bVar6;
  int *piVar7;
  int *piVar8;
  int *piVar9;
  int iVar10;
  int *piVar11;
  longlong lVar12;
  longlong lVar13;
  longlong lVar14;
  int *piVar15;
  int *piVar16;
  int iVar17;
  int *piVar18;
  bool bVar19;
  int *local_res10;
  longlong local_58;
  
  piVar8 = (int *)0x0;
  uVar3 = *(uint *)((longlong)*(int *)(param_2 + 0x10) + 8 + param_6);
  iVar17 = -1;
  lVar14 = 1;
  local_58 = -1;
  local_res10 = (int *)0xffffffffffffffff;
  piVar9 = piVar8;
  piVar7 = piVar8;
  piVar11 = piVar8;
  piVar15 = piVar8;
  piVar16 = piVar8;
  piVar18 = piVar8;
  if (uVar3 != 0) {
    do {
      iVar10 = (int)piVar7;
      piVar7 = (int *)(*(int *)(*(int *)((longlong)*(int *)(param_2 + 0x10) + 0xc + param_6) +
                                param_6 + (longlong)piVar16 * 4) + param_6);
      if ((uint)piVar18 < (uint)(iVar10 - iVar17)) {
        if (*piVar7 + param_6 != param_5) {
          pcVar5 = (char *)(*piVar7 + param_6 + 0x10);
          lVar12 = (param_5 + 0x10) - (longlong)pcVar5;
          do {
            cVar1 = *pcVar5;
            cVar2 = pcVar5[lVar12];
            if (cVar1 != cVar2) break;
            pcVar5 = pcVar5 + 1;
          } while (cVar2 != '\0');
          if (cVar1 != cVar2) goto LAB_180001491;
        }
        piVar18 = (int *)(ulonglong)(uint)piVar7[1];
        piVar11 = piVar7;
        iVar17 = iVar10;
        local_res10 = piVar16;
        if ((*(byte *)(piVar7 + 5) & 3) == 0) {
          piVar15 = piVar7;
        }
      }
LAB_180001491:
      lVar12 = local_58;
      if (*piVar7 + param_6 == param_3) {
LAB_1800014ca:
        lVar13 = 0;
        if (-1 < piVar7[3]) {
          lVar13 = (longlong)piVar7[3] +
                   (longlong)*(int *)(*(longlong *)(piVar7[3] + param_1) + (longlong)piVar7[4]);
        }
        if (piVar7[2] + lVar13 == param_4) {
          if ((uint)piVar18 < (uint)(iVar10 - iVar17)) {
            if ((*(byte *)(piVar7 + 5) & 5) == 0) {
              piVar9 = piVar7;
            }
          }
          else {
            lVar13 = 0;
            if ((char)lVar14 != '\0') {
              if ((*(byte *)(piVar11 + 5) & 0x40) == 0) {
                if ((iVar17 == 0) && ((*(byte *)(piVar7 + 5) & 1) != 0)) {
                  lVar14 = lVar13;
                }
                bVar6 = 1;
              }
              else {
                uVar4 = *(uint *)((longlong)
                                  *(int *)(param_6 + *(int *)((longlong)piVar11[6] + 0xc + param_6)
                                          + ((longlong)piVar16 - (longlong)local_res10) * 4) + 0x14
                                 + param_6);
                if ((uVar4 & 1) != 0) {
                  lVar14 = lVar13;
                }
                bVar6 = ~(byte)(uVar4 >> 2) & 1;
              }
              if (((char)lVar14 != '\0') && (bVar6 != 0)) {
                if (-1 < piVar11[3]) {
                  lVar13 = (longlong)piVar11[3] +
                           (longlong)
                           *(int *)(*(longlong *)(piVar11[3] + param_1) + (longlong)piVar11[4]);
                }
                lVar12 = piVar11[2] + lVar13;
                bVar19 = piVar8 != (int *)0x0;
                piVar8 = piVar11;
                if ((bVar19) && (local_58 != lVar12)) {
                  return (int *)0x0;
                }
              }
            }
          }
        }
      }
      else {
        pcVar5 = (char *)(*piVar7 + param_6 + 0x10);
        lVar13 = (param_3 + 0x10) - (longlong)pcVar5;
        do {
          cVar1 = *pcVar5;
          cVar2 = pcVar5[lVar13];
          if (cVar1 != cVar2) break;
          pcVar5 = pcVar5 + 1;
        } while (cVar2 != '\0');
        if (cVar1 == cVar2) goto LAB_1800014ca;
      }
      local_58 = lVar12;
      piVar7 = (int *)(ulonglong)(iVar10 + 1U);
      piVar16 = (int *)((longlong)piVar16 + 1);
    } while (iVar10 + 1U < uVar3);
    if (((char)lVar14 != '\0') && (piVar8 != (int *)0x0)) {
      return piVar8;
    }
    if ((piVar9 != (int *)0x0) && (piVar15 != (int *)0x0)) {
      return piVar15;
    }
  }
  return (int *)0x0;
}


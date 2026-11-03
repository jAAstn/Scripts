// rea decompile_all
// name: FUN_180001228
// address: 0x180001228
// body: available
// range: 0x180001228-0x1800013b7 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


/* WARNING: Type propagation algorithm not settling */

int * FUN_180001228(longlong param_1,longlong param_2,longlong param_3,longlong param_4,
                   longlong param_5,longlong param_6)

{
  char cVar1;
  char cVar2;
  byte bVar3;
  uint uVar4;
  char *pcVar5;
  int *piVar6;
  int *piVar7;
  int *piVar8;
  int iVar9;
  int iVar10;
  int *piVar11;
  longlong lVar12;
  int *piVar13;
  
  piVar7 = (int *)0x0;
  uVar4 = *(uint *)((longlong)*(int *)(param_2 + 0x10) + 8 + param_6);
  iVar9 = -1;
  piVar13 = (int *)(*(int *)((longlong)*(int *)(param_2 + 0x10) + 0xc + param_6) + param_6);
  piVar8 = piVar7;
  piVar6 = piVar7;
  piVar11 = piVar7;
  if (uVar4 != 0) {
    do {
      iVar10 = (int)piVar6;
      piVar6 = (int *)(*piVar13 + param_6);
      if ((uint)piVar7 < (uint)(iVar10 - iVar9)) {
        if (*piVar6 + param_6 != param_5) {
          pcVar5 = (char *)(*piVar6 + param_6 + 0x10);
          lVar12 = (param_5 + 0x10) - (longlong)pcVar5;
          do {
            cVar1 = *pcVar5;
            cVar2 = pcVar5[lVar12];
            if (cVar1 != cVar2) break;
            pcVar5 = pcVar5 + 1;
          } while (cVar2 != '\0');
          if (cVar1 != cVar2) goto LAB_1800012d3;
        }
        piVar11 = piVar6;
        if (piVar8 != (int *)0x0) {
          if ((*(byte *)(piVar6 + 5) & 3) != 0) {
            return (int *)0x0;
          }
          bVar3 = *(byte *)(piVar8 + 5);
          goto joined_r0x000180001358;
        }
        piVar7 = (int *)(ulonglong)(uint)piVar6[1];
        iVar9 = iVar10;
      }
LAB_1800012d3:
      if (*piVar6 + param_6 == param_3) {
LAB_180001306:
        lVar12 = 0;
        if (-1 < piVar6[3]) {
          lVar12 = (longlong)piVar6[3] +
                   (longlong)*(int *)(*(longlong *)(piVar6[3] + param_1) + (longlong)piVar6[4]);
        }
        if ((piVar6[2] + lVar12 == param_4) && (piVar8 = piVar6, piVar11 != (int *)0x0)) {
          if ((uint)piVar7 < (uint)(iVar10 - iVar9)) {
            if ((*(byte *)(piVar11 + 5) & 3) != 0) {
              return (int *)0x0;
            }
          }
          else {
            if ((*(byte *)(piVar11 + 5) & 0x40) != 0) {
              if ((*(byte *)((longlong)
                             *(int *)(param_6 + *(int *)((longlong)piVar11[6] + 0xc + param_6) +
                                     (ulonglong)(uint)(iVar10 - iVar9) * 4) + 0x14 + param_6) & 1)
                  != 0) {
                return (int *)0x0;
              }
              return piVar11;
            }
            if (iVar9 != 0) {
              return piVar11;
            }
          }
          bVar3 = *(byte *)(piVar6 + 5);
joined_r0x000180001358:
          if ((bVar3 & 1) != 0) {
            return (int *)0x0;
          }
          return piVar11;
        }
      }
      else {
        pcVar5 = (char *)(*piVar6 + param_6 + 0x10);
        lVar12 = (param_3 + 0x10) - (longlong)pcVar5;
        do {
          cVar1 = *pcVar5;
          cVar2 = pcVar5[lVar12];
          if (cVar1 != cVar2) break;
          pcVar5 = pcVar5 + 1;
        } while (cVar2 != '\0');
        if (cVar1 == cVar2) goto LAB_180001306;
      }
      piVar6 = (int *)(ulonglong)(iVar10 + 1U);
      piVar13 = piVar13 + 1;
    } while (iVar10 + 1U < uVar4);
  }
  return (int *)0x0;
}


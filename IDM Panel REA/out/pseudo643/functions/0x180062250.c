// rea decompile_all
// name: FUN_180062250
// address: 0x180062250
// body: available
// range: 0x180062250-0x1800626f0 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180062250(ulonglong *param_1)

{
  byte *pbVar1;
  char cVar2;
  byte bVar3;
  longlong lVar4;
  bool bVar5;
  int iVar6;
  int iVar7;
  longlong *plVar8;
  void *pvVar9;
  char *pcVar10;
  ulonglong uVar11;
  uint uVar12;
  char *pcVar13;
  byte bVar14;
  uint uVar15;
  uint uVar16;
  
  plVar8 = FUN_180061420(param_1);
  if (((char *)*param_1 + 5 < (char *)param_1[1]) &&
     (iVar7 = strncmp((char *)*param_1,"[:<:]]",6), iVar7 == 0)) {
    if ((int)param_1[2] == 0) {
      iVar7 = (int)param_1[4];
      if ((iVar7 <= *(int *)((longlong)param_1 + 0x24)) &&
         (iVar6 = ((iVar7 + 1) / 2) * 3, iVar7 < iVar6)) {
        pvVar9 = realloc((void *)param_1[3],(longlong)iVar6 << 2);
        if (pvVar9 == (void *)0x0) {
          if ((int)param_1[2] == 0) {
            *(undefined4 *)(param_1 + 2) = 0xc;
          }
          *param_1 = (ulonglong)&DAT_1800892a8;
          param_1[1] = (ulonglong)&DAT_1800892a8;
        }
        else {
          param_1[3] = (ulonglong)pvVar9;
          *(int *)(param_1 + 4) = iVar6;
        }
      }
      *(undefined4 *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) = 0x4c000000;
      *(int *)((longlong)param_1 + 0x24) = *(int *)((longlong)param_1 + 0x24) + 1;
    }
    *param_1 = *param_1 + 6;
    return;
  }
  if (((char *)*param_1 + 5 < (char *)param_1[1]) &&
     (iVar7 = strncmp((char *)*param_1,"[:>:]]",6), iVar7 == 0)) {
    if ((int)param_1[2] == 0) {
      iVar7 = (int)param_1[4];
      if ((iVar7 <= *(int *)((longlong)param_1 + 0x24)) &&
         (iVar6 = ((iVar7 + 1) / 2) * 3, iVar7 < iVar6)) {
        pvVar9 = realloc((void *)param_1[3],(longlong)iVar6 << 2);
        if (pvVar9 == (void *)0x0) {
          if ((int)param_1[2] == 0) {
            *(undefined4 *)(param_1 + 2) = 0xc;
          }
          *param_1 = (ulonglong)&DAT_1800892a8;
          param_1[1] = (ulonglong)&DAT_1800892a8;
        }
        else {
          param_1[3] = (ulonglong)pvVar9;
          *(int *)(param_1 + 4) = iVar6;
        }
      }
      *(undefined4 *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) = 0x50000000;
      *(int *)((longlong)param_1 + 0x24) = *(int *)((longlong)param_1 + 0x24) + 1;
    }
    *param_1 = *param_1 + 6;
    return;
  }
  pcVar10 = (char *)*param_1;
  if ((pcVar10 < (char *)param_1[1]) && (*pcVar10 == '^')) {
    pcVar10 = pcVar10 + 1;
    bVar5 = true;
    *param_1 = (ulonglong)pcVar10;
  }
  else {
    bVar5 = false;
  }
  if (pcVar10 < (char *)param_1[1]) {
    if (*pcVar10 == ']') {
      *param_1 = (ulonglong)(pcVar10 + 1);
      *(byte *)(*plVar8 + 0x5d) = *(byte *)(*plVar8 + 0x5d) | *(byte *)(plVar8 + 1);
      *(char *)((longlong)plVar8 + 9) = *(char *)((longlong)plVar8 + 9) + ']';
    }
    else if (*pcVar10 == '-') {
      *param_1 = (ulonglong)(pcVar10 + 1);
      *(byte *)(*plVar8 + 0x2d) = *(byte *)(*plVar8 + 0x2d) | *(byte *)(plVar8 + 1);
      *(char *)((longlong)plVar8 + 9) = *(char *)((longlong)plVar8 + 9) + '-';
    }
  }
  pcVar10 = (char *)*param_1;
  pcVar13 = (char *)param_1[1];
  if (pcVar10 < pcVar13) {
    do {
      if (*pcVar10 == ']') break;
      if ((((pcVar10 < pcVar13) && (pcVar10 + 1 < pcVar13)) && (*pcVar10 == '-')) &&
         (pcVar10[1] == ']')) goto LAB_18006245b;
      FUN_180061f40(param_1,plVar8);
      pcVar10 = (char *)*param_1;
      pcVar13 = (char *)param_1[1];
    } while (pcVar10 < pcVar13);
    if (pcVar10 < pcVar13) {
LAB_18006245b:
      if (*pcVar10 == '-') {
        *param_1 = (ulonglong)(pcVar10 + 1);
        *(byte *)(*plVar8 + 0x2d) = *(byte *)(*plVar8 + 0x2d) | *(byte *)(plVar8 + 1);
        *(char *)((longlong)plVar8 + 9) = *(char *)((longlong)plVar8 + 9) + '-';
      }
    }
  }
  pcVar10 = (char *)*param_1;
  if (((char *)param_1[1] <= pcVar10) ||
     (cVar2 = *pcVar10, *param_1 = (ulonglong)(pcVar10 + 1), cVar2 != ']')) {
    if ((int)param_1[2] == 0) {
      *(undefined4 *)(param_1 + 2) = 7;
    }
    *param_1 = (ulonglong)&DAT_1800892a8;
    param_1[1] = (ulonglong)&DAT_1800892a8;
  }
  if ((int)param_1[2] == 0) {
    if ((*(byte *)(param_1[6] + 0x28) & 2) != 0) {
      uVar12 = *(uint *)(param_1[6] + 0x10);
      while (uVar12 = uVar12 - 1, -1 < (int)uVar12) {
        uVar15 = uVar12 & 0xff;
        if (((*(byte *)(plVar8 + 1) & *(byte *)((ulonglong)uVar15 + *plVar8)) != 0) &&
           (iVar7 = isalpha(uVar15), iVar7 != 0)) {
          iVar7 = isupper(uVar15);
          if (iVar7 == 0) {
            iVar7 = islower(uVar12);
            if (iVar7 == 0) {
              bVar14 = (byte)uVar12;
            }
            else {
              iVar7 = toupper(uVar12);
              bVar14 = (byte)iVar7;
            }
          }
          else {
            iVar7 = tolower(uVar12);
            bVar14 = (byte)iVar7;
          }
          if ((int)(char)bVar14 != uVar12) {
            *(byte *)((ulonglong)bVar14 + *plVar8) =
                 *(byte *)((ulonglong)bVar14 + *plVar8) | *(byte *)(plVar8 + 1);
            *(char *)((longlong)plVar8 + 9) = *(char *)((longlong)plVar8 + 9) + bVar14;
          }
        }
      }
    }
    if (bVar5) {
      uVar12 = *(uint *)(param_1[6] + 0x10);
      while (uVar12 = uVar12 - 1, -1 < (int)uVar12) {
        lVar4 = *plVar8;
        bVar14 = *(byte *)(plVar8 + 1);
        uVar11 = (ulonglong)(uVar12 & 0xff);
        bVar3 = *(byte *)(lVar4 + uVar11);
        if ((bVar14 & bVar3) == 0) {
          *(byte *)(lVar4 + uVar11) = bVar3 | bVar14;
          *(char *)((longlong)plVar8 + 9) = *(char *)((longlong)plVar8 + 9) + (char)uVar12;
        }
        else {
          *(byte *)(lVar4 + uVar11) = ~bVar14 & bVar3;
          *(char *)((longlong)plVar8 + 9) = *(char *)((longlong)plVar8 + 9) - (char)uVar12;
        }
      }
      if ((*(byte *)(param_1[6] + 0x28) & 8) != 0) {
        *(byte *)(*plVar8 + 10) = *(byte *)(*plVar8 + 10) & ~*(byte *)(plVar8 + 1);
        *(char *)((longlong)plVar8 + 9) = *(char *)((longlong)plVar8 + 9) + -10;
      }
    }
    uVar11 = 0;
    iVar7 = 0;
    if (*(uint *)(param_1[6] + 0x10) != 0) {
      do {
        iVar6 = iVar7 + 1;
        if ((*(byte *)((uVar11 & 0xff) + *plVar8) & *(byte *)(plVar8 + 1)) == 0) {
          iVar6 = iVar7;
        }
        iVar7 = iVar6;
        uVar12 = (int)uVar11 + 1;
        uVar11 = (ulonglong)uVar12;
      } while (uVar12 < *(uint *)(param_1[6] + 0x10));
      if (iVar7 == 1) {
        uVar11 = 0;
        do {
          if ((*(byte *)((uVar11 & 0xff) + *plVar8) & *(byte *)(plVar8 + 1)) != 0) {
            uVar12 = (uint)(char)uVar11;
            goto LAB_18006263b;
          }
          uVar12 = (int)uVar11 + 1;
          uVar11 = (ulonglong)uVar12;
        } while (uVar12 < *(uint *)(param_1[6] + 0x10));
        uVar12 = 0;
LAB_18006263b:
        FUN_180061a20((longlong *)param_1,uVar12);
        uVar11 = param_1[6];
        iVar7 = *(int *)(uVar11 + 0x14);
        uVar12 = *(uint *)(uVar11 + 0x10);
        lVar4 = *(longlong *)(uVar11 + 0x18);
        uVar15 = 0;
        if (uVar12 != 0) {
          do {
            uVar16 = uVar15 + 1;
            pbVar1 = (byte *)(*plVar8 + (ulonglong)(uVar15 & 0xff));
            *pbVar1 = *pbVar1 & ~*(byte *)(plVar8 + 1);
            *(char *)((longlong)plVar8 + 9) = *(char *)((longlong)plVar8 + 9) - (char)uVar15;
            uVar15 = uVar16;
          } while (uVar16 < uVar12);
        }
        if (plVar8 != (longlong *)((longlong)iVar7 * 0x20 + lVar4 + -0x20)) {
          return;
        }
        *(int *)(param_1[6] + 0x14) = *(int *)(param_1[6] + 0x14) + -1;
        return;
      }
    }
    uVar11 = FUN_1800618c0((longlong)param_1,plVar8);
    if ((int)param_1[2] == 0) {
      if ((int)param_1[4] <= *(int *)((longlong)param_1 + 0x24)) {
        FUN_1800617e0(param_1,(((int)param_1[4] + 1) / 2) * 3);
      }
      *(uint *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) =
           (uint)uVar11 | 0x18000000;
      *(int *)((longlong)param_1 + 0x24) = *(int *)((longlong)param_1 + 0x24) + 1;
    }
  }
  return;
}


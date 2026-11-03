// rea decompile_all
// name: FUN_180060a50
// address: 0x180060a50
// body: available
// range: 0x180060a50-0x180061214 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


bool FUN_180060a50(ulonglong *param_1,int param_2)

{
  uint uVar1;
  char *pcVar2;
  int iVar3;
  int iVar4;
  byte *pbVar5;
  void *pvVar6;
  char *pcVar7;
  uint uVar8;
  int *piVar9;
  uint uVar10;
  
  uVar1 = *(uint *)((longlong)param_1 + 0x24);
  uVar8 = (uint)*(char *)*param_1;
  pbVar5 = (byte *)((char *)*param_1 + 1);
  *param_1 = (ulonglong)pbVar5;
  if (uVar8 == 0x5c) {
    if ((byte *)param_1[1] <= pbVar5) {
      if ((int)param_1[2] == 0) {
        *(undefined4 *)(param_1 + 2) = 5;
      }
      *param_1 = (ulonglong)&DAT_180084228;
      pbVar5 = &DAT_180084228;
      param_1[1] = (ulonglong)&DAT_180084228;
    }
    uVar8 = *pbVar5 | 0x100;
    *param_1 = (ulonglong)(pbVar5 + 1);
  }
  piVar9 = (int *)((longlong)param_1 + 0x24);
  if ((int)uVar8 < 0x5c) {
    if (uVar8 == 0x5b) {
      FUN_18005e910(param_1);
    }
    else {
      if (uVar8 == 0x2a) {
        if (param_2 == 0) {
          if ((int)param_1[2] == 0) {
            *(undefined4 *)(param_1 + 2) = 0xd;
          }
          *param_1 = (ulonglong)&DAT_180084228;
          param_1[1] = (ulonglong)&DAT_180084228;
        }
      }
      else if (uVar8 == 0x2e) {
        if ((*(byte *)(param_1[6] + 0x28) & 8) == 0) {
          if ((int)param_1[2] == 0) {
            iVar3 = (int)param_1[4];
            if ((iVar3 <= *(int *)((longlong)param_1 + 0x24)) &&
               (iVar4 = ((iVar3 + 1) / 2) * 3, iVar3 < iVar4)) {
              pvVar6 = realloc((void *)param_1[3],(longlong)iVar4 << 2);
              if (pvVar6 == (void *)0x0) {
                if ((int)param_1[2] == 0) {
                  *(undefined4 *)(param_1 + 2) = 0xc;
                }
                *param_1 = (ulonglong)&DAT_180084228;
                param_1[1] = (ulonglong)&DAT_180084228;
              }
              else {
                param_1[3] = (ulonglong)pvVar6;
                *(int *)(param_1 + 4) = iVar4;
              }
            }
            *(undefined4 *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) =
                 0x14000000;
            *(int *)((longlong)param_1 + 0x24) = *(int *)((longlong)param_1 + 0x24) + 1;
          }
        }
        else {
          FUN_18005e090(param_1);
        }
        goto LAB_180060b85;
      }
switchD_180060ca8_caseD_12a:
      FUN_18005e0e0((longlong *)param_1,(int)(char)(byte)uVar8);
    }
  }
  else {
    switch(uVar8) {
    case 0x128:
      *(longlong *)(param_1[6] + 0x60) = *(longlong *)(param_1[6] + 0x60) + 1;
      uVar10 = *(uint *)(param_1[6] + 0x60);
      if ((int)uVar10 < 10) {
        *(int *)((longlong)param_1 + (longlong)(int)uVar10 * 4 + 0x38) = *piVar9;
      }
      if ((int)param_1[2] == 0) {
        iVar3 = (int)param_1[4];
        if ((iVar3 <= *piVar9) && (iVar4 = ((iVar3 + 1) / 2) * 3, iVar3 < iVar4)) {
          pvVar6 = realloc((void *)param_1[3],(longlong)iVar4 << 2);
          if (pvVar6 == (void *)0x0) {
            if ((int)param_1[2] == 0) {
              *(undefined4 *)(param_1 + 2) = 0xc;
            }
            *param_1 = (ulonglong)&DAT_180084228;
            param_1[1] = (ulonglong)&DAT_180084228;
          }
          else {
            param_1[3] = (ulonglong)pvVar6;
            *(int *)(param_1 + 4) = iVar4;
          }
        }
        piVar9 = (int *)((longlong)param_1 + 0x24);
        *(uint *)(param_1[3] + (longlong)*piVar9 * 4) = uVar10 | 0x34000000;
        *piVar9 = *piVar9 + 1;
      }
      pcVar2 = (char *)*param_1;
      if ((pcVar2 < (char *)param_1[1]) &&
         ((((char *)param_1[1] <= pcVar2 + 1 || (*pcVar2 != '\\')) || (pcVar2[1] != ')')))) {
        FUN_18005edc0(param_1,0x5c,0x29);
      }
      if ((int)uVar10 < 10) {
        *(undefined4 *)((longlong)param_1 + (longlong)(int)uVar10 * 4 + 0x60) =
             *(undefined4 *)((longlong)param_1 + 0x24);
      }
      if ((int)param_1[2] == 0) {
        iVar3 = (int)param_1[4];
        if ((iVar3 <= *(int *)((longlong)param_1 + 0x24)) &&
           (iVar4 = ((iVar3 + 1) / 2) * 3, iVar3 < iVar4)) {
          pvVar6 = realloc((void *)param_1[3],(longlong)iVar4 << 2);
          if (pvVar6 == (void *)0x0) {
            if ((int)param_1[2] == 0) {
              *(undefined4 *)(param_1 + 2) = 0xc;
            }
            *param_1 = (ulonglong)&DAT_180084228;
            param_1[1] = (ulonglong)&DAT_180084228;
          }
          else {
            param_1[3] = (ulonglong)pvVar6;
            *(int *)(param_1 + 4) = iVar4;
          }
        }
        *(uint *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) =
             uVar10 | 0x38000000;
        *(int *)((longlong)param_1 + 0x24) = *(int *)((longlong)param_1 + 0x24) + 1;
      }
      pcVar2 = (char *)param_1[1];
      pcVar7 = (char *)*param_1;
      if (((pcVar7 < pcVar2) && (pcVar7 + 1 < pcVar2)) && ((*pcVar7 == '\\' && (pcVar7[1] == ')'))))
      {
        *param_1 = (ulonglong)(pcVar7 + 2);
      }
      else {
        if ((int)param_1[2] == 0) {
          *(undefined4 *)(param_1 + 2) = 8;
        }
        param_1[1] = (ulonglong)&DAT_180084228;
        *param_1 = (ulonglong)&DAT_180084228;
      }
      break;
    case 0x129:
    case 0x17d:
      if ((int)param_1[2] == 0) {
        *(undefined4 *)(param_1 + 2) = 8;
      }
LAB_180060f55:
      *param_1 = (ulonglong)&DAT_180084228;
      param_1[1] = (ulonglong)&DAT_180084228;
      break;
    default:
      goto switchD_180060ca8_caseD_12a;
    case 0x131:
    case 0x132:
    case 0x133:
    case 0x134:
    case 0x135:
    case 0x136:
    case 0x137:
    case 0x138:
    case 0x139:
      uVar10 = uVar8 & 0xfffffeff;
      if (*(int *)((longlong)param_1 + (longlong)(int)uVar10 * 4 + -0x60) == 0) {
        if ((int)param_1[2] == 0) {
          *(undefined4 *)(param_1 + 2) = 6;
        }
        *param_1 = (ulonglong)&DAT_180084228;
        param_1[1] = (ulonglong)&DAT_180084228;
      }
      else {
        if ((int)param_1[2] == 0) {
          iVar3 = (int)param_1[4];
          if ((iVar3 <= *piVar9) && (iVar4 = ((iVar3 + 1) / 2) * 3, iVar3 < iVar4)) {
            pvVar6 = realloc((void *)param_1[3],(longlong)iVar4 << 2);
            if (pvVar6 == (void *)0x0) {
              if ((int)param_1[2] == 0) {
                *(undefined4 *)(param_1 + 2) = 0xc;
              }
              *param_1 = (ulonglong)&DAT_180084228;
              param_1[1] = (ulonglong)&DAT_180084228;
            }
            else {
              param_1[3] = (ulonglong)pvVar6;
              *(int *)(param_1 + 4) = iVar4;
            }
          }
          *(uint *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) =
               uVar10 - 0x30 | 0x1c000000;
          *(int *)((longlong)param_1 + 0x24) = *(int *)((longlong)param_1 + 0x24) + 1;
        }
        FUN_18005de30(param_1,*(int *)((longlong)param_1 + (longlong)(int)uVar10 * 4 + -0x88) + 1,
                      *(int *)((longlong)param_1 + (longlong)(int)uVar10 * 4 + -0x60));
        if ((int)param_1[2] == 0) {
          iVar3 = (int)param_1[4];
          if ((iVar3 <= *(int *)((longlong)param_1 + 0x24)) &&
             (iVar4 = ((iVar3 + 1) / 2) * 3, iVar3 < iVar4)) {
            pvVar6 = realloc((void *)param_1[3],(longlong)iVar4 << 2);
            if (pvVar6 == (void *)0x0) {
              if ((int)param_1[2] == 0) {
                *(undefined4 *)(param_1 + 2) = 0xc;
              }
              *param_1 = (ulonglong)&DAT_180084228;
              param_1[1] = (ulonglong)&DAT_180084228;
            }
            else {
              param_1[3] = (ulonglong)pvVar6;
              *(int *)(param_1 + 4) = iVar4;
            }
          }
          *(uint *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) =
               uVar10 - 0x30 | 0x20000000;
          *(int *)((longlong)param_1 + 0x24) = *(int *)((longlong)param_1 + 0x24) + 1;
          *(undefined4 *)(param_1[6] + 0x68) = 1;
          break;
        }
      }
      *(undefined4 *)(param_1[6] + 0x68) = 1;
      break;
    case 0x142:
      if ((int)param_1[2] == 0) {
        iVar3 = (int)param_1[4];
        if ((iVar3 <= *piVar9) && (iVar4 = ((iVar3 + 1) / 2) * 3, iVar3 < iVar4)) {
          pvVar6 = realloc((void *)param_1[3],(longlong)iVar4 << 2);
          if (pvVar6 == (void *)0x0) {
            if ((int)param_1[2] == 0) {
              *(undefined4 *)(param_1 + 2) = 0xc;
            }
            *param_1 = (ulonglong)&DAT_180084228;
            param_1[1] = (ulonglong)&DAT_180084228;
          }
          else {
            param_1[3] = (ulonglong)pvVar6;
            *(int *)(param_1 + 4) = iVar4;
          }
        }
        *(undefined4 *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) = 0x58000000;
        *(int *)((longlong)param_1 + 0x24) = *(int *)((longlong)param_1 + 0x24) + 1;
      }
      break;
    case 0x144:
    case 0x148:
    case 0x14e:
    case 0x153:
    case 0x156:
    case 0x157:
    case 0x164:
    case 0x168:
    case 0x16e:
    case 0x173:
    case 0x176:
    case 0x177:
      FUN_18005efa0((longlong *)param_1,(byte)uVar8);
      break;
    case 0x162:
      if ((int)param_1[2] == 0) {
        iVar3 = (int)param_1[4];
        if ((iVar3 <= *piVar9) && (iVar4 = ((iVar3 + 1) / 2) * 3, iVar3 < iVar4)) {
          pvVar6 = realloc((void *)param_1[3],(longlong)iVar4 << 2);
          if (pvVar6 == (void *)0x0) {
            if ((int)param_1[2] == 0) {
              *(undefined4 *)(param_1 + 2) = 0xc;
            }
            *param_1 = (ulonglong)&DAT_180084228;
            param_1[1] = (ulonglong)&DAT_180084228;
          }
          else {
            param_1[3] = (ulonglong)pvVar6;
            *(int *)(param_1 + 4) = iVar4;
          }
        }
        *(undefined4 *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) = 0x54000000;
        *(int *)((longlong)param_1 + 0x24) = *(int *)((longlong)param_1 + 0x24) + 1;
      }
      break;
    case 0x17b:
      if ((int)param_1[2] != 0) goto LAB_180060f55;
      *(undefined4 *)(param_1 + 2) = 0xd;
      *param_1 = (ulonglong)&DAT_180084228;
      param_1[1] = (ulonglong)&DAT_180084228;
    }
  }
LAB_180060b85:
  pcVar2 = (char *)*param_1;
  if (pcVar2 < (char *)param_1[1]) {
    pcVar7 = pcVar2 + 1;
    if (*pcVar2 == '*') {
      *param_1 = (ulonglong)pcVar7;
      FUN_18005dc90(param_1,0x24000000,*(int *)((longlong)param_1 + 0x24) + (1 - uVar1),uVar1);
      iVar3 = *(int *)((longlong)param_1 + 0x24);
      if ((int)param_1[2] == 0) {
        if ((int)param_1[4] <= iVar3) {
          FUN_18005dea0(param_1,(((int)param_1[4] + 1) / 2) * 3);
        }
        *(uint *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) =
             iVar3 - uVar1 | 0x28000000;
        iVar3 = *(int *)((longlong)param_1 + 0x24) + 1;
        *(int *)((longlong)param_1 + 0x24) = iVar3;
      }
      FUN_18005dc90(param_1,0x2c000000,iVar3 + (1 - uVar1),uVar1);
      iVar3 = *(int *)((longlong)param_1 + 0x24);
      if ((int)param_1[2] == 0) {
        if ((int)param_1[4] <= iVar3) {
          FUN_18005dea0(param_1,(((int)param_1[4] + 1) / 2) * 3);
        }
        *(uint *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) =
             iVar3 - uVar1 | 0x30000000;
        *(int *)((longlong)param_1 + 0x24) = *(int *)((longlong)param_1 + 0x24) + 1;
        return false;
      }
    }
    else {
      if ((((char *)param_1[1] <= pcVar7) || (*pcVar2 != '\\')) || (*pcVar7 != '{'))
      goto LAB_1800611fc;
      *param_1 = (ulonglong)(pcVar2 + 2);
      iVar4 = FUN_18005ef10(param_1);
      pbVar5 = (byte *)*param_1;
      iVar3 = iVar4;
      if ((pbVar5 < (byte *)param_1[1]) && (*pbVar5 == 0x2c)) {
        pbVar5 = pbVar5 + 1;
        *param_1 = (ulonglong)pbVar5;
        if ((pbVar5 < (byte *)param_1[1]) && (iVar3 = isdigit((uint)*pbVar5), iVar3 != 0)) {
          iVar3 = FUN_18005ef10(param_1);
          if (iVar3 < iVar4) {
            if ((int)param_1[2] == 0) {
              *(undefined4 *)(param_1 + 2) = 10;
            }
            *param_1 = (ulonglong)&DAT_180084228;
            param_1[1] = (ulonglong)&DAT_180084228;
          }
        }
        else {
          iVar3 = 0x100;
        }
      }
      FUN_1800619b0(param_1,uVar1,iVar4,iVar3);
      pcVar2 = (char *)param_1[1];
      pcVar7 = (char *)*param_1;
      if (pcVar7 < pcVar2) {
        if (((pcVar7 + 1 < pcVar2) && (*pcVar7 == '\\')) && (pcVar7[1] == '}')) {
          *param_1 = (ulonglong)(pcVar7 + 2);
          return false;
        }
        while (pcVar7 < pcVar2) {
          if (((pcVar7 + 1 < pcVar2) && (*pcVar7 == '\\')) && (pcVar7[1] == '}')) {
            if (pcVar7 < pcVar2) goto LAB_1800611d5;
            break;
          }
          pcVar7 = pcVar7 + 1;
          *param_1 = (ulonglong)pcVar7;
        }
      }
      if ((int)param_1[2] == 0) {
        *(undefined4 *)(param_1 + 2) = 9;
LAB_1800611d5:
        if ((int)param_1[2] == 0) {
          *(undefined4 *)(param_1 + 2) = 10;
        }
      }
      param_1[1] = (ulonglong)&DAT_180084228;
      *param_1 = (ulonglong)&DAT_180084228;
    }
    return false;
  }
LAB_1800611fc:
  return uVar8 == 0x24;
}


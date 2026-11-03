// rea decompile_all
// name: FUN_180062f00
// address: 0x180062f00
// body: available
// range: 0x180062f00-0x180064299 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180062f00(ulonglong *param_1)

{
  uint *puVar1;
  char cVar2;
  byte bVar3;
  uint uVar4;
  undefined4 uVar5;
  char *pcVar6;
  char *pcVar7;
  bool bVar8;
  int iVar9;
  int iVar10;
  int iVar11;
  undefined8 uVar12;
  void *pvVar13;
  ulonglong uVar14;
  byte *pbVar15;
  uint uVar16;
  longlong lVar17;
  uint uVar18;
  ulonglong *puVar19;
  
  uVar14 = param_1[6];
  uVar16 = *(uint *)((longlong)param_1 + 0x24);
  lVar17 = (longlong)(int)uVar16;
  bVar8 = false;
  uVar18 = (uint)*(char *)*param_1;
  pbVar15 = (byte *)((char *)*param_1 + 1);
  uVar4 = *(uint *)(uVar14 + 0x28);
  *param_1 = (ulonglong)pbVar15;
  switch(uVar18) {
  case 0x24:
    if ((int)param_1[2] == 0) {
      iVar9 = (int)param_1[4];
      if ((iVar9 <= (int)uVar16) && (iVar10 = ((iVar9 + 1) / 2) * 3, iVar9 < iVar10)) {
        pvVar13 = realloc((void *)param_1[3],(longlong)iVar10 << 2);
        if (pvVar13 == (void *)0x0) {
          if ((int)param_1[2] == 0) {
            *(undefined4 *)(param_1 + 2) = 0xc;
          }
          *param_1 = (ulonglong)&DAT_1800892a8;
          param_1[1] = (ulonglong)&DAT_1800892a8;
        }
        else {
          param_1[3] = (ulonglong)pvVar13;
          *(int *)(param_1 + 4) = iVar10;
        }
      }
      *(undefined4 *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) = 0x10000000;
      goto LAB_1800631d7;
    }
    goto LAB_1800631da;
  case 0x28:
    if ((byte *)param_1[1] <= pbVar15) {
      if ((int)param_1[2] == 0) {
        *(undefined4 *)(param_1 + 2) = 8;
      }
      *param_1 = (ulonglong)&DAT_1800892a8;
      param_1[1] = (ulonglong)&DAT_1800892a8;
    }
    *(longlong *)(uVar14 + 0x60) = *(longlong *)(uVar14 + 0x60) + 1;
    uVar4 = *(uint *)(param_1[6] + 0x60);
    if ((int)uVar4 < 10) {
      *(undefined4 *)((longlong)param_1 + (longlong)(int)uVar4 * 4 + 0x38) =
           *(undefined4 *)((longlong)param_1 + 0x24);
    }
    if ((int)param_1[2] == 0) {
      iVar9 = (int)param_1[4];
      if ((iVar9 <= *(int *)((longlong)param_1 + 0x24)) &&
         (iVar10 = ((iVar9 + 1) / 2) * 3, iVar9 < iVar10)) {
        pvVar13 = realloc((void *)param_1[3],(longlong)iVar10 << 2);
        if (pvVar13 == (void *)0x0) {
          if ((int)param_1[2] == 0) {
            *(undefined4 *)(param_1 + 2) = 0xc;
          }
          *param_1 = (ulonglong)&DAT_1800892a8;
          param_1[1] = (ulonglong)&DAT_1800892a8;
        }
        else {
          param_1[3] = (ulonglong)pvVar13;
          *(int *)(param_1 + 4) = iVar10;
        }
      }
      *(uint *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) = uVar4 | 0x34000000;
      *(int *)((longlong)param_1 + 0x24) = *(int *)((longlong)param_1 + 0x24) + 1;
    }
    if (((char *)param_1[1] <= (char *)*param_1) || (*(char *)*param_1 != ')')) {
      FUN_180062a80(param_1,0x29);
    }
    if ((int)uVar4 < 10) {
      *(int *)((longlong)param_1 + (longlong)(int)uVar4 * 4 + 0x60) =
           *(int *)((longlong)param_1 + 0x24);
    }
    if ((int)param_1[2] == 0) {
      iVar9 = (int)param_1[4];
      if ((iVar9 <= *(int *)((longlong)param_1 + 0x24)) &&
         (iVar10 = ((iVar9 + 1) / 2) * 3, iVar9 < iVar10)) {
        pvVar13 = realloc((void *)param_1[3],(longlong)iVar10 << 2);
        if (pvVar13 == (void *)0x0) {
          if ((int)param_1[2] == 0) {
            *(undefined4 *)(param_1 + 2) = 0xc;
          }
          *param_1 = (ulonglong)&DAT_1800892a8;
          param_1[1] = (ulonglong)&DAT_1800892a8;
        }
        else {
          param_1[3] = (ulonglong)pvVar13;
          *(int *)(param_1 + 4) = iVar10;
        }
      }
      *(uint *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) = uVar4 | 0x38000000;
      *(int *)((longlong)param_1 + 0x24) = *(int *)((longlong)param_1 + 0x24) + 1;
    }
    pcVar6 = (char *)*param_1;
    if (((char *)param_1[1] <= pcVar6) ||
       (cVar2 = *pcVar6, *param_1 = (ulonglong)(pcVar6 + 1), cVar2 != ')')) {
      if ((int)param_1[2] == 0) {
        *(undefined4 *)(param_1 + 2) = 8;
      }
      *param_1 = (ulonglong)&DAT_1800892a8;
      param_1[1] = (ulonglong)&DAT_1800892a8;
    }
    break;
  case 0x29:
    if ((int)param_1[2] == 0) {
      *(undefined4 *)(param_1 + 2) = 8;
    }
    *param_1 = (ulonglong)&DAT_1800892a8;
    param_1[1] = (ulonglong)&DAT_1800892a8;
    break;
  case 0x2a:
  case 0x2b:
  case 0x3f:
    if ((int)param_1[2] == 0) {
      *(undefined4 *)(param_1 + 2) = 0xd;
    }
    *param_1 = (ulonglong)&DAT_1800892a8;
    param_1[1] = (ulonglong)&DAT_1800892a8;
    break;
  case 0x2e:
    if ((*(byte *)(uVar14 + 0x28) & 8) == 0) {
      if ((int)param_1[2] == 0) {
        iVar9 = (int)param_1[4];
        if ((iVar9 <= (int)uVar16) && (iVar10 = ((iVar9 + 1) / 2) * 3, iVar9 < iVar10)) {
          pvVar13 = realloc((void *)param_1[3],(longlong)iVar10 << 2);
          if (pvVar13 == (void *)0x0) {
            if ((int)param_1[2] == 0) {
              *(undefined4 *)(param_1 + 2) = 0xc;
            }
            *param_1 = (ulonglong)&DAT_1800892a8;
            param_1[1] = (ulonglong)&DAT_1800892a8;
          }
          else {
            param_1[3] = (ulonglong)pvVar13;
            *(int *)(param_1 + 4) = iVar10;
          }
        }
        *(undefined4 *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) = 0x14000000;
        *(int *)((longlong)param_1 + 0x24) = *(int *)((longlong)param_1 + 0x24) + 1;
      }
    }
    else {
      FUN_1800619d0(param_1);
    }
    break;
  case 0x5b:
    FUN_180062250(param_1);
    break;
  case 0x5c:
    if ((byte *)param_1[1] <= pbVar15) {
      if ((int)param_1[2] == 0) {
        *(undefined4 *)(param_1 + 2) = 5;
      }
      *param_1 = (ulonglong)&DAT_1800892a8;
      pbVar15 = &DAT_1800892a8;
      param_1[1] = (ulonglong)&DAT_1800892a8;
    }
    bVar3 = *pbVar15;
    uVar18 = (uint)(char)bVar3;
    *param_1 = (ulonglong)(pbVar15 + 1);
    switch(uVar18) {
    case 0x31:
    case 0x32:
    case 0x33:
    case 0x34:
    case 0x35:
    case 0x36:
    case 0x37:
    case 0x38:
    case 0x39:
      if ((uVar4 & 0x100) != 0) {
        if (*(int *)((longlong)param_1 + (longlong)(char)bVar3 * 4 + -0x60) == 0) {
          if ((int)param_1[2] == 0) {
            *(undefined4 *)(param_1 + 2) = 6;
          }
          *param_1 = (ulonglong)&DAT_1800892a8;
          param_1[1] = (ulonglong)&DAT_1800892a8;
          *(undefined4 *)(param_1[6] + 0x68) = 1;
        }
        else {
          if ((int)param_1[2] == 0) {
            iVar9 = (int)param_1[4];
            if ((iVar9 <= *(int *)((longlong)param_1 + 0x24)) &&
               (iVar10 = ((iVar9 + 1) / 2) * 3, iVar9 < iVar10)) {
              pvVar13 = realloc((void *)param_1[3],(longlong)iVar10 << 2);
              if (pvVar13 == (void *)0x0) {
                if ((int)param_1[2] == 0) {
                  *(undefined4 *)(param_1 + 2) = 0xc;
                }
                *param_1 = (ulonglong)&DAT_1800892a8;
                param_1[1] = (ulonglong)&DAT_1800892a8;
              }
              else {
                param_1[3] = (ulonglong)pvVar13;
                *(int *)(param_1 + 4) = iVar10;
              }
            }
            *(uint *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) =
                 uVar18 - 0x30 | 0x1c000000;
            *(int *)((longlong)param_1 + 0x24) = *(int *)((longlong)param_1 + 0x24) + 1;
          }
          FUN_180061770(param_1,*(int *)((longlong)param_1 + (longlong)(char)bVar3 * 4 + -0x88) + 1,
                        *(int *)((longlong)param_1 + (longlong)(char)bVar3 * 4 + -0x60));
          if ((int)param_1[2] == 0) {
            iVar9 = (int)param_1[4];
            if ((iVar9 <= *(int *)((longlong)param_1 + 0x24)) &&
               (iVar10 = ((iVar9 + 1) / 2) * 3, iVar9 < iVar10)) {
              pvVar13 = realloc((void *)param_1[3],(longlong)iVar10 << 2);
              if (pvVar13 == (void *)0x0) {
                if ((int)param_1[2] == 0) {
                  *(undefined4 *)(param_1 + 2) = 0xc;
                }
                *param_1 = (ulonglong)&DAT_1800892a8;
                param_1[1] = (ulonglong)&DAT_1800892a8;
              }
              else {
                param_1[3] = (ulonglong)pvVar13;
                *(int *)(param_1 + 4) = iVar10;
              }
            }
            *(uint *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) =
                 uVar18 - 0x30 | 0x20000000;
            *(int *)((longlong)param_1 + 0x24) = *(int *)((longlong)param_1 + 0x24) + 1;
          }
          bVar8 = false;
          *(undefined4 *)(param_1[6] + 0x68) = 1;
        }
      }
      break;
    default:
      iVar9 = isalpha((uint)bVar3);
      if ((iVar9 == 0) || (uVar12 = FUN_1800628e0((longlong *)param_1,bVar3), (int)uVar12 == 0))
      goto switchD_180062f76_caseD_25;
      break;
    case 0x41:
      if ((int)param_1[2] == 0) {
        iVar9 = (int)param_1[4];
        if ((iVar9 <= (int)uVar16) && (iVar10 = ((iVar9 + 1) / 2) * 3, iVar9 < iVar10)) {
          pvVar13 = realloc((void *)param_1[3],(longlong)iVar10 << 2);
          if (pvVar13 == (void *)0x0) {
            if ((int)param_1[2] == 0) {
              *(undefined4 *)(param_1 + 2) = 0xc;
            }
            *param_1 = (ulonglong)&DAT_1800892a8;
            param_1[1] = (ulonglong)&DAT_1800892a8;
          }
          else {
            param_1[3] = (ulonglong)pvVar13;
            *(int *)(param_1 + 4) = iVar10;
          }
        }
        *(undefined4 *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) = 0x5c000000;
        *(int *)((longlong)param_1 + 0x24) = *(int *)((longlong)param_1 + 0x24) + 1;
      }
      *(uint *)(param_1[6] + 0x38) = *(uint *)(param_1[6] + 0x38) | 1;
      *(int *)(param_1[6] + 0x3c) = *(int *)(param_1[6] + 0x3c) + 1;
      break;
    case 0x42:
      if ((int)param_1[2] == 0) {
        iVar9 = (int)param_1[4];
        if ((iVar9 <= (int)uVar16) && (iVar10 = ((iVar9 + 1) / 2) * 3, iVar9 < iVar10)) {
          pvVar13 = realloc((void *)param_1[3],(longlong)iVar10 << 2);
          if (pvVar13 == (void *)0x0) {
            if ((int)param_1[2] == 0) {
              *(undefined4 *)(param_1 + 2) = 0xc;
            }
            *param_1 = (ulonglong)&DAT_1800892a8;
            param_1[1] = (ulonglong)&DAT_1800892a8;
          }
          else {
            param_1[3] = (ulonglong)pvVar13;
            *(int *)(param_1 + 4) = iVar10;
          }
        }
        *(undefined4 *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) = 0x58000000;
        *(int *)((longlong)param_1 + 0x24) = *(int *)((longlong)param_1 + 0x24) + 1;
      }
      break;
    case 0x5a:
      if ((int)param_1[2] == 0) {
        iVar9 = (int)param_1[4];
        if ((iVar9 <= (int)uVar16) && (iVar10 = ((iVar9 + 1) / 2) * 3, iVar9 < iVar10)) {
          pvVar13 = realloc((void *)param_1[3],(longlong)iVar10 << 2);
          if (pvVar13 == (void *)0x0) {
            if ((int)param_1[2] == 0) {
              *(undefined4 *)(param_1 + 2) = 0xc;
            }
            *param_1 = (ulonglong)&DAT_1800892a8;
            param_1[1] = (ulonglong)&DAT_1800892a8;
            *(undefined4 *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) =
                 0x64000000;
            goto LAB_1800631d7;
          }
          param_1[3] = (ulonglong)pvVar13;
          *(int *)(param_1 + 4) = iVar10;
        }
        *(undefined4 *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) = 0x64000000;
LAB_1800631d7:
        *(int *)((longlong)param_1 + 0x24) = *(int *)((longlong)param_1 + 0x24) + 1;
      }
      goto LAB_1800631da;
    case 0x62:
      if ((int)param_1[2] == 0) {
        iVar9 = (int)param_1[4];
        if ((iVar9 <= (int)uVar16) && (iVar10 = ((iVar9 + 1) / 2) * 3, iVar9 < iVar10)) {
          pvVar13 = realloc((void *)param_1[3],(longlong)iVar10 << 2);
          if (pvVar13 == (void *)0x0) {
            if ((int)param_1[2] == 0) {
              *(undefined4 *)(param_1 + 2) = 0xc;
            }
            *param_1 = (ulonglong)&DAT_1800892a8;
            param_1[1] = (ulonglong)&DAT_1800892a8;
          }
          else {
            param_1[3] = (ulonglong)pvVar13;
            *(int *)(param_1 + 4) = iVar10;
          }
        }
        *(undefined4 *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) = 0x54000000;
        *(int *)((longlong)param_1 + 0x24) = *(int *)((longlong)param_1 + 0x24) + 1;
      }
      break;
    case 0x7a:
      if ((int)param_1[2] == 0) {
        iVar9 = (int)param_1[4];
        if ((iVar9 <= (int)uVar16) && (iVar10 = ((iVar9 + 1) / 2) * 3, iVar9 < iVar10)) {
          pvVar13 = realloc((void *)param_1[3],(longlong)iVar10 << 2);
          if (pvVar13 == (void *)0x0) {
            if ((int)param_1[2] == 0) {
              *(undefined4 *)(param_1 + 2) = 0xc;
            }
            *param_1 = (ulonglong)&DAT_1800892a8;
            param_1[1] = (ulonglong)&DAT_1800892a8;
            *(undefined4 *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) =
                 0x60000000;
            goto LAB_1800631d7;
          }
          param_1[3] = (ulonglong)pvVar13;
          *(int *)(param_1 + 4) = iVar10;
        }
        *(undefined4 *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) = 0x60000000;
        goto LAB_1800631d7;
      }
LAB_1800631da:
      *(uint *)(param_1[6] + 0x38) = *(uint *)(param_1[6] + 0x38) | 2;
      *(int *)(param_1[6] + 0x40) = *(int *)(param_1[6] + 0x40) + 1;
    }
    break;
  case 0x5e:
    if ((int)param_1[2] == 0) {
      iVar9 = (int)param_1[4];
      if ((iVar9 <= (int)uVar16) && (iVar10 = ((iVar9 + 1) / 2) * 3, iVar9 < iVar10)) {
        pvVar13 = realloc((void *)param_1[3],(longlong)iVar10 << 2);
        if (pvVar13 == (void *)0x0) {
          if ((int)param_1[2] == 0) {
            *(undefined4 *)(param_1 + 2) = 0xc;
          }
          *param_1 = (ulonglong)&DAT_1800892a8;
          param_1[1] = (ulonglong)&DAT_1800892a8;
        }
        else {
          param_1[3] = (ulonglong)pvVar13;
          *(int *)(param_1 + 4) = iVar10;
        }
      }
      *(undefined4 *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) = 0xc000000;
      *(int *)((longlong)param_1 + 0x24) = *(int *)((longlong)param_1 + 0x24) + 1;
    }
    bVar8 = true;
    *(uint *)(param_1[6] + 0x38) = *(uint *)(param_1[6] + 0x38) | 1;
    *(int *)(param_1[6] + 0x3c) = *(int *)(param_1[6] + 0x3c) + 1;
    break;
  case 0x7b:
    if ((pbVar15 < (byte *)param_1[1]) && (iVar9 = isdigit((uint)*pbVar15), iVar9 != 0)) {
      if ((int)param_1[2] == 0) {
        *(undefined4 *)(param_1 + 2) = 0xd;
      }
      *param_1 = (ulonglong)&DAT_1800892a8;
      param_1[1] = (ulonglong)&DAT_1800892a8;
    }
  default:
switchD_180062f76_caseD_25:
    FUN_180061a20((longlong *)param_1,uVar18);
    bVar8 = false;
    break;
  case 0x7c:
    if ((int)param_1[2] == 0) {
      *(undefined4 *)(param_1 + 2) = 0xe;
    }
    *param_1 = (ulonglong)&DAT_1800892a8;
    param_1[1] = (ulonglong)&DAT_1800892a8;
  }
  pbVar15 = (byte *)*param_1;
  if ((byte *)param_1[1] <= pbVar15) {
    return;
  }
  bVar3 = *pbVar15;
  if (((bVar3 != 0x2a) && (bVar3 != 0x2b)) && (bVar3 != 0x3f)) {
    if (bVar3 != 0x7b) {
      return;
    }
    if ((byte *)param_1[1] <= pbVar15 + 1) {
      return;
    }
    iVar9 = isdigit((uint)pbVar15[1]);
    if (iVar9 == 0) {
      return;
    }
  }
  *param_1 = *param_1 + 1;
  puVar19 = param_1 + 2;
  if (bVar8) {
    if ((int)*puVar19 == 0) {
      *(int *)puVar19 = 0xd;
    }
    *param_1 = (ulonglong)&DAT_1800892a8;
    param_1[1] = (ulonglong)&DAT_1800892a8;
  }
  if (bVar3 == 0x2a) {
    iVar9 = *(int *)((longlong)param_1 + 0x24);
    if ((int)*puVar19 == 0) {
      iVar10 = (int)param_1[4];
      if ((iVar10 <= iVar9) && (iVar11 = ((iVar10 + 1) / 2) * 3, iVar10 < iVar11)) {
        pvVar13 = realloc((void *)param_1[3],(longlong)iVar11 << 2);
        if (pvVar13 == (void *)0x0) {
          if ((int)*puVar19 == 0) {
            *(int *)puVar19 = 0xc;
          }
          *param_1 = (ulonglong)&DAT_1800892a8;
          param_1[1] = (ulonglong)&DAT_1800892a8;
        }
        else {
          param_1[3] = (ulonglong)pvVar13;
          *(int *)(param_1 + 4) = iVar11;
        }
      }
      *(uint *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) =
           (iVar9 - uVar16) + 1 | 0x24000000;
      *(int *)((longlong)param_1 + 0x24) = *(int *)((longlong)param_1 + 0x24) + 1;
      uVar5 = *(undefined4 *)(param_1[3] + (longlong)iVar9 * 4);
      if ((int)uVar16 <= *(int *)((longlong)param_1 + 0x3c)) {
        *(int *)((longlong)param_1 + 0x3c) = *(int *)((longlong)param_1 + 0x3c) + 1;
      }
      if ((int)uVar16 <= *(int *)((longlong)param_1 + 100)) {
        *(int *)((longlong)param_1 + 100) = *(int *)((longlong)param_1 + 100) + 1;
      }
      if ((int)uVar16 <= (int)param_1[8]) {
        *(int *)(param_1 + 8) = (int)param_1[8] + 1;
      }
      if ((int)uVar16 <= (int)param_1[0xd]) {
        *(int *)(param_1 + 0xd) = (int)param_1[0xd] + 1;
      }
      if ((int)uVar16 <= *(int *)((longlong)param_1 + 0x44)) {
        *(int *)((longlong)param_1 + 0x44) = *(int *)((longlong)param_1 + 0x44) + 1;
      }
      if ((int)uVar16 <= *(int *)((longlong)param_1 + 0x6c)) {
        *(int *)((longlong)param_1 + 0x6c) = *(int *)((longlong)param_1 + 0x6c) + 1;
      }
      if ((int)uVar16 <= (int)param_1[9]) {
        *(int *)(param_1 + 9) = (int)param_1[9] + 1;
      }
      if ((int)uVar16 <= (int)param_1[0xe]) {
        *(int *)(param_1 + 0xe) = (int)param_1[0xe] + 1;
      }
      if ((int)uVar16 <= *(int *)((longlong)param_1 + 0x4c)) {
        *(int *)((longlong)param_1 + 0x4c) = *(int *)((longlong)param_1 + 0x4c) + 1;
      }
      if ((int)uVar16 <= *(int *)((longlong)param_1 + 0x74)) {
        *(int *)((longlong)param_1 + 0x74) = *(int *)((longlong)param_1 + 0x74) + 1;
      }
      if ((int)uVar16 <= (int)param_1[10]) {
        *(int *)(param_1 + 10) = (int)param_1[10] + 1;
      }
      if ((int)uVar16 <= (int)param_1[0xf]) {
        *(int *)(param_1 + 0xf) = (int)param_1[0xf] + 1;
      }
      if ((int)uVar16 <= *(int *)((longlong)param_1 + 0x54)) {
        *(int *)((longlong)param_1 + 0x54) = *(int *)((longlong)param_1 + 0x54) + 1;
      }
      if ((int)uVar16 <= *(int *)((longlong)param_1 + 0x7c)) {
        *(int *)((longlong)param_1 + 0x7c) = *(int *)((longlong)param_1 + 0x7c) + 1;
      }
      if ((int)uVar16 <= (int)param_1[0xb]) {
        *(int *)(param_1 + 0xb) = (int)param_1[0xb] + 1;
      }
      if ((int)uVar16 <= (int)param_1[0x10]) {
        *(int *)(param_1 + 0x10) = (int)param_1[0x10] + 1;
      }
      if ((int)uVar16 <= *(int *)((longlong)param_1 + 0x5c)) {
        *(int *)((longlong)param_1 + 0x5c) = *(int *)((longlong)param_1 + 0x5c) + 1;
      }
      if ((int)uVar16 <= *(int *)((longlong)param_1 + 0x84)) {
        *(int *)((longlong)param_1 + 0x84) = *(int *)((longlong)param_1 + 0x84) + 1;
      }
      memmove((void *)(param_1[3] + (longlong)(int)(uVar16 + 1) * 4),
              (void *)(lVar17 * 4 + param_1[3]),
              (longlong)(int)(*(int *)((longlong)param_1 + 0x24) + ~uVar16) << 2);
      *(undefined4 *)(lVar17 * 4 + param_1[3]) = uVar5;
    }
    puVar19 = param_1 + 2;
    iVar9 = *(int *)((longlong)param_1 + 0x24);
    if ((int)*puVar19 == 0) {
      iVar10 = (int)param_1[4];
      if ((iVar10 <= iVar9) && (iVar11 = ((iVar10 + 1) / 2) * 3, iVar10 < iVar11)) {
        pvVar13 = realloc((void *)param_1[3],(longlong)iVar11 << 2);
        if (pvVar13 == (void *)0x0) {
          if ((int)*puVar19 == 0) {
            *(int *)puVar19 = 0xc;
          }
          *param_1 = (ulonglong)&DAT_1800892a8;
          param_1[1] = (ulonglong)&DAT_1800892a8;
        }
        else {
          param_1[3] = (ulonglong)pvVar13;
          *(int *)(param_1 + 4) = iVar11;
        }
      }
      *(uint *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) =
           iVar9 - uVar16 | 0x28000000;
      iVar9 = *(int *)((longlong)param_1 + 0x24) + 1;
      *(int *)((longlong)param_1 + 0x24) = iVar9;
    }
    puVar19 = param_1 + 2;
    if ((int)*puVar19 == 0) {
      iVar10 = (int)param_1[4];
      if ((iVar10 <= iVar9) && (iVar11 = ((iVar10 + 1) / 2) * 3, iVar10 < iVar11)) {
        pvVar13 = realloc((void *)param_1[3],(longlong)iVar11 << 2);
        if (pvVar13 == (void *)0x0) {
          if ((int)*puVar19 == 0) {
            *(int *)puVar19 = 0xc;
          }
          *param_1 = (ulonglong)&DAT_1800892a8;
          param_1[1] = (ulonglong)&DAT_1800892a8;
        }
        else {
          param_1[3] = (ulonglong)pvVar13;
          *(int *)(param_1 + 4) = iVar11;
        }
      }
      *(uint *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) =
           (iVar9 - uVar16) + 1 | 0x2c000000;
      *(int *)((longlong)param_1 + 0x24) = *(int *)((longlong)param_1 + 0x24) + 1;
      uVar5 = *(undefined4 *)(param_1[3] + (longlong)iVar9 * 4);
      if ((int)uVar16 <= *(int *)((longlong)param_1 + 0x3c)) {
        *(int *)((longlong)param_1 + 0x3c) = *(int *)((longlong)param_1 + 0x3c) + 1;
      }
      if ((int)uVar16 <= *(int *)((longlong)param_1 + 100)) {
        *(int *)((longlong)param_1 + 100) = *(int *)((longlong)param_1 + 100) + 1;
      }
      if ((int)uVar16 <= (int)param_1[8]) {
        *(int *)(param_1 + 8) = (int)param_1[8] + 1;
      }
      if ((int)uVar16 <= (int)param_1[0xd]) {
        *(int *)(param_1 + 0xd) = (int)param_1[0xd] + 1;
      }
      if ((int)uVar16 <= *(int *)((longlong)param_1 + 0x44)) {
        *(int *)((longlong)param_1 + 0x44) = *(int *)((longlong)param_1 + 0x44) + 1;
      }
      if ((int)uVar16 <= *(int *)((longlong)param_1 + 0x6c)) {
        *(int *)((longlong)param_1 + 0x6c) = *(int *)((longlong)param_1 + 0x6c) + 1;
      }
      if ((int)uVar16 <= (int)param_1[9]) {
        *(int *)(param_1 + 9) = (int)param_1[9] + 1;
      }
      if ((int)uVar16 <= (int)param_1[0xe]) {
        *(int *)(param_1 + 0xe) = (int)param_1[0xe] + 1;
      }
      if ((int)uVar16 <= *(int *)((longlong)param_1 + 0x4c)) {
        *(int *)((longlong)param_1 + 0x4c) = *(int *)((longlong)param_1 + 0x4c) + 1;
      }
      if ((int)uVar16 <= *(int *)((longlong)param_1 + 0x74)) {
        *(int *)((longlong)param_1 + 0x74) = *(int *)((longlong)param_1 + 0x74) + 1;
      }
      if ((int)uVar16 <= (int)param_1[10]) {
        *(int *)(param_1 + 10) = (int)param_1[10] + 1;
      }
      if ((int)uVar16 <= (int)param_1[0xf]) {
        *(int *)(param_1 + 0xf) = (int)param_1[0xf] + 1;
      }
      if ((int)uVar16 <= *(int *)((longlong)param_1 + 0x54)) {
        *(int *)((longlong)param_1 + 0x54) = *(int *)((longlong)param_1 + 0x54) + 1;
      }
      if ((int)uVar16 <= *(int *)((longlong)param_1 + 0x7c)) {
        *(int *)((longlong)param_1 + 0x7c) = *(int *)((longlong)param_1 + 0x7c) + 1;
      }
      if ((int)uVar16 <= (int)param_1[0xb]) {
        *(int *)(param_1 + 0xb) = (int)param_1[0xb] + 1;
      }
      if ((int)uVar16 <= (int)param_1[0x10]) {
        *(int *)(param_1 + 0x10) = (int)param_1[0x10] + 1;
      }
      if ((int)uVar16 <= *(int *)((longlong)param_1 + 0x5c)) {
        *(int *)((longlong)param_1 + 0x5c) = *(int *)((longlong)param_1 + 0x5c) + 1;
      }
      if ((int)uVar16 <= *(int *)((longlong)param_1 + 0x84)) {
        *(int *)((longlong)param_1 + 0x84) = *(int *)((longlong)param_1 + 0x84) + 1;
      }
      memmove((void *)(param_1[3] + (longlong)(int)(uVar16 + 1) * 4),
              (void *)(lVar17 * 4 + param_1[3]),
              (longlong)(int)(*(int *)((longlong)param_1 + 0x24) + ~uVar16) << 2);
      *(undefined4 *)(lVar17 * 4 + param_1[3]) = uVar5;
    }
    puVar19 = param_1 + 2;
    iVar9 = *(int *)((longlong)param_1 + 0x24);
    if ((int)*puVar19 != 0) goto LAB_18006422e;
    iVar10 = (int)param_1[4];
    if ((iVar10 <= iVar9) && (iVar11 = ((iVar10 + 1) / 2) * 3, iVar10 < iVar11)) {
      pvVar13 = realloc((void *)param_1[3],(longlong)iVar11 << 2);
      if (pvVar13 == (void *)0x0) {
        if ((int)*puVar19 == 0) {
          *(int *)puVar19 = 0xc;
        }
        *param_1 = (ulonglong)&DAT_1800892a8;
        param_1[1] = (ulonglong)&DAT_1800892a8;
      }
      else {
        param_1[3] = (ulonglong)pvVar13;
        *(int *)(param_1 + 4) = iVar11;
      }
    }
    uVar14 = param_1[3];
    uVar16 = iVar9 - uVar16 | 0x30000000;
LAB_180064224:
    *(uint *)(uVar14 + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) = uVar16;
  }
  else {
    if (bVar3 == 0x2b) {
      iVar9 = *(int *)((longlong)param_1 + 0x24);
      if ((int)*puVar19 == 0) {
        iVar10 = (int)param_1[4];
        if ((iVar10 <= iVar9) && (iVar11 = ((iVar10 + 1) / 2) * 3, iVar10 < iVar11)) {
          pvVar13 = realloc((void *)param_1[3],(longlong)iVar11 << 2);
          if (pvVar13 == (void *)0x0) {
            if ((int)*puVar19 == 0) {
              *(int *)puVar19 = 0xc;
            }
            *param_1 = (ulonglong)&DAT_1800892a8;
            param_1[1] = (ulonglong)&DAT_1800892a8;
          }
          else {
            param_1[3] = (ulonglong)pvVar13;
            *(int *)(param_1 + 4) = iVar11;
          }
        }
        *(uint *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) =
             (iVar9 - uVar16) + 1 | 0x24000000;
        *(int *)((longlong)param_1 + 0x24) = *(int *)((longlong)param_1 + 0x24) + 1;
        uVar5 = *(undefined4 *)(param_1[3] + (longlong)iVar9 * 4);
        if ((int)uVar16 <= *(int *)((longlong)param_1 + 0x3c)) {
          *(int *)((longlong)param_1 + 0x3c) = *(int *)((longlong)param_1 + 0x3c) + 1;
        }
        if ((int)uVar16 <= *(int *)((longlong)param_1 + 100)) {
          *(int *)((longlong)param_1 + 100) = *(int *)((longlong)param_1 + 100) + 1;
        }
        if ((int)uVar16 <= (int)param_1[8]) {
          *(int *)(param_1 + 8) = (int)param_1[8] + 1;
        }
        if ((int)uVar16 <= (int)param_1[0xd]) {
          *(int *)(param_1 + 0xd) = (int)param_1[0xd] + 1;
        }
        if ((int)uVar16 <= *(int *)((longlong)param_1 + 0x44)) {
          *(int *)((longlong)param_1 + 0x44) = *(int *)((longlong)param_1 + 0x44) + 1;
        }
        if ((int)uVar16 <= *(int *)((longlong)param_1 + 0x6c)) {
          *(int *)((longlong)param_1 + 0x6c) = *(int *)((longlong)param_1 + 0x6c) + 1;
        }
        if ((int)uVar16 <= (int)param_1[9]) {
          *(int *)(param_1 + 9) = (int)param_1[9] + 1;
        }
        if ((int)uVar16 <= (int)param_1[0xe]) {
          *(int *)(param_1 + 0xe) = (int)param_1[0xe] + 1;
        }
        if ((int)uVar16 <= *(int *)((longlong)param_1 + 0x4c)) {
          *(int *)((longlong)param_1 + 0x4c) = *(int *)((longlong)param_1 + 0x4c) + 1;
        }
        if ((int)uVar16 <= *(int *)((longlong)param_1 + 0x74)) {
          *(int *)((longlong)param_1 + 0x74) = *(int *)((longlong)param_1 + 0x74) + 1;
        }
        if ((int)uVar16 <= (int)param_1[10]) {
          *(int *)(param_1 + 10) = (int)param_1[10] + 1;
        }
        if ((int)uVar16 <= (int)param_1[0xf]) {
          *(int *)(param_1 + 0xf) = (int)param_1[0xf] + 1;
        }
        if ((int)uVar16 <= *(int *)((longlong)param_1 + 0x54)) {
          *(int *)((longlong)param_1 + 0x54) = *(int *)((longlong)param_1 + 0x54) + 1;
        }
        if ((int)uVar16 <= *(int *)((longlong)param_1 + 0x7c)) {
          *(int *)((longlong)param_1 + 0x7c) = *(int *)((longlong)param_1 + 0x7c) + 1;
        }
        if ((int)uVar16 <= (int)param_1[0xb]) {
          *(int *)(param_1 + 0xb) = (int)param_1[0xb] + 1;
        }
        if ((int)uVar16 <= (int)param_1[0x10]) {
          *(int *)(param_1 + 0x10) = (int)param_1[0x10] + 1;
        }
        if ((int)uVar16 <= *(int *)((longlong)param_1 + 0x5c)) {
          *(int *)((longlong)param_1 + 0x5c) = *(int *)((longlong)param_1 + 0x5c) + 1;
        }
        if ((int)uVar16 <= *(int *)((longlong)param_1 + 0x84)) {
          *(int *)((longlong)param_1 + 0x84) = *(int *)((longlong)param_1 + 0x84) + 1;
        }
        memmove((void *)(param_1[3] + (longlong)(int)(uVar16 + 1) * 4),
                (void *)(lVar17 * 4 + param_1[3]),
                (longlong)(int)(*(int *)((longlong)param_1 + 0x24) + ~uVar16) << 2);
        *(undefined4 *)(lVar17 * 4 + param_1[3]) = uVar5;
      }
      puVar19 = param_1 + 2;
      uVar16 = *(int *)((longlong)param_1 + 0x24) - uVar16;
      if ((int)*puVar19 != 0) goto LAB_18006422e;
      iVar9 = (int)param_1[4];
      if ((iVar9 <= *(int *)((longlong)param_1 + 0x24)) &&
         (iVar10 = ((iVar9 + 1) / 2) * 3, iVar9 < iVar10)) {
        pvVar13 = realloc((void *)param_1[3],(longlong)iVar10 << 2);
        if (pvVar13 == (void *)0x0) {
          if ((int)*puVar19 == 0) {
            *(int *)puVar19 = 0xc;
          }
          uVar14 = param_1[3];
          uVar16 = uVar16 | 0x28000000;
          *param_1 = (ulonglong)&DAT_1800892a8;
          param_1[1] = (ulonglong)&DAT_1800892a8;
          goto LAB_180064224;
        }
        param_1[3] = (ulonglong)pvVar13;
        *(int *)(param_1 + 4) = iVar10;
      }
      uVar14 = param_1[3];
      uVar16 = uVar16 | 0x28000000;
      goto LAB_180064224;
    }
    if (bVar3 != 0x3f) {
      if (bVar3 != 0x7b) goto LAB_18006422e;
      iVar10 = FUN_180062850(param_1);
      pcVar6 = (char *)*param_1;
      iVar9 = iVar10;
      if ((pcVar6 < (char *)param_1[1]) && (*pcVar6 == ',')) {
        *param_1 = (ulonglong)(pcVar6 + 1);
        iVar11 = isdigit((uint)(byte)pcVar6[1]);
        iVar9 = 0x100;
        if ((iVar11 != 0) && (iVar9 = FUN_180062850(param_1), iVar9 < iVar10)) {
          if ((int)param_1[2] == 0) {
            *(undefined4 *)(param_1 + 2) = 10;
          }
          *param_1 = (ulonglong)&DAT_1800892a8;
          param_1[1] = (ulonglong)&DAT_1800892a8;
        }
      }
      FUN_1800652f0(param_1,uVar16,iVar10,iVar9);
      pcVar6 = (char *)*param_1;
      pcVar7 = (char *)param_1[1];
      if ((pcVar6 < pcVar7) && (*pcVar6 == '}')) {
        *param_1 = (ulonglong)(pcVar6 + 1);
        goto LAB_18006422e;
      }
      while ((pcVar6 < pcVar7 && (*pcVar6 != '}'))) {
        pcVar6 = pcVar6 + 1;
        *param_1 = (ulonglong)pcVar6;
      }
      if (pcVar6 < pcVar7) {
LAB_180063862:
        if ((int)param_1[2] == 0) {
          *(undefined4 *)(param_1 + 2) = 10;
        }
      }
      else if ((int)param_1[2] == 0) {
        *(undefined4 *)(param_1 + 2) = 9;
        goto LAB_180063862;
      }
      *param_1 = (ulonglong)&DAT_1800892a8;
      param_1[1] = (ulonglong)&DAT_1800892a8;
      goto LAB_18006422e;
    }
    iVar9 = *(int *)((longlong)param_1 + 0x24);
    if ((int)*puVar19 == 0) {
      iVar10 = (int)param_1[4];
      if ((iVar10 <= iVar9) && (iVar11 = ((iVar10 + 1) / 2) * 3, iVar10 < iVar11)) {
        pvVar13 = realloc((void *)param_1[3],(longlong)iVar11 << 2);
        if (pvVar13 == (void *)0x0) {
          if ((int)*puVar19 == 0) {
            *(int *)puVar19 = 0xc;
          }
          *param_1 = (ulonglong)&DAT_1800892a8;
          param_1[1] = (ulonglong)&DAT_1800892a8;
        }
        else {
          param_1[3] = (ulonglong)pvVar13;
          *(int *)(param_1 + 4) = iVar11;
        }
      }
      *(uint *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) =
           (iVar9 - uVar16) + 1 | 0x3c000000;
      *(int *)((longlong)param_1 + 0x24) = *(int *)((longlong)param_1 + 0x24) + 1;
      uVar5 = *(undefined4 *)(param_1[3] + (longlong)iVar9 * 4);
      if ((int)uVar16 <= *(int *)((longlong)param_1 + 0x3c)) {
        *(int *)((longlong)param_1 + 0x3c) = *(int *)((longlong)param_1 + 0x3c) + 1;
      }
      if ((int)uVar16 <= *(int *)((longlong)param_1 + 100)) {
        *(int *)((longlong)param_1 + 100) = *(int *)((longlong)param_1 + 100) + 1;
      }
      if ((int)uVar16 <= (int)param_1[8]) {
        *(int *)(param_1 + 8) = (int)param_1[8] + 1;
      }
      if ((int)uVar16 <= (int)param_1[0xd]) {
        *(int *)(param_1 + 0xd) = (int)param_1[0xd] + 1;
      }
      if ((int)uVar16 <= *(int *)((longlong)param_1 + 0x44)) {
        *(int *)((longlong)param_1 + 0x44) = *(int *)((longlong)param_1 + 0x44) + 1;
      }
      if ((int)uVar16 <= *(int *)((longlong)param_1 + 0x6c)) {
        *(int *)((longlong)param_1 + 0x6c) = *(int *)((longlong)param_1 + 0x6c) + 1;
      }
      if ((int)uVar16 <= (int)param_1[9]) {
        *(int *)(param_1 + 9) = (int)param_1[9] + 1;
      }
      if ((int)uVar16 <= (int)param_1[0xe]) {
        *(int *)(param_1 + 0xe) = (int)param_1[0xe] + 1;
      }
      if ((int)uVar16 <= *(int *)((longlong)param_1 + 0x4c)) {
        *(int *)((longlong)param_1 + 0x4c) = *(int *)((longlong)param_1 + 0x4c) + 1;
      }
      if ((int)uVar16 <= *(int *)((longlong)param_1 + 0x74)) {
        *(int *)((longlong)param_1 + 0x74) = *(int *)((longlong)param_1 + 0x74) + 1;
      }
      if ((int)uVar16 <= (int)param_1[10]) {
        *(int *)(param_1 + 10) = (int)param_1[10] + 1;
      }
      if ((int)uVar16 <= (int)param_1[0xf]) {
        *(int *)(param_1 + 0xf) = (int)param_1[0xf] + 1;
      }
      if ((int)uVar16 <= *(int *)((longlong)param_1 + 0x54)) {
        *(int *)((longlong)param_1 + 0x54) = *(int *)((longlong)param_1 + 0x54) + 1;
      }
      if ((int)uVar16 <= *(int *)((longlong)param_1 + 0x7c)) {
        *(int *)((longlong)param_1 + 0x7c) = *(int *)((longlong)param_1 + 0x7c) + 1;
      }
      if ((int)uVar16 <= (int)param_1[0xb]) {
        *(int *)(param_1 + 0xb) = (int)param_1[0xb] + 1;
      }
      if ((int)uVar16 <= (int)param_1[0x10]) {
        *(int *)(param_1 + 0x10) = (int)param_1[0x10] + 1;
      }
      if ((int)uVar16 <= *(int *)((longlong)param_1 + 0x5c)) {
        *(int *)((longlong)param_1 + 0x5c) = *(int *)((longlong)param_1 + 0x5c) + 1;
      }
      if ((int)uVar16 <= *(int *)((longlong)param_1 + 0x84)) {
        *(int *)((longlong)param_1 + 0x84) = *(int *)((longlong)param_1 + 0x84) + 1;
      }
      memmove((void *)(param_1[3] + (longlong)(int)(uVar16 + 1) * 4),
              (void *)(lVar17 * 4 + param_1[3]),
              (longlong)(int)(*(int *)((longlong)param_1 + 0x24) + ~uVar16) << 2);
      *(undefined4 *)(lVar17 * 4 + param_1[3]) = uVar5;
    }
    puVar19 = param_1 + 2;
    iVar9 = *(int *)((longlong)param_1 + 0x24);
    if ((int)*puVar19 != 0) goto LAB_18006422e;
    iVar10 = (int)param_1[4];
    if ((iVar10 <= iVar9) && (iVar11 = ((iVar10 + 1) / 2) * 3, iVar10 < iVar11)) {
      pvVar13 = realloc((void *)param_1[3],(longlong)iVar11 << 2);
      if (pvVar13 == (void *)0x0) {
        if ((int)*puVar19 == 0) {
          *(int *)puVar19 = 0xc;
        }
        *param_1 = (ulonglong)&DAT_1800892a8;
        param_1[1] = (ulonglong)&DAT_1800892a8;
      }
      else {
        param_1[3] = (ulonglong)pvVar13;
        *(int *)(param_1 + 4) = iVar11;
      }
    }
    puVar19 = param_1 + 2;
    *(uint *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) =
         iVar9 - uVar16 | 0x40000000;
    iVar9 = *(int *)((longlong)param_1 + 0x24) + 1;
    *(int *)((longlong)param_1 + 0x24) = iVar9;
    if ((int)*puVar19 != 0) goto LAB_18006422e;
    *(uint *)(param_1[3] + lVar17 * 4) =
         iVar9 - uVar16 | *(uint *)(param_1[3] + lVar17 * 4) & 0x7c000000;
    if ((int)*puVar19 != 0) goto LAB_18006422e;
    iVar9 = (int)param_1[4];
    if ((iVar9 <= *(int *)((longlong)param_1 + 0x24)) &&
       (iVar10 = ((iVar9 + 1) / 2) * 3, iVar9 < iVar10)) {
      pvVar13 = realloc((void *)param_1[3],(longlong)iVar10 << 2);
      if (pvVar13 == (void *)0x0) {
        if ((int)*puVar19 == 0) {
          *(undefined4 *)(param_1 + 2) = 0xc;
        }
        *param_1 = (ulonglong)&DAT_1800892a8;
        param_1[1] = (ulonglong)&DAT_1800892a8;
      }
      else {
        param_1[3] = (ulonglong)pvVar13;
        *(int *)(param_1 + 4) = iVar10;
      }
    }
    puVar19 = param_1 + 2;
    *(undefined4 *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) = 0x44000000;
    iVar9 = *(int *)((longlong)param_1 + 0x24) + 1;
    *(int *)((longlong)param_1 + 0x24) = iVar9;
    if ((int)*puVar19 != 0) goto LAB_18006422e;
    uVar14 = param_1[3];
    puVar1 = (uint *)((uVar14 - 4) + (longlong)iVar9 * 4);
    *puVar1 = *puVar1 & 0x7c000000;
    puVar1 = (uint *)((uVar14 - 4) + (longlong)iVar9 * 4);
    *puVar1 = *puVar1 | 1;
    if ((int)*puVar19 != 0) goto LAB_18006422e;
    iVar9 = (int)param_1[4];
    if ((*(int *)((longlong)param_1 + 0x24) < iVar9) ||
       (iVar10 = ((iVar9 + 1) / 2) * 3, iVar10 <= iVar9)) {
LAB_180063bae:
      *(undefined4 *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) = 0x48000002;
    }
    else {
      pvVar13 = realloc((void *)param_1[3],(longlong)iVar10 << 2);
      if (pvVar13 != (void *)0x0) {
        param_1[3] = (ulonglong)pvVar13;
        *(int *)(param_1 + 4) = iVar10;
        goto LAB_180063bae;
      }
      if ((int)*puVar19 == 0) {
        *(undefined4 *)(param_1 + 2) = 0xc;
      }
      *param_1 = (ulonglong)&DAT_1800892a8;
      param_1[1] = (ulonglong)&DAT_1800892a8;
      *(undefined4 *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) = 0x48000002;
    }
  }
  *(int *)((longlong)param_1 + 0x24) = *(int *)((longlong)param_1 + 0x24) + 1;
LAB_18006422e:
  pbVar15 = (byte *)*param_1;
  if ((pbVar15 < (byte *)param_1[1]) &&
     ((((bVar3 = *pbVar15, bVar3 == 0x2a || (bVar3 == 0x2b)) || (bVar3 == 0x3f)) ||
      (((bVar3 == 0x7b && (pbVar15 + 1 < (byte *)param_1[1])) &&
       (iVar9 = isdigit((uint)pbVar15[1]), iVar9 != 0)))))) {
    if ((int)param_1[2] == 0) {
      *(undefined4 *)(param_1 + 2) = 0xd;
    }
    *param_1 = (ulonglong)&DAT_1800892a8;
    param_1[1] = (ulonglong)&DAT_1800892a8;
  }
  return;
}


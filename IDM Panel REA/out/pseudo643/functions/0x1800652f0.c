// rea decompile_all
// name: FUN_1800652f0
// address: 0x1800652f0
// body: available
// range: 0x1800652f0-0x180065c62 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_1800652f0(undefined8 *param_1,uint param_2,int param_3,int param_4)

{
  uint *puVar1;
  undefined4 uVar2;
  longlong lVar3;
  int iVar4;
  int iVar5;
  void *pvVar6;
  int iVar7;
  int iVar8;
  
  iVar8 = *(int *)((longlong)param_1 + 0x24);
  if (*(int *)(param_1 + 2) == 0) {
    do {
      iVar7 = param_3;
      if (1 < param_3) {
        iVar7 = (param_3 == 0x100) + 2;
      }
      iVar4 = param_4;
      if (1 < param_4) {
        iVar4 = (param_4 == 0x100) + 2;
      }
      switch(iVar4 + iVar7 * 8) {
      case 0:
        *(uint *)((longlong)param_1 + 0x24) = param_2;
        goto switchD_180065383_caseD_9;
      case 1:
      case 2:
      case 3:
        iVar7 = *(int *)(param_1 + 4);
        if ((iVar7 <= iVar8) && (iVar4 = ((iVar7 + 1) / 2) * 3, iVar7 < iVar4)) {
          pvVar6 = realloc((void *)param_1[3],(longlong)iVar4 << 2);
          if (pvVar6 == (void *)0x0) {
            if (*(int *)(param_1 + 2) == 0) {
              *(undefined4 *)(param_1 + 2) = 0xc;
            }
            *param_1 = &DAT_1800892a8;
            param_1[1] = &DAT_1800892a8;
          }
          else {
            param_1[3] = pvVar6;
            *(int *)(param_1 + 4) = iVar4;
          }
        }
        *(uint *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) =
             (iVar8 - param_2) + 1 | 0x3c000000;
        *(int *)((longlong)param_1 + 0x24) = *(int *)((longlong)param_1 + 0x24) + 1;
        uVar2 = *(undefined4 *)(param_1[3] + (longlong)iVar8 * 4);
        if ((int)param_2 <= *(int *)((longlong)param_1 + 0x3c)) {
          *(int *)((longlong)param_1 + 0x3c) = *(int *)((longlong)param_1 + 0x3c) + 1;
        }
        if ((int)param_2 <= *(int *)((longlong)param_1 + 100)) {
          *(int *)((longlong)param_1 + 100) = *(int *)((longlong)param_1 + 100) + 1;
        }
        if ((int)param_2 <= *(int *)(param_1 + 8)) {
          *(int *)(param_1 + 8) = *(int *)(param_1 + 8) + 1;
        }
        if ((int)param_2 <= *(int *)(param_1 + 0xd)) {
          *(int *)(param_1 + 0xd) = *(int *)(param_1 + 0xd) + 1;
        }
        if ((int)param_2 <= *(int *)((longlong)param_1 + 0x44)) {
          *(int *)((longlong)param_1 + 0x44) = *(int *)((longlong)param_1 + 0x44) + 1;
        }
        if ((int)param_2 <= *(int *)((longlong)param_1 + 0x6c)) {
          *(int *)((longlong)param_1 + 0x6c) = *(int *)((longlong)param_1 + 0x6c) + 1;
        }
        if ((int)param_2 <= *(int *)(param_1 + 9)) {
          *(int *)(param_1 + 9) = *(int *)(param_1 + 9) + 1;
        }
        if ((int)param_2 <= *(int *)(param_1 + 0xe)) {
          *(int *)(param_1 + 0xe) = *(int *)(param_1 + 0xe) + 1;
        }
        if ((int)param_2 <= *(int *)((longlong)param_1 + 0x4c)) {
          *(int *)((longlong)param_1 + 0x4c) = *(int *)((longlong)param_1 + 0x4c) + 1;
        }
        if ((int)param_2 <= *(int *)((longlong)param_1 + 0x74)) {
          *(int *)((longlong)param_1 + 0x74) = *(int *)((longlong)param_1 + 0x74) + 1;
        }
        if ((int)param_2 <= *(int *)(param_1 + 10)) {
          *(int *)(param_1 + 10) = *(int *)(param_1 + 10) + 1;
        }
        if ((int)param_2 <= *(int *)(param_1 + 0xf)) {
          *(int *)(param_1 + 0xf) = *(int *)(param_1 + 0xf) + 1;
        }
        if ((int)param_2 <= *(int *)((longlong)param_1 + 0x54)) {
          *(int *)((longlong)param_1 + 0x54) = *(int *)((longlong)param_1 + 0x54) + 1;
        }
        if ((int)param_2 <= *(int *)((longlong)param_1 + 0x7c)) {
          *(int *)((longlong)param_1 + 0x7c) = *(int *)((longlong)param_1 + 0x7c) + 1;
        }
        if ((int)param_2 <= *(int *)(param_1 + 0xb)) {
          *(int *)(param_1 + 0xb) = *(int *)(param_1 + 0xb) + 1;
        }
        if ((int)param_2 <= *(int *)(param_1 + 0x10)) {
          *(int *)(param_1 + 0x10) = *(int *)(param_1 + 0x10) + 1;
        }
        if ((int)param_2 <= *(int *)((longlong)param_1 + 0x5c)) {
          *(int *)((longlong)param_1 + 0x5c) = *(int *)((longlong)param_1 + 0x5c) + 1;
        }
        if ((int)param_2 <= *(int *)((longlong)param_1 + 0x84)) {
          *(int *)((longlong)param_1 + 0x84) = *(int *)((longlong)param_1 + 0x84) + 1;
        }
        memmove((void *)(param_1[3] + (longlong)(int)(param_2 + 1) * 4),
                (void *)((longlong)(int)param_2 * 4 + param_1[3]),
                (longlong)(int)(*(int *)((longlong)param_1 + 0x24) + ~param_2) << 2);
        *(undefined4 *)((longlong)(int)param_2 * 4 + param_1[3]) = uVar2;
        FUN_1800652f0(param_1,param_2 + 1,1,param_4);
        iVar8 = *(int *)((longlong)param_1 + 0x24);
        if (*(int *)(param_1 + 2) == 0) {
          iVar7 = *(int *)(param_1 + 4);
          if ((iVar7 <= iVar8) && (iVar4 = ((iVar7 + 1) / 2) * 3, iVar7 < iVar4)) {
            pvVar6 = realloc((void *)param_1[3],(longlong)iVar4 << 2);
            if (pvVar6 == (void *)0x0) {
              if (*(int *)(param_1 + 2) == 0) {
                *(undefined4 *)(param_1 + 2) = 0xc;
              }
              *param_1 = &DAT_1800892a8;
              param_1[1] = &DAT_1800892a8;
            }
            else {
              param_1[3] = pvVar6;
              *(int *)(param_1 + 4) = iVar4;
            }
          }
          *(uint *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) =
               iVar8 - param_2 | 0x40000000;
          iVar8 = *(int *)((longlong)param_1 + 0x24) + 1;
          *(int *)((longlong)param_1 + 0x24) = iVar8;
          if (*(int *)(param_1 + 2) == 0) {
            *(uint *)(param_1[3] + (longlong)(int)param_2 * 4) =
                 iVar8 - param_2 | *(uint *)(param_1[3] + (longlong)(int)param_2 * 4) & 0x7c000000;
            if (*(int *)(param_1 + 2) == 0) {
              iVar8 = *(int *)(param_1 + 4);
              if ((iVar8 <= *(int *)((longlong)param_1 + 0x24)) &&
                 (iVar7 = ((iVar8 + 1) / 2) * 3, iVar8 < iVar7)) {
                pvVar6 = realloc((void *)param_1[3],(longlong)iVar7 << 2);
                if (pvVar6 == (void *)0x0) {
                  if (*(int *)(param_1 + 2) == 0) {
                    *(undefined4 *)(param_1 + 2) = 0xc;
                  }
                  *param_1 = &DAT_1800892a8;
                  param_1[1] = &DAT_1800892a8;
                }
                else {
                  param_1[3] = pvVar6;
                  *(int *)(param_1 + 4) = iVar7;
                }
              }
              *(undefined4 *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) =
                   0x44000000;
              iVar8 = *(int *)((longlong)param_1 + 0x24) + 1;
              *(int *)((longlong)param_1 + 0x24) = iVar8;
              if (*(int *)(param_1 + 2) == 0) {
                lVar3 = param_1[3];
                puVar1 = (uint *)(lVar3 + -4 + (longlong)iVar8 * 4);
                *puVar1 = *puVar1 & 0x7c000000;
                puVar1 = (uint *)(lVar3 + -4 + (longlong)iVar8 * 4);
                *puVar1 = *puVar1 | 1;
                if (*(int *)(param_1 + 2) == 0) {
                  iVar8 = *(int *)(param_1 + 4);
                  if ((iVar8 <= *(int *)((longlong)param_1 + 0x24)) &&
                     (iVar7 = ((iVar8 + 1) / 2) * 3, iVar8 < iVar7)) {
                    pvVar6 = realloc((void *)param_1[3],(longlong)iVar7 << 2);
                    if (pvVar6 == (void *)0x0) {
                      if (*(int *)(param_1 + 2) == 0) {
                        *(undefined4 *)(param_1 + 2) = 0xc;
                      }
                      *param_1 = &DAT_1800892a8;
                      param_1[1] = &DAT_1800892a8;
                    }
                    else {
                      param_1[3] = pvVar6;
                      *(int *)(param_1 + 4) = iVar7;
                    }
                  }
                  *(undefined4 *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) =
                       0x48000002;
                  *(int *)((longlong)param_1 + 0x24) = *(int *)((longlong)param_1 + 0x24) + 1;
                }
              }
            }
          }
        }
        goto switchD_180065383_caseD_9;
      default:
        *(undefined4 *)(param_1 + 2) = 0xf;
        *param_1 = &DAT_1800892a8;
        param_1[1] = &DAT_1800892a8;
      case 9:
        goto switchD_180065383_caseD_9;
      case 10:
        iVar7 = *(int *)(param_1 + 4);
        if (iVar7 <= iVar8) {
          iVar4 = iVar7 + 1;
          if (iVar4 < 0) {
            iVar4 = iVar7 + 2;
          }
          iVar4 = (iVar4 >> 1) * 3;
          if (iVar7 < iVar4) {
            pvVar6 = realloc((void *)param_1[3],(longlong)iVar4 << 2);
            if (pvVar6 == (void *)0x0) {
              if (*(int *)(param_1 + 2) == 0) {
                *(undefined4 *)(param_1 + 2) = 0xc;
              }
              *param_1 = &DAT_1800892a8;
              param_1[1] = &DAT_1800892a8;
            }
            else {
              param_1[3] = pvVar6;
              *(int *)(param_1 + 4) = iVar4;
            }
          }
        }
        *(uint *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) =
             (iVar8 - param_2) + 1 | 0x3c000000;
        *(int *)((longlong)param_1 + 0x24) = *(int *)((longlong)param_1 + 0x24) + 1;
        lVar3 = param_1[3];
        uVar2 = *(undefined4 *)(lVar3 + (longlong)iVar8 * 4);
        if ((int)param_2 <= *(int *)((longlong)param_1 + 0x3c)) {
          *(int *)((longlong)param_1 + 0x3c) = *(int *)((longlong)param_1 + 0x3c) + 1;
        }
        if ((int)param_2 <= *(int *)((longlong)param_1 + 100)) {
          *(int *)((longlong)param_1 + 100) = *(int *)((longlong)param_1 + 100) + 1;
        }
        if ((int)param_2 <= *(int *)(param_1 + 8)) {
          *(int *)(param_1 + 8) = *(int *)(param_1 + 8) + 1;
        }
        if ((int)param_2 <= *(int *)(param_1 + 0xd)) {
          *(int *)(param_1 + 0xd) = *(int *)(param_1 + 0xd) + 1;
        }
        if ((int)param_2 <= *(int *)((longlong)param_1 + 0x44)) {
          *(int *)((longlong)param_1 + 0x44) = *(int *)((longlong)param_1 + 0x44) + 1;
        }
        if ((int)param_2 <= *(int *)((longlong)param_1 + 0x6c)) {
          *(int *)((longlong)param_1 + 0x6c) = *(int *)((longlong)param_1 + 0x6c) + 1;
        }
        if ((int)param_2 <= *(int *)(param_1 + 9)) {
          *(int *)(param_1 + 9) = *(int *)(param_1 + 9) + 1;
        }
        if ((int)param_2 <= *(int *)(param_1 + 0xe)) {
          *(int *)(param_1 + 0xe) = *(int *)(param_1 + 0xe) + 1;
        }
        if ((int)param_2 <= *(int *)((longlong)param_1 + 0x4c)) {
          *(int *)((longlong)param_1 + 0x4c) = *(int *)((longlong)param_1 + 0x4c) + 1;
        }
        if ((int)param_2 <= *(int *)((longlong)param_1 + 0x74)) {
          *(int *)((longlong)param_1 + 0x74) = *(int *)((longlong)param_1 + 0x74) + 1;
        }
        if ((int)param_2 <= *(int *)(param_1 + 10)) {
          *(int *)(param_1 + 10) = *(int *)(param_1 + 10) + 1;
        }
        if ((int)param_2 <= *(int *)(param_1 + 0xf)) {
          *(int *)(param_1 + 0xf) = *(int *)(param_1 + 0xf) + 1;
        }
        if ((int)param_2 <= *(int *)((longlong)param_1 + 0x54)) {
          *(int *)((longlong)param_1 + 0x54) = *(int *)((longlong)param_1 + 0x54) + 1;
        }
        if ((int)param_2 <= *(int *)((longlong)param_1 + 0x7c)) {
          *(int *)((longlong)param_1 + 0x7c) = *(int *)((longlong)param_1 + 0x7c) + 1;
        }
        if ((int)param_2 <= *(int *)(param_1 + 0xb)) {
          *(int *)(param_1 + 0xb) = *(int *)(param_1 + 0xb) + 1;
        }
        if ((int)param_2 <= *(int *)(param_1 + 0x10)) {
          *(int *)(param_1 + 0x10) = *(int *)(param_1 + 0x10) + 1;
        }
        if ((int)param_2 <= *(int *)((longlong)param_1 + 0x5c)) {
          *(int *)((longlong)param_1 + 0x5c) = *(int *)((longlong)param_1 + 0x5c) + 1;
        }
        if ((int)param_2 <= *(int *)((longlong)param_1 + 0x84)) {
          *(int *)((longlong)param_1 + 0x84) = *(int *)((longlong)param_1 + 0x84) + 1;
        }
        memmove((void *)(lVar3 + (longlong)(int)(param_2 + 1) * 4),
                (void *)((longlong)(int)param_2 * 4 + lVar3),
                (longlong)(int)(~param_2 + *(int *)((longlong)param_1 + 0x24)) << 2);
        *(undefined4 *)((longlong)(int)param_2 * 4 + param_1[3]) = uVar2;
        iVar7 = *(int *)((longlong)param_1 + 0x24);
        if (*(int *)(param_1 + 2) == 0) {
          iVar4 = *(int *)(param_1 + 4);
          if (iVar4 <= iVar7) {
            iVar5 = iVar4 + 1;
            if (iVar5 < 0) {
              iVar5 = iVar4 + 2;
            }
            iVar5 = (iVar5 >> 1) * 3;
            if (iVar4 < iVar5) {
              pvVar6 = realloc((void *)param_1[3],(longlong)iVar5 << 2);
              if (pvVar6 == (void *)0x0) {
                if (*(int *)(param_1 + 2) == 0) {
                  *(undefined4 *)(param_1 + 2) = 0xc;
                }
                *param_1 = &DAT_1800892a8;
                param_1[1] = &DAT_1800892a8;
              }
              else {
                param_1[3] = pvVar6;
                *(int *)(param_1 + 4) = iVar5;
              }
            }
          }
          *(uint *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) =
               iVar7 - param_2 | 0x40000000;
          *(int *)((longlong)param_1 + 0x24) = *(int *)((longlong)param_1 + 0x24) + 1;
          if (*(int *)(param_1 + 2) == 0) {
            *(uint *)(param_1[3] + (longlong)(int)param_2 * 4) =
                 *(int *)((longlong)param_1 + 0x24) - param_2 |
                 *(uint *)(param_1[3] + (longlong)(int)param_2 * 4) & 0x7c000000;
            if (*(int *)(param_1 + 2) == 0) {
              iVar7 = *(int *)(param_1 + 4);
              if (iVar7 <= *(int *)((longlong)param_1 + 0x24)) {
                iVar4 = iVar7 + 1;
                if (iVar4 < 0) {
                  iVar4 = iVar7 + 2;
                }
                iVar4 = (iVar4 >> 1) * 3;
                if (iVar7 < iVar4) {
                  pvVar6 = realloc((void *)param_1[3],(longlong)iVar4 << 2);
                  if (pvVar6 == (void *)0x0) {
                    if (*(int *)(param_1 + 2) == 0) {
                      *(undefined4 *)(param_1 + 2) = 0xc;
                    }
                    *param_1 = &DAT_1800892a8;
                    param_1[1] = &DAT_1800892a8;
                  }
                  else {
                    param_1[3] = pvVar6;
                    *(int *)(param_1 + 4) = iVar4;
                  }
                }
              }
              *(undefined4 *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) =
                   0x44000000;
              *(int *)((longlong)param_1 + 0x24) = *(int *)((longlong)param_1 + 0x24) + 1;
              iVar7 = *(int *)((longlong)param_1 + 0x24);
              if (*(int *)(param_1 + 2) == 0) {
                lVar3 = param_1[3];
                puVar1 = (uint *)(lVar3 + -4 + (longlong)iVar7 * 4);
                *puVar1 = *puVar1 & 0x7c000000;
                puVar1 = (uint *)(lVar3 + -4 + (longlong)iVar7 * 4);
                *puVar1 = *puVar1 | 1;
                if (*(int *)(param_1 + 2) == 0) {
                  iVar7 = *(int *)(param_1 + 4);
                  if (iVar7 <= *(int *)((longlong)param_1 + 0x24)) {
                    iVar4 = iVar7 + 1;
                    if (iVar4 < 0) {
                      iVar4 = iVar7 + 2;
                    }
                    iVar4 = (iVar4 >> 1) * 3;
                    if (iVar7 < iVar4) {
                      pvVar6 = realloc((void *)param_1[3],(longlong)iVar4 << 2);
                      if (pvVar6 == (void *)0x0) {
                        if (*(int *)(param_1 + 2) == 0) {
                          *(undefined4 *)(param_1 + 2) = 0xc;
                        }
                        *param_1 = &DAT_1800892a8;
                        param_1[1] = &DAT_1800892a8;
                      }
                      else {
                        param_1[3] = pvVar6;
                        *(int *)(param_1 + 4) = iVar4;
                      }
                    }
                  }
                  *(undefined4 *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) =
                       0x48000002;
                  *(int *)((longlong)param_1 + 0x24) = *(int *)((longlong)param_1 + 0x24) + 1;
                }
              }
            }
          }
        }
        param_4 = param_4 + -1;
        param_3 = 1;
        param_2 = param_2 + 1;
        iVar8 = iVar8 + 1;
        break;
      case 0xb:
        iVar7 = *(int *)(param_1 + 4);
        if ((iVar7 <= iVar8) && (iVar4 = ((iVar7 + 1) / 2) * 3, iVar7 < iVar4)) {
          pvVar6 = realloc((void *)param_1[3],(longlong)iVar4 << 2);
          if (pvVar6 == (void *)0x0) {
            if (*(int *)(param_1 + 2) == 0) {
              *(undefined4 *)(param_1 + 2) = 0xc;
            }
            *param_1 = &DAT_1800892a8;
            param_1[1] = &DAT_1800892a8;
          }
          else {
            param_1[3] = pvVar6;
            *(int *)(param_1 + 4) = iVar4;
          }
        }
        *(uint *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) =
             (iVar8 - param_2) + 1 | 0x24000000;
        *(int *)((longlong)param_1 + 0x24) = *(int *)((longlong)param_1 + 0x24) + 1;
        uVar2 = *(undefined4 *)(param_1[3] + (longlong)iVar8 * 4);
        if ((int)param_2 <= *(int *)((longlong)param_1 + 0x3c)) {
          *(int *)((longlong)param_1 + 0x3c) = *(int *)((longlong)param_1 + 0x3c) + 1;
        }
        if ((int)param_2 <= *(int *)((longlong)param_1 + 100)) {
          *(int *)((longlong)param_1 + 100) = *(int *)((longlong)param_1 + 100) + 1;
        }
        if ((int)param_2 <= *(int *)(param_1 + 8)) {
          *(int *)(param_1 + 8) = *(int *)(param_1 + 8) + 1;
        }
        if ((int)param_2 <= *(int *)(param_1 + 0xd)) {
          *(int *)(param_1 + 0xd) = *(int *)(param_1 + 0xd) + 1;
        }
        if ((int)param_2 <= *(int *)((longlong)param_1 + 0x44)) {
          *(int *)((longlong)param_1 + 0x44) = *(int *)((longlong)param_1 + 0x44) + 1;
        }
        if ((int)param_2 <= *(int *)((longlong)param_1 + 0x6c)) {
          *(int *)((longlong)param_1 + 0x6c) = *(int *)((longlong)param_1 + 0x6c) + 1;
        }
        if ((int)param_2 <= *(int *)(param_1 + 9)) {
          *(int *)(param_1 + 9) = *(int *)(param_1 + 9) + 1;
        }
        if ((int)param_2 <= *(int *)(param_1 + 0xe)) {
          *(int *)(param_1 + 0xe) = *(int *)(param_1 + 0xe) + 1;
        }
        if ((int)param_2 <= *(int *)((longlong)param_1 + 0x4c)) {
          *(int *)((longlong)param_1 + 0x4c) = *(int *)((longlong)param_1 + 0x4c) + 1;
        }
        if ((int)param_2 <= *(int *)((longlong)param_1 + 0x74)) {
          *(int *)((longlong)param_1 + 0x74) = *(int *)((longlong)param_1 + 0x74) + 1;
        }
        if ((int)param_2 <= *(int *)(param_1 + 10)) {
          *(int *)(param_1 + 10) = *(int *)(param_1 + 10) + 1;
        }
        if ((int)param_2 <= *(int *)(param_1 + 0xf)) {
          *(int *)(param_1 + 0xf) = *(int *)(param_1 + 0xf) + 1;
        }
        if ((int)param_2 <= *(int *)((longlong)param_1 + 0x54)) {
          *(int *)((longlong)param_1 + 0x54) = *(int *)((longlong)param_1 + 0x54) + 1;
        }
        if ((int)param_2 <= *(int *)((longlong)param_1 + 0x7c)) {
          *(int *)((longlong)param_1 + 0x7c) = *(int *)((longlong)param_1 + 0x7c) + 1;
        }
        if ((int)param_2 <= *(int *)(param_1 + 0xb)) {
          *(int *)(param_1 + 0xb) = *(int *)(param_1 + 0xb) + 1;
        }
        if ((int)param_2 <= *(int *)(param_1 + 0x10)) {
          *(int *)(param_1 + 0x10) = *(int *)(param_1 + 0x10) + 1;
        }
        if ((int)param_2 <= *(int *)((longlong)param_1 + 0x5c)) {
          *(int *)((longlong)param_1 + 0x5c) = *(int *)((longlong)param_1 + 0x5c) + 1;
        }
        if ((int)param_2 <= *(int *)((longlong)param_1 + 0x84)) {
          *(int *)((longlong)param_1 + 0x84) = *(int *)((longlong)param_1 + 0x84) + 1;
        }
        memmove((void *)(param_1[3] + (longlong)(int)(param_2 + 1) * 4),
                (void *)((longlong)(int)param_2 * 4 + param_1[3]),
                (longlong)(int)(*(int *)((longlong)param_1 + 0x24) + ~param_2) << 2);
        *(undefined4 *)((longlong)(int)param_2 * 4 + param_1[3]) = uVar2;
        iVar8 = *(int *)((longlong)param_1 + 0x24);
        if (*(int *)(param_1 + 2) == 0) {
          iVar7 = *(int *)(param_1 + 4);
          if ((iVar7 <= iVar8) && (iVar4 = ((iVar7 + 1) / 2) * 3, iVar7 < iVar4)) {
            pvVar6 = realloc((void *)param_1[3],(longlong)iVar4 << 2);
            if (pvVar6 == (void *)0x0) {
              if (*(int *)(param_1 + 2) == 0) {
                *(undefined4 *)(param_1 + 2) = 0xc;
              }
              *param_1 = &DAT_1800892a8;
              param_1[1] = &DAT_1800892a8;
            }
            else {
              param_1[3] = pvVar6;
              *(int *)(param_1 + 4) = iVar4;
            }
          }
          *(uint *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) =
               iVar8 - param_2 | 0x28000000;
          *(int *)((longlong)param_1 + 0x24) = *(int *)((longlong)param_1 + 0x24) + 1;
        }
        goto switchD_180065383_caseD_9;
      case 0x12:
        param_4 = param_4 + -1;
      case 0x13:
        param_3 = param_3 + -1;
      }
      param_2 = FUN_180061770(param_1,param_2,iVar8);
      iVar8 = *(int *)((longlong)param_1 + 0x24);
    } while (*(int *)(param_1 + 2) == 0);
switchD_180065383_caseD_9:
  }
  return;
}


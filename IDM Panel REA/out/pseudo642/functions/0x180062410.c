// rea decompile_all
// name: FUN_180062410
// address: 0x180062410
// body: available
// range: 0x180062410-0x180062b72 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


byte * FUN_180062410(longlong *param_1,byte *param_2,byte *param_3,uint param_4,int param_5,
                    int param_6)

{
  byte bVar1;
  undefined4 uVar2;
  longlong lVar3;
  longlong lVar4;
  uint uVar5;
  int iVar6;
  byte *pbVar7;
  uint uVar8;
  uint *puVar9;
  int iVar10;
  longlong *plVar11;
  uint uVar12;
  ulonglong uVar13;
  size_t _Size;
  bool bVar14;
  longlong local_res10;
  
  local_res10 = (longlong)param_6;
LAB_180062450:
  uVar13 = (ulonglong)(int)param_4;
  if (param_5 <= (int)param_4) {
    return param_2;
  }
  lVar3 = *param_1;
  lVar4 = *(longlong *)(lVar3 + 8);
  uVar8 = *(uint *)(lVar4 + (longlong)(int)param_4 * 4);
  uVar5 = uVar8 & 0x7c000000;
  if (uVar5 < 0x4c000001) {
    if (uVar5 == 0x4c000000) {
      if (((param_2 != (byte *)param_1[4]) || ((*(byte *)(param_1 + 1) & 1) != 0)) &&
         (((byte *)param_1[5] <= param_2 ||
          ((param_2[-1] != 10 || ((*(byte *)(lVar3 + 0x28) & 8) == 0)))))) {
        if (param_2 <= (byte *)param_1[4]) {
          return (byte *)0x0;
        }
        iVar6 = isalnum((uint)param_2[-1]);
        if (iVar6 != 0) {
          return (byte *)0x0;
        }
        if (param_2[-1] == 0x5f) {
          return (byte *)0x0;
        }
      }
      if ((byte *)param_1[5] <= param_2) {
        return (byte *)0x0;
      }
      iVar6 = isalnum((uint)*param_2);
      if (iVar6 == 0) {
        bVar14 = *param_2 == 0x5f;
        goto LAB_180062621;
      }
      goto LAB_180062637;
    }
    if (0x14000000 < uVar5) {
      if (uVar5 == 0x18000000) {
        plVar11 = (longlong *)((ulonglong)(uVar8 & 0x3ffffff) * 0x20 + *(longlong *)(lVar3 + 0x18));
        if (param_2 == param_3) {
          return (byte *)0x0;
        }
        if ((*(byte *)((ulonglong)*param_2 + *plVar11) & *(byte *)(plVar11 + 1)) == 0) {
          return (byte *)0x0;
        }
        param_2 = param_2 + 1;
        param_4 = param_4 + 1;
      }
      else {
        if (uVar5 == 0x30000000) goto LAB_180062637;
        if (uVar5 != 0x40000000) goto LAB_1800627f2;
        iVar6 = param_4 + 1;
        uVar8 = *(uint *)(lVar4 + (longlong)iVar6 * 4);
        do {
          iVar6 = iVar6 + (uVar8 & 0x3ffffff);
          uVar8 = *(uint *)(lVar4 + (longlong)iVar6 * 4);
        } while ((uVar8 & 0x7c000000) != 0x48000000);
        param_4 = iVar6 + 1;
      }
      goto LAB_180062450;
    }
    if (uVar5 == 0x14000000) {
      if (param_2 == param_3) {
        return (byte *)0x0;
      }
      param_2 = param_2 + 1;
      param_4 = param_4 + 1;
      goto LAB_180062450;
    }
    if (uVar5 == 0x8000000) {
      if (param_2 == param_3) {
        return (byte *)0x0;
      }
      if (*param_2 != (byte)uVar8) {
        return (byte *)0x0;
      }
      param_2 = param_2 + 1;
      param_4 = param_4 + 1;
      goto LAB_180062450;
    }
    if (uVar5 != 0xc000000) {
      if (uVar5 != 0x10000000) goto LAB_1800627f2;
      if ((param_2 != (byte *)param_1[5]) || ((*(byte *)(param_1 + 1) & 2) != 0)) {
        if ((byte *)param_1[5] <= param_2) {
          return (byte *)0x0;
        }
        bVar1 = *param_2;
        goto LAB_1800624ea;
      }
      goto LAB_180062637;
    }
    if ((param_2 != (byte *)param_1[4]) || ((*(byte *)(param_1 + 1) & 1) != 0)) {
      if ((byte *)param_1[5] <= param_2) {
        return (byte *)0x0;
      }
      bVar1 = param_2[-1];
LAB_1800624ea:
      if (bVar1 != 10) {
        return (byte *)0x0;
      }
      if ((*(byte *)(lVar3 + 0x28) & 8) == 0) {
        return (byte *)0x0;
      }
      param_4 = param_4 + 1;
      goto LAB_180062450;
    }
  }
  else {
    if (0x5c000000 < uVar5) {
      if (uVar5 == 0x60000000) {
        if (param_2 != (byte *)param_1[5]) {
          return (byte *)0x0;
        }
        param_4 = param_4 + 1;
      }
      else {
        if (uVar5 != 0x64000000) {
LAB_1800627f2:
          uVar8 = *(uint *)(lVar4 + uVar13 * 4);
          uVar12 = param_4 + 1;
          uVar5 = uVar8 & 0x7c000000;
          if (uVar5 < 0x2c000001) {
            if (uVar5 == 0x2c000000) {
              pbVar7 = FUN_180062410(param_1,param_2,param_3,uVar12,param_5,param_6);
              if (pbVar7 != (byte *)0x0) {
                return pbVar7;
              }
              param_4 = (uVar8 & 0x3ffffff) + uVar12;
              goto LAB_180062450;
            }
            if (uVar5 == 0x1c000000) {
              uVar5 = uVar8 & 0x3ffffff;
              iVar6 = *(int *)(param_1[2] + 4 + (ulonglong)uVar5 * 8);
              if (iVar6 != -1) {
                iVar10 = *(int *)(param_1[2] + (ulonglong)uVar5 * 8);
                _Size = (size_t)(iVar6 - iVar10);
                if (param_3 + -_Size < param_2) {
                  return (byte *)0x0;
                }
                iVar6 = memcmp(param_2,(void *)((longlong)iVar10 + param_1[3]),_Size);
                if (iVar6 != 0) {
                  return (byte *)0x0;
                }
                if (uVar8 != (uVar5 | 0x20000000)) {
                  puVar9 = (uint *)(lVar4 + uVar13 * 4);
                  do {
                    param_4 = (int)uVar13 + 1;
                    uVar13 = (ulonglong)param_4;
                    puVar9 = puVar9 + 1;
                  } while (*puVar9 != (uVar5 | 0x20000000));
                }
                param_4 = param_4 + 1;
                param_2 = param_2 + _Size;
                goto LAB_180062450;
              }
            }
            else {
              if (uVar5 == 0x24000000) {
                param_6 = param_6 + 1;
                *(byte **)(param_1[7] + 8 + local_res10 * 8) = param_2;
                local_res10 = local_res10 + 1;
                param_4 = uVar12;
                goto LAB_180062450;
              }
              if (uVar5 == 0x28000000) {
                if (param_2 == *(byte **)(param_1[7] + local_res10 * 8)) {
                  param_6 = param_6 + -1;
                  local_res10 = local_res10 + -1;
                  param_4 = uVar12;
                }
                else {
                  *(byte **)(param_1[7] + local_res10 * 8) = param_2;
                  pbVar7 = FUN_180062410(param_1,param_2,param_3,(param_4 - (uVar8 & 0x3ffffff)) + 1
                                         ,param_5,param_6);
                  if (pbVar7 != (byte *)0x0) {
                    return pbVar7;
                  }
                  param_6 = param_6 + -1;
                  local_res10 = local_res10 + -1;
                  param_4 = uVar12;
                }
                goto LAB_180062450;
              }
            }
          }
          else {
            if (uVar5 == 0x34000000) {
              lVar3 = (ulonglong)(uVar8 & 0x3ffffff) * 8;
              uVar2 = *(undefined4 *)(param_1[2] + lVar3);
              *(int *)(param_1[2] + lVar3) = (int)param_2 - (int)param_1[3];
              pbVar7 = FUN_180062410(param_1,param_2,param_3,uVar12,param_5,param_6);
              if (pbVar7 == (byte *)0x0) {
                *(undefined4 *)(lVar3 + param_1[2]) = uVar2;
                return (byte *)0x0;
              }
              return pbVar7;
            }
            if (uVar5 == 0x38000000) {
              lVar3 = (ulonglong)(uVar8 & 0x3ffffff) * 8;
              uVar2 = *(undefined4 *)(param_1[2] + 4 + lVar3);
              *(int *)(param_1[2] + 4 + lVar3) = (int)param_2 - (int)param_1[3];
              pbVar7 = FUN_180062410(param_1,param_2,param_3,uVar12,param_5,param_6);
              if (pbVar7 != (byte *)0x0) {
                return pbVar7;
              }
              *(undefined4 *)(lVar3 + 4 + param_1[2]) = uVar2;
            }
            else if (uVar5 == 0x3c000000) {
              iVar6 = ((uVar8 & 0x3ffffff) - 1) + param_4;
              pbVar7 = FUN_180062410(param_1,param_2,param_3,uVar12,iVar6,param_6);
              while (pbVar7 == (byte *)0x0) {
                lVar3 = *(longlong *)(*param_1 + 8);
                if ((*(uint *)(lVar3 + (longlong)iVar6 * 4) & 0x7c000000) == 0x48000000) {
                  return (byte *)0x0;
                }
                uVar8 = iVar6 + 2;
                iVar10 = (*(uint *)(lVar3 + (longlong)(iVar6 + 1) * 4) & 0x3ffffff) + iVar6 + 1;
                iVar6 = iVar10 + -1;
                if ((*(uint *)(lVar3 + (longlong)iVar10 * 4) & 0x7c000000) != 0x44000000) {
                  iVar6 = iVar10;
                }
                pbVar7 = FUN_180062410(param_1,param_2,param_3,uVar8,iVar6,param_6);
              }
              lVar3 = *(longlong *)(*param_1 + 8) + (longlong)iVar6 * 4;
              uVar8 = *(uint *)(*(longlong *)(*param_1 + 8) + (longlong)iVar6 * 4);
              while ((uVar8 & 0x7c000000) != 0x48000000) {
                puVar9 = (uint *)(lVar3 + 4);
                lVar3 = lVar3 + 4;
                iVar6 = iVar6 + 1;
                uVar8 = *puVar9;
              }
              param_4 = iVar6 + 1;
              param_2 = pbVar7;
              goto LAB_180062450;
            }
          }
          return (byte *)0x0;
        }
        if (param_2 == (byte *)param_1[5]) goto LAB_180062637;
        if (param_2 + 1 != (byte *)param_1[5]) {
          return (byte *)0x0;
        }
        if (*param_2 != 10) {
          return (byte *)0x0;
        }
        param_4 = param_4 + 1;
      }
      goto LAB_180062450;
    }
    if (uVar5 == 0x5c000000) {
      if (param_2 != (byte *)param_1[4]) {
        return (byte *)0x0;
      }
      param_4 = param_4 + 1;
      goto LAB_180062450;
    }
    if (uVar5 == 0x50000000) {
      if ((param_2 != (byte *)param_1[5]) || ((*(byte *)(param_1 + 1) & 2) != 0)) {
        if ((byte *)param_1[5] <= param_2) {
          return (byte *)0x0;
        }
        if ((*param_2 != 10) || ((*(byte *)(lVar3 + 0x28) & 8) == 0)) {
          iVar6 = isalnum((uint)*param_2);
          if (iVar6 != 0) {
            return (byte *)0x0;
          }
          if (*param_2 == 0x5f) {
            return (byte *)0x0;
          }
        }
      }
      if (param_2 <= (byte *)param_1[4]) {
        return (byte *)0x0;
      }
      iVar6 = isalnum((uint)param_2[-1]);
      if (iVar6 != 0) goto LAB_180062637;
      bVar14 = param_2[-1] == 0x5f;
    }
    else {
      if ((uVar5 + 0xac000000 & 0xfbffffff) != 0) goto LAB_1800627f2;
      if ((((param_2 < (byte *)param_1[5]) &&
           ((iVar6 = isalnum((uint)*param_2), iVar6 != 0 || (*param_2 == 0x5f)))) &&
          ((((param_2 == (byte *)param_1[4] && ((*(byte *)(param_1 + 1) & 1) == 0)) ||
            (((param_2 < (byte *)param_1[5] && (param_2[-1] == 10)) &&
             ((*(byte *)(*param_1 + 0x28) & 8) != 0)))) ||
           ((((byte *)param_1[4] < param_2 && (iVar6 = isalnum((uint)param_2[-1]), iVar6 == 0)) &&
            (param_2[-1] != 0x5f)))))) ||
         ((((byte *)param_1[4] < param_2 &&
           ((iVar6 = isalnum((uint)param_2[-1]), iVar6 != 0 || (param_2[-1] == 0x5f)))) &&
          (((param_2 == (byte *)param_1[5] && ((*(byte *)(param_1 + 1) & 2) == 0)) ||
           ((param_2 < (byte *)param_1[5] &&
            (((*param_2 == 10 && ((*(byte *)(*param_1 + 0x28) & 8) != 0)) ||
             ((iVar6 = isalnum((uint)*param_2), iVar6 == 0 && (*param_2 != 0x5f)))))))))))) {
        bVar14 = (uVar8 & 0x7c000000) == 0x54000000;
      }
      else {
        bVar14 = (uVar8 & 0x7c000000) == 0x58000000;
      }
    }
LAB_180062621:
    if (!bVar14) {
      return (byte *)0x0;
    }
  }
LAB_180062637:
  param_4 = param_4 + 1;
  goto LAB_180062450;
}


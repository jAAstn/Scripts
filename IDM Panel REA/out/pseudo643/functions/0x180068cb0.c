// rea decompile_all
// name: FUN_180068cb0
// address: 0x180068cb0
// body: available
// range: 0x180068cb0-0x180069002 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180068cb0(longlong param_1,int param_2,int param_3,uint param_4,uint param_5,uint param_6)

{
  longlong lVar1;
  byte bVar2;
  uint uVar3;
  uint uVar4;
  uint uVar5;
  longlong *plVar6;
  int iVar7;
  uint uVar8;
  int iVar9;
  
  uVar8 = 1 << ((byte)param_2 & 0x1f);
  if (param_2 != param_3) {
    lVar1 = *(longlong *)(param_1 + 8);
    do {
      uVar5 = *(uint *)(lVar1 + (longlong)param_2 * 4);
      uVar3 = uVar5 & 0x7c000000;
      uVar4 = param_4;
      if (uVar3 < 0x38000001) {
        uVar4 = param_6;
        if (uVar3 != 0x38000000) {
          if (uVar3 < 0x20000001) {
            if (uVar3 != 0x20000000) {
              if (uVar3 < 0x14000001) {
                if (uVar3 == 0x14000000) {
                  uVar4 = param_4;
                  if ((int)param_5 < 0x80) goto LAB_180068fd7;
                }
                else {
                  if (uVar3 != 0x8000000) {
                    if (uVar3 == 0xc000000) {
                      uVar5 = param_5 >> 0x13 & 1;
                    }
                    else {
                      if (uVar3 != 0x10000000) goto LAB_180068fdb;
                      uVar5 = param_5 >> 0x15 & 1;
                    }
                    goto joined_r0x000180068d5a;
                  }
                  uVar4 = param_4;
                  if (param_5 == (int)(char)(byte)uVar5) goto LAB_180068fd7;
                }
              }
              else if (uVar3 == 0x18000000) {
                plVar6 = (longlong *)
                         ((ulonglong)(uVar5 & 0x3ffffff) * 0x20 + *(longlong *)(param_1 + 0x18));
                if (((int)param_5 < 0x80) &&
                   (uVar4 = param_4,
                   (*(byte *)(plVar6 + 1) & *(byte *)((ulonglong)(param_5 & 0xff) + *plVar6)) != 0))
                goto LAB_180068fd7;
              }
              else if (uVar3 == 0x1c000000) goto LAB_180068fd7;
              goto LAB_180068fdb;
            }
          }
          else if (uVar3 != 0x24000000) {
            if (uVar3 == 0x28000000) {
              uVar4 = (uVar8 & param_6) * 2 | param_6;
              bVar2 = (byte)(uVar5 & 0x3ffffff);
              uVar3 = uVar8 >> (bVar2 & 0x1f);
              param_6 = (uVar4 & uVar8) >> (bVar2 & 0x1f) | uVar4;
              if (((uVar4 & uVar3) == 0) && ((param_6 & uVar3) != 0)) {
                param_2 = param_2 + (-1 - (uVar5 & 0x3ffffff));
                uVar8 = 1 << ((byte)param_2 & 0x1f);
              }
            }
            else {
              if (uVar3 == 0x2c000000) goto LAB_180068e10;
              if ((uVar3 == 0x30000000) || (uVar3 == 0x34000000)) goto LAB_180068fd7;
            }
            goto LAB_180068fdb;
          }
        }
        goto LAB_180068fd7;
      }
      if (uVar3 < 0x50000001) {
        if (uVar3 == 0x50000000) {
          if (param_5 == 0x10002) goto LAB_180068fd7;
        }
        else if (uVar3 == 0x3c000000) {
LAB_180068e10:
          uVar4 = (uVar8 & param_6) * 2 | param_6;
          param_6 = (uVar4 & uVar8) << ((byte)uVar5 & 0x1f) | uVar4;
        }
        else if (uVar3 == 0x40000000) {
          if ((uVar8 & param_6) != 0) {
            uVar5 = *(uint *)(lVar1 + 4 + (longlong)param_2 * 4);
            iVar9 = 1;
            bVar2 = 1;
            if ((uVar5 & 0x7c000000) != 0x48000000) {
              iVar7 = param_2 + 1;
              do {
                iVar7 = iVar7 + (uVar5 & 0x3ffffff);
                iVar9 = iVar9 + (uVar5 & 0x3ffffff);
                bVar2 = (byte)iVar9;
                uVar5 = *(uint *)(lVar1 + (longlong)iVar7 * 4);
              } while ((uVar5 & 0x7c000000) != 0x48000000);
            }
            param_6 = param_6 | (uVar8 & param_6) << (bVar2 & 0x1f);
          }
        }
        else if (uVar3 == 0x44000000) {
          param_6 = param_6 | (uVar8 & param_6) * 2;
          if ((*(uint *)(lVar1 + (longlong)(int)((uVar5 & 0x3ffffff) + param_2) * 4) & 0x7c000000)
              != 0x48000000) {
            param_6 = param_6 | (uVar8 & param_6) << ((byte)(uVar5 & 0x3ffffff) & 0x1f);
          }
        }
        else {
          uVar4 = param_6;
          if ((uVar3 == 0x48000000) ||
             ((uVar3 == 0x4c000000 && (uVar4 = param_4, param_5 == 0x10001)))) goto LAB_180068fd7;
        }
      }
      else if (uVar3 == 0x54000000) {
        if (param_5 - 0x10001 < 2) goto LAB_180068fd7;
      }
      else if (uVar3 == 0x58000000) {
        if (1 < param_5 - 0x10001) goto LAB_180068fd7;
      }
      else {
        if (uVar3 == 0x5c000000) {
          uVar5 = param_5 >> 0x14;
        }
        else {
          if (uVar3 != 0x60000000) {
            if (uVar3 == 0x64000000) {
              uVar5 = param_5 & 0xc00000;
              goto joined_r0x000180068d5a;
            }
            goto LAB_180068fdb;
          }
          uVar5 = param_5 >> 0x16;
        }
        uVar5 = uVar5 & 1;
joined_r0x000180068d5a:
        uVar4 = param_4;
        if (uVar5 != 0) {
LAB_180068fd7:
          param_6 = param_6 | (uVar8 & uVar4) * 2;
        }
      }
LAB_180068fdb:
      param_2 = param_2 + 1;
      uVar8 = uVar8 * 2;
    } while (param_2 != param_3);
  }
  return;
}


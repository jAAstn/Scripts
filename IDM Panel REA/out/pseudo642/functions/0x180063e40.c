// rea decompile_all
// name: FUN_180063e40
// address: 0x180063e40
// body: available
// range: 0x180063e40-0x1800641db inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


longlong FUN_180063e40(longlong param_1,int param_2,int param_3,longlong param_4,uint param_5,
                      longlong param_6)

{
  byte *pbVar1;
  byte bVar2;
  byte bVar3;
  uint uVar4;
  uint uVar5;
  longlong lVar6;
  int iVar7;
  longlong *plVar8;
  int iVar9;
  int iVar10;
  bool bVar11;
  
  iVar10 = param_2;
  do {
    if (param_2 == param_3) {
      return param_6;
    }
    lVar6 = *(longlong *)(param_1 + 8);
    uVar5 = *(uint *)(lVar6 + (longlong)param_2 * 4);
    uVar4 = uVar5 & 0x7c000000;
    if (0x38000000 < uVar4) {
      if (uVar4 < 0x50000001) {
        if (uVar4 == 0x50000000) {
          bVar11 = param_5 == 0x10002;
LAB_180063f04:
          if (bVar11) {
            pbVar1 = (byte *)(param_6 + iVar10 + 1);
            *pbVar1 = *pbVar1 | *(byte *)(iVar10 + param_4);
          }
        }
        else if (uVar4 == 0x3c000000) {
LAB_180063fc8:
          bVar3 = *(byte *)(iVar10 + param_6);
          pbVar1 = (byte *)(param_6 + 1 + (longlong)iVar10);
          *pbVar1 = *pbVar1 | bVar3;
          pbVar1 = (byte *)((int)(iVar10 + (uVar5 & 0x3ffffff)) + param_6);
          *pbVar1 = *pbVar1 | bVar3;
        }
        else if (uVar4 == 0x40000000) {
          if (*(byte *)(iVar10 + param_6) != 0) {
            uVar5 = *(uint *)(lVar6 + 4 + (longlong)param_2 * 4);
            iVar9 = 1;
            if ((uVar5 & 0x7c000000) != 0x48000000) {
              iVar7 = param_2 + 1;
              do {
                iVar7 = iVar7 + (uVar5 & 0x3ffffff);
                iVar9 = iVar9 + (uVar5 & 0x3ffffff);
                uVar5 = *(uint *)(lVar6 + (longlong)iVar7 * 4);
              } while ((uVar5 & 0x7c000000) != 0x48000000);
            }
            pbVar1 = (byte *)((iVar9 + iVar10) + param_6);
            *pbVar1 = *pbVar1 | *(byte *)(iVar10 + param_6);
          }
        }
        else if (uVar4 == 0x44000000) {
          bVar3 = *(byte *)(iVar10 + param_6);
          pbVar1 = (byte *)(param_6 + 1 + (longlong)iVar10);
          *pbVar1 = *pbVar1 | bVar3;
          if ((*(uint *)(*(longlong *)(param_1 + 8) +
                        (longlong)(int)((uVar5 & 0x3ffffff) + param_2) * 4) & 0x7c000000) !=
              0x48000000) {
            pbVar1 = (byte *)((int)((uVar5 & 0x3ffffff) + iVar10) + param_6);
            *pbVar1 = *pbVar1 | bVar3;
          }
        }
        else {
          if (uVar4 == 0x48000000) goto LAB_180063f4b;
          if (uVar4 == 0x4c000000) {
            bVar11 = param_5 == 0x10001;
            goto LAB_180063f04;
          }
        }
      }
      else if (uVar4 == 0x54000000) {
        if (param_5 - 0x10001 < 2) {
          pbVar1 = (byte *)(param_6 + iVar10 + 1);
          *pbVar1 = *pbVar1 | *(byte *)(iVar10 + param_4);
        }
      }
      else if (uVar4 == 0x58000000) {
        if (1 < param_5 - 0x10001) {
          pbVar1 = (byte *)(param_6 + iVar10 + 1);
          *pbVar1 = *pbVar1 | *(byte *)(iVar10 + param_4);
        }
      }
      else {
        if (uVar4 == 0x5c000000) {
          bVar11 = (param_5 & 0x100000) == 0;
        }
        else if (uVar4 == 0x60000000) {
          bVar11 = (param_5 & 0x400000) == 0;
        }
        else {
          if (uVar4 != 0x64000000) goto LAB_1800641b2;
          bVar11 = (param_5 & 0xc00000) == 0;
        }
LAB_180063ee5:
        if (!bVar11) {
          pbVar1 = (byte *)(param_6 + iVar10 + 1);
          *pbVar1 = *pbVar1 | *(byte *)(iVar10 + param_4);
        }
      }
      goto LAB_1800641b2;
    }
    if (uVar4 == 0x38000000) {
LAB_180063f4b:
      pbVar1 = (byte *)(param_6 + iVar10 + 1);
      *pbVar1 = *pbVar1 | *(byte *)(iVar10 + param_6);
    }
    else if (uVar4 < 0x20000001) {
      if (uVar4 == 0x20000000) goto LAB_180063f4b;
      if (uVar4 < 0x14000001) {
        if (uVar4 != 0x14000000) {
          if (uVar4 == 0x8000000) {
            bVar11 = param_5 == (int)(char)uVar5;
            goto LAB_180063f04;
          }
          if (uVar4 == 0xc000000) {
            bVar11 = (param_5 & 0x80000) == 0;
          }
          else {
            if (uVar4 != 0x10000000) goto LAB_1800641b2;
            bVar11 = (param_5 & 0x200000) == 0;
          }
          goto LAB_180063ee5;
        }
        if ((int)param_5 < 0x80) {
          pbVar1 = (byte *)(param_6 + iVar10 + 1);
          *pbVar1 = *pbVar1 | *(byte *)(iVar10 + param_4);
        }
      }
      else if (uVar4 == 0x18000000) {
        plVar8 = (longlong *)((ulonglong)(uVar5 & 0x3ffffff) * 0x20 + *(longlong *)(param_1 + 0x18))
        ;
        if (((int)param_5 < 0x80) &&
           ((*(byte *)(plVar8 + 1) & *(byte *)((ulonglong)(param_5 & 0xff) + *plVar8)) != 0)) {
          pbVar1 = (byte *)(param_6 + iVar10 + 1);
          *pbVar1 = *pbVar1 | *(byte *)(iVar10 + param_4);
        }
      }
      else if (uVar4 == 0x1c000000) goto LAB_180063f4b;
    }
    else {
      if (uVar4 == 0x24000000) goto LAB_180063f4b;
      if (uVar4 == 0x28000000) {
        bVar3 = *(byte *)(iVar10 + param_6);
        pbVar1 = (byte *)(param_6 + 1 + (longlong)iVar10);
        *pbVar1 = *pbVar1 | bVar3;
        lVar6 = (longlong)(int)(iVar10 - (uVar5 & 0x3ffffff));
        bVar2 = *(byte *)(lVar6 + param_6);
        bVar3 = bVar2 | bVar3;
        *(byte *)(lVar6 + param_6) = bVar3;
        if ((bVar2 == 0) && (bVar3 != 0)) {
          param_2 = param_2 + (-1 - (uVar5 & 0x3ffffff));
          iVar10 = param_2;
        }
      }
      else {
        if (uVar4 == 0x2c000000) goto LAB_180063fc8;
        if ((uVar4 == 0x30000000) || (uVar4 == 0x34000000)) goto LAB_180063f4b;
      }
    }
LAB_1800641b2:
    param_2 = param_2 + 1;
    iVar10 = iVar10 + 1;
  } while( true );
}


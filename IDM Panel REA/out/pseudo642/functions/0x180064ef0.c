// rea decompile_all
// name: FUN_180064ef0
// address: 0x180064ef0
// body: available
// range: 0x180064ef0-0x180065368 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


char * FUN_180064ef0(longlong *param_1,char *param_2,char *param_3,uint param_4,uint param_5)

{
  uint uVar1;
  uint uVar2;
  longlong lVar3;
  char *pcVar4;
  uint uVar5;
  byte bVar6;
  uint uVar7;
  uint uVar8;
  int iVar9;
  uint uVar10;
  uint uVar11;
  int iVar12;
  uint uVar13;
  uint uVar14;
  char *pcVar15;
  uint uVar16;
  uint uVar17;
  
  uVar1 = *(uint *)(param_1 + 10);
  uVar16 = 0x80;
  if (param_2 != (char *)param_1[4]) {
    uVar16 = (uint)param_2[-1];
  }
  uVar2 = *(uint *)(param_1 + 1);
  uVar17 = 1 << (param_4 & 0x1f);
  uVar13 = *(uint *)(*param_1 + 0x28) & 8;
  uVar10 = 1 << ((byte)param_4 & 0x1f);
  uVar8 = uVar17;
  if (param_4 != param_5) {
    lVar3 = *(longlong *)(*param_1 + 8);
    uVar14 = param_4;
    do {
      uVar7 = *(uint *)(lVar3 + (longlong)(int)uVar14 * 4);
      uVar5 = uVar7 & 0x7c000000;
      if (uVar5 < 0x38000001) {
        if (uVar5 == 0x38000000) {
LAB_180064fb4:
          uVar5 = uVar10 & uVar8;
LAB_180065113:
          uVar5 = uVar5 * 2;
LAB_180065115:
          uVar8 = uVar8 | uVar5;
        }
        else if (uVar5 < 0x20000001) {
          if ((uVar5 + 0xe4000000 & 0xfbffffff) == 0) goto LAB_180064fb4;
        }
        else {
          if (uVar5 == 0x24000000) goto LAB_180064fb4;
          if (uVar5 == 0x28000000) {
            uVar5 = (uVar10 & uVar8) * 2 | uVar8;
            bVar6 = (byte)(uVar7 & 0x3ffffff);
            uVar11 = uVar10 >> (bVar6 & 0x1f);
            uVar8 = (uVar5 & uVar10) >> (bVar6 & 0x1f) | uVar5;
            if (((uVar5 & uVar11) == 0) && ((uVar8 & uVar11) != 0)) {
              uVar14 = uVar14 + (-1 - (uVar7 & 0x3ffffff));
              uVar10 = 1 << ((byte)uVar14 & 0x1f);
            }
          }
          else {
            if (uVar5 == 0x2c000000) goto LAB_180064fe6;
            if ((uVar5 == 0x30000000) || (uVar5 == 0x34000000)) goto LAB_180064fb4;
          }
        }
      }
      else if (uVar5 < 0x50000001) {
        if (uVar5 != 0x50000000) {
          if (uVar5 == 0x3c000000) {
LAB_180064fe6:
            uVar5 = (uVar10 & uVar8) * 2 | uVar8;
            uVar8 = (uVar5 & uVar10) << ((byte)uVar7 & 0x1f);
            goto LAB_180065115;
          }
          if (uVar5 == 0x40000000) {
            if ((uVar10 & uVar8) != 0) {
              uVar7 = *(uint *)(lVar3 + 4 + (longlong)(int)uVar14 * 4);
              iVar9 = 1;
              bVar6 = 1;
              if ((uVar7 & 0x7c000000) != 0x48000000) {
                iVar12 = uVar14 + 1;
                do {
                  iVar12 = iVar12 + (uVar7 & 0x3ffffff);
                  iVar9 = iVar9 + (uVar7 & 0x3ffffff);
                  bVar6 = (byte)iVar9;
                  uVar7 = *(uint *)(lVar3 + (longlong)iVar12 * 4);
                } while ((uVar7 & 0x7c000000) != 0x48000000);
              }
              uVar8 = uVar8 | (uVar10 & uVar8) << (bVar6 & 0x1f);
            }
          }
          else if (uVar5 == 0x44000000) {
            uVar8 = uVar8 | (uVar10 & uVar8) * 2;
            if ((*(uint *)(lVar3 + (longlong)(int)((uVar7 & 0x3ffffff) + uVar14) * 4) & 0x7c000000)
                != 0x48000000) {
              uVar5 = (uVar10 & uVar8) << ((byte)(uVar7 & 0x3ffffff) & 0x1f);
              goto LAB_180065115;
            }
          }
          else if (uVar5 == 0x48000000) {
            uVar5 = uVar10 & uVar8;
            goto LAB_180065113;
          }
        }
      }
      else if (uVar5 == 0x58000000) {
        uVar5 = uVar10 & uVar17;
        goto LAB_180065113;
      }
      uVar14 = uVar14 + 1;
      uVar10 = uVar10 * 2;
    } while (uVar14 != param_5);
  }
  pcVar15 = (char *)0x0;
  do {
    pcVar4 = (char *)param_1[5];
    uVar17 = 0x80;
    if (param_2 != pcVar4) {
      uVar17 = (uint)*param_2;
    }
    iVar9 = 0;
    if (uVar16 == 0x80) {
      uVar10 = ((uVar2 & 1 ^ 1) + 2) * 0x80000;
LAB_180065189:
      iVar9 = *(int *)(*param_1 + 0x3c);
    }
    else {
      uVar10 = 0;
      if ((uVar16 == 10) && (uVar10 = 0, uVar13 != 0)) {
        uVar10 = 0x80000;
        goto LAB_180065189;
      }
    }
    if (uVar17 == 0x80) {
      uVar14 = 0x600000;
      if ((uVar2 & 2) != 0) {
        uVar14 = 0x400000;
      }
LAB_1800651d8:
      uVar10 = uVar10 | uVar14;
      iVar9 = iVar9 + *(int *)(*param_1 + 0x40);
    }
    else if ((uVar17 == 10) && ((param_2 + 1 == pcVar4 || (uVar13 != 0)))) {
      uVar14 = 0;
      if (param_2 + 1 == pcVar4) {
        uVar14 = 0x800000;
      }
      uVar14 = uVar14 | -(uint)(uVar13 != 0) & 0x200000;
      goto LAB_1800651d8;
    }
    if (0 < iVar9) {
      lVar3 = *param_1;
      do {
        uVar8 = FUN_180065370(lVar3,param_4,param_5,uVar8,uVar10,uVar8);
        iVar9 = iVar9 + -1;
      } while (0 < iVar9);
    }
    if ((uVar10 >> 0x13 & 1) == 0) {
      if (uVar16 != 0x80) {
        iVar9 = isalnum(uVar16 & 0xff);
        if ((iVar9 == 0) && (uVar16 != 0x5f)) goto LAB_180065256;
        goto LAB_180065280;
      }
LAB_1800652bd:
      if (uVar10 == 0x10001) goto LAB_1800652c5;
    }
    else {
LAB_180065256:
      if ((uVar17 != 0x80) && ((iVar9 = isalnum(uVar17 & 0xff), iVar9 != 0 || (uVar17 == 0x5f)))) {
        uVar10 = 0x10001;
      }
      if (uVar16 == 0x80) goto LAB_1800652bd;
LAB_180065280:
      iVar9 = isalnum(uVar16 & 0xff);
      if (((iVar9 == 0) && (uVar16 != 0x5f)) ||
         (((uVar10 >> 0x15 & 1) == 0 &&
          (((uVar17 == 0x80 || (iVar9 = isalnum(uVar17 & 0xff), iVar9 != 0)) || (uVar17 == 0x5f)))))
         ) goto LAB_1800652bd;
      uVar10 = 0x10002;
LAB_1800652c5:
      uVar8 = FUN_180065370(*param_1,param_4,param_5,uVar8,uVar10,uVar8);
    }
    if ((uVar8 >> (param_5 & 0x1f) & 1) != 0) {
      pcVar15 = param_2;
    }
    if ((uVar8 == uVar1) || (param_2 == param_3)) {
      return pcVar15;
    }
    uVar8 = FUN_180065370(*param_1,param_4,param_5,uVar8,uVar17,uVar1);
    param_2 = param_2 + 1;
    uVar16 = uVar17;
  } while( true );
}


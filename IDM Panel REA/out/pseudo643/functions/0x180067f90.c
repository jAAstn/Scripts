// rea decompile_all
// name: FUN_180067f90
// address: 0x180067f90
// body: available
// range: 0x180067f90-0x180068437 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


char * FUN_180067f90(longlong *param_1,char *param_2,char *param_3,uint param_4,uint param_5)

{
  uint uVar1;
  longlong lVar2;
  char *pcVar3;
  uint uVar4;
  uint uVar5;
  char *pcVar6;
  byte bVar7;
  uint uVar8;
  int iVar9;
  uint uVar10;
  int iVar11;
  uint uVar12;
  uint uVar13;
  uint uVar14;
  uint uVar15;
  uint uVar16;
  
  uVar16 = 0x80;
  if (param_2 != (char *)param_1[4]) {
    uVar16 = (uint)param_2[-1];
  }
  uVar8 = *(uint *)(*param_1 + 0x28) & 8;
  uVar1 = *(uint *)(param_1 + 1);
  uVar5 = 1 << (param_4 & 0x1f);
  uVar13 = 1 << ((byte)param_4 & 0x1f);
  uVar10 = uVar5;
  if (param_4 != param_5) {
    lVar2 = *(longlong *)(*param_1 + 8);
    uVar15 = param_4;
    do {
      uVar12 = *(uint *)(lVar2 + (longlong)(int)uVar15 * 4);
      uVar4 = uVar12 & 0x7c000000;
      if (uVar4 < 0x38000001) {
        if (uVar4 == 0x38000000) {
LAB_180068052:
          uVar4 = uVar13 & uVar10;
LAB_1800681a5:
          uVar4 = uVar4 * 2;
LAB_1800681a7:
          uVar10 = uVar10 | uVar4;
        }
        else if (uVar4 < 0x20000001) {
          if ((uVar4 + 0xe4000000 & 0xfbffffff) == 0) goto LAB_180068052;
        }
        else {
          if (uVar4 == 0x24000000) goto LAB_180068052;
          if (uVar4 == 0x28000000) {
            uVar4 = (uVar13 & uVar10) * 2 | uVar10;
            bVar7 = (byte)(uVar12 & 0x3ffffff);
            uVar14 = uVar13 >> (bVar7 & 0x1f);
            uVar10 = (uVar4 & uVar13) >> (bVar7 & 0x1f) | uVar4;
            if (((uVar4 & uVar14) == 0) && ((uVar10 & uVar14) != 0)) {
              uVar15 = uVar15 + (-1 - (uVar12 & 0x3ffffff));
              uVar13 = 1 << ((byte)uVar15 & 0x1f);
            }
          }
          else {
            if (uVar4 == 0x2c000000) goto LAB_180068084;
            if ((uVar4 == 0x30000000) || (uVar4 == 0x34000000)) goto LAB_180068052;
          }
        }
      }
      else if (uVar4 < 0x50000001) {
        if (uVar4 != 0x50000000) {
          if (uVar4 == 0x3c000000) {
LAB_180068084:
            uVar4 = (uVar13 & uVar10) * 2 | uVar10;
            uVar10 = (uVar4 & uVar13) << ((byte)uVar12 & 0x1f);
            goto LAB_1800681a7;
          }
          if (uVar4 == 0x40000000) {
            if ((uVar13 & uVar10) != 0) {
              uVar12 = *(uint *)(lVar2 + 4 + (longlong)(int)uVar15 * 4);
              bVar7 = 1;
              if ((uVar12 & 0x7c000000) != 0x48000000) {
                iVar11 = uVar15 + 1;
                iVar9 = 1;
                do {
                  iVar11 = iVar11 + (uVar12 & 0x3ffffff);
                  iVar9 = iVar9 + (uVar12 & 0x3ffffff);
                  bVar7 = (byte)iVar9;
                  uVar12 = *(uint *)(lVar2 + (longlong)iVar11 * 4);
                } while ((uVar12 & 0x7c000000) != 0x48000000);
              }
              uVar10 = uVar10 | (uVar13 & uVar10) << (bVar7 & 0x1f);
            }
          }
          else if (uVar4 == 0x44000000) {
            uVar10 = uVar10 | (uVar13 & uVar10) * 2;
            if ((*(uint *)(lVar2 + (longlong)(int)((uVar12 & 0x3ffffff) + uVar15) * 4) & 0x7c000000)
                != 0x48000000) {
              uVar4 = (uVar13 & uVar10) << ((byte)(uVar12 & 0x3ffffff) & 0x1f);
              goto LAB_1800681a7;
            }
          }
          else if (uVar4 == 0x48000000) {
            uVar4 = uVar13 & uVar10;
            goto LAB_1800681a5;
          }
        }
      }
      else if (uVar4 == 0x58000000) {
        uVar4 = uVar5 & uVar13;
        goto LAB_1800681a5;
      }
      uVar15 = uVar15 + 1;
      uVar13 = uVar13 * 2;
    } while (uVar15 != param_5);
  }
  pcVar6 = (char *)0x0;
  uVar5 = uVar10;
  do {
    uVar13 = 0;
    pcVar3 = (char *)param_1[5];
    uVar15 = 0x80;
    if (param_2 != pcVar3) {
      uVar15 = (uint)*param_2;
    }
    uVar12 = 0;
    iVar11 = 0;
    if (uVar5 == uVar10) {
      pcVar6 = param_2;
    }
    if (uVar16 == 0x80) {
      uVar12 = ((uVar1 & 1 ^ 1) + 2) * 0x80000;
LAB_180068235:
      iVar11 = *(int *)(*param_1 + 0x3c);
    }
    else if ((uVar16 == 10) && (uVar8 != 0)) {
      uVar12 = 0x80000;
      goto LAB_180068235;
    }
    if (uVar15 == 0x80) {
      uVar13 = 0x600000;
      if ((uVar1 & 2) != 0) {
        uVar13 = 0x400000;
      }
LAB_180068288:
      uVar12 = uVar12 | uVar13;
      iVar11 = iVar11 + *(int *)(*param_1 + 0x40);
    }
    else if ((uVar15 == 10) && ((param_2 + 1 == pcVar3 || (uVar8 != 0)))) {
      if (param_2 + 1 == pcVar3) {
        uVar13 = 0x800000;
      }
      uVar13 = uVar13 | -(uint)(uVar8 != 0) & 0x200000;
      goto LAB_180068288;
    }
    if (0 < iVar11) {
      lVar2 = *param_1;
      do {
        uVar5 = FUN_180068cb0(lVar2,param_4,param_5,uVar5,uVar12,uVar5);
        iVar11 = iVar11 + -1;
      } while (0 < iVar11);
    }
    if ((uVar12 >> 0x13 & 1) == 0) {
      if (uVar16 != 0x80) {
        iVar11 = isalnum(uVar16 & 0xff);
        if ((iVar11 == 0) && (uVar16 != 0x5f)) goto LAB_180068308;
        goto LAB_180068333;
      }
LAB_180068371:
      if (uVar12 == 0x10001) goto LAB_180068379;
    }
    else {
LAB_180068308:
      if ((uVar15 != 0x80) && ((iVar11 = isalnum(uVar15 & 0xff), iVar11 != 0 || (uVar15 == 0x5f))))
      {
        uVar12 = 0x10001;
      }
      if (uVar16 == 0x80) goto LAB_180068371;
LAB_180068333:
      iVar11 = isalnum(uVar16 & 0xff);
      if (((iVar11 == 0) && (uVar16 != 0x5f)) ||
         (((uVar12 >> 0x15 & 1) == 0 &&
          (((uVar15 == 0x80 || (iVar11 = isalnum(uVar15 & 0xff), iVar11 != 0)) || (uVar15 == 0x5f)))
          ))) goto LAB_180068371;
      uVar12 = 0x10002;
LAB_180068379:
      uVar5 = FUN_180068cb0(*param_1,param_4,param_5,uVar5,uVar12,uVar5);
    }
    uVar16 = 1 << ((byte)param_5 & 0x1f) & uVar5;
    if ((uVar16 != 0) || (param_2 == param_3)) {
      param_1[6] = (longlong)pcVar6;
      pcVar6 = (char *)0x0;
      if (uVar16 != 0) {
        pcVar6 = param_2 + 1;
      }
      return pcVar6;
    }
    uVar5 = FUN_180068cb0(*param_1,param_4,param_5,uVar5,uVar15,uVar10);
    param_2 = param_2 + 1;
    uVar16 = uVar15;
  } while( true );
}


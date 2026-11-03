// rea decompile_all
// name: FUN_1800664c0
// address: 0x1800664c0
// body: available
// range: 0x1800664c0-0x1800668d3 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


char * FUN_1800664c0(longlong *param_1,char *param_2,char *param_3,int param_4,int param_5)

{
  char *pcVar1;
  char *pcVar2;
  char *pcVar3;
  char *pcVar4;
  uint uVar5;
  uint uVar6;
  int iVar7;
  int iVar8;
  int iVar9;
  
  do {
    while( true ) {
      iVar8 = param_4;
      pcVar2 = param_2;
      if (param_5 <= iVar8) {
        return pcVar2;
      }
      uVar6 = *(uint *)(*(longlong *)(*param_1 + 8) + (longlong)iVar8 * 4);
      uVar5 = uVar6 & 0x7c000000;
      param_2 = pcVar2;
      if ((uVar5 + 0xdc000000 & 0xf7ffffff) == 0) break;
      iVar7 = iVar8;
      if (uVar5 != 0x3c000000) goto LAB_18006656f;
      do {
        iVar7 = iVar7 + (uVar6 & 0x3ffffff);
        uVar6 = *(uint *)(*(longlong *)(*param_1 + 8) + (longlong)iVar7 * 4);
      } while ((uVar6 & 0x7c000000) != 0x48000000);
      param_4 = iVar7 + 1;
LAB_18006675c:
      if (uVar5 == 0x3c000000) {
        param_2 = FUN_180067260(param_1,pcVar2,param_3,iVar8,param_4);
        pcVar4 = FUN_180067260(param_1,param_2,param_3,param_4,param_5);
        while (pcVar4 != param_3) {
          param_2 = FUN_180067260(param_1,pcVar2,param_2 + -1,iVar8,param_4);
          pcVar4 = FUN_180067260(param_1,param_2,param_3,param_4,param_5);
        }
        iVar7 = iVar8 + 1;
        iVar8 = iVar8 + ((*(uint *)(*(longlong *)(*param_1 + 8) + (longlong)iVar8 * 4) & 0x3ffffff)
                        - 1);
        pcVar4 = FUN_180067260(param_1,pcVar2,param_2,iVar7,iVar8);
        while (pcVar4 != param_2) {
          iVar7 = iVar8 + 2;
          iVar9 = (*(uint *)(*(longlong *)(*param_1 + 8) + (longlong)(iVar8 + 1) * 4) & 0x3ffffff) +
                  iVar8 + 1;
          iVar8 = iVar9 + -1;
          if ((*(uint *)(*(longlong *)(*param_1 + 8) + (longlong)iVar9 * 4) & 0x7c000000) !=
              0x44000000) {
            iVar8 = iVar9;
          }
          pcVar4 = FUN_180067260(param_1,pcVar2,param_2,iVar7,iVar8);
        }
        FUN_1800664c0(param_1,pcVar2,param_2,iVar7,iVar8);
      }
    }
    iVar7 = (uVar6 & 0x3ffffff) + iVar8;
LAB_18006656f:
    param_4 = iVar7 + 1;
    if (uVar5 < 0x2c000001) {
      if (uVar5 == 0x2c000000) {
        param_2 = FUN_180067260(param_1,pcVar2,param_3,iVar8,param_4);
        pcVar4 = FUN_180067260(param_1,param_2,param_3,param_4,param_5);
        while (pcVar4 != param_3) {
          param_2 = FUN_180067260(param_1,pcVar2,param_2 + -1,iVar8,param_4);
          pcVar4 = FUN_180067260(param_1,param_2,param_3,param_4,param_5);
        }
        pcVar4 = FUN_180067260(param_1,pcVar2,param_2,iVar8 + 1,iVar7);
        if (pcVar4 != (char *)0x0) {
          FUN_1800664c0(param_1,pcVar2,param_2,iVar8 + 1,iVar7);
        }
      }
      else if ((uVar5 == 0x8000000) || ((uVar5 + 0xec000000 & 0xfbffffff) == 0)) {
        param_2 = pcVar2 + 1;
      }
      else if (uVar5 == 0x24000000) {
        param_2 = FUN_180067260(param_1,pcVar2,param_3,iVar8,param_4);
        pcVar4 = FUN_180067260(param_1,param_2,param_3,param_4,param_5);
        while (pcVar4 != param_3) {
          param_2 = FUN_180067260(param_1,pcVar2,param_2 + -1,iVar8,param_4);
          pcVar4 = FUN_180067260(param_1,param_2,param_3,param_4,param_5);
        }
        iVar8 = iVar8 + 1;
        pcVar3 = FUN_180067260(param_1,pcVar2,param_2,iVar8,iVar7);
        pcVar4 = pcVar2;
        while ((pcVar1 = pcVar2, pcVar2 = pcVar3, pcVar2 != (char *)0x0 && (pcVar2 != pcVar1))) {
          pcVar3 = FUN_180067260(param_1,pcVar2,param_2,iVar8,iVar7);
          pcVar4 = pcVar1;
        }
        pcVar3 = pcVar1;
        if (pcVar2 != (char *)0x0) {
          pcVar3 = pcVar2;
          pcVar4 = pcVar1;
        }
        FUN_1800664c0(param_1,pcVar4,pcVar3,iVar8,iVar7);
      }
    }
    else if (uVar5 == 0x34000000) {
      *(int *)(param_1[2] + (ulonglong)(uVar6 & 0x3ffffff) * 8) = (int)pcVar2 - (int)param_1[3];
    }
    else {
      if (uVar5 != 0x38000000) goto LAB_18006675c;
      *(int *)(param_1[2] + 4 + (ulonglong)(uVar6 & 0x3ffffff) * 8) = (int)pcVar2 - (int)param_1[3];
    }
  } while( true );
}


// rea decompile_all
// name: FUN_18000c870
// address: 0x18000c870
// body: available
// range: 0x18000c870-0x18000cb49 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


/* WARNING: Function: __chkstk replaced with injection: alloca_probe */

ulonglong FUN_18000c870(longlong *param_1,char *param_2)

{
  char cVar1;
  longlong lVar2;
  longlong lVar3;
  uint uVar4;
  uint uVar5;
  int iVar6;
  uint uVar7;
  size_t sVar8;
  ulonglong uVar9;
  uint uVar10;
  char *pcVar11;
  uint uVar12;
  char *pcVar13;
  byte *pbVar14;
  undefined8 auStack_70 [5];
  
  auStack_70[0] = 0x18000c899;
  sVar8 = strlen(param_2);
  uVar4 = (uint)sVar8;
  if (uVar4 != 0) {
    pcVar11 = (char *)*param_1;
    for (pcVar13 = pcVar11; pcVar13 < pcVar11 + *(uint *)(param_1 + 1); pcVar13 = pcVar13 + 1) {
      iVar6 = 0;
      if ((*pcVar13 != '?') && (iVar6 = 1, *pcVar13 != '#')) {
        iVar6 = -1;
      }
      if (-1 < iVar6) {
        uVar10 = (int)pcVar13 - (int)*param_1;
        goto LAB_18000c8e9;
      }
    }
    uVar10 = 0xffffffff;
LAB_18000c8e9:
    if ((int)uVar10 < 0) {
      auStack_70[0] = 0x18000c91f;
      uVar5 = FUN_180006aa0(param_1,0x2f,0,0xffffffff,'\0');
      uVar5 = ~uVar5 >> 0x1f;
    }
    else {
      uVar5 = (uint)(pcVar11[uVar10] != '?');
    }
    if (uVar5 == 0) {
      uVar5 = uVar4 + 2;
      uVar9 = (ulonglong)uVar5 + 0xf;
      if (uVar9 <= uVar5) {
        uVar9 = 0xffffffffffffff0;
      }
      auStack_70[0] = 0x18000c954;
      lVar3 = -(uVar9 & 0xfffffffffffffff0);
      do {
        uVar9 = (ulonglong)(uVar10 + 1);
        if ((int)uVar10 < 0) {
          uVar9 = 0;
        }
        uVar7 = (uint)uVar9;
        pcVar13 = (char *)((longlong)(int)uVar7 + *param_1);
        for (pcVar11 = pcVar13; pcVar11 < (char *)(*param_1 + (ulonglong)*(uint *)(param_1 + 1));
            pcVar11 = pcVar11 + 1) {
          cVar1 = *pcVar11;
          if (cVar1 == '=') {
            iVar6 = 0;
          }
          else if (cVar1 == '&') {
            iVar6 = 1;
          }
          else if (cVar1 == ';') {
            iVar6 = 2;
          }
          else {
            iVar6 = 3;
            if (cVar1 != '#') {
              iVar6 = -1;
            }
          }
          if (-1 < iVar6) {
            uVar10 = (int)pcVar11 - (int)*param_1;
            goto LAB_18000c9d5;
          }
        }
        uVar10 = 0xffffffff;
LAB_18000c9d5:
        uVar12 = uVar10 - uVar7;
        if ((int)uVar10 < 0) {
          uVar12 = uVar10;
        }
        if (uVar12 == uVar4) {
          if (((param_2 != (char *)0x0) && (uVar9 >> 0x1f == 0)) &&
             (uVar7 + uVar4 <= *(uint *)(param_1 + 1))) {
            *(undefined8 *)((longlong)auStack_70 + lVar3) = 0x18000ca25;
            iVar6 = strncmp(pcVar13,param_2,sVar8 & 0xffffffff);
            if (iVar6 == 0) {
              return uVar9;
            }
            goto LAB_18000ca30;
          }
        }
        else {
LAB_18000ca30:
          if (uVar4 < uVar12) {
            (&stack0xffffffffffffffb8)[lVar3] = 0;
            *(undefined8 *)((longlong)auStack_70 + lVar3) = 0x18000ca4a;
            iVar6 = FUN_180006aa0(param_1,0x25,uVar7,uVar12,(&stack0xffffffffffffffb8)[lVar3]);
            if (-1 < iVar6) {
              if (*(uint *)(param_1 + 1) < uVar7) {
                pbVar14 = (byte *)&DAT_1800847c4;
              }
              else {
                pbVar14 = (byte *)(uVar9 + *param_1);
              }
              *(undefined8 *)((longlong)auStack_70 + lVar3) = 0x18000ca84;
              uVar7 = FUN_18000e7a0(&stack0xffffffffffffffc8 + lVar3,(ulonglong)uVar5,pbVar14,
                                    (ulonglong)uVar12);
              if (uVar7 == uVar4) {
                *(undefined8 *)((longlong)auStack_70 + lVar3) = 0x18000ca99;
                iVar6 = strncmp(&stack0xffffffffffffffc8 + lVar3,param_2,sVar8 & 0xffffffff);
                if (iVar6 == 0) {
                  return uVar9;
                }
              }
            }
          }
        }
        if ((-1 < (int)uVar10) && (lVar2 = *param_1, *(char *)((ulonglong)uVar10 + lVar2) == '=')) {
          for (pcVar11 = (char *)((int)uVar10 + lVar2);
              pcVar11 < (char *)((ulonglong)*(uint *)(param_1 + 1) + lVar2); pcVar11 = pcVar11 + 1)
          {
            cVar1 = *pcVar11;
            if (cVar1 == '&') {
              iVar6 = 0;
            }
            else if (cVar1 == ';') {
              iVar6 = 1;
            }
            else {
              iVar6 = 2;
              if (cVar1 != '#') {
                iVar6 = -1;
              }
            }
            if (-1 < iVar6) {
              uVar10 = (int)pcVar11 - (int)*param_1;
              goto LAB_18000cb08;
            }
          }
          uVar10 = 0xffffffff;
        }
LAB_18000cb08:
      } while ((-1 < (int)uVar10) && (*(char *)((ulonglong)uVar10 + *param_1) != '#'));
    }
  }
  return 0xffffffff;
}


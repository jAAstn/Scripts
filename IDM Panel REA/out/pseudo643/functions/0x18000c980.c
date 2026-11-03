// rea decompile_all
// name: FUN_18000c980
// address: 0x18000c980
// body: available
// range: 0x18000c980-0x18000cc59 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


/* WARNING: Function: __chkstk replaced with injection: alloca_probe */

uint FUN_18000c980(longlong *param_1,char *param_2)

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
  uint uVar11;
  char *pcVar12;
  char *pcVar13;
  ulonglong uVar14;
  byte *pbVar15;
  undefined8 auStack_70 [5];
  
  auStack_70[0] = 0x18000c9a9;
  sVar8 = strlen(param_2);
  uVar4 = (uint)sVar8;
  if (uVar4 != 0) {
    pcVar12 = (char *)*param_1;
    for (pcVar13 = pcVar12; pcVar13 < pcVar12 + *(uint *)(param_1 + 1); pcVar13 = pcVar13 + 1) {
      if (*pcVar13 == '?') {
        iVar6 = 0;
      }
      else {
        iVar6 = 1;
        if (*pcVar13 != '#') {
          iVar6 = -1;
        }
      }
      if (-1 < iVar6) {
        uVar5 = (int)pcVar13 - (int)*param_1;
        uVar14 = (ulonglong)uVar5;
        if ((int)uVar5 < 0) goto LAB_18000c9fd;
        uVar5 = (uint)(pcVar12[uVar14] != '?');
        goto LAB_18000ca1c;
      }
    }
    uVar14 = 0xffffffff;
LAB_18000c9fd:
    auStack_70[0] = 0x18000ca15;
    uVar5 = FUN_180006cd0(param_1,0x2f,0,0xffffffff,'\0');
    uVar5 = ~uVar5 >> 0x1f;
LAB_18000ca1c:
    if (uVar5 == 0) {
      uVar5 = uVar4 + 2;
      uVar9 = (ulonglong)uVar5 + 0xf;
      if (uVar9 <= uVar5) {
        uVar9 = 0xffffffffffffff0;
      }
      auStack_70[0] = 0x18000ca4a;
      lVar3 = -(uVar9 & 0xfffffffffffffff0);
      do {
        uVar10 = (int)uVar14 + 1;
        if (uVar14 >> 0x1f != 0) {
          uVar10 = 0;
        }
        pcVar13 = (char *)((longlong)(int)uVar10 + *param_1);
        for (pcVar12 = pcVar13; pcVar12 < (char *)(*param_1 + (ulonglong)*(uint *)(param_1 + 1));
            pcVar12 = pcVar12 + 1) {
          cVar1 = *pcVar12;
          uVar11 = 0;
          if (cVar1 != '=') {
            if (cVar1 == '&') {
              uVar11 = 1;
            }
            else if (cVar1 == ';') {
              uVar11 = 2;
            }
            else {
              uVar11 = 3;
              if (cVar1 != '#') {
                uVar11 = 0xffffffff;
              }
            }
          }
          if (-1 < (int)uVar11) {
            uVar11 = (int)pcVar12 - (int)*param_1;
            goto LAB_18000caef;
          }
        }
        uVar11 = 0xffffffff;
LAB_18000caef:
        uVar14 = (ulonglong)uVar11;
        uVar7 = uVar11 - uVar10;
        if ((int)uVar11 < 0) {
          uVar7 = uVar11;
        }
        if (uVar7 == uVar4) {
          if (((param_2 != (char *)0x0) && (-1 < (int)uVar10)) &&
             (uVar10 + uVar4 <= *(uint *)(param_1 + 1))) {
            *(undefined8 *)((longlong)auStack_70 + lVar3) = 0x18000cb3f;
            iVar6 = strncmp(pcVar13,param_2,sVar8 & 0xffffffff);
            if (iVar6 == 0) {
              return uVar10;
            }
            goto LAB_18000cb4a;
          }
        }
        else {
LAB_18000cb4a:
          if (uVar4 < uVar7) {
            (&stack0xffffffffffffffb8)[lVar3] = 0;
            *(undefined8 *)((longlong)auStack_70 + lVar3) = 0x18000cb64;
            iVar6 = FUN_180006cd0(param_1,0x25,uVar10,uVar7,(&stack0xffffffffffffffb8)[lVar3]);
            if (-1 < iVar6) {
              if (*(uint *)(param_1 + 1) < uVar10) {
                pbVar15 = (byte *)&DAT_180089844;
              }
              else {
                pbVar15 = (byte *)((ulonglong)uVar10 + *param_1);
              }
              *(undefined8 *)((longlong)auStack_70 + lVar3) = 0x18000cb9e;
              uVar7 = FUN_18000e8c0(&stack0xffffffffffffffc8 + lVar3,(ulonglong)uVar5,pbVar15,
                                    (ulonglong)uVar7);
              if (uVar7 == uVar4) {
                *(undefined8 *)((longlong)auStack_70 + lVar3) = 0x18000cbb3;
                iVar6 = strncmp(&stack0xffffffffffffffc8 + lVar3,param_2,sVar8 & 0xffffffff);
                if (iVar6 == 0) {
                  return uVar10;
                }
              }
            }
          }
        }
        if ((-1 < (int)uVar11) && (lVar2 = *param_1, *(char *)((ulonglong)uVar11 + lVar2) == '=')) {
          for (pcVar12 = (char *)((int)uVar11 + lVar2);
              pcVar12 < (char *)((ulonglong)*(uint *)(param_1 + 1) + lVar2); pcVar12 = pcVar12 + 1)
          {
            cVar1 = *pcVar12;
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
              uVar10 = (int)pcVar12 - (int)*param_1;
              goto LAB_18000cc1b;
            }
          }
          uVar10 = 0xffffffff;
LAB_18000cc1b:
          uVar14 = (ulonglong)uVar10;
        }
      } while ((-1 < (int)uVar14) && (*(char *)(uVar14 + *param_1) != '#'));
    }
  }
  return 0xffffffff;
}


// rea decompile_all
// name: FUN_18000a800
// address: 0x18000a800
// body: available
// range: 0x18000a800-0x18000a9b5 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


int * FUN_18000a800(int *param_1,byte *param_2,longlong param_3,byte param_4,char param_5)

{
  byte *pbVar1;
  uint uVar2;
  byte *pbVar3;
  byte bVar4;
  short sVar5;
  int iVar6;
  int iVar7;
  byte *pbVar8;
  byte *pbVar9;
  
  pbVar1 = param_2 + param_3;
  for (pbVar8 = param_2; pbVar8 < pbVar1; pbVar8 = pbVar8 + 1) {
    if ((*(uint *)(&DAT_18006a4d0 + (ulonglong)*pbVar8 * 4) & 1) == 0) {
      iVar7 = (int)param_2;
      if (-1 < (int)pbVar8 - iVar7) {
        if ((*(uint *)(&DAT_18006a4d0 + (ulonglong)*pbVar8 * 4) >> 0xb & 1) == 0)
        goto LAB_18000a88e;
        pbVar9 = pbVar8 + 1;
        pbVar8 = pbVar9;
        goto joined_r0x00018000a873;
      }
      break;
    }
  }
  goto LAB_18000a846;
joined_r0x00018000a873:
  if (pbVar1 <= pbVar8) goto LAB_18000a846;
  if (((&DAT_18006a4d0)[(ulonglong)*pbVar8 * 4] & 1) == 0) {
    if (-1 < (int)pbVar8 - (int)pbVar9) goto LAB_18000a88e;
    goto LAB_18000a846;
  }
  pbVar8 = pbVar8 + 1;
  goto joined_r0x00018000a873;
LAB_18000a88e:
  if (param_5 != '\0') {
    bVar4 = *pbVar8;
    pbVar8 = pbVar8 + 1;
    if (bVar4 == 0x3a) {
      iVar6 = (int)pbVar8;
      for (; pbVar8 < pbVar1; pbVar8 = pbVar8 + 1) {
        bVar4 = *pbVar8;
        if (((&DAT_18006a4d0)[(ulonglong)bVar4 * 4] & 1) == 0) goto LAB_18000a8f7;
      }
    }
    goto LAB_18000a846;
  }
  bVar4 = *pbVar8;
  if (bVar4 == 0x2c) {
    pbVar8 = pbVar8 + 1;
    iVar6 = (int)pbVar8;
    for (; pbVar8 < pbVar1; pbVar8 = pbVar8 + 1) {
      bVar4 = *pbVar8;
      if (((&DAT_18006a4d0)[(ulonglong)bVar4 * 4] & 1) == 0) goto LAB_18000a8f7;
    }
    goto LAB_18000a846;
  }
  goto LAB_18000a900;
LAB_18000a8f7:
  if ((int)pbVar8 - iVar6 < 0) goto LAB_18000a846;
LAB_18000a900:
  if (bVar4 == (byte)((param_4 ^ 1) * ' ' + 0x5b)) {
    sVar5 = 1;
    pbVar9 = pbVar8 + 1;
    do {
      iVar6 = (int)(pbVar8 + 1);
      if (pbVar1 <= pbVar9) {
        param_1[1] = 0;
        *param_1 = iVar6 - iVar7;
        return param_1;
      }
      bVar4 = *pbVar9;
      uVar2 = *(uint *)(&DAT_18006a4d0 + (ulonglong)bVar4 * 4);
      if ((uVar2 >> 9 & 1) == 0) {
        if ((uVar2 >> 10 & 1) == 0) {
          if ((uVar2 >> 0xb & 1) != 0) {
            sVar5 = sVar5 + -1;
          }
        }
        else {
          sVar5 = sVar5 + 1;
        }
      }
      else {
        pbVar3 = pbVar9 + 1;
        while ((pbVar9 = pbVar3, pbVar9 < pbVar1 && (*pbVar9 != bVar4))) {
          pbVar3 = pbVar9 + 1;
          if (*pbVar9 == 0x5c) {
            pbVar3 = pbVar9 + 2;
          }
        }
      }
      pbVar9 = pbVar9 + 1;
    } while (sVar5 != 0);
    param_1[1] = ((int)pbVar9 - iVar6) + -1;
    *param_1 = iVar6 - iVar7;
    return param_1;
  }
LAB_18000a846:
  param_1[0] = 0;
  param_1[1] = 0;
  return param_1;
}


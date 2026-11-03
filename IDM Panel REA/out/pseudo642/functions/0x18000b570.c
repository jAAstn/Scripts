// rea decompile_all
// name: FUN_18000b570
// address: 0x18000b570
// body: available
// range: 0x18000b570-0x18000b77c inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


int * FUN_18000b570(int *param_1,char *param_2,char *param_3,uint param_4)

{
  byte bVar1;
  size_t sVar2;
  byte *pbVar3;
  byte *pbVar4;
  byte *pbVar5;
  int iVar6;
  int iVar7;
  byte *pbVar8;
  int iVar9;
  byte *local_res18;
  
  pbVar8 = (byte *)(param_3 + param_4);
  sVar2 = strlen(param_2);
  if (((4 < param_4) && (*param_3 == '<')) &&
     (pbVar3 = (byte *)(param_3 + (ulonglong)(param_3[1] == '!') + 1),
     ((&DAT_18006a4d0)[(ulonglong)*pbVar3 * 4] & 6) != 0)) {
    for (pbVar4 = pbVar3 + 1; pbVar4 < pbVar8; pbVar4 = pbVar4 + 1) {
      if ((*(uint *)(&DAT_18006a4d0 + (ulonglong)*pbVar4 * 4) & 0x30001) != 0) {
        if (-1 < (int)pbVar4 - (int)(pbVar3 + 1)) goto LAB_18000b620;
        break;
      }
    }
  }
LAB_18000b5f5:
  param_1[0] = 0;
  param_1[1] = 0;
  return param_1;
LAB_18000b620:
  pbVar3 = pbVar4;
  if (pbVar4 < pbVar8) {
    while (((&DAT_18006a4d0)[(ulonglong)*pbVar3 * 4] & 1) != 0) {
      pbVar3 = pbVar3 + 1;
      if (pbVar8 <= pbVar3) goto LAB_18000b5f5;
    }
    iVar6 = (int)pbVar3;
    if ((-1 < iVar6 - (int)pbVar4) && (pbVar4 = pbVar3, pbVar3 < pbVar8)) {
      while ((*(uint *)(&DAT_18006a4d0 + (ulonglong)*pbVar4 * 4) & 0x30001) == 0) {
        pbVar4 = pbVar4 + 1;
        if (pbVar8 <= pbVar4) goto LAB_18000b5f5;
      }
      iVar7 = (int)pbVar4;
      iVar9 = iVar7 - iVar6;
      if (0 < iVar9) {
        for (; pbVar4 < pbVar8; pbVar4 = pbVar4 + 1) {
          if (((&DAT_18006a4d0)[(ulonglong)*pbVar4 * 4] & 1) == 0) {
            if ((-1 < (int)pbVar4 - iVar7) && (*pbVar4 == 0x3d)) {
              pbVar5 = pbVar4 + 1;
              goto joined_r0x00018000b6e0;
            }
            break;
          }
        }
        goto LAB_18000b692;
      }
    }
  }
  goto LAB_18000b5f5;
joined_r0x00018000b6e0:
  if (pbVar8 <= pbVar5) goto LAB_18000b5f5;
  bVar1 = *pbVar5;
  if (((&DAT_18006a4d0)[(ulonglong)bVar1 * 4] & 1) == 0) goto LAB_18000b6fd;
  pbVar5 = pbVar5 + 1;
  goto joined_r0x00018000b6e0;
LAB_18000b6fd:
  if ((int)pbVar5 - (int)(pbVar4 + 1) < 0) goto LAB_18000b5f5;
  pbVar4 = pbVar5;
  if (bVar1 == 0x3e) {
LAB_18000b692:
    iVar7 = 0;
    pbVar5 = local_res18;
  }
  else {
    if ((bVar1 == 0x22) || (bVar1 == 0x27)) {
      pbVar5 = pbVar5 + 1;
      pbVar4 = pbVar5;
      while( true ) {
        if (pbVar8 <= pbVar4) goto LAB_18000b5f5;
        if (*pbVar4 == bVar1) break;
        pbVar4 = pbVar4 + 1;
      }
      if (pbVar4 == (byte *)0x0) goto LAB_18000b5f5;
      iVar7 = (int)pbVar4 - (int)pbVar5;
    }
    else {
      for (; pbVar4 < pbVar8; pbVar4 = pbVar4 + 1) {
        if ((*(uint *)(&DAT_18006a4d0 + (ulonglong)*pbVar4 * 4) & 0x10001) != 0) {
          iVar7 = (int)pbVar4 - (int)pbVar5;
          goto LAB_18000b770;
        }
      }
      iVar7 = -1;
    }
LAB_18000b770:
    if (iVar7 < 0) goto LAB_18000b5f5;
  }
  local_res18 = pbVar5;
  if ((iVar9 == (int)sVar2) &&
     (iVar9 = _strnicmp((char *)pbVar3,param_2,sVar2 & 0xffffffff), iVar9 == 0)) {
    param_1[1] = iVar7;
    if (iVar7 != 0) {
      iVar6 = (int)pbVar5;
    }
    *param_1 = iVar6 - (int)param_3;
    return param_1;
  }
  goto LAB_18000b620;
}


// rea decompile_all
// name: FUN_180061b60
// address: 0x180061b60
// body: available
// range: 0x180061b60-0x180061d4c inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_180061b60(longlong *param_1,longlong *param_2,char param_3)

{
  undefined **ppuVar1;
  byte bVar2;
  char cVar3;
  byte *pbVar4;
  longlong lVar5;
  int iVar6;
  byte *pbVar7;
  size_t sVar8;
  void *pvVar9;
  undefined **ppuVar10;
  char *pcVar11;
  
  pbVar4 = (byte *)*param_1;
  if (param_3 == '\0') {
    pbVar7 = pbVar4;
    if (pbVar4 < (byte *)param_1[1]) {
      do {
        iVar6 = isalpha((uint)*pbVar7);
        if (iVar6 == 0) break;
        *param_1 = *param_1 + 1;
        pbVar7 = (byte *)*param_1;
      } while ((byte *)*param_1 < (byte *)param_1[1]);
    }
    lVar5 = *param_1;
    ppuVar10 = &PTR_s_alnum_180087370;
    pcVar11 = PTR_s_alnum_180087370;
    if (PTR_s_alnum_180087370 != (undefined *)0x0) {
      do {
        iVar6 = strncmp(pcVar11,(char *)pbVar4,lVar5 - (longlong)pbVar4);
        if ((iVar6 == 0) && ((*ppuVar10)[lVar5 - (longlong)pbVar4] == '\0')) goto LAB_180061bb1;
        ppuVar1 = ppuVar10 + 4;
        ppuVar10 = ppuVar10 + 4;
        pcVar11 = *ppuVar1;
      } while (*ppuVar1 != (char *)0x0);
      goto LAB_180061bbe;
    }
  }
  else {
    ppuVar10 = &PTR_s_alnum_180087370;
    if (PTR_s_alnum_180087370 != (undefined *)0x0) {
      do {
        if (*(char *)(ppuVar10 + 1) == param_3) goto LAB_180061bb1;
        ppuVar10 = ppuVar10 + 4;
      } while (*ppuVar10 != (undefined *)0x0);
      goto LAB_180061bbe;
    }
  }
LAB_180061bb1:
  if (*ppuVar10 != (undefined *)0x0) {
    pbVar4 = ppuVar10[2];
    bVar2 = *pbVar4;
    while (bVar2 != 0) {
      pbVar4 = pbVar4 + 1;
      *(byte *)((ulonglong)bVar2 + *param_2) =
           *(byte *)((ulonglong)bVar2 + *param_2) | *(byte *)(param_2 + 1);
      *(char *)((longlong)param_2 + 9) = *(char *)((longlong)param_2 + 9) + bVar2;
      bVar2 = *pbVar4;
    }
    pcVar11 = ppuVar10[3];
    cVar3 = *pcVar11;
    while (cVar3 != '\0') {
      lVar5 = param_2[2];
      sVar8 = strlen(pcVar11);
      sVar8 = lVar5 + 1 + sVar8;
      param_2[2] = sVar8;
      if ((void *)param_2[3] == (void *)0x0) {
        pvVar9 = malloc(sVar8);
      }
      else {
        pvVar9 = realloc((void *)param_2[3],sVar8);
      }
      param_2[3] = (longlong)pvVar9;
      if (pvVar9 == (void *)0x0) {
        if ((int)param_1[2] == 0) {
          *(undefined4 *)(param_1 + 2) = 0xc;
        }
        *param_1 = (longlong)&DAT_1800892a8;
        param_1[1] = (longlong)&DAT_1800892a8;
      }
      else {
        strcpy((char *)(lVar5 + -1 + (longlong)pvVar9),pcVar11);
        *(undefined1 *)(param_2[3] + -1 + param_2[2]) = 0;
      }
      sVar8 = strlen(pcVar11);
      pcVar11 = pcVar11 + sVar8 + 1;
      cVar3 = *pcVar11;
    }
    return 1;
  }
LAB_180061bbe:
  if ((int)param_1[2] == 0) {
    *(undefined4 *)(param_1 + 2) = 4;
  }
  *param_1 = (longlong)&DAT_1800892a8;
  param_1[1] = (longlong)&DAT_1800892a8;
  return 0;
}


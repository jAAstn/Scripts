// rea decompile_all
// name: FUN_18001d530
// address: 0x18001d530
// body: available
// range: 0x18001d530-0x18001d673 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_18001d530(char *param_1,longlong *param_2,int *param_3)

{
  char *pcVar1;
  char cVar2;
  undefined8 uVar3;
  byte *pbVar4;
  int iVar5;
  char *pcVar6;
  int iVar7;
  byte *pbVar8;
  ulonglong uVar9;
  
  for (; (*param_1 == ' ' || (pcVar6 = param_1, *param_1 == '\t')); param_1 = param_1 + 1) {
  }
  do {
    cVar2 = *pcVar6;
    pcVar6 = pcVar6 + 1;
  } while (*(int *)(&DAT_18006fc20 + (longlong)cVar2 * 4) < 0x40);
  iVar5 = (int)pcVar6 - (int)param_1;
  iVar7 = ((int)(iVar5 + 2 + (iVar5 + 2 >> 0x1f & 3U)) >> 2) * 3;
  uVar3 = FUN_18001d4d0(param_2,iVar7 + 4);
  if ((int)uVar3 != 0) {
    if (param_3 != (int *)0x0) {
      *param_3 = iVar7;
    }
    pbVar4 = (byte *)FUN_18001d4c0(param_2);
    if (0 < (int)(iVar5 - 1U)) {
      uVar9 = (ulonglong)((iVar5 - 2U >> 2) + 1);
      pbVar8 = pbVar4;
      do {
        *pbVar8 = (byte)(*(int *)(&DAT_18006fc20 + (longlong)param_1[1] * 4) >> 4) |
                  (&DAT_18006fc20)[(longlong)*param_1 * 4] << 2;
        pbVar8[1] = (byte)(*(int *)(&DAT_18006fc20 + (longlong)param_1[2] * 4) >> 2) |
                    (&DAT_18006fc20)[(longlong)param_1[1] * 4] << 4;
        pcVar6 = param_1 + 2;
        pcVar1 = param_1 + 3;
        param_1 = param_1 + 4;
        pbVar8[2] = (&DAT_18006fc20)[(longlong)*pcVar6 * 4] << 6 |
                    (&DAT_18006fc20)[(longlong)*pcVar1 * 4];
        uVar9 = uVar9 - 1;
        pbVar8 = pbVar8 + 3;
      } while (uVar9 != 0);
    }
    if ((iVar5 - 1U & 3) != 0) {
      if (*(int *)(&DAT_18006fc20 + (longlong)param_1[-2] * 4) < 0x40) {
        iVar7 = iVar7 + -1;
      }
      else {
        iVar7 = iVar7 + -2;
      }
    }
    pbVar4[iVar7] = 0;
    uVar3 = 1;
  }
  return uVar3;
}


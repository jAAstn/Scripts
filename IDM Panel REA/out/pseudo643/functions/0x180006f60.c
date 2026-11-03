// rea decompile_all
// name: FUN_180006f60
// address: 0x180006f60
// body: available
// range: 0x180006f60-0x1800070f0 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


int * FUN_180006f60(undefined8 *param_1,int *param_2,uint param_3,char param_4)

{
  char *pcVar1;
  char cVar2;
  char *pcVar3;
  uint uVar4;
  char *pcVar5;
  char *pcVar6;
  char *pcVar7;
  uint uVar8;
  uint uVar9;
  int iVar11;
  char *pcVar10;
  
  pcVar3 = (char *)*param_1;
  pcVar1 = pcVar3 + *(uint *)(param_1 + 1);
  pcVar5 = pcVar3;
  pcVar6 = pcVar3;
  if (*(uint *)(param_1 + 1) != 0) {
    uVar8 = 0;
    pcVar10 = (char *)0x0;
    uVar9 = uVar8;
    if (param_4 == '\0') {
      do {
        if (pcVar1 <= pcVar5) break;
        for (pcVar5 = pcVar6; pcVar5 < pcVar1; pcVar5 = pcVar5 + 1) {
          cVar2 = *pcVar5;
          uVar4 = uVar8;
          if (cVar2 != ' ') {
            if (cVar2 == '\t') {
              uVar4 = 1;
            }
            else if (cVar2 == '\r') {
              uVar4 = 2;
            }
            else if (cVar2 == '\n') {
              uVar4 = 3;
            }
            else {
              uVar4 = 4;
              if (cVar2 != '\f') {
                uVar4 = 0xffffffff;
              }
            }
          }
          if ((int)uVar4 < 0) break;
        }
        pcVar5 = pcVar6 + (uint)((int)pcVar5 - (int)pcVar6);
        for (pcVar6 = pcVar5; pcVar7 = pcVar10, pcVar6 < pcVar1; pcVar6 = pcVar6 + 1) {
          cVar2 = *pcVar6;
          uVar4 = uVar8;
          if (cVar2 != ' ') {
            if (cVar2 == '\t') {
              uVar4 = 1;
            }
            else if (cVar2 == '\r') {
              uVar4 = 2;
            }
            else if (cVar2 == '\n') {
              uVar4 = 3;
            }
            else {
              uVar4 = 4;
              if (cVar2 != '\f') {
                uVar4 = 0xffffffff;
              }
            }
          }
          pcVar7 = pcVar6;
          if (-1 < (int)uVar4) break;
        }
        iVar11 = (int)pcVar1;
        if (pcVar7 != (char *)0x0) {
          iVar11 = (int)pcVar7;
        }
        uVar9 = uVar9 + 1;
        pcVar6 = pcVar5 + (uint)(iVar11 - (int)pcVar5);
      } while (uVar9 <= param_3);
    }
    else {
      do {
        if (pcVar1 <= pcVar5) break;
        while ((pcVar5 = pcVar6, pcVar6 = pcVar5, pcVar5 < pcVar1 && (*pcVar5 == param_4))) {
          pcVar6 = pcVar5 + 1;
        }
        for (; (pcVar6 < pcVar1 && (*pcVar6 != param_4)); pcVar6 = pcVar6 + 1) {
        }
        uVar9 = (int)pcVar10 + 1;
        pcVar10 = (char *)(ulonglong)uVar9;
      } while (uVar9 <= param_3);
    }
  }
  param_2[1] = (int)pcVar6 - (int)pcVar5;
  *param_2 = (int)pcVar5 - (int)pcVar3;
  return param_2;
}


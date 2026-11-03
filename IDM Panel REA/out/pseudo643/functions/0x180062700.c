// rea decompile_all
// name: FUN_180062700
// address: 0x180062700
// body: available
// range: 0x180062700-0x180062847 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180062700(ulonglong *param_1,int param_2,int param_3)

{
  int iVar1;
  bool bVar2;
  int iVar3;
  char *pcVar4;
  undefined7 extraout_var;
  char *pcVar5;
  int iVar6;
  
  pcVar4 = (char *)*param_1;
  iVar3 = 0;
  iVar1 = *(int *)((longlong)param_1 + 0x24);
  iVar6 = 1;
  if ((pcVar4 < (char *)param_1[1]) && (*pcVar4 == '^')) {
    *param_1 = (ulonglong)(pcVar4 + 1);
    if ((int)param_1[2] == 0) {
      if ((int)param_1[4] <= iVar1) {
        FUN_1800617e0(param_1,(((int)param_1[4] + 1) / 2) * 3);
      }
      *(undefined4 *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) = 0xc000000;
      *(int *)((longlong)param_1 + 0x24) = *(int *)((longlong)param_1 + 0x24) + 1;
    }
    *(uint *)(param_1[6] + 0x38) = *(uint *)(param_1[6] + 0x38) | 1;
    *(int *)(param_1[6] + 0x3c) = *(int *)(param_1[6] + 0x3c) + 1;
  }
  pcVar4 = (char *)*param_1;
  pcVar5 = (char *)param_1[1];
  if (pcVar4 < pcVar5) {
    do {
      if (((pcVar4 + 1 < pcVar5) && (*pcVar4 == param_2)) && (pcVar4[1] == param_3)) break;
      bVar2 = FUN_180064390(param_1,iVar6);
      pcVar5 = (char *)param_1[1];
      iVar3 = (int)CONCAT71(extraout_var,bVar2);
      pcVar4 = (char *)*param_1;
      iVar6 = 0;
    } while (pcVar4 < pcVar5);
    if (iVar3 != 0) {
      iVar3 = *(int *)((longlong)param_1 + 0x24) + -1;
      *(int *)((longlong)param_1 + 0x24) = iVar3;
      if ((int)param_1[2] == 0) {
        if ((int)param_1[4] <= iVar3) {
          FUN_1800617e0(param_1,(((int)param_1[4] + 1) / 2) * 3);
        }
        *(undefined4 *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) = 0x10000000;
        *(int *)((longlong)param_1 + 0x24) = *(int *)((longlong)param_1 + 0x24) + 1;
      }
      *(uint *)(param_1[6] + 0x38) = *(uint *)(param_1[6] + 0x38) | 2;
      *(int *)(param_1[6] + 0x40) = *(int *)(param_1[6] + 0x40) + 1;
    }
  }
  if (*(int *)((longlong)param_1 + 0x24) == iVar1) {
    if ((int)param_1[2] == 0) {
      *(undefined4 *)(param_1 + 2) = 0xe;
    }
    *param_1 = (ulonglong)&DAT_1800892a8;
    param_1[1] = (ulonglong)&DAT_1800892a8;
  }
  return;
}


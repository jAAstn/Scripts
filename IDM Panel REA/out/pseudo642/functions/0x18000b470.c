// rea decompile_all
// name: FUN_18000b470
// address: 0x18000b470
// body: available
// range: 0x18000b470-0x18000b568 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


int * FUN_18000b470(int *param_1,char *param_2,longlong param_3,ulonglong param_4,uint param_5)

{
  char *pcVar1;
  char *pcVar2;
  char *pcVar3;
  int iVar4;
  size_t sVar5;
  char *pcVar6;
  
  pcVar6 = (char *)(param_3 + (ulonglong)param_5);
  if ((int)param_5 < 0) {
    pcVar6 = (char *)0xffffffffffffffff;
  }
  sVar5 = strlen(param_2);
  pcVar1 = (char *)((param_4 & 0xffffffff) + param_3);
  while( true ) {
    while( true ) {
      pcVar2 = pcVar1;
      if (pcVar6 <= pcVar2) goto LAB_18000b4dd;
      if (*pcVar2 == '<') break;
      pcVar1 = pcVar2 + 1;
    }
    pcVar1 = pcVar2;
    if (pcVar2 == (char *)0x0) break;
    do {
      pcVar3 = pcVar1;
      if (pcVar6 <= pcVar3) goto LAB_18000b4dd;
      pcVar1 = pcVar3 + 1;
    } while (*pcVar3 != '>');
    if (pcVar3 <= pcVar2 + (sVar5 & 0xffffffff)) break;
    iVar4 = _strnicmp(pcVar2 + 1,param_2,sVar5 & 0xffffffff);
    if ((iVar4 == 0) &&
       ((*(uint *)(&DAT_18006a4d0 + (ulonglong)(byte)pcVar2[(int)sVar5 + 1] * 4) & 0x30001) != 0)) {
      param_1[1] = (int)pcVar1 - (int)pcVar2;
      *param_1 = (int)pcVar2 - (int)param_3;
      return param_1;
    }
  }
LAB_18000b4dd:
  param_1[0] = 0;
  param_1[1] = 0;
  return param_1;
}


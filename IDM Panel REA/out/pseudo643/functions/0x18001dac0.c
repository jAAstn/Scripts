// rea decompile_all
// name: FUN_18001dac0
// address: 0x18001dac0
// body: available
// range: 0x18001dac0-0x18001dd9a inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


char * FUN_18001dac0(undefined8 *param_1,char *param_2,undefined8 *param_3,undefined8 *param_4)

{
  char cVar1;
  void *_Dst;
  int iVar2;
  uint uVar3;
  char *pcVar4;
  char *pcVar5;
  char *pcVar6;
  size_t sVar7;
  uint uVar8;
  char *pcVar9;
  undefined8 *local_58;
  undefined8 local_50;
  undefined2 local_48;
  undefined8 *local_40;
  undefined8 local_38;
  undefined2 local_30;
  
  pcVar4 = FUN_18001d860(param_1,param_2,param_3);
  if (pcVar4 == (char *)0x0) {
    return (char *)0x0;
  }
  cVar1 = *pcVar4;
  pcVar5 = pcVar4;
  while (cVar1 != '>') {
    local_40 = &DAT_180089844;
    local_38 = 0;
    local_30 = 0;
    local_58 = &DAT_180089844;
    local_50 = 0;
    local_48 = 0;
    pcVar5 = FUN_18001d950(param_1,pcVar5,&local_40,&local_58);
    if (pcVar5 == (char *)0x0) {
LAB_18001dc94:
      if (local_58 != &DAT_180089844) {
        free(local_58);
      }
      if (local_40 != &DAT_180089844) {
        free(local_40);
        return pcVar4;
      }
      return pcVar4;
    }
    do {
      if ((*pcVar5 == '\0') ||
         (((iVar2 = isspace((int)*pcVar5), iVar2 == 0 && (*pcVar5 != '\n')) && (*pcVar5 != '\r'))))
      break;
      pcVar5 = pcVar5 + 1;
    } while (pcVar5 != (char *)0x0);
    if (*pcVar5 == '/') {
      pcVar4 = pcVar5 + 2;
      goto LAB_18001dc94;
    }
    if (local_58 != &DAT_180089844) {
      free(local_58);
    }
    param_1 = local_40;
    if (local_40 != &DAT_180089844) {
      free(local_40);
    }
    cVar1 = *pcVar5;
  }
  pcVar5 = pcVar5 + 1;
  pcVar4 = pcVar5;
  if (pcVar5 != (char *)0x0) {
    while (pcVar4 = pcVar5, *pcVar5 != '\0') {
      iVar2 = isspace((int)*pcVar5);
      if ((((iVar2 == 0) && (*pcVar5 != '\n')) && (*pcVar5 != '\r')) ||
         (pcVar5 = pcVar5 + 1, pcVar4 = pcVar5, pcVar5 == (char *)0x0)) break;
    }
  }
LAB_18001dbe0:
  if (pcVar5 != (char *)0x0) {
    while (*pcVar5 != '\0') {
      iVar2 = isspace((int)*pcVar5);
      if ((((iVar2 == 0) && (*pcVar5 != '\n')) && (*pcVar5 != '\r')) ||
         (pcVar5 = pcVar5 + 1, pcVar5 == (char *)0x0)) break;
    }
  }
  pcVar6 = strstr(pcVar5,"</");
  if (pcVar6 == (char *)0x0) {
    return pcVar5;
  }
  for (pcVar9 = pcVar6 + 2;
      ((pcVar9 != (char *)0x0 && (*pcVar9 != '\0')) &&
      ((iVar2 = isspace((int)*pcVar9), iVar2 != 0 || ((*pcVar9 == '\n' || (*pcVar9 == '\r'))))));
      pcVar9 = pcVar9 + 1) {
  }
  pcVar5 = (char *)*param_3;
  sVar7 = strlen(pcVar5);
  iVar2 = _strnicmp(pcVar9,pcVar5,sVar7);
  if (iVar2 != 0) {
    pcVar5 = strchr(pcVar9,0x3e);
    if (pcVar5 == (char *)0x0) {
      return pcVar9;
    }
    pcVar5 = pcVar5 + 1;
    goto LAB_18001dbe0;
  }
  sVar7 = strlen((char *)*param_3);
  for (pcVar9 = pcVar9 + sVar7;
      ((pcVar9 != (char *)0x0 && (*pcVar9 != '\0')) &&
      ((iVar2 = isspace((int)*pcVar9), iVar2 != 0 || ((*pcVar9 == '\n' || (*pcVar9 == '\r'))))));
      pcVar9 = pcVar9 + 1) {
  }
  if (*pcVar9 == '>') {
    while (*pcVar6 != '\0') {
      iVar2 = isspace((int)*pcVar6);
      if ((((iVar2 == 0) && (*pcVar6 != '\n')) && (*pcVar6 != '\r')) ||
         (pcVar6 = pcVar6 + -1, pcVar6 == (char *)0x0)) break;
    }
    if (pcVar4 < pcVar6) {
      uVar8 = (int)pcVar6 - (int)pcVar4;
      *(undefined1 *)(param_4 + 2) = 0;
      if ((0 < (int)uVar8) &&
         ((uVar8 + 1 <= *(uint *)((longlong)param_4 + 0xc) ||
          (uVar3 = FUN_180006060(param_4,uVar8 + 1), uVar3 != 0)))) {
        _Dst = (void *)*param_4;
        *(uint *)(param_4 + 1) = uVar8;
        *(undefined1 *)((ulonglong)uVar8 + (longlong)_Dst) = 0;
        memcpy(_Dst,pcVar4,(ulonglong)uVar8);
        return pcVar9 + 1;
      }
      *(undefined4 *)(param_4 + 1) = 0;
      *(undefined1 *)*param_4 = 0;
    }
    pcVar9 = pcVar9 + 1;
  }
  return pcVar9;
}


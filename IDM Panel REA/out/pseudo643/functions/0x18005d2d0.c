// rea decompile_all
// name: FUN_18005d2d0
// address: 0x18005d2d0
// body: available
// range: 0x18005d2d0-0x18005d481 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


int FUN_18005d2d0(undefined8 param_1,char *param_2,char *param_3,undefined8 *param_4)

{
  void *_Dst;
  int iVar1;
  uint uVar2;
  char *pcVar3;
  char *pcVar4;
  size_t sVar5;
  char *pcVar6;
  char *_Str1;
  uint uVar7;
  int iVar8;
  
  pcVar3 = strchr(param_2,0x3e);
  if (pcVar3 == (char *)0x0) {
    return 0;
  }
  pcVar3 = pcVar3 + 1;
  pcVar6 = pcVar3;
  while( true ) {
    if (pcVar6 == (char *)0x0) {
      return 0;
    }
    pcVar4 = strstr(pcVar6,"</");
    iVar8 = (int)param_2;
    if (pcVar4 == (char *)0x0) goto LAB_18005d478;
    for (_Str1 = pcVar4 + 2;
        ((_Str1 != (char *)0x0 && (*_Str1 != '\0')) &&
        ((iVar1 = isspace((int)*_Str1), iVar1 != 0 || ((*_Str1 == '\n' || (*_Str1 == '\r'))))));
        _Str1 = _Str1 + 1) {
    }
    sVar5 = strlen(param_3);
    iVar1 = _strnicmp(_Str1,param_3,sVar5);
    if (iVar1 == 0) break;
    pcVar6 = strchr(_Str1,0x3e);
    if (pcVar6 == (char *)0x0) {
      return (int)_Str1 - iVar8;
    }
    pcVar6 = pcVar6 + 1;
  }
  sVar5 = strlen(param_3);
  for (pcVar6 = _Str1 + sVar5;
      ((pcVar6 != (char *)0x0 && (*pcVar6 != '\0')) &&
      ((iVar1 = isspace((int)*pcVar6), iVar1 != 0 || ((*pcVar6 == '\n' || (*pcVar6 == '\r'))))));
      pcVar6 = pcVar6 + 1) {
  }
  if (*pcVar6 == '>') {
    pcVar6 = pcVar6 + 1;
    do {
      if ((*pcVar4 == '\0') ||
         (((iVar1 = isspace((int)*pcVar4), iVar1 == 0 && (*pcVar4 != '\n')) && (*pcVar4 != '\r'))))
      break;
      pcVar4 = pcVar4 + -1;
    } while (pcVar4 != (char *)0x0);
    if (pcVar3 < pcVar4) {
      uVar7 = (int)pcVar4 - (int)pcVar3;
      *(undefined1 *)(param_4 + 2) = 0;
      if ((0 < (int)uVar7) &&
         ((uVar7 + 1 <= *(uint *)((longlong)param_4 + 0xc) ||
          (uVar2 = FUN_180006060(param_4,uVar7 + 1), uVar2 != 0)))) {
        _Dst = (void *)*param_4;
        *(uint *)(param_4 + 1) = uVar7;
        *(undefined1 *)((ulonglong)uVar7 + (longlong)_Dst) = 0;
        memcpy(_Dst,pcVar3,(ulonglong)uVar7);
        return (int)pcVar6 - iVar8;
      }
      *(undefined4 *)(param_4 + 1) = 0;
      *(undefined1 *)*param_4 = 0;
    }
  }
LAB_18005d478:
  return (int)pcVar6 - iVar8;
}


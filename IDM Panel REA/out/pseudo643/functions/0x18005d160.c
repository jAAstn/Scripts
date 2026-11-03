// rea decompile_all
// name: FUN_18005d160
// address: 0x18005d160
// body: available
// range: 0x18005d160-0x18005d2cb inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


char * FUN_18005d160(undefined8 param_1,char *param_2,undefined8 *param_3,undefined8 *param_4)

{
  void *_Dst;
  int iVar1;
  uint uVar2;
  char *pcVar3;
  char *pcVar4;
  char cVar5;
  uint uVar6;
  
  pcVar3 = FUN_18005d070(param_1,param_2,param_3);
  while( true ) {
    if (pcVar3 == (char *)0x0) {
      return (char *)0x0;
    }
    cVar5 = '\0';
    if ((*pcVar3 == '\0') ||
       (((iVar1 = isspace((int)*pcVar3), iVar1 == 0 && (cVar5 = *pcVar3, cVar5 != '\n')) &&
        (cVar5 != '\r')))) break;
    pcVar3 = pcVar3 + 1;
  }
  if (cVar5 != '=') {
    return (char *)0x0;
  }
  pcVar3 = pcVar3 + 1;
  if (pcVar3 == (char *)0x0) {
    return (char *)0x0;
  }
  while( true ) {
    if (*pcVar3 == '\0') {
      return (char *)0x0;
    }
    iVar1 = isspace((int)*pcVar3);
    if (((iVar1 == 0) && (cVar5 = *pcVar3, cVar5 != '\n')) && (cVar5 != '\r')) break;
    pcVar3 = pcVar3 + 1;
    if (pcVar3 == (char *)0x0) {
      return (char *)0x0;
    }
  }
  if (cVar5 == '\0') {
    return (char *)0x0;
  }
  if (cVar5 == '\'') {
    iVar1 = 0x27;
  }
  else {
    pcVar4 = pcVar3;
    if (cVar5 != '\"') {
      do {
        iVar1 = isspace((int)cVar5);
        if (((iVar1 != 0) || (*pcVar4 == '/')) || (*pcVar4 == '>')) break;
        cVar5 = pcVar4[1];
        pcVar4 = pcVar4 + 1;
      } while (cVar5 != '\0');
      iVar1 = (int)pcVar4;
      goto LAB_18005d256;
    }
    iVar1 = 0x22;
  }
  pcVar4 = strchr(pcVar3 + 1,iVar1);
  iVar1 = (int)pcVar4;
  pcVar4 = pcVar4 + 1;
  pcVar3 = pcVar3 + 1;
LAB_18005d256:
  uVar6 = iVar1 - (int)pcVar3;
  *(undefined1 *)(param_4 + 2) = 0;
  if ((0 < (int)uVar6) &&
     ((uVar6 + 1 <= *(uint *)((longlong)param_4 + 0xc) ||
      (uVar2 = FUN_180006060(param_4,uVar6 + 1), uVar2 != 0)))) {
    _Dst = (void *)*param_4;
    *(uint *)(param_4 + 1) = uVar6;
    *(undefined1 *)((ulonglong)uVar6 + (longlong)_Dst) = 0;
    memcpy(_Dst,pcVar3,(ulonglong)uVar6);
    return pcVar4;
  }
  *(undefined4 *)(param_4 + 1) = 0;
  *(undefined1 *)*param_4 = 0;
  return pcVar4;
}


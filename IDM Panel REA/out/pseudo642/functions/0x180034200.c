// rea decompile_all
// name: FUN_180034200
// address: 0x180034200
// body: available
// range: 0x180034200-0x180034315 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_180034200(undefined8 param_1,char *param_2,longlong param_3)

{
  undefined8 *puVar1;
  void *_Dst;
  int iVar2;
  uint uVar3;
  size_t sVar4;
  char *_Dest;
  char *pcVar5;
  
  if (param_2 == (char *)0x0) {
    return 0;
  }
  sVar4 = strlen(param_2);
  _Dest = malloc(sVar4 + 1);
  if (_Dest != (char *)0x0) {
    strcpy(_Dest,param_2);
    pcVar5 = strchr(_Dest,0x2c);
    if (pcVar5 == (char *)0x0) {
      sscanf(_Dest,"%lf");
    }
    else {
      *pcVar5 = '\0';
      sscanf(_Dest,"%lf");
      pcVar5 = pcVar5 + 1;
      if ((*pcVar5 != '\0') && (iVar2 = strncmp(pcVar5,"#EXT",4), iVar2 != 0)) {
        puVar1 = (undefined8 *)(param_3 + 0x30);
        sVar4 = strlen(pcVar5);
        *(undefined1 *)(param_3 + 0x40) = 0;
        iVar2 = (int)sVar4;
        if ((iVar2 < 1) ||
           ((*(uint *)(param_3 + 0x3c) < iVar2 + 1U &&
            (uVar3 = FUN_180005e30(puVar1,iVar2 + 1U), uVar3 == 0)))) {
          *(undefined4 *)(param_3 + 0x38) = 0;
          *(undefined1 *)*puVar1 = 0;
        }
        else {
          _Dst = (void *)*puVar1;
          *(int *)(param_3 + 0x38) = iVar2;
          *(undefined1 *)((sVar4 & 0xffffffff) + (longlong)_Dst) = 0;
          memcpy(_Dst,pcVar5,sVar4 & 0xffffffff);
        }
      }
    }
    free(_Dest);
    return 0;
  }
  return 0;
}


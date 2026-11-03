// rea decompile_all
// name: FUN_180008f40
// address: 0x180008f40
// body: available
// range: 0x180008f40-0x180009040 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


size_t FUN_180008f40(char *param_1,char *param_2,char *param_3)

{
  size_t sVar1;
  size_t _Count;
  char *pcVar2;
  char *_Source;
  size_t sVar3;
  
  sVar3 = 0;
  if ((((param_1 == (char *)0x0) || (param_2 == (char *)0x0)) || (*param_2 == '\0')) ||
     ((sVar1 = strlen(param_2), _Count = sVar3, param_3 != (char *)0x0 &&
      (_Count = strlen(param_3), sVar1 < _Count)))) {
    sVar3 = 0;
  }
  else {
    pcVar2 = strstr(param_1,param_2);
    _Source = param_1;
    if (pcVar2 != (char *)0x0) {
      do {
        if (param_1 != _Source) {
          strncpy(param_1,_Source,(longlong)pcVar2 - (longlong)_Source);
        }
        param_1 = param_1 + ((longlong)pcVar2 - (longlong)_Source);
        if (_Count != 0) {
          strncpy(param_1,param_3,_Count);
          param_1 = param_1 + _Count;
        }
        _Source = pcVar2 + sVar1;
        sVar3 = sVar3 + 1;
        pcVar2 = strstr(_Source,param_2);
      } while (pcVar2 != (char *)0x0);
      if (param_1 != _Source) {
        strcpy(param_1,_Source);
      }
    }
  }
  return sVar3;
}


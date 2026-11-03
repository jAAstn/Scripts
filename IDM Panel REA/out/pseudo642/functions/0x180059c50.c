// rea decompile_all
// name: FUN_180059c50
// address: 0x180059c50
// body: available
// range: 0x180059c50-0x180059d39 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


char * FUN_180059c50(undefined8 param_1,char *param_2,undefined8 *param_3)

{
  char cVar1;
  void *_Dst;
  int iVar2;
  uint uVar3;
  char *pcVar4;
  uint uVar5;
  
  if (param_2 != (char *)0x0) {
    iVar2 = isalpha((int)*param_2);
    if ((iVar2 != 0) || (*param_2 == '_')) {
      pcVar4 = param_2 + 1;
      if (pcVar4 != (char *)0x0) {
        while (*pcVar4 != '\0') {
          iVar2 = isalnum((int)*pcVar4);
          if (((((iVar2 == 0) && (cVar1 = *pcVar4, cVar1 != '_')) && (cVar1 != '-')) &&
              (cVar1 != ':')) || (pcVar4 = pcVar4 + 1, pcVar4 == (char *)0x0)) break;
        }
      }
      *(undefined1 *)(param_3 + 2) = 0;
      uVar5 = (int)pcVar4 - (int)param_2;
      if (0 < (int)uVar5) {
        if (*(uint *)((longlong)param_3 + 0xc) < uVar5 + 1) {
          uVar3 = FUN_180005e30(param_3,uVar5 + 1);
          if (uVar3 == 0) goto LAB_180059d08;
        }
        _Dst = (void *)*param_3;
        *(uint *)(param_3 + 1) = uVar5;
        *(undefined1 *)((ulonglong)uVar5 + (longlong)_Dst) = 0;
        memcpy(_Dst,param_2,(ulonglong)uVar5);
        return pcVar4;
      }
LAB_180059d08:
      *(undefined4 *)(param_3 + 1) = 0;
      *(undefined1 *)*param_3 = 0;
      return pcVar4;
    }
  }
  return (char *)0x0;
}


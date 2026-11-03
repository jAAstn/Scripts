// rea decompile_all
// name: FUN_18005feb0
// address: 0x18005feb0
// body: available
// range: 0x18005feb0-0x18005ffa0 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_18005feb0(longlong param_1,uint param_2,char *param_3,int param_4)

{
  code *pcVar1;
  longlong *plVar2;
  ulonglong uVar3;
  ulonglong uVar4;
  undefined8 uVar5;
  
  if (((param_3 != (char *)0x0) && (*param_3 == '1')) && (param_4 == 0x58)) {
    if (param_1 != 0) {
      pcVar1 = *(code **)(param_1 + 0x30);
      uVar5 = 0;
      *(undefined8 *)(param_1 + 0x20) = 0;
      if (pcVar1 == (code *)0x0) {
        pcVar1 = FUN_180060970;
        *(undefined8 *)(param_1 + 0x40) = 0;
        *(code **)(param_1 + 0x30) = FUN_180060970;
      }
      else {
        uVar5 = *(undefined8 *)(param_1 + 0x40);
      }
      if (*(longlong *)(param_1 + 0x38) == 0) {
        *(code **)(param_1 + 0x38) = FUN_180060980;
      }
      plVar2 = (longlong *)(*pcVar1)(uVar5,1,0x1bf0);
      if (plVar2 == (longlong *)0x0) {
        uVar3 = 0xfffffffc;
      }
      else {
        *(longlong **)(param_1 + 0x28) = plVar2;
        *plVar2 = param_1;
        plVar2[8] = 0;
        *(undefined4 *)(plVar2 + 1) = 0x3f34;
        uVar4 = FUN_18005ffe0(param_1,param_2);
        uVar3 = uVar4 & 0xffffffff;
        if ((int)uVar4 != 0) {
          (**(code **)(param_1 + 0x38))(*(undefined8 *)(param_1 + 0x40),plVar2);
          *(undefined8 *)(param_1 + 0x28) = 0;
        }
      }
      return uVar3;
    }
    return 0xfffffffe;
  }
  return 0xfffffffa;
}


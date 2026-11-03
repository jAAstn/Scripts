// rea decompile_all
// name: FUN_18004ba40
// address: 0x18004ba40
// body: available
// range: 0x18004ba40-0x18004bb3b inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


longlong FUN_18004ba40(longlong param_1,int param_2,longlong *param_3,int param_4,byte param_5)

{
  longlong lVar1;
  longlong *plVar2;
  longlong lVar3;
  char cVar4;
  ulonglong uVar5;
  longlong lVar6;
  
  if ((int)param_3[1] != 0) {
    lVar1 = *(longlong *)(param_1 + 0x30);
    if (lVar1 != param_1 + 0x28) {
      lVar3 = lVar1 + -0x10;
      if (lVar1 == 0) {
        lVar3 = 0;
      }
      while (lVar3 != 0) {
        lVar1 = *(longlong *)(lVar3 + 0x28);
        lVar6 = (longlong)*(int *)(*(longlong *)(lVar1 + 0x18) + 8);
        if ((*(int *)(lVar6 + 0x44 + lVar1) == param_2) &&
           (((param_4 == 0 || (param_4 == *(int *)(lVar6 + 0x70 + lVar1))) &&
            ((*(byte *)(lVar3 + 0x50) & param_5) != 0)))) {
          plVar2 = *(longlong **)(lVar1 + 0x60);
          if (plVar2 == (longlong *)0x0) {
            uVar5 = FUN_18000b9c0(param_3,(longlong *)(lVar3 + 0x58),'\x01',0,0,(byte *)0x0);
            cVar4 = (char)uVar5;
          }
          else {
            cVar4 = (**(code **)(*plVar2 + 0x28))(plVar2,param_3,(longlong *)(lVar3 + 0x58));
          }
          if (cVar4 != '\0') {
            return lVar3;
          }
        }
        lVar1 = *(longlong *)(lVar3 + 0x18);
        if (lVar1 == param_1 + 0x28) {
          return 0;
        }
        lVar3 = lVar1 + -0x10;
        if (lVar1 == 0) {
          lVar3 = 0;
        }
      }
    }
  }
  return 0;
}


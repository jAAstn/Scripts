// rea decompile_all
// name: FUN_180030780
// address: 0x180030780
// body: available
// range: 0x180030780-0x18003088c inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 * FUN_180030780(undefined8 *param_1,longlong param_2)

{
  uint uVar1;
  int iVar2;
  uint *puVar3;
  longlong *plVar4;
  longlong lVar5;
  uint local_res8 [2];
  
  param_1[2] = param_2;
  *(undefined1 *)(param_1 + 1) = 0;
  *param_1 = InstagramParser::vftable;
  *(undefined2 *)((longlong)param_1 + 10) = 4;
  plVar4 = (longlong *)(param_2 + 0x80 + (longlong)*(int *)(*(longlong *)(param_2 + 0x18) + 8));
  puVar3 = FUN_18000c760(local_res8,plVar4);
  uVar1 = *puVar3;
  lVar5 = (longlong)(int)uVar1;
  if ((int)uVar1 < 0) {
    return param_1;
  }
  if ((*(uint *)(plVar4 + 1) < uVar1 + 3) ||
     (iVar2 = strncmp((char *)(lVar5 + *plVar4),"/p/",3), iVar2 != 0)) {
    if ((int)uVar1 < 0) {
      return param_1;
    }
    if ((*(uint *)(plVar4 + 1) < uVar1 + 7) ||
       (iVar2 = strncmp((char *)(*plVar4 + lVar5),"/reels/",7), iVar2 != 0)) {
      if (*(uint *)(plVar4 + 1) < uVar1 + 4) {
        return param_1;
      }
      iVar2 = strncmp((char *)(*plVar4 + lVar5),"/tv/",4);
      if (iVar2 != 0) {
        return param_1;
      }
    }
  }
  FUN_18000d4f0(plVar4,&DAT_180078df8);
  FUN_180028050(param_2,'\0');
  return param_1;
}


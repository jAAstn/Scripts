// rea decompile_all
// name: FUN_1800291b0
// address: 0x1800291b0
// body: available
// range: 0x1800291b0-0x1800292e8 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_1800291b0(longlong param_1,undefined8 *param_2,undefined4 *param_3,undefined8 *param_4
                       ,undefined4 *param_5,uint *param_6)

{
  undefined8 *puVar1;
  undefined8 *extraout_RAX;
  longlong lVar2;
  undefined2 local_38 [4];
  undefined8 *local_30;
  uint local_28;
  
  puVar1 = (undefined8 *)FUN_180025c30(param_1,param_2,param_3,param_4,param_5,param_6);
  if (((char)puVar1 != '\0') &&
     (puVar1 = (undefined8 *)
               FUN_18002db10((longlong *)(param_1 + 0xf0),(longlong)param_2,param_3,param_4),
     (char)puVar1 != '\0')) {
    if (0x5b < DAT_180089908) {
      local_38[0] = 3;
      FUN_1800241d0(param_2 + 6,local_38,1);
      if (param_1 == 0) {
        lVar2 = 0;
      }
      else {
        lVar2 = (longlong)*(int *)(*(longlong *)(param_1 + 0xa0) + 8) + 0xa0 + param_1;
      }
      FUN_18001d1c0(*(longlong *)(*(longlong *)(param_1 + 0xa8) + 0x18),(longlong *)&local_30,
                    *(longlong **)(lVar2 + 0x50),lVar2,*(uint *)(lVar2 + 0xcc),'\x01');
      FUN_1800241d0(param_2 + 6,local_30,local_28);
      puVar1 = &DAT_180089844;
      if (local_30 != &DAT_180089844) {
        free((void *)((longlong)local_30 + -4));
        puVar1 = extraout_RAX;
      }
    }
    return CONCAT71((int7)((ulonglong)puVar1 >> 8),1);
  }
  return (ulonglong)puVar1 & 0xffffffffffffff00;
}


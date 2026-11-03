// rea decompile_all
// name: FUN_18001cad0
// address: 0x18001cad0
// body: available
// range: 0x18001cad0-0x18001cbab inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


byte FUN_18001cad0(longlong param_1,longlong *param_2)

{
  char cVar1;
  undefined4 uVar2;
  undefined8 *puVar3;
  LRESULT LVar4;
  byte bVar5;
  void *local_38;
  undefined8 local_30;
  undefined8 local_28;
  undefined8 local_20;
  undefined4 local_18;
  void *local_10;
  
  if (*(longlong *)(param_1 + 0x2e80) == 0) {
    return 0;
  }
  if ((*(byte *)(param_1 + 0x2e8c) & 4) != 0) {
    puVar3 = (undefined8 *)(**(code **)(*param_2 + 0x38))(param_2);
    uVar2 = FUN_180042b30(puVar3);
    if ((char)uVar2 == '\x03') {
      local_38 = (void *)0x0;
      local_28 = 0;
      local_30 = 0;
      cVar1 = (**(code **)(*param_2 + 0x18))(param_2,&local_38);
      if (cVar1 == '\0') {
        bVar5 = 0;
      }
      else {
        local_18 = (undefined4)local_30;
        local_10 = local_38;
        local_20 = 0x466;
        LVar4 = SendMessageW(*(HWND *)(param_1 + 0x2e80),0x4a,0,(LPARAM)&local_20);
        bVar5 = -(LVar4 != 0) & 2;
      }
      if (local_38 != (void *)0x0) {
        free(local_38);
      }
      return bVar5;
    }
  }
  return 1;
}


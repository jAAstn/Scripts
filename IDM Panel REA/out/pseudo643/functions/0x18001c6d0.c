// rea decompile_all
// name: FUN_18001c6d0
// address: 0x18001c6d0
// body: available
// range: 0x18001c6d0-0x18001c772 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_18001c6d0(longlong param_1,longlong *param_2,longlong param_3,undefined4 param_4,
                       undefined8 param_5)

{
  byte bVar1;
  undefined8 *puVar2;
  undefined7 extraout_var;
  undefined4 uVar4;
  ulonglong uVar3;
  
  puVar2 = malloc(0x48);
  uVar3 = 0;
  if (puVar2 != (undefined8 *)0x0) {
    puVar2[3] = 0;
    puVar2[2] = 0;
    puVar2[1] = 0;
    *puVar2 = PluginWaitItem::vftable;
    uVar4 = 0;
    *(undefined4 *)(puVar2 + 4) = 0;
    *(int *)((longlong)puVar2 + 0x24) = (int)param_2[7];
    puVar2[8] = param_5;
    *(undefined4 *)(puVar2 + 5) = 0;
    puVar2[6] = param_3;
    *(undefined4 *)(puVar2 + 7) = param_4;
    if (param_3 != 0) {
      uVar4 = *(undefined4 *)(param_3 + 0x3c);
    }
    *(undefined4 *)((longlong)puVar2 + 0x2c) = uVar4;
    bVar1 = FUN_18001c780(param_1,param_2,puVar2);
    uVar3 = CONCAT71(extraout_var,bVar1);
    if (bVar1 != 0) {
      return CONCAT71(extraout_var,1);
    }
  }
  return uVar3 & 0xffffffffffffff00;
}


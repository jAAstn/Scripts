// rea decompile_all
// name: FUN_180023320
// address: 0x180023320
// body: available
// range: 0x180023320-0x1800233f9 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


int FUN_180023320(longlong *param_1,undefined8 *param_2)

{
  longlong lVar1;
  int iVar2;
  undefined8 *puVar3;
  
  if (*(uint *)(param_1 + 2) <= *(uint *)(param_1 + 1)) {
    iVar2 = FUN_1800031a0(param_1,*(uint *)(param_1 + 2) + 2,0x30,param_1 + 3);
    if (iVar2 == 0) {
      return -1;
    }
    *(int *)(param_1 + 2) = iVar2;
  }
  puVar3 = (undefined8 *)((ulonglong)*(uint *)(param_1 + 1) * 0x30 + *param_1);
  *(undefined1 *)((longlong)puVar3 + 0x11) = 0;
  *(undefined1 *)(puVar3 + 2) = *(undefined1 *)(param_2 + 2);
  iVar2 = *(int *)((longlong)param_2 + 0xc);
  *(int *)((longlong)puVar3 + 0xc) = iVar2;
  if (iVar2 == 0) {
    *puVar3 = &DAT_1800847c4;
    puVar3[1] = 0;
  }
  else {
    *puVar3 = *param_2;
    *(undefined4 *)(puVar3 + 1) = *(undefined4 *)(param_2 + 1);
    *param_2 = &DAT_1800847c4;
    param_2[1] = 0;
  }
  *(undefined1 *)((longlong)puVar3 + 0x29) = 0;
  *(undefined1 *)(puVar3 + 5) = *(undefined1 *)(param_2 + 5);
  iVar2 = *(int *)((longlong)param_2 + 0x24);
  *(int *)((longlong)puVar3 + 0x24) = iVar2;
  if (iVar2 == 0) {
    puVar3[3] = &DAT_1800847c4;
    puVar3[4] = 0;
  }
  else {
    puVar3[3] = param_2[3];
    *(undefined4 *)(puVar3 + 4) = *(undefined4 *)(param_2 + 4);
    param_2[3] = &DAT_1800847c4;
    param_2[4] = 0;
  }
  lVar1 = param_1[1];
  *(int *)(param_1 + 1) = (int)lVar1 + 1;
  return (int)lVar1;
}


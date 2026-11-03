// rea decompile_all
// name: FUN_18000ff90
// address: 0x18000ff90
// body: available
// range: 0x18000ff90-0x1800100d0 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_18000ff90(longlong param_1)

{
  int *piVar1;
  longlong lVar2;
  undefined8 *puVar3;
  
  lVar2 = *(longlong *)(param_1 + -0x10);
  if (lVar2 != 0) {
    piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar2 + 0x18) + 4) + 0x18 + lVar2);
    *piVar1 = *piVar1 + -1;
    if (*piVar1 == 0) {
      puVar3 = (undefined8 *)((longlong)*(int *)(*(longlong *)(lVar2 + 0x18) + 8) + lVar2 + 0x18);
      (**(code **)*puVar3)(puVar3,1);
    }
  }
  if (*(void **)(param_1 + -0x28) != (void *)0x0) {
    free(*(void **)(param_1 + -0x28));
  }
  if (*(undefined2 **)(param_1 + -0x40) != &DAT_1800847c4) {
    free(*(undefined2 **)(param_1 + -0x40));
  }
  if (*(undefined2 **)(param_1 + -0x58) != &DAT_1800847c4) {
    free(*(undefined2 **)(param_1 + -0x58));
  }
  if (*(undefined2 **)(param_1 + -0x70) != &DAT_1800847c4) {
    free(*(undefined2 **)(param_1 + -0x70));
  }
  if (*(undefined2 **)(param_1 + -0x88) != &DAT_1800847c4) {
    free(*(undefined2 **)(param_1 + -0x88));
  }
  if (*(undefined2 **)(param_1 + -0xa0) != &DAT_1800847c4) {
    free(*(undefined2 **)(param_1 + -0xa0));
  }
  if (*(undefined2 **)(param_1 + -0xb8) != &DAT_1800847c4) {
    free(*(undefined2 **)(param_1 + -0xb8));
  }
  if (*(undefined2 **)(param_1 + -0xd0) != &DAT_1800847c4) {
    free(*(undefined2 **)(param_1 + -0xd0));
  }
  if (*(undefined2 **)(param_1 + -0xe8) != &DAT_1800847c4) {
    free(*(undefined2 **)(param_1 + -0xe8));
  }
  if (*(undefined2 **)(param_1 + -0x100) != &DAT_1800847c4) {
    free(*(undefined2 **)(param_1 + -0x100));
  }
  if (*(undefined2 **)(param_1 + -0x118) != &DAT_1800847c4) {
    free(*(undefined2 **)(param_1 + -0x118));
  }
  if (*(undefined2 **)(param_1 + -0x130) != &DAT_1800847c4) {
    free(*(undefined2 **)(param_1 + -0x130));
  }
  if (*(undefined2 **)(param_1 + -0x148) != &DAT_1800847c4) {
    free(*(undefined2 **)(param_1 + -0x148));
  }
  if (*(undefined2 **)(param_1 + -0x160) != &DAT_1800847c4) {
    free(*(undefined2 **)(param_1 + -0x160));
  }
  return;
}


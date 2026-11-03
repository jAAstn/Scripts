// rea decompile_all
// name: FUN_180010090
// address: 0x180010090
// body: available
// range: 0x180010090-0x1800101e2 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180010090(longlong param_1)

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
  if (*(void **)(param_1 + -0x30) != (void *)0x0) {
    free(*(void **)(param_1 + -0x30));
  }
  if (*(undefined8 **)(param_1 + -0x48) != &DAT_180089844) {
    free(*(undefined8 **)(param_1 + -0x48));
  }
  if (*(undefined8 **)(param_1 + -0x60) != &DAT_180089844) {
    free(*(undefined8 **)(param_1 + -0x60));
  }
  if (*(undefined8 **)(param_1 + -0x78) != &DAT_180089844) {
    free(*(undefined8 **)(param_1 + -0x78));
  }
  if (*(undefined8 **)(param_1 + -0x90) != &DAT_180089844) {
    free(*(undefined8 **)(param_1 + -0x90));
  }
  if (*(undefined8 **)(param_1 + -0xa8) != &DAT_180089844) {
    free(*(undefined8 **)(param_1 + -0xa8));
  }
  if (*(undefined8 **)(param_1 + -0xc0) != &DAT_180089844) {
    free(*(undefined8 **)(param_1 + -0xc0));
  }
  if (*(undefined8 **)(param_1 + -0xd8) != &DAT_180089844) {
    free(*(undefined8 **)(param_1 + -0xd8));
  }
  if (*(undefined8 **)(param_1 + -0xf0) != &DAT_180089844) {
    free(*(undefined8 **)(param_1 + -0xf0));
  }
  if (*(undefined8 **)(param_1 + -0x108) != &DAT_180089844) {
    free(*(undefined8 **)(param_1 + -0x108));
  }
  if (*(undefined8 **)(param_1 + -0x120) != &DAT_180089844) {
    free(*(undefined8 **)(param_1 + -0x120));
  }
  if (*(undefined8 **)(param_1 + -0x138) != &DAT_180089844) {
    free(*(undefined8 **)(param_1 + -0x138));
  }
  if (*(undefined8 **)(param_1 + -0x150) != &DAT_180089844) {
    free(*(undefined8 **)(param_1 + -0x150));
  }
  if (*(undefined8 **)(param_1 + -0x168) != &DAT_180089844) {
    free(*(undefined8 **)(param_1 + -0x168));
  }
  if (*(undefined8 **)(param_1 + -0x180) != &DAT_180089844) {
    free(*(undefined8 **)(param_1 + -0x180));
  }
  return;
}


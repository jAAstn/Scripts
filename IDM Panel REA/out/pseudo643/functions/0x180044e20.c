// rea decompile_all
// name: FUN_180044e20
// address: 0x180044e20
// body: available
// range: 0x180044e20-0x180044ed1 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180044e20(longlong param_1,longlong param_2)

{
  int *piVar1;
  DWORD DVar2;
  longlong *plVar3;
  int iVar4;
  longlong *plVar5;
  
  DVar2 = GetTickCount();
  iVar4 = *(int *)(param_2 + 0xa8);
  if (iVar4 == 0) {
    iVar4 = 45000;
    *(undefined4 *)(param_2 + 0xa8) = 45000;
  }
  *(DWORD *)(param_2 + 0xac) = DVar2 + iVar4;
  plVar5 = (longlong *)((longlong)*(int *)(*(longlong *)(param_2 + 8) + 8) + 0x10 + param_2);
  piVar1 = (int *)((longlong)*(int *)(*plVar5 + 4) + (longlong)plVar5);
  *piVar1 = *piVar1 + 1;
  plVar3 = plVar5 + -1;
  if (plVar5 == (longlong *)0x0) {
    plVar3 = (longlong *)0x0;
  }
  if (plVar3 != (longlong *)0x0) {
    plVar5 = *(longlong **)(param_1 + 8);
    plVar3 = (longlong *)(param_2 + 0x88);
    *plVar3 = param_1;
    *(longlong **)(param_2 + 0x90) = plVar5;
    *plVar5 = (longlong)plVar3;
    *(longlong **)(param_1 + 8) = plVar3;
    *(longlong *)(param_2 + 0x98) = param_1;
    *(int *)(param_1 + 0x10) = *(int *)(param_1 + 0x10) + 1;
  }
  if ((*(int *)(param_1 + 0x20) < 0) ||
     (*(int *)(param_2 + 0xa8) < (int)(*(int *)(param_1 + 0x24) - DVar2))) {
    *(undefined4 *)(param_1 + 0x20) = *(undefined4 *)(param_2 + 0xa8);
    *(undefined4 *)(param_1 + 0x24) = *(undefined4 *)(param_2 + 0xac);
  }
  return;
}


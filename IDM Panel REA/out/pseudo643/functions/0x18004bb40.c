// rea decompile_all
// name: FUN_18004bb40
// address: 0x18004bb40
// body: available
// range: 0x18004bb40-0x18004bbf8 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_18004bb40(longlong param_1,longlong param_2)

{
  longlong *plVar1;
  int *piVar2;
  longlong lVar3;
  longlong *plVar4;
  undefined8 *puVar5;
  undefined8 *puVar6;
  undefined8 *puVar7;
  
  lVar3 = *(longlong *)(param_1 + 0x28);
  if (lVar3 != param_1 + 0x28) {
    puVar7 = (undefined8 *)0x0;
    puVar6 = (undefined8 *)(lVar3 + -0x10);
    if (lVar3 == 0) {
      puVar6 = puVar7;
    }
    while (puVar5 = puVar6, puVar5 != (undefined8 *)0x0) {
      lVar3 = puVar5[2];
      puVar6 = puVar7;
      if ((lVar3 != param_1 + 0x28) && (puVar6 = (undefined8 *)(lVar3 + -0x10), lVar3 == 0)) {
        puVar6 = puVar7;
      }
      if ((puVar5[5] == param_2) && (puVar5[4] != 0)) {
        plVar4 = (longlong *)puVar5[3];
        plVar1 = puVar5 + 1;
        *plVar4 = lVar3;
        *(longlong **)(lVar3 + 8) = plVar4;
        puVar5[4] = 0;
        *(int *)(param_1 + 0x38) = *(int *)(param_1 + 0x38) + -1;
        piVar2 = (int *)((longlong)*(int *)(*plVar1 + 4) + (longlong)plVar1);
        *piVar2 = *piVar2 + -1;
        if (*piVar2 == 0) {
          if (plVar1 == (longlong *)0x0) {
            puVar5 = puVar7;
          }
          if (puVar5 != (undefined8 *)0x0) {
            (**(code **)*puVar5)(puVar5,1);
          }
        }
      }
    }
  }
  return;
}


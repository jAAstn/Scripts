// rea decompile_all
// name: FUN_18004a190
// address: 0x18004a190
// body: available
// range: 0x18004a190-0x18004a27a inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_18004a190(longlong *param_1)

{
  int *piVar1;
  longlong *plVar2;
  longlong lVar3;
  longlong *plVar4;
  longlong *plVar5;
  undefined8 *puVar6;
  longlong *plVar7;
  
  lVar3 = FUN_1800039c0(param_1 + 5);
  plVar7 = (longlong *)0x0;
  if (lVar3 != 0) {
    plVar4 = (longlong *)(lVar3 + -0x10);
    while (plVar5 = plVar4, plVar5 != (longlong *)0x0) {
      plVar2 = (longlong *)plVar5[2];
      plVar4 = plVar7;
      if ((plVar2 != param_1 + 5) && (plVar4 = plVar2 + -2, plVar2 == (longlong *)0x0)) {
        plVar4 = plVar7;
      }
      piVar1 = (int *)((longlong)*(int *)(plVar5[1] + 4) + (longlong)(plVar5 + 1));
      *piVar1 = *piVar1 + -1;
      if (*piVar1 == 0) {
        if (plVar5 + 1 == (longlong *)0x0) {
          plVar5 = plVar7;
        }
        if (plVar5 != (longlong *)0x0) {
          (**(code **)*plVar5)(plVar5,1);
        }
      }
    }
  }
  plVar4 = (longlong *)FUN_1800039c0(param_1);
  while (plVar5 = plVar4, plVar5 != (longlong *)0x0) {
    plVar4 = plVar7;
    if ((longlong *)*plVar5 != param_1) {
      plVar4 = (longlong *)*plVar5;
    }
    piVar1 = (int *)((longlong)*(int *)(plVar5[3] + 4) + (longlong)(plVar5 + 3));
    *piVar1 = *piVar1 + -1;
    if (*piVar1 == 0) {
      if (plVar5 + 3 == (longlong *)0x0) {
        plVar5 = plVar7;
      }
      if (plVar5 != (longlong *)0x0) {
        puVar6 = (undefined8 *)((longlong)plVar5 + (longlong)*(int *)(plVar5[3] + 8) + 0x18);
        (**(code **)*puVar6)(puVar6,1);
      }
    }
  }
  return;
}


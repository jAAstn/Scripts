// rea decompile_all
// name: FUN_180042e90
// address: 0x180042e90
// body: available
// range: 0x180042e90-0x180042fb9 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180042e90(longlong *param_1)

{
  int *piVar1;
  longlong lVar2;
  char cVar3;
  DWORD DVar4;
  longlong *plVar5;
  longlong *plVar6;
  longlong *plVar7;
  longlong *plVar8;
  
  if ((-1 < (int)param_1[4]) &&
     (DVar4 = GetTickCount(), (int)(*(int *)((longlong)param_1 + 0x24) - DVar4) < 6)) {
    plVar6 = (longlong *)*param_1;
    if (plVar6 != param_1) {
      plVar8 = (longlong *)0x0;
      plVar7 = plVar6 + -0x11;
      if (plVar6 == (longlong *)0x0) {
        plVar7 = plVar8;
      }
      while (plVar6 = plVar7, plVar6 != (longlong *)0x0) {
        plVar5 = (longlong *)plVar6[0x11];
        plVar7 = plVar8;
        if ((plVar5 != param_1) && (plVar7 = plVar5 + -0x11, plVar5 == (longlong *)0x0)) {
          plVar7 = plVar8;
        }
        if ((((int)(*(int *)((longlong)plVar6 + 0xac) - DVar4) < 1) &&
            (cVar3 = (**(code **)(*plVar6 + 0x98))(plVar6), cVar3 != -1)) && (plVar6[0x13] != 0)) {
          plVar5 = (longlong *)plVar6[0x12];
          lVar2 = plVar6[0x11];
          *plVar5 = lVar2;
          *(longlong **)(lVar2 + 8) = plVar5;
          plVar6[0x13] = 0;
          *(int *)(param_1 + 2) = (int)param_1[2] + -1;
          plVar6 = (longlong *)((longlong)*(int *)(plVar6[1] + 8) + 0x10 + (longlong)plVar6);
          piVar1 = (int *)((longlong)*(int *)(*plVar6 + 4) + (longlong)plVar6);
          *piVar1 = *piVar1 + -1;
          if (*piVar1 == 0) {
            plVar5 = plVar6 + -1;
            if (plVar6 == (longlong *)0x0) {
              plVar5 = plVar8;
            }
            if (plVar5 != (longlong *)0x0) {
              (**(code **)*plVar5)(plVar5,1);
            }
          }
        }
      }
    }
    FUN_1800432f0(param_1);
  }
  return;
}


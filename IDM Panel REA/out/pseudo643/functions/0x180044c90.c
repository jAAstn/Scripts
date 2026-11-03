// rea decompile_all
// name: FUN_180044c90
// address: 0x180044c90
// body: available
// range: 0x180044c90-0x180044dac inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180044c90(longlong *param_1,int param_2)

{
  int *piVar1;
  longlong lVar2;
  longlong *plVar3;
  longlong *plVar4;
  longlong *plVar5;
  longlong *plVar6;
  longlong *plVar7;
  
  plVar5 = (longlong *)*param_1;
  plVar7 = (longlong *)0x0;
  if (plVar5 != param_1) {
    plVar4 = plVar5 + -0x11;
    if (plVar5 == (longlong *)0x0) {
      plVar4 = plVar7;
    }
    plVar5 = plVar7;
    if (plVar4 != (longlong *)0x0) {
      do {
        plVar3 = (longlong *)plVar4[0x11];
        plVar6 = plVar7;
        if ((plVar3 != param_1) && (plVar6 = plVar3 + -0x11, plVar3 == (longlong *)0x0)) {
          plVar6 = plVar7;
        }
        if (*(int *)((longlong)*(int *)(plVar4[1] + 8) + 0x34 + (longlong)plVar4) == param_2) {
          (**(code **)(*plVar4 + 0x90))(plVar4,1);
          if (plVar4[0x13] != 0) {
            plVar3 = (longlong *)plVar4[0x12];
            lVar2 = plVar4[0x11];
            *plVar3 = lVar2;
            *(longlong **)(lVar2 + 8) = plVar3;
            plVar4[0x13] = 0;
            *(int *)(param_1 + 2) = (int)param_1[2] + -1;
            plVar4 = (longlong *)((longlong)*(int *)(plVar4[1] + 8) + 0x10 + (longlong)plVar4);
            piVar1 = (int *)((longlong)*(int *)(*plVar4 + 4) + (longlong)plVar4);
            *piVar1 = *piVar1 + -1;
            if (*piVar1 == 0) {
              plVar3 = plVar4 + -1;
              if (plVar4 == (longlong *)0x0) {
                plVar3 = plVar7;
              }
              if (plVar3 != (longlong *)0x0) {
                (**(code **)*plVar3)(plVar3,1);
              }
              plVar5 = (longlong *)(ulonglong)((int)plVar5 + 1);
            }
          }
        }
        plVar4 = plVar6;
      } while (plVar6 != (longlong *)0x0);
      if ((int)plVar5 != 0) {
        FUN_180044fc0(param_1);
      }
    }
  }
  return;
}


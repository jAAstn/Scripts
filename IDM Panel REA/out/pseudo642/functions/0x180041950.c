// rea decompile_all
// name: FUN_180041950
// address: 0x180041950
// body: available
// range: 0x180041950-0x180041a3d inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Ghidra Listing reports a terminal call at 0x180041a33 to 0x18001c290 FUN_18001c290 (external=false, thunk=false, hasNoReturn=false); fallthrough is excluded by Ghidra's flow model. The reason for the terminal flow is not established by this observation.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180041950(longlong param_1)

{
  int *piVar1;
  ulonglong uVar2;
  longlong *plVar3;
  ulonglong uVar4;
  longlong lVar5;
  longlong *plVar6;
  longlong *plVar7;
  
  if (*(longlong *)(param_1 + 0x10) != 0) {
    if (*(int *)(param_1 + 0x54) != 0) {
      piVar1 = (int *)(*(longlong *)(param_1 + 0x10) + 0x20);
      *piVar1 = *piVar1 + -1;
    }
    uVar4 = *(ulonglong *)(param_1 + 0x230);
    uVar2 = uVar4 + (longlong)*(int *)(param_1 + 0x238) * 0x28;
    for (; uVar4 < uVar2; uVar4 = uVar4 + 0x28) {
      lVar5 = *(longlong *)(param_1 + 0x10);
      if (*(char *)(uVar4 + 0x10) != '\0') {
        *(undefined1 *)(uVar4 + 0x10) = 0;
        piVar1 = (int *)(lVar5 + 0x1c);
        *piVar1 = *piVar1 + -1;
      }
    }
    lVar5 = FUN_1800039c0((longlong *)(param_1 + 0x3d8));
    if ((lVar5 != 0) && ((longlong *)(lVar5 + -8) != (longlong *)0x0)) {
      plVar6 = (longlong *)(lVar5 + -8);
      do {
        plVar3 = (longlong *)plVar6[1];
        if (plVar3 == (longlong *)(param_1 + 0x3d8)) {
          FUN_1800424a0(*(undefined8 **)(param_1 + 0x10),plVar6,8);
          break;
        }
        plVar7 = plVar3 + -1;
        if (plVar3 == (longlong *)0x0) {
          plVar7 = (longlong *)0x0;
        }
        FUN_1800424a0(*(undefined8 **)(param_1 + 0x10),plVar6,8);
        plVar6 = plVar7;
      } while (plVar7 != (longlong *)0x0);
    }
    if (*(char *)(param_1 + 0x3f0) == '\x02') {
      FUN_18001c290(*(longlong *)(param_1 + 0x18));
      return;
    }
  }
  return;
}


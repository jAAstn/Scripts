// rea decompile_all
// name: FUN_1800432f0
// address: 0x1800432f0
// body: available
// range: 0x1800432f0-0x180043396 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_1800432f0(longlong *param_1)

{
  longlong *plVar1;
  longlong *plVar2;
  uint uVar3;
  DWORD DVar4;
  uint uVar5;
  
  DVar4 = GetTickCount();
  plVar1 = (longlong *)*param_1;
  if (plVar1 == param_1) {
    *(undefined4 *)(param_1 + 4) = 0xffffffff;
  }
  else {
    plVar2 = plVar1 + -0x11;
    uVar3 = 0xffffffff;
    if (plVar1 == (longlong *)0x0) {
      plVar2 = (longlong *)0x0;
    }
    while (uVar5 = uVar3, plVar2 != (longlong *)0x0) {
      uVar5 = *(int *)((longlong)plVar2 + 0xac) - DVar4;
      if ((int)uVar5 < 6) {
        *(undefined4 *)(param_1 + 4) = 0;
        *(DWORD *)((longlong)param_1 + 0x24) = DVar4;
        return;
      }
      if (uVar3 <= uVar5) {
        uVar5 = uVar3;
      }
      plVar1 = (longlong *)plVar2[0x11];
      if (plVar1 == param_1) break;
      plVar2 = plVar1 + -0x11;
      uVar3 = uVar5;
      if (plVar1 == (longlong *)0x0) {
        plVar2 = (longlong *)0x0;
      }
    }
    *(uint *)(param_1 + 4) = uVar5;
    if (-1 < (int)uVar5) {
      *(uint *)((longlong)param_1 + 0x24) = uVar5 + DVar4;
      return;
    }
  }
  return;
}


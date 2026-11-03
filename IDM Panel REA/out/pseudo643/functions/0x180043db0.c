// rea decompile_all
// name: FUN_180043db0
// address: 0x180043db0
// body: available
// range: 0x180043db0-0x180043e59 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


longlong * FUN_180043db0(longlong *param_1)

{
  longlong *plVar1;
  longlong *plVar2;
  DWORD DVar3;
  uint uVar4;
  uint uVar5;
  longlong *plVar6;
  
  if ((*(int *)((longlong)param_1 + 0x1c) == 0) && ((int)param_1[4] == 0)) {
    return (longlong *)0xffffffff;
  }
  DVar3 = GetTickCount();
  if (*(int *)((longlong)param_1 + 0x1c) == 0) {
    uVar5 = 0xffffffff;
  }
  else {
    uVar5 = (int)param_1[3] - DVar3;
  }
  plVar1 = (longlong *)*param_1;
  plVar6 = (longlong *)0x0;
  plVar2 = plVar6;
  if ((plVar1 != param_1) && (plVar2 = plVar1 + -1, plVar1 == (longlong *)0x0)) {
    plVar2 = plVar6;
  }
  while (0 < (int)uVar5) {
    if (plVar2 == (longlong *)0x0) goto LAB_180043e4e;
    if ((*(int *)((longlong)plVar2 + 0x354) != 0) &&
       (uVar4 = (int)plVar2[0x6b] - DVar3, (int)uVar4 < (int)uVar5)) {
      uVar5 = uVar4;
    }
    plVar1 = (longlong *)plVar2[1];
    plVar2 = plVar6;
    if ((plVar1 != param_1) && (plVar2 = plVar1 + -1, plVar1 == (longlong *)0x0)) {
      plVar2 = plVar6;
    }
  }
  if (uVar5 == 0xffffffff) {
LAB_180043e4e:
    plVar6 = (longlong *)(ulonglong)uVar5;
  }
  return plVar6;
}


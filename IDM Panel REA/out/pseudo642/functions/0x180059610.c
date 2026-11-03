// rea decompile_all
// name: FUN_180059610
// address: 0x180059610
// body: available
// range: 0x180059610-0x1800596c9 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_180059610(longlong param_1)

{
  LPVOID *ppvVar1;
  longlong *plVar2;
  undefined8 uVar3;
  longlong *plVar4;
  ulonglong uVar5;
  longlong *plVar6;
  
  ppvVar1 = (LPVOID *)(param_1 + 0x20b8);
  plVar6 = (longlong *)(DAT_180084840 + 0x2088);
  uVar3 = FUN_180003dd0(ppvVar1);
  if ((char)uVar3 == '\0') {
    return uVar3;
  }
  FUN_180003ff0((longlong *)ppvVar1);
  plVar4 = (longlong *)FUN_180003ff0((longlong *)ppvVar1);
  plVar2 = (longlong *)*plVar6;
  if (plVar2 != plVar6) {
    do {
      if (plVar2 == (longlong *)0x0) break;
      if (*(int *)((longlong)plVar2 + 0x54) != 0) {
        uVar5 = FUN_180003ff0((longlong *)ppvVar1);
        if ((char)uVar5 == '\0') {
          *(undefined4 *)((longlong)plVar2 + 0x24) = 0;
          **(undefined1 **)((longlong)plVar2 + 0x1c) = 0;
          *(undefined4 *)((longlong)plVar2 + 0x3c) = 0;
          **(undefined1 **)((longlong)plVar2 + 0x34) = 0;
        }
        else {
          *(undefined1 *)((longlong)plVar2 + 0x1a) = 1;
        }
      }
      plVar4 = (longlong *)*plVar2;
      plVar6 = plVar2 + 2;
      plVar2 = plVar4;
    } while (plVar4 != (longlong *)*plVar6);
  }
  return CONCAT71((int7)((ulonglong)plVar4 >> 8),1);
}


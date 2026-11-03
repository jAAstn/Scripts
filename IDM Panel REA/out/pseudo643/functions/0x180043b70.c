// rea decompile_all
// name: FUN_180043b70
// address: 0x180043b70
// body: available
// range: 0x180043b70-0x180043c7b inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180043b70(longlong *param_1,short *param_2)

{
  uint *puVar1;
  uint uVar2;
  longlong *plVar3;
  longlong *plVar4;
  longlong lVar5;
  uint *puVar6;
  
  plVar4 = (longlong *)FUN_180038370(param_1);
  if (plVar4 != (longlong *)0x0) {
    do {
      if ((char)plVar4[0x57] == '\x01') {
        puVar6 = (uint *)plVar4[0x1f];
        puVar1 = puVar6 + (longlong)(int)plVar4[0x20] * 10;
        for (; puVar6 < puVar1; puVar6 = puVar6 + 10) {
          if ((((short)puVar6[1] == *param_2) && (uVar2 = *(uint *)(param_2 + 10), uVar2 != 0)) &&
             (puVar6[5] != uVar2)) {
            puVar6[5] = uVar2;
            FUN_180041c30((longlong)plVar4,*puVar6,1,0);
          }
        }
      }
      do {
        plVar3 = (longlong *)plVar4[1];
        if (plVar3 == param_1) {
          return;
        }
        plVar4 = plVar3 + -1;
        if (plVar3 == (longlong *)0x0) {
          plVar4 = (longlong *)0x0;
        }
        if (plVar4 == (longlong *)0x0) {
          return;
        }
        lVar5 = FUN_1800015f8(plVar4,0,0x1800881f0,0x180088218,0);
      } while (lVar5 == 0);
      plVar4 = (longlong *)FUN_1800015f8(plVar4,0,0x1800881f0,0x180088218,0);
    } while (plVar4 != (longlong *)0x0);
  }
  return;
}


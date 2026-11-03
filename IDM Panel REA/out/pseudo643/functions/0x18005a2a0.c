// rea decompile_all
// name: FUN_18005a2a0
// address: 0x18005a2a0
// body: available
// range: 0x18005a2a0-0x18005a3a8 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


longlong * FUN_18005a2a0(longlong *param_1)

{
  longlong lVar1;
  bool bVar2;
  ushort *puVar3;
  ushort uVar4;
  ushort *puVar6;
  longlong lVar7;
  ushort *puVar5;
  
  lVar7 = param_1[1];
  bVar2 = FUN_18005a3b0(lVar7);
  if (!bVar2) {
    lVar1 = *param_1;
    puVar3 = (ushort *)0x0;
    puVar5 = puVar3;
    puVar6 = puVar3;
    if (lVar7 != 0) {
      puVar6 = (ushort *)
               ((lVar7 - (ulonglong)*(uint *)(lVar1 + 4) * (ulonglong)*(ushort *)(lVar7 + 0xc)) +
               -0x10);
      if (puVar6 != (ushort *)0x0) {
        puVar3 = (ushort *)(ulonglong)*puVar6;
        puVar5 = (ushort *)(ulonglong)(ushort)(*(short *)(lVar7 + 0xc) + 1);
      }
    }
    if ((ushort)puVar3 < *(ushort *)(lVar1 + 0x3a)) {
      while( true ) {
        if (puVar6 != (ushort *)0x0) {
          if ((ushort)puVar5 < puVar6[3]) {
            do {
              lVar7 = (longlong)puVar6 + (longlong)puVar5 * (ulonglong)*(uint *)(lVar1 + 4) + 0x10;
              if (*(int *)(lVar7 + 8) != 0) {
                param_1[1] = lVar7;
                return param_1;
              }
              uVar4 = (short)puVar5 + 1;
              puVar5 = (ushort *)(ulonglong)uVar4;
            } while (uVar4 < puVar6[3]);
          }
          puVar3 = (ushort *)(ulonglong)(ushort)((short)puVar3 + 1);
        }
        puVar5 = (ushort *)0x0;
        if (*(ushort *)(lVar1 + 0x3a) <= (ushort)puVar3) break;
        while( true ) {
          puVar6 = *(ushort **)(*(longlong *)(lVar1 + 0x18) + (longlong)puVar3 * 8);
          if ((puVar6 != (ushort *)0x0) && (puVar6[2] < puVar6[1])) break;
          uVar4 = (short)puVar3 + 1;
          puVar3 = (ushort *)(ulonglong)uVar4;
          if (*(ushort *)(lVar1 + 0x3a) <= uVar4) goto LAB_18005a383;
        }
      }
    }
LAB_18005a383:
    param_1[1] = -1;
  }
  return param_1;
}


// rea decompile_all
// name: FUN_18000fb30
// address: 0x18000fb30
// body: available
// range: 0x18000fb30-0x18000fb89 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_18000fb30(byte *param_1,longlong param_2,ulonglong param_3)

{
  byte *pbVar1;
  undefined1 auVar2 [16];
  byte bVar3;
  ulonglong uVar4;
  ulonglong uVar5;
  byte bVar6;
  longlong lVar7;
  
  uVar5 = (param_3 ^ 0x175) * 0xcde7;
  pbVar1 = param_1 + param_3;
  auVar2._8_8_ = 0;
  auVar2._0_8_ = uVar5;
  uVar4 = SUB168(ZEXT816(0xf83e0f83e0f83e1) * auVar2,0);
  uVar5 = uVar5 / 0x21;
  if (param_1 < pbVar1) {
    lVar7 = param_2 - (longlong)param_1;
    do {
      bVar6 = (byte)uVar5;
      bVar3 = bVar6 ^ *param_1;
      param_1[lVar7] = bVar3;
      param_1 = param_1 + 1;
      bVar3 = bVar3 << (bVar6 & 7) | bVar3 >> 8 - (bVar6 & 7);
      uVar4 = (ulonglong)bVar3;
      uVar5 = (ulonglong)(bVar6 ^ bVar3);
    } while (param_1 < pbVar1);
  }
  return uVar4;
}


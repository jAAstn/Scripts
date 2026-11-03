// rea decompile_all
// name: FUN_18000e7a0
// address: 0x18000e7a0
// body: available
// range: 0x18000e7a0-0x18000e853 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


int FUN_18000e7a0(byte *param_1,longlong param_2,byte *param_3,longlong param_4)

{
  byte bVar1;
  byte bVar2;
  byte *pbVar3;
  byte *pbVar4;
  byte *pbVar5;
  byte *pbVar6;
  byte *pbVar7;
  
  pbVar7 = (byte *)0xffffffffffffffff;
  if (param_2 == 0) {
    return 0;
  }
  if (-1 < param_4) {
    pbVar7 = param_3 + param_4;
  }
  pbVar3 = param_1;
  if (param_3 < pbVar7) {
    pbVar5 = param_3 + 1;
    do {
      if (param_1 + param_2 + -1 <= pbVar3) break;
      bVar2 = *param_3;
      pbVar6 = pbVar5 + 1;
      pbVar4 = param_3 + 1;
      if (bVar2 == 0) break;
      if ((((bVar2 == 0x25) && (pbVar6 < pbVar7)) &&
          (bVar1 = *pbVar4, -1 < (char)(&DAT_18006aa10)[bVar1])) &&
         (-1 < (char)(&DAT_18006aa10)[*pbVar6])) {
        pbVar4 = param_3 + 3;
        bVar2 = (&DAT_18006aa10)[bVar1] << 4 | (&DAT_18006aa10)[*pbVar6];
        pbVar6 = pbVar5 + 3;
      }
      *pbVar3 = bVar2;
      pbVar3 = pbVar3 + 1;
      param_3 = pbVar4;
      pbVar5 = pbVar6;
    } while (pbVar4 < pbVar7);
  }
  *pbVar3 = 0;
  return (int)pbVar3 - (int)param_1;
}


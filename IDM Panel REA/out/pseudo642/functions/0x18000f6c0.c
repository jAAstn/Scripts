// rea decompile_all
// name: FUN_18000f6c0
// address: 0x18000f6c0
// body: available
// range: 0x18000f6c0-0x18000f74f inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


int FUN_18000f6c0(byte *param_1,longlong *param_2,uint param_3)

{
  byte bVar1;
  bool bVar2;
  longlong lVar3;
  longlong lVar4;
  byte *pbVar5;
  byte *pbVar6;
  
  if (param_3 == 0) {
    pbVar5 = (byte *)0xffffffffffffffff;
  }
  else {
    pbVar5 = param_1 + param_3;
  }
  if ((param_1 < pbVar5) && (*param_1 == 0x2d)) {
    bVar2 = true;
    pbVar6 = param_1 + 1;
  }
  else {
    bVar2 = false;
    pbVar6 = param_1;
  }
  lVar4 = 0;
  while ((pbVar6 < pbVar5 && (bVar1 = *pbVar6, (byte)(&DAT_18006aa10)[bVar1] < 10))) {
    pbVar6 = pbVar6 + 1;
    lVar4 = (ulonglong)(byte)(&DAT_18006aa10)[bVar1] + lVar4 * 10;
  }
  lVar3 = -lVar4;
  if (!bVar2) {
    lVar3 = lVar4;
  }
  *param_2 = lVar3;
  return (int)pbVar6 - (int)param_1;
}


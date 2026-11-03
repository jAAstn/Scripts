// rea decompile_all
// name: FUN_18000e860
// address: 0x18000e860
// body: available
// range: 0x18000e860-0x18000e952 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_18000e860(undefined8 *param_1,char param_2)

{
  byte bVar1;
  bool bVar2;
  byte bVar3;
  uint uVar4;
  byte bVar5;
  ulonglong uVar6;
  uint uVar7;
  ulonglong uVar8;
  byte *pbVar9;
  
  pbVar9 = (byte *)*param_1;
  uVar6 = 0;
  bVar5 = 0;
  bVar3 = *pbVar9;
  uVar8 = uVar6;
  if (bVar3 != 0) {
    do {
      uVar4 = (uint)uVar6;
      if ((param_2 == '\0') || (bVar3 != 0x2b)) {
        bVar2 = false;
        if ((bVar3 == 0x25) && (bVar1 = (&DAT_18006aa10)[pbVar9[uVar4 + 1]], -1 < (char)bVar1)) {
          if (-1 < (char)(&DAT_18006aa10)[pbVar9[uVar4 + 2]]) {
            bVar3 = bVar1 << 4 | (&DAT_18006aa10)[pbVar9[uVar4 + 2]];
            bVar5 = bVar5 | (bVar1 & 0xf) >> 3;
            uVar4 = uVar4 + 2;
          }
        }
      }
      else {
        bVar2 = true;
        bVar3 = 0x20;
      }
      if (((uint)uVar8 < uVar4) || (bVar2)) {
        pbVar9[uVar8] = bVar3;
      }
      pbVar9 = (byte *)*param_1;
      uVar6 = (ulonglong)(uVar4 + 1);
      uVar7 = (uint)uVar8 + 1;
      bVar3 = pbVar9[uVar6];
      uVar8 = (ulonglong)uVar7;
    } while (bVar3 != 0);
    if (uVar7 < uVar4 + 1) {
      if (uVar7 < *(uint *)(param_1 + 1)) {
        *(uint *)(param_1 + 1) = uVar7;
        pbVar9[uVar7] = 0;
      }
      if ((*(char *)(param_1 + 2) == '\0') && (bVar5 != 0)) {
        uVar4 = FUN_180009050((char *)*param_1,*(int *)(param_1 + 1));
        *(char *)(param_1 + 2) = (char)uVar4 + '\x01';
      }
    }
  }
  return;
}


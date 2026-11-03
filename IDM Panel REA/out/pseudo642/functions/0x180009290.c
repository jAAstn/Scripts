// rea decompile_all
// name: FUN_180009290
// address: 0x180009290
// body: available
// range: 0x180009290-0x180009399 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


byte * FUN_180009290(byte *param_1,byte *param_2,byte *param_3)

{
  byte bVar1;
  byte bVar2;
  byte *pbVar3;
  byte bVar4;
  byte bVar5;
  int iVar6;
  byte bVar7;
  byte *pbVar8;
  
  if (((param_1 == (byte *)0x0) || (param_2 == (byte *)0x0)) || (bVar1 = *param_2, bVar1 == 0)) {
    return (byte *)0x0;
  }
  bVar5 = 0xff;
  if ((byte)((bVar1 | 0x20) + 0x9f) < 0x1a) {
    bVar5 = 0xdf;
  }
joined_r0x0001800092d8:
  do {
    while( true ) {
      if (param_3 <= param_1) {
        return (byte *)0x0;
      }
      if ((bVar5 & (bVar1 ^ *param_1)) == 0) break;
      param_1 = param_1 + 1;
    }
    pbVar3 = param_1;
    pbVar8 = param_2;
    if (param_1 == (byte *)0x0) {
      return (byte *)0x0;
    }
    do {
      if (param_3 <= pbVar3) {
LAB_180009371:
        if (*pbVar8 != 0) {
          if (param_3 <= pbVar3) {
            return (byte *)0x0;
          }
          if (*pbVar3 == 0) {
            return (byte *)0x0;
          }
          param_1 = param_1 + 1;
          goto joined_r0x0001800092d8;
        }
        break;
      }
      bVar4 = *pbVar3;
      bVar2 = *pbVar8;
      bVar7 = bVar4 + 0x20;
      if (0x19 < (byte)(bVar4 + 0xbf)) {
        bVar7 = bVar4;
      }
      bVar4 = bVar2 + 0x20;
      if (0x19 < (byte)(bVar2 + 0xbf)) {
        bVar4 = bVar2;
      }
      if (bVar7 != bVar4) goto LAB_180009371;
      pbVar8 = pbVar8 + 1;
      pbVar3 = pbVar3 + 1;
    } while (*pbVar8 != 0);
    iVar6 = (int)param_1;
    if (0 < (int)pbVar3 - iVar6) {
      return param_1;
    }
    param_1 = param_1 + 1;
    if ((int)pbVar3 == iVar6) {
      return (byte *)0x0;
    }
  } while( true );
}


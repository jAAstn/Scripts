// rea decompile_all
// name: FUN_18000e7f0
// address: 0x18000e7f0
// body: available
// range: 0x18000e7f0-0x18000e8b1 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


int FUN_18000e7f0(byte *param_1,longlong param_2,byte *param_3,longlong param_4)

{
  byte *pbVar1;
  char cVar2;
  byte bVar3;
  byte *pbVar4;
  byte *pbVar5;
  byte *pbVar6;
  
  pbVar6 = (byte *)0xffffffffffffffff;
  if (param_2 == 0) {
    return 0;
  }
  if (-1 < param_4) {
    pbVar6 = param_3 + param_4;
  }
  pbVar4 = param_1;
joined_r0x00018000e829:
  do {
    if ((pbVar6 <= param_3) || (param_1 + param_2 + -1 <= pbVar4)) {
LAB_18000e88e:
      *pbVar4 = 0;
      return (int)pbVar4 - (int)param_1;
    }
    bVar3 = *param_3;
    pbVar5 = param_3 + 1;
    if (bVar3 == 0) goto LAB_18000e88e;
    if ((bVar3 == 0x3d) && (param_3 + 2 < pbVar6)) {
      cVar2 = (&DAT_18006e960)[*pbVar5];
      if ((cVar2 < '\0') || ((char)(&DAT_18006e960)[param_3[2]] < '\0')) {
        if (cVar2 == -3) {
          do {
            pbVar1 = pbVar5 + 1;
            pbVar5 = pbVar5 + 1;
            param_3 = pbVar5;
          } while ((char)(&DAT_18006e960)[*pbVar1] < -1);
          goto joined_r0x00018000e829;
        }
      }
      else {
        bVar3 = cVar2 << 4 | (&DAT_18006e960)[param_3[2]];
        pbVar5 = param_3 + 3;
      }
    }
    *pbVar4 = bVar3;
    pbVar4 = pbVar4 + 1;
    param_3 = pbVar5;
  } while( true );
}


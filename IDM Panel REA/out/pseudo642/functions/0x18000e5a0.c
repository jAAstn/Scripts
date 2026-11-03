// rea decompile_all
// name: FUN_18000e5a0
// address: 0x18000e5a0
// body: available
// range: 0x18000e5a0-0x18000e6c5 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


int FUN_18000e5a0(byte *param_1,longlong param_2,byte *param_3,longlong param_4)

{
  byte *pbVar1;
  byte bVar2;
  byte bVar3;
  byte *pbVar4;
  byte *pbVar5;
  byte bVar6;
  char cVar7;
  char cVar8;
  bool bVar9;
  
  pbVar5 = (byte *)0xffffffffffffffff;
  if (param_2 == 0) {
    return 0;
  }
  if (-1 < param_4) {
    pbVar5 = param_3 + param_4;
  }
  bVar3 = 0;
  cVar7 = '\0';
  pbVar4 = param_1;
  if (param_3 < pbVar5) {
    do {
      cVar8 = cVar7;
      bVar6 = bVar3;
      if ((param_1 + param_2 + -1 <= pbVar4) || (*param_3 == 0)) break;
      bVar6 = (&DAT_18006ab10)[*param_3];
      param_3 = param_3 + 1;
      if ((char)bVar6 < '\0') {
        bVar9 = bVar6 == 0xff;
        bVar6 = bVar3;
        if (bVar9) break;
        cVar7 = (&DAT_18006ab10)[*param_3];
        while (cVar7 < -1) {
          pbVar1 = param_3 + 1;
          param_3 = param_3 + 1;
          cVar7 = (&DAT_18006ab10)[*pbVar1];
        }
        bVar6 = 0;
        cVar8 = '\0';
      }
      else {
        cVar8 = cVar7 + '\x01';
        if (cVar7 == '\x01') {
          bVar2 = (char)bVar6 >> 4;
          bVar3 = bVar3 << 2;
        }
        else {
          if (cVar7 != '\x02') {
            if (cVar7 == '\x03') {
              *pbVar4 = bVar3 << 6 | bVar6;
              pbVar4 = pbVar4 + 1;
              cVar8 = '\0';
            }
            goto LAB_18000e68e;
          }
          bVar2 = (char)bVar6 >> 2;
          bVar3 = bVar3 << 4;
        }
        *pbVar4 = bVar2 | bVar3;
        pbVar4 = pbVar4 + 1;
      }
LAB_18000e68e:
      cVar7 = cVar8;
      bVar3 = bVar6;
    } while (param_3 < pbVar5);
    if ((cVar8 == '\x01') && (pbVar4 < param_1 + param_2 + -1)) {
      *pbVar4 = bVar6 << 2;
      pbVar4 = pbVar4 + 1;
    }
  }
  *pbVar4 = 0;
  return (int)pbVar4 - (int)param_1;
}


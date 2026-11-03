// rea decompile_all
// name: FUN_180007ae0
// address: 0x180007ae0
// body: available
// range: 0x180007ae0-0x180007b7e inclusive
// range: 0x180007b80-0x180007bbe inclusive
// non_contiguous: true
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


int FUN_180007ae0(undefined8 *param_1,ushort param_2)

{
  ushort *puVar1;
  uint uVar2;
  bool bVar3;
  ushort *puVar4;
  ushort *puVar5;
  ushort uVar6;
  int iVar7;
  
  uVar2 = *(uint *)(param_1 + 1);
  if (uVar2 != 0) {
    if ((*(char *)((longlong)param_1 + 0x11) == '\0') || (0x19 < (ushort)((param_2 | 0x20) - 0x61)))
    {
      bVar3 = false;
    }
    else {
      bVar3 = true;
    }
    if (0 < (int)uVar2) {
      puVar4 = (ushort *)*param_1;
      iVar7 = 0;
      puVar1 = puVar4 + uVar2;
      if (bVar3) {
        uVar6 = 0xffff;
        if ((ushort)((param_2 | 0x20) - 0x61) < 0x1a) {
          uVar6 = 0xffdf;
          iVar7 = 0;
        }
        while (puVar5 = puVar4, puVar4 < puVar1) {
          while (puVar4 = puVar5 + 1, (uVar6 & (param_2 ^ *puVar5)) != 0) {
            puVar5 = puVar4;
            if (puVar1 <= puVar4) {
              return iVar7;
            }
          }
          *puVar5 = 0x5f;
          iVar7 = iVar7 + 1;
        }
      }
      else {
        while (puVar5 = puVar4, puVar4 < puVar1) {
          while (puVar4 = puVar5 + 1, *puVar5 != param_2) {
            puVar5 = puVar4;
            if (puVar1 <= puVar4) {
              return iVar7;
            }
          }
          *puVar5 = 0x5f;
          iVar7 = iVar7 + 1;
        }
      }
      return iVar7;
    }
  }
  return 0;
}


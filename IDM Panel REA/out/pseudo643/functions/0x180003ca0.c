// rea decompile_all
// name: FUN_180003ca0
// address: 0x180003ca0
// body: available
// range: 0x180003ca0-0x180003dae inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


int FUN_180003ca0(uint *param_1,byte *param_2,byte *param_3,byte *param_4)

{
  int iVar1;
  ulonglong uVar2;
  byte bVar3;
  uint uVar4;
  byte *pbVar5;
  byte *pbVar6;
  uint local_18 [4];
  
  pbVar6 = param_4;
  uVar2 = FUN_180003db0(local_18,param_3,param_4);
  if ((uVar2 >> 0x1f & 1) == 0) {
    pbVar5 = param_3 + (uVar2 & 0xffffffff);
    bVar3 = (byte)local_18[0] & 7;
    *param_1 = local_18[0] >> 3;
    *param_2 = bVar3;
    iVar1 = (int)uVar2;
    if ((local_18[0] & 7) == 0) {
      uVar2 = FUN_180003e10((ulonglong *)(param_2 + 8),pbVar5,pbVar6);
      uVar4 = (uint)uVar2;
      if ((uVar2 >> 0x1f & 1) == 0) {
LAB_180003da9:
        return iVar1 + uVar4;
      }
    }
    else if (bVar3 == 1) {
      if (pbVar5 + 8 <= param_4) {
        *(undefined8 *)(param_2 + 8) = *(undefined8 *)pbVar5;
        return iVar1 + 8;
      }
    }
    else if (bVar3 == 2) {
      uVar2 = FUN_180003db0((uint *)(param_2 + 0x10),pbVar5,pbVar6);
      if ((uVar2 >> 0x1f & 1) == 0) {
        uVar4 = *(int *)(param_2 + 0x10) + (int)uVar2;
        *(byte **)(param_2 + 8) = pbVar5 + (uVar2 & 0xffffffff);
        if (pbVar5 + uVar4 <= param_4) goto LAB_180003da9;
      }
    }
    else if ((bVar3 == 5) && (pbVar5 + 4 <= pbVar6)) {
      *(undefined4 *)(param_2 + 8) = *(undefined4 *)pbVar5;
      return iVar1 + 4;
    }
  }
  return -1;
}


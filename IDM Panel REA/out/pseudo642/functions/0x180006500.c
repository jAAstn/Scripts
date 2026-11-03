// rea decompile_all
// name: FUN_180006500
// address: 0x180006500
// body: available
// range: 0x180006500-0x1800066b8 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


int FUN_180006500(longlong *param_1,ushort param_2,undefined8 param_3)

{
  byte *pbVar1;
  uint uVar2;
  bool bVar3;
  int iVar4;
  byte *pbVar5;
  byte bVar6;
  byte bVar7;
  byte *pbVar8;
  ushort uVar9;
  byte local_res8;
  byte local_res9 [31];
  byte local_18;
  byte local_17 [15];
  
  local_res8 = (byte)param_3;
  uVar2 = *(uint *)(param_1 + 1);
  if (uVar2 == 0) {
    return 0;
  }
  if ((*(char *)((longlong)param_1 + 0x11) == '\0') || (0x19 < (ushort)((param_2 | 0x20) - 0x61))) {
    bVar3 = false;
  }
  else {
    bVar3 = true;
  }
  bVar6 = (byte)param_2;
  if (((char)param_1[2] != '\x02') || (uVar9 = (ushort)param_3, (param_2 | uVar9) < 0x80)) {
    if ((int)uVar2 < 1) {
      return 0;
    }
    pbVar5 = (byte *)*param_1;
    iVar4 = 0;
    pbVar1 = pbVar5 + uVar2;
    if (bVar3) {
      bVar7 = 0xff;
      if ((byte)((bVar6 | 0x20) + 0x9f) < 0x1a) {
        iVar4 = 0;
        bVar7 = 0xdf;
      }
      while (pbVar8 = pbVar5, pbVar5 < pbVar1) {
        while (pbVar5 = pbVar8 + 1, (bVar7 & (bVar6 ^ *pbVar8)) != 0) {
          pbVar8 = pbVar5;
          if (pbVar1 <= pbVar5) {
            return iVar4;
          }
        }
        *pbVar8 = local_res8;
        iVar4 = iVar4 + 1;
      }
    }
    else {
      while (pbVar8 = pbVar5, pbVar5 < pbVar1) {
        while (pbVar5 = pbVar8 + 1, *pbVar8 != bVar6) {
          pbVar8 = pbVar5;
          if (pbVar1 <= pbVar5) {
            return iVar4;
          }
        }
        *pbVar8 = local_res8;
        iVar4 = iVar4 + 1;
      }
    }
    return iVar4;
  }
  if (param_2 < 0x80) {
    pbVar5 = local_17;
  }
  else {
    bVar6 = bVar6 & 0x3f | 0x80;
    local_18 = (byte)(param_2 >> 6);
    if (param_2 < 0x800) {
      local_18 = local_18 | 0xc0;
      pbVar5 = local_17 + 1;
      local_17[0] = bVar6;
      goto LAB_1800065b6;
    }
    param_2 = (ushort)(byte)((byte)(param_2 >> 0xc) | 0xe0);
    local_17[0] = local_18 & 0x3f | 0x80;
    pbVar5 = local_17 + 2;
    local_17[1] = bVar6;
  }
  local_18 = (byte)param_2;
LAB_1800065b6:
  *pbVar5 = 0;
  if (uVar9 < 0x80) {
    pbVar5 = local_res9;
  }
  else {
    bVar7 = local_res8 & 0x3f | 0x80;
    bVar6 = (byte)(uVar9 >> 6);
    if (uVar9 < 0x800) {
      local_res8 = bVar6 | 0xc0;
      pbVar5 = local_res9 + 1;
      local_res9[0] = bVar7;
    }
    else {
      local_res8 = (byte)((ulonglong)param_3 >> 8) >> 4 | 0xe0;
      local_res9[0] = bVar6 & 0x3f | 0x80;
      pbVar5 = local_res9 + 2;
      local_res9[1] = bVar7;
    }
  }
  *pbVar5 = 0;
  iVar4 = FUN_1800066c0(param_1,(char *)&local_18,(char *)&local_res8);
  return iVar4;
}


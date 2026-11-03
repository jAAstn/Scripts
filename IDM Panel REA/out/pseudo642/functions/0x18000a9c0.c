// rea decompile_all
// name: FUN_18000a9c0
// address: 0x18000a9c0
// body: available
// range: 0x18000a9c0-0x18000ac45 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


longlong * FUN_18000a9c0(longlong *param_1,byte *param_2,uint param_3,undefined1 param_4)

{
  byte *pbVar1;
  longlong lVar2;
  uint uVar3;
  byte *pbVar4;
  uint uVar5;
  byte bVar6;
  ushort uVar7;
  uint uVar8;
  ulonglong uVar9;
  byte *pbVar10;
  byte bVar11;
  uint uVar12;
  uint local_res20 [2];
  
  uVar9 = 0;
  param_1[1] = 0;
  *param_1 = (longlong)&DAT_1800847c4;
  *(undefined1 *)(param_1 + 2) = param_4;
  *(undefined1 *)((longlong)param_1 + 0x11) = 0;
  if ((0 < (int)param_3) && (param_3 + 1 != 0)) {
    FUN_180005e30(param_1,param_3 + 1);
  }
  if (param_3 != 0) {
    lVar2 = *param_1;
    pbVar1 = param_2 + param_3;
    uVar12 = 0;
    uVar8 = uVar12;
    uVar5 = *(int *)((longlong)param_1 + 0xc) - 1;
    if (*(int *)((longlong)param_1 + 0xc) == 0) {
      uVar5 = uVar12;
    }
    while ((param_2 < pbVar1 && (uVar8 = (uint)uVar9, uVar8 < uVar5))) {
      bVar6 = *param_2;
      pbVar10 = param_2 + 1;
      if (bVar6 == 0) break;
      if (bVar6 == 0x5c) {
        local_res20[0] = (uint)(char)*pbVar10;
        uVar3 = 1;
        switch(local_res20[0]) {
        case 0x30:
        case 0x31:
        case 0x32:
        case 0x33:
          uVar3 = FUN_18000f650(pbVar10,(int *)local_res20,3,8);
          if (uVar3 == 0) {
            local_res20[0] = 0;
          }
          break;
        case 0x61:
          local_res20[0] = 7;
          break;
        case 0x62:
          local_res20[0] = 8;
          break;
        case 0x66:
          local_res20[0] = 0xc;
          break;
        case 0x6e:
          local_res20[0] = 10;
          break;
        case 0x72:
          local_res20[0] = 0xd;
          break;
        case 0x74:
          local_res20[0] = 9;
          break;
        case 0x75:
          pbVar10 = param_2 + 2;
          uVar3 = FUN_18000f650(pbVar10,(int *)local_res20,4,0x10);
          if ((uVar3 != 4) || (0xd7ff < local_res20[0])) {
            local_res20[0] = uVar12;
          }
          break;
        case 0x76:
          local_res20[0] = 0xb;
          break;
        case 0x78:
          pbVar10 = param_2 + 2;
          uVar3 = FUN_18000f650(pbVar10,(int *)local_res20,2,0x10);
          if (uVar3 != 2) {
            local_res20[0] = uVar12;
          }
        }
        pbVar10 = pbVar10 + uVar3;
        bVar6 = (byte)local_res20[0];
        if (local_res20[0] < 0x80) {
          if (local_res20[0] != 0) {
            *(byte *)(uVar9 + lVar2) = bVar6;
            goto LAB_18000abfd;
          }
        }
        else {
          param_4 = 2;
          pbVar4 = (byte *)(uVar9 + lVar2);
          uVar7 = (ushort)local_res20[0];
          if (uVar7 < 0x80) {
            *pbVar4 = bVar6;
            uVar9 = (ulonglong)(uVar8 + 1);
          }
          else {
            bVar11 = bVar6 & 0x3f | 0x80;
            bVar6 = (byte)(uVar7 >> 6);
            if (uVar7 < 0x800) {
              *pbVar4 = bVar6 | 0xc0;
              pbVar4[1] = bVar11;
              uVar9 = (ulonglong)(uVar8 + 2);
            }
            else {
              *pbVar4 = (byte)(local_res20[0] >> 8) >> 4 | 0xe0;
              pbVar4[1] = bVar6 & 0x3f | 0x80;
              pbVar4[2] = bVar11;
              uVar9 = (ulonglong)(uVar8 + 3);
            }
          }
        }
      }
      else {
        *(byte *)(uVar9 + lVar2) = bVar6;
LAB_18000abfd:
        uVar9 = (ulonglong)(uVar8 + 1);
      }
      uVar8 = (uint)uVar9;
      param_2 = pbVar10;
    }
    uVar5 = *(int *)((longlong)param_1 + 0xc) - 1;
    if (*(int *)((longlong)param_1 + 0xc) == 0) {
      uVar5 = uVar12;
    }
    if (uVar8 <= uVar5) {
      *(uint *)(param_1 + 1) = uVar8;
      *(undefined1 *)((ulonglong)uVar8 + *param_1) = 0;
      *(undefined1 *)(param_1 + 2) = param_4;
    }
  }
  return param_1;
}


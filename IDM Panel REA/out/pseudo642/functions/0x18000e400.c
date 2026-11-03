// rea decompile_all
// name: FUN_18000e400
// address: 0x18000e400
// body: available
// range: 0x18000e400-0x18000e595 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


longlong * FUN_18000e400(longlong *param_1,byte *param_2,uint param_3,char param_4)

{
  byte *pbVar1;
  undefined1 *puVar2;
  uint uVar3;
  uint uVar4;
  undefined1 *puVar5;
  undefined1 *puVar6;
  undefined *puVar7;
  
  *param_1 = (longlong)&DAT_1800847c4;
  param_1[1] = 0;
  *(undefined2 *)(param_1 + 2) = 0;
  if (param_3 == 0) {
    return param_1;
  }
  uVar3 = FUN_180005e30(param_1,((param_3 + 2) / 3) * 4 + 1);
  if (uVar3 == 0) {
    return param_1;
  }
  puVar7 = &DAT_18006ac50;
  if (param_4 != '\0') {
    puVar7 = &DAT_18006ac10;
  }
  puVar5 = (undefined1 *)*param_1;
  for (uVar3 = param_3 / 3; uVar3 != 0; uVar3 = uVar3 - 1) {
    *puVar5 = puVar7[*param_2 >> 2];
    puVar5[1] = puVar7[(*param_2 & 3) * 0x10 + (uint)(param_2[1] >> 4)];
    puVar5[2] = puVar7[(uint)(param_2[2] >> 6) + (param_2[1] & 0xf) * 4];
    pbVar1 = param_2 + 2;
    param_2 = param_2 + 3;
    puVar5[3] = puVar7[*pbVar1 & 0x3f];
    puVar5 = puVar5 + 4;
  }
  puVar6 = puVar5;
  if (param_3 % 3 != 0) {
    puVar2 = puVar5 + 2;
    *puVar5 = puVar7[*param_2 >> 2];
    if (param_3 % 3 == 1) {
      puVar5[1] = puVar7[(ulonglong)(*param_2 & 3) * 0x10];
      puVar6 = puVar2;
      if (param_4 != '\0') goto LAB_18000e564;
      *puVar2 = 0x3d;
    }
    else {
      puVar5[1] = puVar7[(*param_2 & 3) * 0x10 + (uint)(param_2[1] >> 4)];
      puVar6 = puVar5 + 3;
      *puVar2 = puVar7[(ulonglong)(param_2[1] & 0xf) * 4];
      if (param_4 != '\0') goto LAB_18000e564;
    }
    puVar5[3] = 0x3d;
    puVar6 = puVar5 + 4;
  }
LAB_18000e564:
  uVar4 = (int)puVar6 - (int)*param_1;
  uVar3 = *(int *)((longlong)param_1 + 0xc) - 1;
  if (*(int *)((longlong)param_1 + 0xc) == 0) {
    uVar3 = 0;
  }
  if (uVar4 <= uVar3) {
    *(uint *)(param_1 + 1) = uVar4;
    *(undefined1 *)((ulonglong)uVar4 + *param_1) = 0;
  }
  return param_1;
}


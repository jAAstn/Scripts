// rea decompile_all
// name: FUN_18005e130
// address: 0x18005e130
// body: available
// range: 0x18005e130-0x18005e289 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


longlong * FUN_18005e130(longlong *param_1,byte *param_2,longlong param_3)

{
  byte *pbVar1;
  uint uVar2;
  uint uVar3;
  ulonglong uVar4;
  ulonglong uVar5;
  byte *pbVar6;
  byte *pbVar7;
  uint local_res10 [2];
  byte local_28 [8];
  byte *local_20;
  uint local_18;
  
  pbVar1 = param_2 + param_3;
  uVar3 = FUN_180003ca0(local_res10,local_28,param_2,pbVar1);
  pbVar6 = local_20;
  while ((local_20 = pbVar6, -1 < (int)uVar3 && (local_res10[0] != 0x13))) {
    param_2 = param_2 + uVar3;
    uVar3 = FUN_180003ca0(local_res10,local_28,param_2,pbVar1);
    pbVar6 = local_20;
  }
  if ((-1 < (int)uVar3) && (local_28[0] == 2)) {
    pbVar7 = pbVar6 + local_18;
    uVar3 = FUN_180003ca0(local_res10,local_28,pbVar6,pbVar7);
    pbVar1 = local_20;
    uVar2 = local_18;
    while ((-1 < (int)uVar3 && (local_res10[0] != 2))) {
      pbVar6 = pbVar6 + uVar3;
      local_20 = pbVar1;
      local_18 = uVar2;
      uVar3 = FUN_180003ca0(local_res10,local_28,pbVar6,pbVar7);
      pbVar1 = local_20;
      uVar2 = local_18;
    }
    if ((-1 < (int)uVar3) && (local_28[0] == 2)) {
      pbVar6 = pbVar1 + uVar2;
      uVar4 = FUN_180003db0(local_res10,pbVar1,pbVar6);
      if (((uVar4 >> 0x1f & 1) == 0) && (local_res10[0] == 0x32)) {
        uVar5 = FUN_180003db0(local_res10,pbVar1 + (uVar4 & 0xffffffff),pbVar6);
        if (((uVar5 >> 0x1f & 1) == 0) && (local_res10[0] == (uVar2 - (int)uVar5) - (int)uVar4)) {
          FUN_18000e520(param_1,pbVar1,uVar2,'\x01');
          return param_1;
        }
      }
    }
  }
  *(undefined2 *)(param_1 + 2) = 0;
  *param_1 = (longlong)&DAT_180089844;
  param_1[1] = 0;
  return param_1;
}


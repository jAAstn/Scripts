// rea decompile_all
// name: FUN_180036670
// address: 0x180036670
// body: available
// range: 0x180036670-0x180036a63 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_180036670(longlong param_1,longlong *param_2)

{
  uint uVar1;
  BSTR bstrString;
  bool bVar2;
  bool bVar3;
  char cVar4;
  longlong lVar5;
  int iVar6;
  undefined8 uVar7;
  undefined8 *puVar8;
  byte local_res8;
  uint local_res18 [2];
  undefined4 local_res20 [2];
  undefined4 local_128;
  uint local_124;
  undefined8 local_120;
  undefined *local_118;
  undefined8 local_110;
  longlong local_108;
  undefined8 local_f8;
  undefined8 uStack_f0;
  undefined8 local_e8;
  undefined8 uStack_e0;
  undefined8 local_d8;
  undefined8 uStack_d0;
  undefined8 local_c8;
  undefined8 uStack_c0;
  undefined8 local_b8;
  undefined8 uStack_b0;
  undefined8 local_a8;
  undefined8 uStack_a0;
  undefined8 local_98;
  undefined8 uStack_90;
  undefined8 local_88;
  undefined8 uStack_80;
  undefined8 local_78;
  undefined8 uStack_70;
  undefined8 local_68;
  undefined8 uStack_60;
  undefined8 local_58;
  undefined8 uStack_50;
  undefined8 local_48;
  undefined8 uStack_40;
  
  if (*(int *)(param_1 + 0x78) != 0) {
    return CONCAT71((uint7)(uint3)((uint)*(int *)(param_1 + 0x78) >> 8),1);
  }
  bVar3 = false;
  local_res8 = 0;
  if ((*(longlong *)(param_1 + 0x30) == 0) || (DAT_180084878 < 0x59)) {
    iVar6 = 0;
  }
  else {
    iVar6 = 1;
  }
  local_res18[0] = iVar6 << 9;
  local_f8 = 0;
  uStack_f0 = 0;
  local_e8 = 0;
  uStack_e0 = 0;
  local_d8 = 0;
  uStack_d0 = 0;
  local_c8 = 0;
  uStack_c0 = 0;
  local_b8 = 0;
  uStack_b0 = 0;
  local_a8 = 0;
  uStack_a0 = 0;
  local_98 = 0;
  uStack_90 = 0;
  local_88 = 0;
  uStack_80 = 0;
  local_78 = 0;
  uStack_70 = 0;
  local_68 = 0;
  uStack_60 = 0;
  local_58 = 0;
  uStack_50 = 0;
  local_48 = 0;
  uStack_40 = 0;
  local_res20[0] = 0;
  local_120 = 0;
  local_128 = 0;
  if (*(longlong *)(param_1 + 0x30) == 0) {
    uVar1 = *(uint *)(param_1 + 0x2c);
    if (-1 < (char)uVar1) {
      if (((*(int *)(param_1 + 0x60) < *(int *)(param_1 + 0x68)) &&
          (*(int *)(param_1 + 100) < *(int *)(param_1 + 0x6c))) || ((uVar1 & 4) != 0))
      goto LAB_180036763;
      *(uint *)(param_1 + 0x2c) = uVar1 | 0x80;
      *(undefined1 *)(param_1 + 0x20) = 1;
    }
    bVar3 = true;
    local_res8 = 1;
  }
LAB_180036763:
  if ((*(int *)(param_1 + 0x40) < *(int *)(param_1 + 0x48)) &&
     (*(int *)(param_1 + 0x44) < *(int *)(param_1 + 0x4c))) {
    bVar2 = true;
  }
  else {
    bVar2 = false;
  }
  local_108 = param_1 + 0x40;
  if (!bVar2) {
    local_108 = 0;
  }
  if ((*(int *)(param_1 + 0x60) < *(int *)(param_1 + 0x68)) &&
     (*(int *)(param_1 + 100) < *(int *)(param_1 + 0x6c))) {
    local_118 = &DAT_18006c628;
    if (!bVar3) {
      local_118 = (undefined *)(param_1 + 0x60);
    }
  }
  else {
    local_118 = (undefined *)0x0;
  }
  cVar4 = (**(code **)(*param_2 + 0x10))
                    (param_2,&local_f8,local_res20,&local_120,&local_128,local_res18);
  if (cVar4 != '\0') {
    if ((local_res18[0] >> 8 & 1) != 0) {
      FUN_180036b60(param_1);
    }
    local_124 = local_res18[0] | *(uint *)(param_1 + 0x2c);
    if (0x3f < DAT_180084878) {
      local_124 = (uint)*(ushort *)(*(longlong *)(*(longlong *)(param_1 + 0x18) + 0x18) + 0x488) <<
                  0x10 | local_124 & 0xffff;
    }
    if ((char)iVar6 == '\0') {
      local_110 = 0;
    }
    else {
      local_110 = *(undefined8 *)(param_1 + 0x30);
    }
    local_res18[0] = local_124;
    lVar5 = (*DAT_180084870)(*(undefined4 *)(param_1 + 0x28),local_124,param_1,
                             *(undefined8 *)(param_1 + 0x38),local_110,local_108,local_118,local_128
                             ,local_f8,uStack_f0,local_e8,uStack_e0,local_d8,uStack_d0,local_c8,
                             uStack_c0,local_b8,uStack_b0,local_a8,uStack_a0,0,local_120,local_98,
                             uStack_90,local_88,uStack_80,local_78,uStack_70,local_68,uStack_60,
                             local_58,uStack_50,local_48,uStack_40,local_res20[0]);
    if (lVar5 != 0) {
      if (*(longlong *)(param_1 + 0x30) == 0) {
        *(longlong *)(param_1 + 0x30) = lVar5;
        uVar7 = 2;
        *(byte *)(param_1 + 0x76) = local_res8 ^ 1;
        goto LAB_180036a2a;
      }
      if (*(longlong *)(param_1 + 0x30) == lVar5) {
        uVar7 = 2;
        goto LAB_180036a2a;
      }
    }
  }
  uVar7 = 0;
LAB_180036a2a:
  lVar5 = 0x18;
  puVar8 = &uStack_40;
  do {
    bstrString = (BSTR)*puVar8;
    puVar8 = puVar8 + -1;
    SysFreeString(bstrString);
    lVar5 = lVar5 + -1;
  } while (lVar5 != 0);
  return uVar7;
}


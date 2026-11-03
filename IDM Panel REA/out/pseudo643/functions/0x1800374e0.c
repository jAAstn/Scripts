// rea decompile_all
// name: FUN_1800374e0
// address: 0x1800374e0
// body: available
// range: 0x1800374e0-0x180037911 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_1800374e0(longlong param_1,longlong *param_2,uint param_3)

{
  undefined8 *puVar1;
  uint uVar2;
  bool bVar3;
  bool bVar4;
  char cVar5;
  longlong lVar6;
  undefined8 uVar7;
  undefined1 *puVar8;
  bool local_res8;
  uint local_res18 [2];
  undefined4 local_res20 [2];
  undefined4 local_128;
  uint local_124;
  uint local_120;
  undefined8 local_118;
  undefined *local_110;
  undefined8 local_108;
  longlong local_100;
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
  local_120 = param_3 & 0x400;
  local_res8 = (param_3 & 0x80) != 0;
  if ((*(longlong *)(param_1 + 0x30) == 0) || (DAT_180089908 < 0x59)) {
    bVar4 = false;
    local_res18[0] = param_3;
  }
  else {
    local_res18[0] = param_3 | 0x200;
    bVar4 = true;
  }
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
  local_118 = 0;
  local_128 = 0;
  if (*(longlong *)(param_1 + 0x30) == 0) {
    uVar2 = *(uint *)(param_1 + 0x2c);
    if (-1 < (char)uVar2) {
      if (((*(int *)(param_1 + 0x60) < *(int *)(param_1 + 0x68)) &&
          (*(int *)(param_1 + 100) < *(int *)(param_1 + 0x6c))) || ((uVar2 & 4) != 0))
      goto LAB_1800375fb;
      *(uint *)(param_1 + 0x2c) = uVar2 | 0x80;
      *(undefined1 *)(param_1 + 0x20) = 1;
    }
    local_res8 = true;
  }
  else if ((param_3 & 0x80) == 0) {
    *(uint *)(param_1 + 0x2c) = *(uint *)(param_1 + 0x2c) & 0xffffff7f;
  }
LAB_1800375fb:
  if ((*(int *)(param_1 + 0x40) < *(int *)(param_1 + 0x48)) &&
     (*(int *)(param_1 + 0x44) < *(int *)(param_1 + 0x4c))) {
    bVar3 = true;
  }
  else {
    bVar3 = false;
  }
  local_100 = param_1 + 0x40;
  if (!bVar3) {
    local_100 = 0;
  }
  if ((*(int *)(param_1 + 0x60) < *(int *)(param_1 + 0x68)) &&
     (*(int *)(param_1 + 100) < *(int *)(param_1 + 0x6c))) {
    local_110 = &DAT_1800705f8;
    if (!local_res8) {
      local_110 = (undefined *)(param_1 + 0x60);
    }
  }
  else {
    local_110 = (undefined *)0x0;
  }
  cVar5 = (**(code **)(*param_2 + 0x10))
                    (param_2,&local_f8,local_res20,&local_118,&local_128,local_res18);
  if (cVar5 != '\0') {
    if ((local_res18[0] >> 8 & 1) != 0) {
      FUN_180037a10(param_1);
    }
    local_124 = local_res18[0] | *(uint *)(param_1 + 0x2c);
    if (0x3f < DAT_180089908) {
      local_124 = (uint)*(ushort *)(*(longlong *)(*(longlong *)(param_1 + 0x18) + 0x18) + 0x350) <<
                  0x10 | local_124 & 0xffff;
    }
    if (bVar4) {
      local_108 = *(undefined8 *)(param_1 + 0x30);
    }
    else {
      local_108 = 0;
    }
    local_res18[0] = local_124;
    lVar6 = (*DAT_180089900)(*(undefined4 *)(param_1 + 0x28),local_124,param_1,
                             *(undefined8 *)(param_1 + 0x38),local_108,local_100,local_110,local_128
                             ,local_f8,uStack_f0,local_e8,uStack_e0,local_d8,uStack_d0,local_c8,
                             uStack_c0,local_b8,uStack_b0,local_a8,uStack_a0,0,local_118,local_98,
                             uStack_90,local_88,uStack_80,local_78,uStack_70,local_68,uStack_60,
                             local_58,uStack_50,local_48,uStack_40,local_res20[0]);
    if (lVar6 != 0) {
      if (*(longlong *)(param_1 + 0x30) == 0) {
        *(longlong *)(param_1 + 0x30) = lVar6;
        *(byte *)(param_1 + 0x76) = local_res8 ^ 1;
      }
      else if (*(longlong *)(param_1 + 0x30) != lVar6) goto LAB_1800378cf;
      if (local_120 != 0) {
        FUN_180037a50(param_1,'\x01','\0');
      }
      uVar7 = 2;
      goto LAB_1800378d2;
    }
  }
LAB_1800378cf:
  uVar7 = 0;
LAB_1800378d2:
  lVar6 = 0x18;
  puVar8 = &stack0xffffffffffffffc8;
  do {
    puVar1 = (undefined8 *)(puVar8 + -8);
    puVar8 = puVar8 + -8;
    SysFreeString((BSTR)*puVar1);
    lVar6 = lVar6 + -1;
  } while (lVar6 != 0);
  return uVar7;
}


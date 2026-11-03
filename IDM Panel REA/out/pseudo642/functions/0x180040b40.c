// rea decompile_all
// name: FUN_180040b40
// address: 0x180040b40
// body: available
// range: 0x180040b40-0x180040d14 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void * FUN_180040b40(longlong param_1,undefined2 **param_2,byte param_3,undefined4 param_4,
                    longlong param_5)

{
  longlong *plVar1;
  undefined8 *puVar2;
  undefined8 *puVar3;
  undefined8 *extraout_RAX;
  undefined8 *extraout_RAX_00;
  undefined4 uVar4;
  undefined2 *local_108;
  undefined8 local_100;
  undefined2 local_f8;
  void *local_f0;
  undefined8 local_e8;
  undefined8 local_e0;
  undefined1 local_d8;
  undefined4 local_d4;
  undefined4 local_d0;
  undefined4 local_cc;
  uint local_c8;
  undefined1 *local_c0;
  undefined4 local_b8;
  undefined1 local_b0 [8];
  undefined8 local_a8;
  undefined1 local_a0;
  undefined8 local_98;
  undefined1 local_90;
  undefined8 local_88;
  undefined1 local_80;
  undefined8 local_78;
  undefined1 local_70;
  undefined8 local_68;
  undefined1 local_60;
  undefined8 local_58;
  undefined1 local_50;
  undefined8 local_48;
  undefined1 local_40;
  undefined8 local_38;
  undefined1 local_30;
  undefined8 local_28;
  undefined1 local_20;
  undefined8 local_18;
  
  if (('\a' < *(char *)(param_1 + 0x38)) && (*(int *)(param_2 + 1) != 0)) {
    local_c8 = (uint)param_3 << 4 | 1;
    local_108 = &DAT_1800847c4;
    local_c0 = local_b0;
    local_100 = 0;
    local_f8 = 0;
    local_f0 = (void *)0x0;
    local_e0 = 0;
    local_e8 = 0;
    local_d8 = 0;
    uVar4 = 0;
    local_d4 = 0;
    local_d0 = 0x18;
    local_cc = 1;
    local_b8 = 0;
    local_b0[0] = 0;
    local_a8 = 0;
    local_a0 = 0;
    local_98 = 0;
    local_90 = 0;
    local_88 = 0;
    local_80 = 0;
    local_78 = 0;
    local_70 = 0;
    local_68 = 0;
    local_60 = 0;
    local_58 = 0;
    local_50 = 0;
    local_48 = 0;
    local_40 = 0;
    local_38 = 0;
    local_30 = 0;
    local_28 = 0;
    local_20 = 0;
    local_18 = 0;
    FUN_180042920((longlong)&local_108,6,param_2);
    FUN_180039620(param_1,(longlong *)&local_108);
    puVar2 = malloc(0x40);
    puVar3 = (undefined8 *)0x0;
    if (puVar2 != (undefined8 *)0x0) {
      plVar1 = puVar2 + 1;
      *(undefined4 *)(puVar2 + 4) = 0;
      puVar2[3] = 0;
      *puVar2 = PluginClient::WaitItem::vftable;
      puVar2[2] = 0;
      *plVar1 = 0;
      *(undefined4 *)((longlong)puVar2 + 0x24) = local_d0;
      *(undefined4 *)(puVar2 + 5) = 0;
      *(undefined4 *)((longlong)puVar2 + 0x2c) = param_4;
      puVar2[6] = 0;
      if (param_5 != 0) {
        uVar4 = *(undefined4 *)(param_5 + 0x34);
      }
      *(undefined4 *)(puVar2 + 7) = uVar4;
      *(undefined4 *)(puVar2 + 4) = local_d4;
      if (*(char *)(param_1 + 0x38) < '\x01') {
        puVar3 = (undefined8 *)FUN_1800424a0(*(undefined8 **)(param_1 + 0x10),puVar2,8);
      }
      else {
        puVar3 = *(undefined8 **)(param_1 + 0x3e0);
        *plVar1 = param_1 + 0x3d8;
        puVar2[2] = puVar3;
        *puVar3 = plVar1;
        *(longlong **)(param_1 + 0x3e0) = plVar1;
        puVar2[3] = param_1 + 0x3d8;
        *(int *)(param_1 + 1000) = *(int *)(param_1 + 1000) + 1;
      }
    }
    if (local_f0 != (void *)0x0) {
      free(local_f0);
      puVar3 = extraout_RAX;
    }
    if (local_108 != &DAT_1800847c4) {
      free(local_108);
      puVar3 = extraout_RAX_00;
    }
    register0x00000020 = (BADSPACEBASE *)CONCAT71((int7)((ulonglong)puVar3 >> 8),1);
  }
  return register0x00000020;
}


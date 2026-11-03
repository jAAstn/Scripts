// rea decompile_all
// name: FUN_1800423c0
// address: 0x1800423c0
// body: available
// range: 0x1800423c0-0x180042594 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_1800423c0(longlong param_1,undefined8 **param_2,undefined4 param_3,longlong param_4)

{
  longlong *plVar1;
  ulonglong in_RAX;
  ulonglong uVar2;
  undefined8 *puVar3;
  undefined8 *puVar4;
  undefined8 *extraout_RAX;
  undefined8 *extraout_RAX_00;
  undefined4 uVar5;
  undefined8 *local_118;
  undefined8 local_110;
  undefined2 local_108;
  void *local_100;
  undefined8 local_f8;
  undefined8 local_f0;
  undefined1 local_e8;
  undefined4 local_e4;
  undefined4 local_e0;
  undefined4 local_dc;
  undefined4 local_d8;
  undefined1 *local_d0;
  undefined4 local_c8;
  undefined1 local_c0 [8];
  undefined8 local_b8;
  undefined1 local_b0;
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
  
  if (*(char *)(param_1 + 0x410) < '\b') {
    uVar2 = in_RAX & 0xffffffffffffff00;
  }
  else {
    local_d0 = local_c0;
    local_110 = 0;
    local_118 = &DAT_180089844;
    local_108 = 0;
    local_100 = (void *)0x0;
    local_f0 = 0;
    local_f8 = 0;
    local_e8 = 0;
    uVar5 = 0;
    local_e4 = 0;
    local_e0 = 0x14;
    local_dc = 1;
    local_d8 = 1;
    local_c8 = 0;
    local_c0[0] = 0;
    local_b8 = 0;
    local_b0 = 0;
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
    if (*(int *)(param_2 + 1) != 0) {
      FUN_1800444c0((longlong)&local_118,0x7b,param_2);
    }
    FUN_18003a940(param_1,(longlong *)&local_118);
    puVar3 = malloc(0x48);
    puVar4 = (undefined8 *)0x0;
    if (puVar3 != (undefined8 *)0x0) {
      puVar3[3] = 0;
      plVar1 = puVar3 + 1;
      puVar3[2] = 0;
      *puVar3 = PluginWaitItem::vftable;
      *plVar1 = 0;
      *(undefined4 *)(puVar3 + 4) = 0;
      *(undefined4 *)((longlong)puVar3 + 0x24) = local_e0;
      *(undefined4 *)(puVar3 + 5) = 0;
      puVar3[6] = param_4;
      *(undefined4 *)(puVar3 + 7) = param_3;
      puVar3[8] = 0;
      if (param_4 != 0) {
        uVar5 = *(undefined4 *)(param_4 + 0x3c);
      }
      *(undefined4 *)((longlong)puVar3 + 0x2c) = uVar5;
      *(undefined4 *)(puVar3 + 4) = local_e4;
      if (*(char *)(param_1 + 0x410) < '\x01') {
        puVar4 = (undefined8 *)FUN_180044010(*(longlong **)(param_1 + 0x18),puVar3,8);
      }
      else {
        puVar4 = *(undefined8 **)(param_1 + 0x2a8);
        *plVar1 = param_1 + 0x2a0;
        puVar3[2] = puVar4;
        *puVar4 = plVar1;
        *(longlong **)(param_1 + 0x2a8) = plVar1;
        puVar3[3] = param_1 + 0x2a0;
        *(int *)(param_1 + 0x2b0) = *(int *)(param_1 + 0x2b0) + 1;
      }
    }
    if (local_100 != (void *)0x0) {
      free(local_100);
      puVar4 = extraout_RAX;
    }
    if (local_118 != &DAT_180089844) {
      free(local_118);
      puVar4 = extraout_RAX_00;
    }
    uVar2 = CONCAT71((int7)((ulonglong)puVar4 >> 8),1);
  }
  return uVar2;
}


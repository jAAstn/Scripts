// rea decompile_all
// name: FUN_180041fd0
// address: 0x180041fd0
// body: available
// range: 0x180041fd0-0x1800421d2 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_180041fd0(longlong param_1,longlong *param_2)

{
  longlong *plVar1;
  int *piVar2;
  undefined8 *puVar3;
  char cVar4;
  undefined4 uVar5;
  ulonglong in_RAX;
  undefined8 *puVar6;
  ulonglong uVar7;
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
  undefined8 *local_d0;
  undefined4 local_c8;
  undefined8 local_c0;
  undefined8 uStack_b8;
  undefined8 local_b0;
  undefined8 uStack_a8;
  undefined8 local_a0;
  undefined8 uStack_98;
  undefined8 local_90;
  undefined8 uStack_88;
  undefined8 local_80;
  undefined8 uStack_78;
  undefined8 local_70;
  undefined8 uStack_68;
  undefined8 local_60;
  undefined8 uStack_58;
  undefined8 local_50;
  undefined8 uStack_48;
  undefined8 local_40;
  undefined8 uStack_38;
  undefined1 local_30;
  undefined8 local_28;
  
  if (*(char *)(param_1 + 0x410) < '\b') {
    return in_RAX & 0xffffffffffffff00;
  }
  local_d0 = &local_c0;
  local_118 = &DAT_180089844;
  local_110 = 0;
  local_108 = 0;
  local_100 = (void *)0x0;
  local_f0 = 0;
  local_f8 = 0;
  local_e8 = 0;
  local_e4 = 0;
  local_e0 = 0xc;
  local_dc = 2;
  local_d8 = 1;
  local_c8 = 9;
  local_30 = 0;
  local_28 = 0;
  local_c0 = 0;
  uStack_b8 = 0;
  local_b0 = 0;
  uStack_a8 = 0;
  local_a0 = 0;
  uStack_98 = 0;
  local_90 = 0;
  uStack_88 = 0;
  local_80 = 0;
  uStack_78 = 0;
  local_70 = 0;
  uStack_68 = 0;
  local_60 = 0;
  uStack_58 = 0;
  local_50 = 0;
  uStack_48 = 0;
  local_40 = 0;
  uStack_38 = 0;
  cVar4 = (**(code **)(*param_2 + 0x20))(param_2,&local_118);
  if (cVar4 == '\0') {
    uVar7 = 0;
  }
  else {
    FUN_18003a940(param_1,(longlong *)&local_118);
    piVar2 = (int *)((longlong)*(int *)(param_2[1] + 4) + (longlong)(param_2 + 1));
    *piVar2 = *piVar2 + 1;
    uVar5 = (**(code **)(*param_2 + 0x30))(param_2);
    puVar6 = malloc(0x48);
    if (puVar6 != (undefined8 *)0x0) {
      plVar1 = puVar6 + 1;
      *(undefined4 *)(puVar6 + 4) = 0;
      puVar6[3] = 0;
      puVar6[2] = 0;
      *plVar1 = 0;
      *puVar6 = PluginWaitItem::vftable;
      if (param_2 + 1 == (longlong *)0x0) {
        param_2 = (longlong *)0x0;
      }
      *(undefined4 *)((longlong)puVar6 + 0x24) = local_e0;
      *(undefined4 *)(puVar6 + 5) = 0;
      puVar6[6] = param_1;
      *(undefined4 *)(puVar6 + 7) = uVar5;
      puVar6[8] = param_2;
      *(undefined4 *)((longlong)puVar6 + 0x2c) = *(undefined4 *)(param_1 + 0x3c);
      *(undefined4 *)(puVar6 + 4) = local_e4;
      if (*(char *)(param_1 + 0x410) < '\x01') {
        FUN_180044010(*(longlong **)(param_1 + 0x18),puVar6,8);
      }
      else {
        puVar3 = *(undefined8 **)(param_1 + 0x2a8);
        *plVar1 = param_1 + 0x2a0;
        puVar6[2] = puVar3;
        *puVar3 = plVar1;
        *(longlong **)(param_1 + 0x2a8) = plVar1;
        puVar6[3] = param_1 + 0x2a0;
        *(int *)(param_1 + 0x2b0) = *(int *)(param_1 + 0x2b0) + 1;
      }
    }
    uVar7 = 0xff;
  }
  if (local_100 != (void *)0x0) {
    free(local_100);
  }
  if (local_118 != &DAT_180089844) {
    free(local_118);
  }
  return uVar7;
}


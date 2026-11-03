// rea decompile_all
// name: FUN_18003a910
// address: 0x18003a910
// body: available
// range: 0x18003a910-0x18003abfd inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_18003a910(longlong param_1,uint param_2,undefined8 param_3,ulonglong param_4)

{
  undefined8 *puVar1;
  undefined8 *puVar2;
  undefined8 *puVar3;
  int iVar4;
  uint uVar5;
  int iVar6;
  undefined2 *local_168;
  longlong local_160;
  undefined2 local_158;
  undefined2 *local_148;
  undefined8 local_140;
  undefined2 local_138;
  void *local_130;
  undefined8 local_128;
  undefined8 local_120;
  undefined1 local_118;
  undefined4 local_114;
  undefined4 local_110;
  undefined4 local_10c;
  uint local_108;
  undefined8 *local_100;
  undefined4 local_f8;
  undefined8 local_f0;
  ulonglong uStack_e8;
  undefined8 local_e0;
  ulonglong uStack_d8;
  undefined8 local_d0;
  ulonglong uStack_c8;
  undefined8 local_c0;
  ulonglong uStack_b8;
  undefined8 local_b0;
  ulonglong uStack_a8;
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
  undefined1 local_48 [8];
  undefined8 local_40;
  undefined1 local_38 [8];
  undefined8 local_30;
  
  puVar1 = *(undefined8 **)(param_1 + 0x10);
  iVar6 = 0;
  for (puVar2 = (undefined8 *)*puVar1; (puVar2 != puVar1 && (puVar2 != (undefined8 *)0x0));
      puVar2 = (undefined8 *)*puVar2) {
    iVar4 = iVar6 + 1;
    if (*(char *)(puVar2 + 0x7e) != '\x01') {
      iVar4 = iVar6;
    }
    iVar6 = iVar4;
  }
  if ((param_4 & 1) != 0) {
    local_160 = (longlong)iVar6;
    local_48[0] = 0;
    local_40 = 0;
    local_38[0] = 0;
    local_30 = 1;
    local_168 = (undefined2 *)((ulonglong)local_168 & 0xffffffffffffff00);
    FUN_1800401a0(param_1,param_2,2,2,(ulonglong *)&local_168,(ulonglong *)local_38,
                  (ulonglong *)local_48);
  }
  FUN_18003f8e0(param_1);
  puVar2 = (undefined8 *)0x0;
  if ((undefined8 *)*puVar1 != puVar1) {
    puVar2 = (undefined8 *)*puVar1;
  }
  while ((iVar6 != 0 && (puVar2 != (undefined8 *)0x0))) {
    if (*(char *)(puVar2 + 0x7e) == '\x01') {
      iVar6 = iVar6 + -1;
      uVar5 = 0x20;
      if (iVar6 != 0) {
        uVar5 = 0x10;
      }
      if (puVar2[0x14] != -1) {
        uVar5 = 0x120;
        if (iVar6 != 0) {
          uVar5 = 0x110;
        }
      }
      local_108 = uVar5 | 0x200;
      if (puVar2[0x25] == -1) {
        local_108 = uVar5;
      }
      local_148 = &DAT_1800847c4;
      local_100 = &local_f0;
      local_140 = 0;
      uStack_e8 = (ulonglong)*(ushort *)(puVar2 + 4);
      uStack_d8 = (ulonglong)*(ushort *)((longlong)puVar2 + 0x22);
      uStack_c8 = (ulonglong)*(uint *)(puVar2 + 0x47);
      uStack_b8 = (ulonglong)*(uint *)((longlong)puVar2 + 0x3f4);
      uStack_a8 = (ulonglong)*(uint *)(puVar2 + 6);
      local_138 = 0;
      local_130 = (void *)0x0;
      local_120 = 0;
      local_128 = 0;
      local_118 = 0;
      local_114 = 0;
      local_110 = 0x66;
      local_10c = 2;
      local_f8 = 5;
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
      local_f0 = 0;
      local_e0 = 0;
      local_d0 = 1;
      local_c0 = 1;
      local_b0 = 1;
      local_168 = &DAT_1800847c4;
      local_160 = 0;
      local_158 = 0x102;
      FUN_180006180((longlong *)&local_168,(LPCWSTR)puVar2[0x7f],*(uint *)(puVar2 + 0x80),
                    *(byte *)(puVar2 + 0x81),0);
      FUN_180042920((longlong)&local_148,5,&local_168);
      if (local_168 != &DAT_1800847c4) {
        free(local_168);
      }
      FUN_180042920((longlong)&local_148,0x70,(undefined2 **)(puVar2 + 0x85));
      FUN_180042920((longlong)&local_148,0x71,(undefined2 **)(puVar2 + 0x88));
      FUN_180039620(param_1,(longlong *)&local_148);
      if (local_130 != (void *)0x0) {
        free(local_130);
      }
      if (local_148 != &DAT_1800847c4) {
        free(local_148);
      }
    }
    puVar3 = (undefined8 *)*puVar2;
    puVar2 = (undefined8 *)0x0;
    if (puVar3 != puVar1) {
      puVar2 = puVar3;
    }
  }
  return;
}


// rea decompile_all
// name: FUN_18003bc20
// address: 0x18003bc20
// body: available
// range: 0x18003bc20-0x18003bf60 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_18003bc20(longlong param_1,uint param_2,undefined8 param_3,uint param_4)

{
  longlong *plVar1;
  longlong *plVar2;
  longlong *plVar3;
  longlong lVar4;
  longlong *plVar5;
  uint uVar6;
  uint uVar7;
  longlong *plVar8;
  longlong *plVar9;
  undefined8 *local_168;
  longlong local_160;
  undefined2 local_158;
  undefined8 *local_148;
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
  
  plVar1 = *(longlong **)(param_1 + 0x18);
  plVar9 = (longlong *)0x0;
  plVar3 = (longlong *)FUN_180038370(plVar1);
  plVar8 = plVar9;
  for (; uVar7 = (uint)plVar8, plVar3 != (longlong *)0x0;
      plVar3 = (longlong *)FUN_180038420((longlong)plVar1,plVar3)) {
    uVar6 = uVar7 + 1;
    if ((char)plVar3[0x57] != '\x01') {
      uVar6 = uVar7;
    }
    plVar8 = (longlong *)(ulonglong)uVar6;
  }
  if ((param_4 & 1) != 0) {
    local_160 = (longlong)(int)uVar7;
    local_48[0] = 0;
    local_40 = 0;
    local_38[0] = 0;
    local_30 = 1;
    local_168 = (undefined8 *)((ulonglong)local_168 & 0xffffffffffffff00);
    FUN_180041820(param_1,param_2,2,2,&local_168,(ulonglong *)local_38,(ulonglong *)local_48);
  }
  FUN_180040e50(param_1);
  plVar3 = (longlong *)FUN_180038370(plVar1);
  do {
    if ((uVar7 == 0) || (plVar3 == (longlong *)0x0)) {
      return;
    }
    if ((char)plVar3[0x57] == '\x01') {
      uVar6 = (int)plVar8 - 1;
      plVar8 = (longlong *)(ulonglong)uVar6;
      uVar7 = 0x20;
      if (uVar6 != 0) {
        uVar7 = 0x10;
      }
      if (plVar3[0x8e] != -1) {
        uVar7 = 0x120;
        if (uVar6 != 0) {
          uVar7 = 0x110;
        }
      }
      local_108 = uVar7 | 0x200;
      if (plVar3[0x9f] == -1) {
        local_108 = uVar7;
      }
      local_148 = &DAT_180089844;
      local_100 = &local_f0;
      local_140 = 0;
      uStack_e8 = (ulonglong)*(ushort *)(plVar3 + 5);
      uStack_d8 = (ulonglong)*(ushort *)((longlong)plVar3 + 0x2a);
      uStack_c8 = (ulonglong)*(uint *)(plVar3 + 0x20);
      uStack_b8 = (ulonglong)*(uint *)((longlong)plVar3 + 700);
      uStack_a8 = (ulonglong)*(uint *)(plVar3 + 7);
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
      local_168 = &DAT_180089844;
      local_160 = 0;
      local_158 = 0x102;
      FUN_1800063b0((longlong *)&local_168,(LPCWSTR)plVar3[0x58],*(uint *)(plVar3 + 0x59),
                    *(byte *)(plVar3 + 0x5a),0);
      FUN_1800444c0((longlong)&local_148,5,&local_168);
      if (local_168 != &DAT_180089844) {
        free(local_168);
      }
      FUN_1800444c0((longlong)&local_148,0x70,(undefined8 **)(plVar3 + 0x5e));
      FUN_1800444c0((longlong)&local_148,0x71,(undefined8 **)(plVar3 + 0x61));
      FUN_18003a940(param_1,(longlong *)&local_148);
      if (local_130 != (void *)0x0) {
        free(local_130);
      }
      if (local_148 != &DAT_180089844) {
        free(local_148);
      }
    }
    do {
      plVar2 = (longlong *)plVar3[1];
      plVar5 = plVar9;
      if (plVar2 == plVar1) goto LAB_18003bf30;
      plVar3 = plVar2 + -1;
      if (plVar2 == (longlong *)0x0) {
        plVar3 = plVar9;
      }
      if (plVar3 == (longlong *)0x0) goto LAB_18003bf30;
      lVar4 = FUN_1800015f8(plVar3,0,0x1800881f0,0x180088218,0);
    } while (lVar4 == 0);
    plVar5 = (longlong *)FUN_1800015f8(plVar3,0,0x1800881f0,0x180088218,0);
LAB_18003bf30:
    uVar7 = (uint)plVar8;
    plVar3 = plVar5;
  } while( true );
}


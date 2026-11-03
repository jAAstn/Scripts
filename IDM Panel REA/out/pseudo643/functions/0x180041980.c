// rea decompile_all
// name: FUN_180041980
// address: 0x180041980
// body: available
// range: 0x180041980-0x180041c02 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180041980(longlong param_1,uint param_2,undefined4 param_3,uint param_4,ulonglong *param_5,
                  ulonglong *param_6,undefined8 *param_7)

{
  undefined8 **ppuVar1;
  byte *pbVar2;
  uint uVar3;
  byte *pbVar4;
  undefined8 *local_148;
  undefined8 local_140;
  undefined2 local_138;
  undefined8 *local_128;
  undefined8 local_120;
  undefined2 local_118;
  void *local_110;
  undefined8 local_108;
  undefined8 local_100;
  undefined1 local_f8;
  undefined4 local_f4;
  undefined4 local_f0;
  undefined4 local_ec;
  undefined4 local_e8;
  undefined1 *local_e0;
  int local_d8;
  undefined1 local_d0 [8];
  ulonglong local_c8;
  ulonglong local_c0;
  ulonglong uStack_b8;
  ulonglong local_b0;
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
  undefined1 local_50;
  undefined8 local_48;
  undefined1 local_40;
  undefined8 local_38;
  
  if (param_2 != 0) {
    local_e0 = local_d0;
    local_d8 = param_4 + 1;
    local_128 = &DAT_180089844;
    local_120 = 0;
    local_118 = 0;
    local_110 = (void *)0x0;
    local_100 = 0;
    local_108 = 0;
    local_f8 = 0;
    local_f4 = 0;
    local_f0 = 1;
    local_ec = 2;
    local_c0 = local_c0 & 0xffffffffffffff00;
    uStack_b8 = 0;
    local_b0 = local_b0 & 0xffffffffffffff00;
    uStack_a8 = 0;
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
    local_e8 = param_3;
    memset(local_d0,0,(ulonglong)(uint)(local_d8 * 0x10));
    local_d0[0] = 1;
    if (param_4 != 0) {
      local_c0 = *param_5;
      uStack_b8 = param_5[1];
    }
    if (1 < param_4) {
      local_b0 = *param_6;
      uStack_a8 = param_6[1];
    }
    pbVar2 = (byte *)*param_7;
    pbVar4 = pbVar2 + (longlong)*(int *)(param_7 + 1) * 0x10;
    local_c8 = (ulonglong)param_2;
    for (; pbVar2 < pbVar4; pbVar2 = pbVar2 + 0x10) {
      ppuVar1 = *(undefined8 ***)(pbVar2 + 8);
      uVar3 = (uint)*pbVar2;
      if (ppuVar1 != (undefined8 **)0x0) {
        switch(pbVar2[1]) {
        case 1:
        case 2:
          FUN_180044390((longlong)&local_128,uVar3);
          break;
        case 3:
          FUN_180044390((longlong)&local_128,uVar3);
          break;
        case 4:
          FUN_1800443c0((longlong)&local_128,uVar3);
          break;
        case 5:
          FUN_1800444c0((longlong)&local_128,uVar3,ppuVar1);
          break;
        case 6:
          local_148 = &DAT_180089844;
          local_140 = 0;
          local_138 = 2;
          FUN_1800063b0((longlong *)&local_148,(LPCWSTR)*ppuVar1,*(uint *)(ppuVar1 + 1),
                        *(byte *)(ppuVar1 + 2),0);
          FUN_1800444c0((longlong)&local_128,uVar3,&local_148);
          if (local_148 != &DAT_180089844) {
            free(local_148);
          }
          break;
        case 8:
          FUN_180044600((longlong)&local_128,uVar3,*ppuVar1,*(uint *)(ppuVar1 + 1));
        }
      }
    }
    FUN_18003a940(param_1,(longlong *)&local_128);
    if (local_110 != (void *)0x0) {
      free(local_110);
    }
    if (local_128 != &DAT_180089844) {
      free(local_128);
    }
  }
  return;
}


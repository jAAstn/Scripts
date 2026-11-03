// rea decompile_all
// name: FUN_1800401a0
// address: 0x1800401a0
// body: available
// range: 0x1800401a0-0x1800402fc inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_1800401a0(longlong param_1,uint param_2,undefined4 param_3,uint param_4,ulonglong *param_5,
                  ulonglong *param_6,ulonglong *param_7)

{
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
  undefined4 local_c8;
  undefined1 *local_c0;
  int local_b8;
  undefined1 local_b0 [8];
  ulonglong local_a8;
  ulonglong local_a0;
  ulonglong uStack_98;
  ulonglong local_90;
  ulonglong uStack_88;
  ulonglong local_80;
  ulonglong uStack_78;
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
  
  if (param_2 != 0) {
    local_c0 = local_b0;
    local_100 = 0;
    local_b8 = param_4 + 1;
    local_f8 = 0;
    local_f0 = (void *)0x0;
    local_e0 = 0;
    local_e8 = 0;
    local_d8 = 0;
    local_d4 = 0;
    local_a0 = local_a0 & 0xffffffffffffff00;
    uStack_98 = 0;
    local_90 = local_90 & 0xffffffffffffff00;
    uStack_88 = 0;
    local_80 = local_80 & 0xffffffffffffff00;
    uStack_78 = 0;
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
    local_108 = &DAT_1800847c4;
    local_d0 = 1;
    local_cc = 2;
    local_c8 = param_3;
    memset(local_b0,0,(ulonglong)(uint)(local_b8 * 0x10));
    local_b0[0] = 1;
    if (param_4 != 0) {
      local_a0 = *param_5;
      uStack_98 = param_5[1];
    }
    if (1 < param_4) {
      local_90 = *param_6;
      uStack_88 = param_6[1];
    }
    if (2 < param_4) {
      local_80 = *param_7;
      uStack_78 = param_7[1];
    }
    local_a8 = (ulonglong)param_2;
    FUN_180039620(param_1,(longlong *)&local_108);
    if (local_f0 != (void *)0x0) {
      free(local_f0);
    }
    if (local_108 != &DAT_1800847c4) {
      free(local_108);
    }
  }
  return;
}


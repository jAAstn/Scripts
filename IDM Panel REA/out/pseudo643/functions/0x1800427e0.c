// rea decompile_all
// name: FUN_1800427e0
// address: 0x1800427e0
// body: available
// range: 0x1800427e0-0x180042a48 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_1800427e0(longlong param_1)

{
  undefined4 uVar1;
  longlong lVar2;
  byte local_128;
  byte bStack_127;
  byte bStack_126;
  byte bStack_125;
  byte bStack_124;
  byte bStack_123;
  byte bStack_122;
  byte bStack_121;
  byte bStack_120;
  byte bStack_11f;
  byte bStack_11e;
  byte bStack_11d;
  byte bStack_11c;
  byte bStack_11b;
  byte bStack_11a;
  byte bStack_119;
  undefined4 local_118;
  undefined8 *local_108;
  undefined8 local_100;
  undefined2 local_f8;
  void *local_f0;
  undefined8 local_e8;
  undefined8 local_e0;
  undefined1 local_d8;
  undefined4 local_d4;
  undefined4 local_d0;
  undefined8 local_cc;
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
  
  lVar2 = *(longlong *)(param_1 + 0x20);
  if ((*(char *)(lVar2 + 0x2131) != '\0') && (0x70 < *(ushort *)(param_1 + 0x28))) {
    local_d0 = 0x9c;
    local_c0 = local_b0;
    local_100 = 0;
    local_f8 = 0;
    local_f0 = (void *)0x0;
    local_e0 = 0;
    local_e8 = 0;
    local_d8 = 0;
    local_d4 = 0;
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
    local_108 = &DAT_180089844;
    uVar1 = *(undefined4 *)(lVar2 + 0x2142);
    local_128 = (*(byte *)(lVar2 + 0x2132) << 4 | *(byte *)(lVar2 + 0x2132) >> 4) + 0x69 ^ 0x69;
    bStack_127 = (*(byte *)(lVar2 + 0x2133) << 5 | *(byte *)(lVar2 + 0x2133) >> 3) + 0x69 ^ 0x69;
    bStack_126 = (*(byte *)(lVar2 + 0x2134) << 6 | *(byte *)(lVar2 + 0x2134) >> 2) + 0x69 ^ 0x69;
    bStack_125 = (*(byte *)(lVar2 + 0x2135) << 7 | *(byte *)(lVar2 + 0x2135) >> 1) + 0x69 ^ 0x69;
    bStack_124 = *(char *)(lVar2 + 0x2136) + 0x69U ^ 0x69;
    bStack_123 = (*(char *)(lVar2 + 0x2137) << 1 | *(char *)(lVar2 + 0x2137) < '\0') + 0x69U ^ 0x69;
    bStack_122 = (*(byte *)(lVar2 + 0x2138) << 2 | *(byte *)(lVar2 + 0x2138) >> 6) + 0x69 ^ 0x69;
    bStack_121 = (*(byte *)(lVar2 + 0x2139) << 3 | *(byte *)(lVar2 + 0x2139) >> 5) + 0x69 ^ 0x69;
    bStack_120 = (*(byte *)(lVar2 + 0x213a) << 4 | *(byte *)(lVar2 + 0x213a) >> 4) + 0x69 ^ 0x69;
    bStack_11f = (*(byte *)(lVar2 + 0x213b) << 5 | *(byte *)(lVar2 + 0x213b) >> 3) + 0x69 ^ 0x69;
    bStack_11e = (*(byte *)(lVar2 + 0x213c) << 6 | *(byte *)(lVar2 + 0x213c) >> 2) + 0x69 ^ 0x69;
    bStack_11d = (*(byte *)(lVar2 + 0x213d) << 7 | *(byte *)(lVar2 + 0x213d) >> 1) + 0x69 ^ 0x69;
    bStack_11c = *(char *)(lVar2 + 0x213e) + 0x69U ^ 0x69;
    bStack_11b = (*(char *)(lVar2 + 0x213f) << 1 | *(char *)(lVar2 + 0x213f) < '\0') + 0x69U ^ 0x69;
    bStack_11a = (*(byte *)(lVar2 + 0x2140) << 2 | *(byte *)(lVar2 + 0x2140) >> 6) + 0x69 ^ 0x69;
    bStack_119 = (*(byte *)(lVar2 + 0x2141) << 3 | *(byte *)(lVar2 + 0x2141) >> 5) + 0x69 ^ 0x69;
    local_118._1_1_ = (byte)((uint)uVar1 >> 8);
    local_118._2_1_ = (byte)((uint)uVar1 >> 0x10);
    local_118._3_1_ = (byte)((uint)uVar1 >> 0x18);
    local_118 = CONCAT13((local_118._3_1_ << 7 | local_118._3_1_ >> 1) + 0x69,
                         CONCAT12((local_118._2_1_ << 6 | local_118._2_1_ >> 2) + 0x69,
                                  CONCAT11((local_118._1_1_ << 5 | local_118._1_1_ >> 3) + 0x69,
                                           ((byte)uVar1 << 4 | (byte)uVar1 >> 4) + 0x69))) ^
                0x69696969;
    FUN_180044980((longlong)&local_108,0,(undefined8 *)&local_128);
    FUN_18003a940(param_1,(longlong *)&local_108);
    if (local_f0 != (void *)0x0) {
      free(local_f0);
    }
    if (local_108 != &DAT_180089844) {
      free(local_108);
    }
  }
  return;
}


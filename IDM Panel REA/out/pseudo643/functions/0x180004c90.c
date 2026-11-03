// rea decompile_all
// name: FUN_180004c90
// address: 0x180004c90
// body: available
// range: 0x180004c90-0x180005722 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_180004c90(undefined8 param_1,undefined8 param_2,int *param_3)

{
  uint *puVar1;
  uint uVar2;
  uint uVar3;
  uint uVar4;
  uint uVar5;
  uint uVar6;
  uint uVar7;
  uint uVar8;
  uint uVar9;
  int *piVar10;
  uint uVar11;
  uint uVar12;
  uint uVar13;
  uint uVar14;
  uint uVar15;
  longlong lVar16;
  longlong lVar17;
  longlong local_198;
  undefined8 local_184;
  int aiStack_17c [17];
  int local_138;
  int local_134;
  int local_130;
  int local_12c;
  int local_128;
  int local_124;
  int local_120;
  int local_11c;
  int local_118;
  int local_114;
  int local_110;
  int local_10c;
  int local_108;
  int local_104;
  int local_100;
  int local_fc;
  int local_f8;
  int local_f4;
  int local_f0;
  int local_ec;
  int local_dc [17];
  int local_98;
  int local_94;
  int local_90;
  int local_8c;
  int local_88;
  int local_84;
  int local_80;
  int local_7c;
  int local_78;
  int local_74;
  int local_70;
  int local_6c;
  int local_68;
  int local_64;
  int local_60;
  int local_5c;
  int local_58;
  int local_54;
  int local_50;
  int local_4c;
  
  aiStack_17c[10] = 0;
  aiStack_17c[0xb] = 0;
  aiStack_17c[0xc] = 0;
  uVar8 = 0;
  local_198 = 4;
  local_184 = 0;
  aiStack_17c[0] = 0;
  aiStack_17c[1] = 0;
  aiStack_17c[2] = 0;
  aiStack_17c[3] = 0;
  aiStack_17c[4] = 0;
  aiStack_17c[5] = 0;
  aiStack_17c[6] = 0;
  aiStack_17c[7] = 0;
  aiStack_17c[8] = 0;
  aiStack_17c[9] = 0;
  puVar1 = (uint *)((longlong)&local_184 + 4);
  do {
    uVar2 = puVar1[8];
    uVar12 = puVar1[7];
    uVar4 = uVar8 ^ puVar1[-2];
    uVar8 = uVar8 ^ puVar1[0xd] ^ uVar2 ^ puVar1[2];
    uVar11 = puVar1[6];
    uVar5 = uVar4 ^ puVar1[0xb] ^ uVar11;
    uVar4 = puVar1[9];
    uVar7 = puVar1[10];
    puVar1[0x10] = uVar8;
    uVar14 = puVar1[0xc] ^ puVar1[-1] ^ uVar12 ^ puVar1[1];
    uVar9 = uVar5 ^ uVar4 ^ puVar1[3] ^ puVar1[1];
    puVar1[0xe] = uVar5;
    uVar13 = uVar9 ^ puVar1[4] ^ puVar1[0xc] ^ uVar11;
    puVar1[0xf] = uVar14;
    uVar6 = uVar14 ^ uVar7 ^ puVar1[4] ^ puVar1[2];
    uVar3 = uVar13 ^ uVar14 ^ uVar4 ^ uVar12;
    uVar15 = uVar8 ^ puVar1[5] ^ puVar1[3] ^ puVar1[0xb];
    uVar11 = uVar15 ^ uVar5 ^ uVar2 ^ uVar11;
    puVar1[0x17] = uVar3;
    puVar1[0x16] = uVar11;
    uVar12 = uVar6 ^ puVar1[5] ^ puVar1[0xd] ^ uVar12;
    puVar1[0x11] = uVar9;
    puVar1[0x12] = uVar6;
    uVar4 = uVar11 ^ uVar9 ^ uVar4 ^ puVar1[0xb];
    puVar1[0x19] = uVar4;
    uVar11 = uVar3 ^ uVar6 ^ uVar7 ^ puVar1[0xc];
    uVar2 = uVar12 ^ uVar8 ^ uVar7 ^ uVar2;
    puVar1[0x1a] = uVar11;
    puVar1[0x18] = uVar2;
    puVar1[0x1b] = uVar2 ^ uVar15 ^ puVar1[0xd] ^ puVar1[0xb];
    puVar1[0x1c] = uVar4 ^ uVar13 ^ uVar5 ^ puVar1[0xc];
    puVar1[0x13] = uVar15;
    puVar1[0x14] = uVar13;
    puVar1[0x15] = uVar12;
    local_198 = local_198 + -1;
    puVar1[0x1d] = uVar11 ^ uVar12 ^ uVar14 ^ puVar1[0xd];
    puVar1 = puVar1 + 0x10;
  } while (local_198 != 0);
  lVar16 = 2;
  lVar17 = 2;
  uVar8 = 0x4267e26c;
  uVar4 = 0x2d60319d;
  uVar11 = 0xddbb4b82;
  uVar12 = 0x766db5df;
  uVar2 = 0x35ac7b09;
  piVar10 = aiStack_17c;
  do {
    uVar6 = uVar4 >> 2 | uVar4 << 0x1e;
    uVar2 = uVar2 + (uVar8 >> 0x1b | uVar8 << 5) + (~uVar4 & uVar12 | uVar11 & uVar4) + 0x5a827999 +
                    piVar10[-3];
    uVar7 = uVar8 >> 2 | uVar8 << 0x1e;
    uVar12 = uVar12 + (uVar2 >> 0x1b | uVar2 * 0x20) +
                      (~uVar8 & uVar11 | uVar6 & uVar8) + 0x5a827999 + piVar10[-2];
    uVar3 = uVar2 >> 2 | uVar2 * 0x40000000;
    uVar11 = uVar11 + (uVar12 >> 0x1b | uVar12 * 0x20) +
                      (~uVar2 & uVar6 | uVar7 & uVar2) + 0x5a827999 + piVar10[-1];
    uVar5 = uVar12 >> 2 | uVar12 * 0x40000000;
    uVar8 = *piVar10 +
            (~uVar12 & uVar7 | uVar3 & uVar12) +
            (uVar11 >> 0x1b | uVar11 * 0x20) + 0x5a827999 + uVar6;
    uVar6 = uVar11 >> 2 | uVar11 * 0x40000000;
    uVar4 = uVar8 >> 2 | uVar8 * 0x40000000;
    uVar7 = (uVar8 >> 0x1b | uVar8 * 0x20) + (~uVar11 & uVar3 | uVar5 & uVar11) + 0x5a827999 +
            piVar10[1] + uVar7;
    uVar3 = uVar3 + (uVar7 >> 0x1b | uVar7 * 0x20) + (~uVar8 & uVar5 | uVar6 & uVar8) + 0x5a827999 +
                    piVar10[2];
    uVar8 = uVar7 >> 2 | uVar7 * 0x40000000;
    uVar5 = uVar5 + (uVar3 >> 0x1b | uVar3 * 0x20) + (~uVar7 & uVar6 | uVar4 & uVar7) + 0x5a827999 +
                    piVar10[3];
    uVar2 = uVar3 >> 2 | uVar3 * 0x40000000;
    uVar6 = uVar6 + (uVar5 >> 0x1b | uVar5 * 0x20) + (~uVar3 & uVar4 | uVar8 & uVar3) + 0x5a827999 +
                    piVar10[4];
    uVar12 = uVar5 >> 2 | uVar5 * 0x40000000;
    uVar4 = uVar4 + (uVar6 >> 0x1b | uVar6 * 0x20) + (~uVar5 & uVar8 | uVar2 & uVar5) + 0x5a827999 +
                    piVar10[5];
    uVar11 = uVar6 >> 2 | uVar6 * 0x40000000;
    uVar8 = uVar8 + 0x5a827999 +
            (uVar4 >> 0x1b | uVar4 * 0x20) + (~uVar6 & uVar2 | uVar12 & uVar6) + piVar10[6];
    lVar17 = lVar17 + -1;
    piVar10 = piVar10 + 10;
  } while (lVar17 != 0);
  uVar7 = uVar4 >> 2 | uVar4 * 0x40000000;
  uVar2 = (uVar12 ^ uVar11 ^ uVar4) + (uVar8 >> 0x1b | uVar8 * 0x20) + local_138 +
          uVar2 + 0x6ed9eba1;
  uVar4 = uVar8 >> 2 | uVar8 * 0x40000000;
  uVar12 = (uVar7 ^ uVar11 ^ uVar8) + (uVar2 >> 0x1b | uVar2 * 0x20) + local_134 +
           uVar12 + 0x6ed9eba1;
  uVar8 = uVar2 >> 2 | uVar2 * 0x40000000;
  uVar11 = (uVar4 ^ uVar2 ^ uVar7) + (uVar12 >> 0x1b | uVar12 * 0x20) + local_130 +
           uVar11 + 0x6ed9eba1;
  uVar2 = uVar12 >> 2 | uVar12 * 0x40000000;
  uVar7 = local_12c + 0x6ed9eba1 +
          (uVar4 ^ uVar12 ^ uVar8) + (uVar11 >> 0x1b | uVar11 * 0x20) + uVar7;
  uVar12 = uVar11 >> 2 | uVar11 * 0x40000000;
  uVar3 = uVar7 >> 2 | uVar7 * 0x40000000;
  uVar11 = local_128 + 0x6ed9eba1 +
           (uVar11 ^ uVar2 ^ uVar8) + (uVar7 >> 0x1b | uVar7 * 0x20) + uVar4;
  uVar5 = uVar11 >> 2 | uVar11 * 0x40000000;
  uVar8 = (uVar7 ^ uVar12 ^ uVar2) + (uVar11 >> 0x1b | uVar11 * 0x20) + local_124 + 0x6ed9eba1 +
          uVar8;
  uVar2 = local_120 + 0x6ed9eba1 +
          (uVar11 ^ uVar3 ^ uVar12) + (uVar8 >> 0x1b | uVar8 * 0x20) + uVar2;
  uVar11 = local_11c + 0x6ed9eba1 +
           (uVar8 ^ uVar5 ^ uVar3) + (uVar2 >> 0x1b | uVar2 * 0x20) + uVar12;
  uVar8 = uVar8 >> 2 | uVar8 * 0x40000000;
  uVar12 = uVar2 >> 2 | uVar2 * 0x40000000;
  uVar2 = local_118 + 0x6ed9eba1 +
          (uVar8 ^ uVar5 ^ uVar2) + (uVar11 >> 0x1b | uVar11 * 0x20) + uVar3;
  uVar4 = uVar11 >> 2 | uVar11 * 0x40000000;
  uVar11 = local_114 + 0x6ed9eba1 +
           (uVar12 ^ uVar8 ^ uVar11) + (uVar2 >> 0x1b | uVar2 * 0x20) + uVar5;
  uVar7 = uVar2 >> 2 | uVar2 * 0x40000000;
  uVar8 = local_110 + 0x6ed9eba1 +
          (uVar4 ^ uVar12 ^ uVar2) + (uVar11 >> 0x1b | uVar11 * 0x20) + uVar8;
  uVar3 = uVar11 >> 2 | uVar11 * 0x40000000;
  uVar12 = local_10c + 0x6ed9eba1 +
           (uVar7 ^ uVar4 ^ uVar11) + (uVar8 >> 0x1b | uVar8 * 0x20) + uVar12;
  uVar2 = uVar8 >> 2 | uVar8 * 0x40000000;
  uVar11 = local_108 + 0x6ed9eba1 +
           (uVar3 ^ uVar7 ^ uVar8) + (uVar12 >> 0x1b | uVar12 * 0x20) + uVar4;
  uVar8 = uVar12 >> 2 | uVar12 * 0x40000000;
  uVar4 = local_104 + 0x6ed9eba1 +
          (uVar2 ^ uVar3 ^ uVar12) + (uVar11 >> 0x1b | uVar11 * 0x20) + uVar7;
  uVar3 = uVar3 + (uVar8 ^ uVar2 ^ uVar11) + (uVar4 >> 0x1b | uVar4 * 0x20) + local_100 + 0x6ed9eba1
  ;
  uVar12 = uVar11 >> 2 | uVar11 * 0x40000000;
  uVar7 = uVar3 >> 2 | uVar3 * 0x40000000;
  uVar11 = uVar4 >> 2 | uVar4 * 0x40000000;
  uVar2 = (uVar12 ^ uVar4 ^ uVar8) + (uVar3 >> 0x1b | uVar3 * 0x20) + local_fc + 0x6ed9eba1 + uVar2;
  uVar5 = uVar2 >> 2 | uVar2 * 0x40000000;
  uVar8 = uVar8 + 0x6ed9eba1 + (uVar3 ^ uVar11 ^ uVar12) + (uVar2 >> 0x1b | uVar2 * 0x20) + local_f8
  ;
  uVar3 = uVar8 >> 2 | uVar8 * 0x40000000;
  uVar12 = (uVar2 ^ uVar7 ^ uVar11) + (uVar8 >> 0x1b | uVar8 * 0x20) + local_f4 + 0x6ed9eba1 +
           uVar12;
  uVar4 = uVar12 >> 2 | uVar12 * 0x40000000;
  uVar2 = uVar11 + 0x6ed9eba1 +
          (uVar8 ^ uVar5 ^ uVar7) + (uVar12 >> 0x1b | uVar12 * 0x20) + local_f0;
  uVar8 = uVar7 + 0x6ed9eba1 + (uVar12 ^ uVar3 ^ uVar5) + (uVar2 >> 0x1b | uVar2 * 0x20) + local_ec;
  piVar10 = local_dc;
  do {
    uVar12 = uVar2 >> 2 | uVar2 << 0x1e;
    uVar11 = (uVar8 >> 0x1b | uVar8 << 5) + uVar5 +
             ((uVar4 | uVar2) & uVar3 | uVar4 & uVar2) + 0x8f1bbcdc + piVar10[-3];
    uVar2 = uVar8 >> 2 | uVar8 << 0x1e;
    uVar8 = (uVar11 >> 0x1b | uVar11 * 0x20) + 0x8f1bbcdc + uVar3 +
            ((uVar12 | uVar8) & uVar4 | uVar12 & uVar8) + piVar10[-2];
    uVar7 = uVar11 >> 2 | uVar11 * 0x40000000;
    uVar4 = uVar4 + (uVar8 >> 0x1b | uVar8 * 0x20) +
            ((uVar11 | uVar2) & uVar12 | uVar11 & uVar2) + 0x8f1bbcdc + piVar10[-1];
    uVar11 = uVar8 >> 2 | uVar8 * 0x40000000;
    uVar12 = (uVar4 >> 0x1b | uVar4 * 0x20) + *piVar10 +
             ((uVar7 | uVar8) & uVar2 | uVar7 & uVar8) + 0x8f1bbcdc + uVar12;
    uVar3 = uVar4 >> 2 | uVar4 * 0x40000000;
    uVar8 = uVar2 + (uVar12 >> 0x1b | uVar12 * 0x20) +
            ((uVar4 | uVar11) & uVar7 | uVar4 & uVar11) + 0x8f1bbcdc + piVar10[1];
    uVar2 = uVar12 >> 2 | uVar12 * 0x40000000;
    uVar4 = (uVar8 >> 0x1b | uVar8 * 0x20) + uVar7 +
            ((uVar12 | uVar3) & uVar11 | uVar12 & uVar3) + 0x8f1bbcdc + piVar10[2];
    uVar12 = uVar8 >> 2 | uVar8 * 0x40000000;
    uVar11 = (uVar4 >> 0x1b | uVar4 * 0x20) + uVar11 +
             ((uVar8 | uVar2) & uVar3 | uVar8 & uVar2) + 0x8f1bbcdc + piVar10[3];
    uVar5 = uVar4 >> 2 | uVar4 * 0x40000000;
    uVar8 = (uVar11 >> 0x1b | uVar11 * 0x20) + uVar3 +
            ((uVar4 | uVar12) & uVar2 | uVar4 & uVar12) + 0x8f1bbcdc + piVar10[4];
    uVar3 = uVar11 >> 2 | uVar11 * 0x40000000;
    uVar2 = (uVar8 >> 0x1b | uVar8 * 0x20) + uVar2 +
            ((uVar11 | uVar5) & uVar12 | uVar11 & uVar5) + 0x8f1bbcdc + piVar10[5];
    uVar4 = uVar8 >> 2 | uVar8 * 0x40000000;
    uVar8 = uVar12 + (uVar2 >> 0x1b | uVar2 * 0x20) + 0x8f1bbcdc +
            ((uVar8 | uVar3) & uVar5 | uVar8 & uVar3) + piVar10[6];
    lVar16 = lVar16 + -1;
    piVar10 = piVar10 + 10;
  } while (lVar16 != 0);
  uVar11 = uVar2 >> 2 | uVar2 * 0x40000000;
  uVar2 = (uVar8 >> 0x1b | uVar8 * 0x20) + uVar5 + (uVar3 ^ uVar4 ^ uVar2) + 0xca62c1d6 + local_98;
  uVar12 = uVar8 >> 2 | uVar8 * 0x40000000;
  uVar7 = (uVar2 >> 0x1b | uVar2 * 0x20) + uVar3 + (uVar11 ^ uVar4 ^ uVar8) + 0xca62c1d6 + local_94;
  uVar8 = uVar2 >> 2 | uVar2 * 0x40000000;
  uVar4 = (uVar7 >> 0x1b | uVar7 * 0x20) + uVar4 + (uVar11 ^ uVar12 ^ uVar2) + 0xca62c1d6 + local_90
  ;
  uVar2 = uVar7 >> 2 | uVar7 * 0x40000000;
  uVar7 = (uVar4 >> 0x1b | uVar4 * 0x20) + local_8c + (uVar8 ^ uVar12 ^ uVar7) + 0xca62c1d6 + uVar11
  ;
  uVar11 = uVar4 >> 2 | uVar4 * 0x40000000;
  uVar12 = (uVar7 >> 0x1b | uVar7 * 0x20) + local_88 + (uVar4 ^ uVar2 ^ uVar8) + 0xca62c1d6 + uVar12
  ;
  uVar4 = uVar7 >> 2 | uVar7 * 0x40000000;
  uVar8 = (uVar12 >> 0x1b | uVar12 * 0x20) + local_84 + -0x359d3e2a +
          (uVar7 ^ uVar11 ^ uVar2) + uVar8;
  uVar7 = uVar12 >> 2 | uVar12 * 0x40000000;
  uVar2 = (uVar8 >> 0x1b | uVar8 * 0x20) + local_80 + -0x359d3e2a +
          (uVar12 ^ uVar4 ^ uVar11) + uVar2;
  uVar11 = (uVar2 >> 0x1b | uVar2 * 0x20) + local_7c + -0x359d3e2a +
           (uVar8 ^ uVar7 ^ uVar4) + uVar11;
  uVar8 = uVar8 >> 2 | uVar8 * 0x40000000;
  uVar12 = uVar2 >> 2 | uVar2 * 0x40000000;
  uVar2 = (uVar11 >> 0x1b | uVar11 * 0x20) + local_78 + -0x359d3e2a +
          (uVar2 ^ uVar8 ^ uVar7) + uVar4;
  uVar4 = uVar11 >> 2 | uVar11 * 0x40000000;
  uVar7 = (uVar2 >> 0x1b | uVar2 * 0x20) + local_74 + -0x359d3e2a +
          (uVar11 ^ uVar12 ^ uVar8) + uVar7;
  uVar11 = uVar2 >> 2 | uVar2 * 0x40000000;
  uVar8 = (uVar7 >> 0x1b | uVar7 * 0x20) + local_70 + -0x359d3e2a + (uVar2 ^ uVar4 ^ uVar12) + uVar8
  ;
  uVar3 = uVar7 >> 2 | uVar7 * 0x40000000;
  uVar12 = uVar12 + (uVar7 ^ uVar11 ^ uVar4) + 0xca62c1d6 +
           (uVar8 >> 0x1b | uVar8 * 0x20) + local_6c;
  uVar2 = uVar8 >> 2 | uVar8 * 0x40000000;
  uVar8 = (uVar12 >> 0x1b | uVar12 * 0x20) + local_68 +
          (uVar8 ^ uVar3 ^ uVar11) + 0xca62c1d6 + uVar4;
  uVar4 = uVar12 >> 2 | uVar12 * 0x40000000;
  uVar11 = (uVar8 >> 0x1b | uVar8 * 0x20) + local_64 +
           (uVar12 ^ uVar2 ^ uVar3) + uVar11 + 0xca62c1d6;
  uVar12 = uVar8 >> 2 | uVar8 * 0x40000000;
  uVar7 = (uVar11 >> 0x1b | uVar11 * 0x20) + local_60 + (uVar8 ^ uVar4 ^ uVar2) + uVar3 + 0xca62c1d6
  ;
  uVar8 = uVar11 >> 2 | uVar11 * 0x40000000;
  uVar2 = (uVar7 >> 0x1b | uVar7 * 0x20) + local_5c + (uVar11 ^ uVar12 ^ uVar4) + uVar2 + 0xca62c1d6
  ;
  uVar3 = uVar7 >> 2 | uVar7 * 0x40000000;
  uVar11 = (uVar2 >> 0x1b | uVar2 * 0x20) + local_58 + (uVar7 ^ uVar8 ^ uVar12) + uVar4 + 0xca62c1d6
  ;
  uVar4 = uVar2 >> 2 | uVar2 * 0x40000000;
  uVar2 = (uVar11 >> 0x1b | uVar11 * 0x20) + local_54 +
          (uVar2 ^ uVar3 ^ uVar8) + 0xca62c1d6 + uVar12;
  uVar12 = uVar11 >> 2 | uVar11 * 0x40000000;
  uVar8 = (uVar2 >> 0x1b | uVar2 * 0x20) + local_50 + (uVar11 ^ uVar4 ^ uVar3) + uVar8 + 0xca62c1d6;
  param_3[1] = uVar8 + 0x2d60319d;
  param_3[3] = uVar12 + 0x766db5df;
  param_3[4] = uVar4 + 0x35ac7b09;
  *param_3 = (uVar2 ^ uVar12 ^ uVar4) + (uVar8 >> 0x1b | uVar8 * 0x20) + uVar3 +
             local_4c + 0xccaa442;
  param_3[2] = (uVar2 >> 2 | uVar2 * 0x40000000) + 0xddbb4b82;
  return 0;
}


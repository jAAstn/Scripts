// rea decompile_all
// name: FUN_18005c930
// address: 0x18005c930
// body: available
// range: 0x18005c930-0x18005c937 inclusive
// range: 0x18005c940-0x18005cc15 inclusive
// non_contiguous: true
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


uint FUN_18005c930(uint param_1,byte *param_2,uint param_3)

{
  byte *pbVar1;
  byte bVar2;
  undefined1 auVar3 [16];
  uint uVar4;
  int iVar5;
  int iVar6;
  int iVar7;
  int iVar8;
  int iVar9;
  int iVar10;
  int iVar11;
  int iVar12;
  int iVar13;
  int iVar14;
  int iVar15;
  int iVar16;
  int iVar17;
  int iVar18;
  int iVar19;
  uint uVar20;
  int iVar21;
  longlong lVar22;
  ulonglong uVar23;
  uint uVar24;
  ulonglong uVar25;
  
  uVar23 = CONCAT44(0,param_3);
  uVar24 = param_1 >> 0x10;
  uVar4 = param_1 & 0xffff;
  if (uVar23 == 1) {
    uVar20 = (uint)*param_2 + (param_1 & 0xffff);
    uVar4 = uVar20 - 0xfff1;
    if (uVar20 < 0xfff1) {
      uVar4 = uVar20;
    }
    uVar24 = uVar4 + uVar24;
    uVar20 = uVar24 - 0xfff1;
    if (uVar24 < 0xfff1) {
      uVar20 = uVar24;
    }
    return uVar20 << 0x10 | uVar4;
  }
  if (param_2 == (byte *)0x0) {
    return 1;
  }
  if (uVar23 < 0x10) {
    for (; uVar23 != 0; uVar23 = uVar23 - 1) {
      bVar2 = *param_2;
      param_2 = param_2 + 1;
      uVar4 = uVar4 + bVar2;
      uVar24 = uVar24 + uVar4;
    }
    uVar20 = uVar4 - 0xfff1;
    if (uVar4 < 0xfff1) {
      uVar20 = uVar4;
    }
    return ((uVar24 / 0xfff1) * 0xf + uVar24) * 0x10000 | uVar20;
  }
  if (0x15af < uVar23) {
    auVar3._8_8_ = 0;
    auVar3._0_8_ = uVar23;
    lVar22 = SUB168(ZEXT816(0x79baa6bb6398b6f7) * auVar3,8);
    uVar25 = (uVar23 - lVar22 >> 1) + lVar22 >> 0xc;
    uVar23 = uVar23 + uVar25 * -0x15b0;
    do {
      iVar21 = 0x15b;
      do {
        iVar5 = uVar4 + *param_2;
        iVar6 = iVar5 + (uint)param_2[1];
        iVar7 = iVar6 + (uint)param_2[2];
        iVar8 = iVar7 + (uint)param_2[3];
        iVar9 = iVar8 + (uint)param_2[4];
        iVar10 = iVar9 + (uint)param_2[5];
        iVar11 = iVar10 + (uint)param_2[6];
        iVar12 = iVar11 + (uint)param_2[7];
        iVar13 = iVar12 + (uint)param_2[8];
        iVar14 = iVar13 + (uint)param_2[9];
        iVar15 = iVar14 + (uint)param_2[10];
        iVar16 = iVar15 + (uint)param_2[0xb];
        iVar17 = iVar16 + (uint)param_2[0xc];
        iVar18 = iVar17 + (uint)param_2[0xd];
        iVar19 = iVar18 + (uint)param_2[0xe];
        pbVar1 = param_2 + 0xf;
        param_2 = param_2 + 0x10;
        uVar4 = iVar19 + (uint)*pbVar1;
        uVar24 = uVar24 + iVar5 + iVar6 + iVar7 + iVar8 + iVar9 + iVar10 + iVar11 + iVar12 + iVar13
                 + iVar14 + iVar15 + iVar16 + iVar17 + iVar18 + iVar19 + uVar4;
        iVar21 = iVar21 + -1;
      } while (iVar21 != 0);
      uVar4 = uVar4 % 0xfff1;
      uVar24 = uVar24 % 0xfff1;
      uVar25 = uVar25 - 1;
    } while (uVar25 != 0);
    if (uVar23 == 0) goto LAB_18005cc0b;
    if (uVar23 < 0x10) goto LAB_18005cbd2;
  }
  uVar25 = uVar23 >> 4;
  uVar23 = uVar23 + uVar25 * -0x10;
  do {
    iVar21 = uVar4 + *param_2;
    iVar5 = iVar21 + (uint)param_2[1];
    iVar6 = iVar5 + (uint)param_2[2];
    iVar7 = iVar6 + (uint)param_2[3];
    iVar8 = iVar7 + (uint)param_2[4];
    iVar9 = iVar8 + (uint)param_2[5];
    iVar10 = iVar9 + (uint)param_2[6];
    iVar11 = iVar10 + (uint)param_2[7];
    iVar12 = iVar11 + (uint)param_2[8];
    iVar13 = iVar12 + (uint)param_2[9];
    iVar14 = iVar13 + (uint)param_2[10];
    iVar15 = iVar14 + (uint)param_2[0xb];
    iVar16 = iVar15 + (uint)param_2[0xc];
    iVar17 = iVar16 + (uint)param_2[0xd];
    iVar18 = iVar17 + (uint)param_2[0xe];
    pbVar1 = param_2 + 0xf;
    param_2 = param_2 + 0x10;
    uVar4 = iVar18 + (uint)*pbVar1;
    uVar24 = uVar24 + iVar21 + iVar5 + iVar6 + iVar7 + iVar8 + iVar9 + iVar10 + iVar11 + iVar12 +
             iVar13 + iVar14 + iVar15 + iVar16 + iVar17 + iVar18 + uVar4;
    uVar25 = uVar25 - 1;
  } while (uVar25 != 0);
  for (; uVar23 != 0; uVar23 = uVar23 - 1) {
LAB_18005cbd2:
    bVar2 = *param_2;
    param_2 = param_2 + 1;
    uVar4 = uVar4 + bVar2;
    uVar24 = uVar24 + uVar4;
  }
  uVar4 = uVar4 % 0xfff1;
  uVar24 = uVar24 % 0xfff1;
LAB_18005cc0b:
  return uVar24 << 0x10 | uVar4;
}


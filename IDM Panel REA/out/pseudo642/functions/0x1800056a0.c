// rea decompile_all
// name: FUN_1800056a0
// address: 0x1800056a0
// body: available
// range: 0x1800056a0-0x180005a20 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_1800056a0(longlong param_1,uint param_2,int *param_3)

{
  int iVar1;
  bool bVar2;
  ushort uVar3;
  ushort uVar4;
  longlong lVar5;
  uint *puVar6;
  uint *puVar7;
  longlong lVar8;
  uint uVar9;
  uint uVar10;
  uint uVar11;
  uint uVar12;
  uint uVar13;
  uint uVar14;
  uint uVar15;
  uint uVar16;
  uint uVar17;
  uint uVar18;
  longlong local_70;
  
  puVar7 = (uint *)(param_1 + 0xc48);
  lVar5 = (longlong)(int)((ulonglong)(longlong)*(int *)(param_1 + 0xc9c) >> 6);
  local_70 = 4;
  do {
    uVar10 = param_2 ^ puVar7[-1];
    uVar12 = *(int *)(param_1 + (ulonglong)(uVar10 >> 2 & 0x1ff) * 4) +
             ((param_2 >> 8 | param_2 << 0x18) ^ *puVar7);
    uVar15 = *(int *)(param_1 + (ulonglong)(uVar12 >> 2 & 0x1ff) * 4) +
             ((param_2 >> 0x10 | param_2 << 0x10) ^ puVar7[1]);
    uVar16 = *(int *)(param_1 + (ulonglong)(uVar15 >> 2 & 0x1ff) * 4) +
             ((param_2 >> 0x18 | param_2 << 8) ^ puVar7[2]);
    uVar10 = *(int *)(param_1 + (ulonglong)(uVar16 >> 2 & 0x1ff) * 4) +
             (uVar10 >> 9 | uVar10 << 0x17);
    uVar12 = *(int *)(param_1 + (ulonglong)(uVar10 >> 2 & 0x1ff) * 4) +
             (uVar12 >> 9 | uVar12 * 0x800000);
    uVar17 = uVar12 >> 9 | uVar12 * 0x800000;
    uVar12 = *(int *)(param_1 + (ulonglong)(uVar12 >> 2 & 0x1ff) * 4) +
             (uVar15 >> 9 | uVar15 * 0x800000);
    uVar18 = uVar12 >> 9 | uVar12 * 0x800000;
    uVar12 = *(int *)(param_1 + (ulonglong)(uVar12 >> 2 & 0x1ff) * 4) +
             (uVar16 >> 9 | uVar16 * 0x800000);
    uVar11 = uVar12 >> 9 | uVar12 * 0x800000;
    uVar13 = *(int *)(param_1 + (ulonglong)(uVar12 >> 2 & 0x1ff) * 4) +
             (uVar10 >> 9 | uVar10 * 0x800000);
    uVar10 = *(int *)(param_1 + (ulonglong)(uVar13 >> 2 & 0x1ff) * 4) + uVar17;
    uVar16 = uVar10 >> 9 | uVar10 * 0x800000;
    uVar10 = *(int *)(param_1 + (ulonglong)(uVar10 >> 2 & 0x1ff) * 4) + uVar18;
    uVar15 = uVar10 >> 9 | uVar10 * 0x800000;
    uVar10 = *(int *)(param_1 + (ulonglong)(uVar10 >> 2 & 0x1ff) * 4) + uVar11;
    uVar12 = (uVar13 >> 9 | uVar13 * 0x800000) +
             *(int *)(param_1 + (ulonglong)(uVar10 >> 2 & 0x1ff) * 4);
    uVar10 = uVar10 >> 9 | uVar10 * 0x800000;
    if (0 < lVar5) {
      puVar6 = (uint *)(param_1 + 0x824);
      lVar8 = lVar5;
      bVar2 = false;
      do {
        uVar14 = uVar12 >> 9 | uVar12 << 0x17;
        uVar3 = (ushort)uVar12 & 0x7fc;
        uVar12 = *(int *)(param_1 + (ulonglong)(uVar3 >> 2) * 4) + uVar16 ^ uVar14;
        uVar9 = uVar12 >> 9 | uVar12 << 0x17;
        uVar4 = (ushort)uVar12 & 0x7fc;
        uVar15 = (uVar15 ^ *(uint *)(param_1 + (ulonglong)(uVar4 >> 2) * 4)) + uVar9;
        uVar12 = uVar15 >> 9 | uVar15 * 0x800000;
        uVar3 = uVar3 + (short)uVar15 & 0x7fc;
        uVar10 = *(int *)(param_1 + (ulonglong)(uVar3 >> 2) * 4) + uVar10 ^ uVar12;
        uVar15 = uVar10 >> 9 | uVar10 << 0x17;
        uVar4 = uVar4 + (short)uVar10 & 0x7fc;
        uVar14 = (uVar14 ^ *(uint *)(param_1 + (ulonglong)(uVar4 >> 2) * 4)) + uVar15;
        uVar3 = uVar3 + (short)uVar14 & 0x7fc;
        uVar9 = uVar9 ^ *(uint *)(param_1 + (ulonglong)(uVar3 >> 2) * 4);
        uVar16 = uVar9 >> 9 | uVar9 << 0x17;
        uVar4 = uVar4 + (short)uVar9 & 0x7fc;
        uVar12 = *(int *)(param_1 + (ulonglong)(uVar4 >> 2) * 4) + uVar12;
        uVar9 = uVar12 >> 9 | uVar12 * 0x800000;
        uVar15 = uVar15 ^ *(uint *)(param_1 + (ulonglong)(uVar3 + uVar12 >> 2 & 0x1ff) * 4);
        uVar10 = uVar15 >> 9 | uVar15 << 0x17;
        iVar1 = *(int *)(param_1 + (ulonglong)(uVar4 + uVar15 >> 2 & 0x1ff) * 4);
        *param_3 = puVar6[-1] + uVar16;
        uVar15 = iVar1 + (uVar14 >> 9 | uVar14 * 0x800000);
        param_3[1] = uVar9 ^ *puVar6;
        param_3[2] = puVar6[1] + uVar10;
        param_3[3] = uVar15 ^ puVar6[2];
        param_3 = param_3 + 4;
        puVar6 = puVar6 + 4;
        uVar12 = uVar13;
        if (!bVar2) {
          uVar12 = uVar11;
        }
        uVar12 = uVar12 + uVar15;
        uVar15 = uVar18;
        if (!bVar2) {
          uVar15 = uVar17;
        }
        uVar15 = uVar15 + uVar9;
        lVar8 = lVar8 + -1;
        bVar2 = (bool)(bVar2 ^ 1);
      } while (lVar8 != 0);
    }
    puVar7 = puVar7 + 4;
    local_70 = local_70 + -1;
  } while (local_70 != 0);
  return 0;
}


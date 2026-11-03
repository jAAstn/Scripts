// rea decompile_all
// name: FUN_1800058e0
// address: 0x1800058e0
// body: available
// range: 0x1800058e0-0x180005c5b inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_1800058e0(longlong param_1,uint param_2,int *param_3)

{
  bool bVar1;
  ushort uVar2;
  ushort uVar3;
  uint *puVar4;
  uint *puVar5;
  uint uVar6;
  longlong lVar7;
  uint uVar8;
  uint uVar9;
  uint uVar10;
  uint uVar11;
  uint uVar12;
  uint uVar13;
  uint uVar14;
  uint uVar15;
  longlong lVar16;
  uint uVar17;
  longlong local_70;
  
  puVar5 = (uint *)(param_1 + 0xc48);
  lVar7 = (longlong)(int)((ulonglong)(longlong)*(int *)(param_1 + 0xc9c) >> 6);
  local_70 = 4;
  do {
    uVar8 = param_2 ^ puVar5[-1];
    uVar10 = *(int *)(param_1 + (ulonglong)(uVar8 >> 2 & 0x1ff) * 4) +
             ((param_2 >> 8 | param_2 << 0x18) ^ *puVar5);
    uVar14 = *(int *)(param_1 + (ulonglong)(uVar10 >> 2 & 0x1ff) * 4) +
             ((param_2 >> 0x10 | param_2 << 0x10) ^ puVar5[1]);
    uVar15 = *(int *)(param_1 + (ulonglong)(uVar14 >> 2 & 0x1ff) * 4) +
             ((param_2 >> 0x18 | param_2 << 8) ^ puVar5[2]);
    uVar8 = *(int *)(param_1 + (ulonglong)(uVar15 >> 2 & 0x1ff) * 4) + (uVar8 >> 9 | uVar8 << 0x17);
    uVar10 = *(int *)(param_1 + (ulonglong)(uVar8 >> 2 & 0x1ff) * 4) +
             (uVar10 >> 9 | uVar10 * 0x800000);
    uVar17 = uVar10 >> 9 | uVar10 * 0x800000;
    uVar10 = *(int *)(param_1 + (ulonglong)(uVar10 >> 2 & 0x1ff) * 4) +
             (uVar14 >> 9 | uVar14 * 0x800000);
    uVar9 = uVar10 >> 9 | uVar10 * 0x800000;
    uVar10 = *(int *)(param_1 + (ulonglong)(uVar10 >> 2 & 0x1ff) * 4) +
             (uVar15 >> 9 | uVar15 * 0x800000);
    uVar11 = uVar10 >> 9 | uVar10 * 0x800000;
    uVar14 = *(int *)(param_1 + (ulonglong)(uVar10 >> 2 & 0x1ff) * 4) +
             (uVar8 >> 9 | uVar8 * 0x800000);
    uVar8 = *(int *)(param_1 + (ulonglong)(uVar14 >> 2 & 0x1ff) * 4) + uVar17;
    uVar15 = uVar8 >> 9 | uVar8 * 0x800000;
    uVar8 = *(int *)(param_1 + (ulonglong)(uVar8 >> 2 & 0x1ff) * 4) + uVar9;
    uVar10 = uVar8 >> 9 | uVar8 * 0x800000;
    uVar8 = *(int *)(param_1 + (ulonglong)(uVar8 >> 2 & 0x1ff) * 4) + uVar11;
    uVar12 = (uVar14 >> 9 | uVar14 * 0x800000) +
             *(int *)(param_1 + (ulonglong)(uVar8 >> 2 & 0x1ff) * 4);
    uVar8 = uVar8 >> 9 | uVar8 * 0x800000;
    if (0 < lVar7) {
      puVar4 = (uint *)(param_1 + 0x824);
      lVar16 = lVar7;
      bVar1 = false;
      do {
        uVar2 = (ushort)uVar12 & 0x7fc;
        uVar13 = uVar12 >> 9 | uVar12 << 0x17;
        uVar15 = *(int *)(param_1 + (ulonglong)(uVar2 >> 2) * 4) + uVar15 ^ uVar13;
        uVar6 = uVar15 >> 9 | uVar15 << 0x17;
        uVar3 = (ushort)uVar15 & 0x7fc;
        uVar15 = (uVar10 ^ *(uint *)(param_1 + (ulonglong)(uVar3 >> 2) * 4)) + uVar6;
        uVar10 = uVar15 >> 9 | uVar15 * 0x800000;
        uVar2 = uVar2 + (short)uVar15 & 0x7fc;
        uVar8 = *(int *)(param_1 + (ulonglong)(uVar2 >> 2) * 4) + uVar8 ^ uVar10;
        uVar12 = uVar8 >> 9 | uVar8 << 0x17;
        uVar3 = uVar3 + (short)uVar8 & 0x7fc;
        uVar13 = (uVar13 ^ *(uint *)(param_1 + (ulonglong)(uVar3 >> 2) * 4)) + uVar12;
        uVar2 = uVar2 + (short)uVar13 & 0x7fc;
        uVar6 = uVar6 ^ *(uint *)(param_1 + (ulonglong)(uVar2 >> 2) * 4);
        uVar15 = uVar6 >> 9 | uVar6 << 0x17;
        uVar3 = uVar3 + (short)uVar6 & 0x7fc;
        uVar10 = *(int *)(param_1 + (ulonglong)(uVar3 >> 2) * 4) + uVar10;
        uVar6 = uVar10 >> 9 | uVar10 * 0x800000;
        uVar12 = uVar12 ^ *(uint *)(param_1 + (ulonglong)(uVar2 + uVar10 >> 2 & 0x1ff) * 4);
        uVar8 = uVar12 >> 9 | uVar12 << 0x17;
        uVar12 = (uVar13 >> 9 | uVar13 * 0x800000) +
                 *(int *)(param_1 + (ulonglong)(uVar3 + uVar12 >> 2 & 0x1ff) * 4);
        *param_3 = puVar4[-1] + uVar15;
        param_3[1] = uVar6 ^ *puVar4;
        param_3[2] = puVar4[1] + uVar8;
        param_3[3] = uVar12 ^ puVar4[2];
        param_3 = param_3 + 4;
        puVar4 = puVar4 + 4;
        uVar10 = uVar14;
        if (!bVar1) {
          uVar10 = uVar11;
        }
        uVar12 = uVar12 + uVar10;
        uVar10 = uVar9;
        if (!bVar1) {
          uVar10 = uVar17;
        }
        uVar10 = uVar10 + uVar6;
        lVar16 = lVar16 + -1;
        bVar1 = (bool)(bVar1 ^ 1);
      } while (lVar16 != 0);
    }
    puVar5 = puVar5 + 4;
    local_70 = local_70 + -1;
  } while (local_70 != 0);
  return 0;
}


// rea decompile_all
// name: FUN_180060570
// address: 0x180060570
// body: available
// range: 0x180060570-0x18006092a inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


uint FUN_180060570(uint param_1,uint *param_2,ulonglong param_3)

{
  byte *pbVar1;
  byte *pbVar2;
  uint uVar3;
  uint uVar4;
  longlong lVar5;
  uint uVar6;
  uint uVar7;
  ulonglong uVar8;
  uint uVar9;
  
  if (param_2 == (uint *)0x0) {
    return 0;
  }
  lVar5 = 0x180000000;
  uVar3 = ~param_1;
  if (0x16 < param_3) {
    do {
      if (((ulonglong)param_2 & 3) == 0) break;
      uVar9 = *param_2;
      param_2 = (uint *)((longlong)param_2 + 1);
      uVar3 = uVar3 >> 8 ^
              *(uint *)(&DAT_18006b760 + (((ulonglong)(byte)uVar9 ^ (ulonglong)uVar3) & 0xff) * 4);
      param_3 = param_3 - 1;
    } while (param_3 != 0);
    uVar9 = 0;
    uVar6 = 0;
    uVar7 = 0;
    uVar4 = 0;
    uVar8 = param_3 / 0x14;
    param_3 = param_3 % 0x14;
    while (uVar8 = uVar8 - 1, uVar8 != 0) {
      uVar4 = uVar4 ^ param_2[4];
      uVar3 = uVar3 ^ *param_2;
      uVar9 = uVar9 ^ param_2[1];
      uVar6 = uVar6 ^ param_2[2];
      uVar7 = uVar7 ^ param_2[3];
      param_2 = param_2 + 5;
      uVar3 = *(uint *)(&DAT_18006bb60 + (ulonglong)(uVar3 & 0xff) * 4) ^
              *(uint *)(&DAT_18006c360 + ((ulonglong)(uVar3 >> 0x10) & 0xff) * 4) ^
              *(uint *)(&DAT_18006bf60 + (ulonglong)(byte)(uVar3 >> 8) * 4) ^
              *(uint *)(&DAT_18006c760 + (ulonglong)(uVar3 >> 0x18) * 4);
      uVar9 = *(uint *)(&DAT_18006bb60 + (ulonglong)(uVar9 & 0xff) * 4) ^
              *(uint *)(&DAT_18006c360 + ((ulonglong)(uVar9 >> 0x10) & 0xff) * 4) ^
              *(uint *)(&DAT_18006bf60 + (ulonglong)(byte)(uVar9 >> 8) * 4) ^
              *(uint *)(&DAT_18006c760 + (ulonglong)(uVar9 >> 0x18) * 4);
      uVar6 = *(uint *)(&DAT_18006bb60 + (ulonglong)(uVar6 & 0xff) * 4) ^
              *(uint *)(&DAT_18006c360 + ((ulonglong)(uVar6 >> 0x10) & 0xff) * 4) ^
              *(uint *)(&DAT_18006bf60 + (ulonglong)(byte)(uVar6 >> 8) * 4) ^
              *(uint *)(&DAT_18006c760 + (ulonglong)(uVar6 >> 0x18) * 4);
      uVar7 = *(uint *)(&DAT_18006bb60 + (ulonglong)(uVar7 & 0xff) * 4) ^
              *(uint *)(&DAT_18006c360 + ((ulonglong)(uVar7 >> 0x10) & 0xff) * 4) ^
              *(uint *)(&DAT_18006bf60 + (ulonglong)(byte)(uVar7 >> 8) * 4) ^
              *(uint *)(&DAT_18006c760 + (ulonglong)(uVar7 >> 0x18) * 4);
      uVar4 = *(uint *)(&DAT_18006bb60 + (ulonglong)(uVar4 & 0xff) * 4) ^
              *(uint *)(&DAT_18006c360 + ((ulonglong)(uVar4 >> 0x10) & 0xff) * 4) ^
              *(uint *)(&DAT_18006bf60 + (ulonglong)(byte)(uVar4 >> 8) * 4) ^
              *(uint *)(&DAT_18006c760 + (ulonglong)(uVar4 >> 0x18) * 4);
    }
    lVar5 = 0x180000000;
    uVar3 = FUN_180060930(uVar3 ^ *param_2);
    uVar3 = FUN_180060930(uVar3 ^ param_2[1] ^ uVar9);
    uVar3 = FUN_180060930(uVar3 ^ param_2[2] ^ uVar6);
    uVar3 = FUN_180060930(uVar3 ^ param_2[3] ^ uVar7);
    uVar3 = FUN_180060930(uVar4 ^ uVar3 ^ param_2[4]);
    param_2 = param_2 + 5;
  }
  if (7 < param_3) {
    uVar8 = param_3 >> 3;
    param_3 = param_3 + uVar8 * -8;
    do {
      uVar3 = uVar3 >> 8 ^
              *(uint *)(lVar5 + 0x6b760 +
                       (((ulonglong)(byte)*param_2 ^ (ulonglong)uVar3) & 0xff) * 4);
      uVar3 = uVar3 >> 8 ^
              *(uint *)(lVar5 + 0x6b760 +
                       (ulonglong)((*(byte *)((longlong)param_2 + 1) ^ uVar3) & 0xff) * 4);
      uVar3 = uVar3 >> 8 ^
              *(uint *)(lVar5 + 0x6b760 +
                       (ulonglong)((*(byte *)((longlong)param_2 + 2) ^ uVar3) & 0xff) * 4);
      uVar3 = uVar3 >> 8 ^
              *(uint *)(lVar5 + 0x6b760 +
                       (ulonglong)((*(byte *)((longlong)param_2 + 3) ^ uVar3) & 0xff) * 4);
      uVar3 = uVar3 >> 8 ^
              *(uint *)(lVar5 + 0x6b760 + (ulonglong)(((byte)param_2[1] ^ uVar3) & 0xff) * 4);
      pbVar1 = (byte *)((longlong)param_2 + 6);
      uVar3 = uVar3 >> 8 ^
              *(uint *)(lVar5 + 0x6b760 +
                       (ulonglong)((*(byte *)((longlong)param_2 + 5) ^ uVar3) & 0xff) * 4);
      pbVar2 = (byte *)((longlong)param_2 + 7);
      param_2 = param_2 + 2;
      uVar3 = uVar3 >> 8 ^ *(uint *)(lVar5 + 0x6b760 + (ulonglong)((*pbVar1 ^ uVar3) & 0xff) * 4);
      uVar3 = uVar3 >> 8 ^ *(uint *)(lVar5 + 0x6b760 + (ulonglong)((*pbVar2 ^ uVar3) & 0xff) * 4);
      uVar8 = uVar8 - 1;
    } while (uVar8 != 0);
  }
  for (; param_3 != 0; param_3 = param_3 - 1) {
    uVar9 = *param_2;
    param_2 = (uint *)((longlong)param_2 + 1);
    uVar3 = uVar3 >> 8 ^
            *(uint *)(lVar5 + 0x6b760 + (((ulonglong)(byte)uVar9 ^ (ulonglong)uVar3) & 0xff) * 4);
  }
  return ~uVar3;
}


// rea decompile_all
// name: FUN_18005bba0
// address: 0x18005bba0
// body: available
// range: 0x18005bba0-0x18005c0ec inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined1 *
FUN_18005bba0(undefined2 param_1,undefined8 *param_2,undefined8 param_3,undefined8 *param_4,
             undefined8 *param_5,undefined8 *param_6,undefined8 *param_7,undefined8 *param_8)

{
  longlong *plVar1;
  void *pvVar2;
  longlong lVar3;
  uint uVar4;
  ulonglong uVar5;
  int iVar6;
  uint uVar7;
  undefined *puVar8;
  byte bVar9;
  int local_res20;
  int local_res24;
  int local_68;
  uint local_64;
  int local_60;
  int local_5c;
  undefined8 *local_58;
  uint local_50;
  uint uStack_4c;
  ushort local_48;
  
  if (((*(int *)(param_4 + 1) != 0) && (*(int *)(param_5 + 1) != 0)) && (*(int *)(param_6 + 1) != 0)
     ) {
    FUN_180006f60(param_4,&local_68,0,'=');
    FUN_180006f60(param_5,&local_60,0,'=');
    FUN_180006f60(param_6,&local_res20,0,'=');
    bVar9 = 0;
    local_58 = &DAT_180089844;
    local_50 = 0;
    uStack_4c = 0;
    local_48 = 0;
    iVar6 = *(int *)(param_7 + 1) + 0x2d +
            *(int *)(param_8 + 1) + local_res24 + local_5c + local_64 + *(int *)(param_4 + 1) +
            *(int *)(param_5 + 1) + *(int *)(param_6 + 1);
    if (((iVar6 < 1) || (uVar7 = iVar6 + 1, uVar7 == 0)) ||
       ((FUN_180006060(&local_58,uVar7), uStack_4c == 0 || (uStack_4c == 1)))) {
      puVar8 = &DAT_180079110;
      if (*(int *)(DAT_1800898c0 + 0x20b8) != 0) {
        puVar8 = &DAT_18007638c;
      }
      FUN_18002a660((longlong *)(DAT_1800898c0 + 0x20b0),"%s%u:%s",0x11,puVar8);
      lVar3 = DAT_1800898c0;
      plVar1 = (longlong *)(DAT_1800898c0 + 0x2100);
      if (*(char *)(DAT_1800898c0 + 0x2120) != '\0') {
        *(undefined1 *)(DAT_1800898c0 + 0x2120) = 0;
        FUN_180036620(plVar1);
      }
      FUN_180043ae0((longlong *)(lVar3 + 0x23e8),'\x01');
      bVar9 = 0;
    }
    else {
      local_48 = local_48 & 0xff00;
      if ((uStack_4c < 5) && (uVar7 = FUN_180006060(&local_58,5), uVar7 == 0)) {
        *(undefined1 *)local_58 = 0;
        local_50 = 0;
      }
      else {
        local_50 = 4;
        *(undefined1 *)((longlong)local_58 + 4) = 0;
        *(undefined4 *)local_58 = 0x20726176;
      }
      uVar7 = *(uint *)(param_4 + 1);
      pvVar2 = (void *)*param_4;
      if (0 < (int)uVar7) {
        uVar4 = uVar7 * 3;
        if (((int)*(char *)(param_4 + 2) << 8 | (int)(char)local_48) != 0x102) {
          uVar4 = uVar7;
        }
        uVar4 = uVar4 + local_50 + 1;
        if ((uVar4 <= uStack_4c) || (uVar4 = FUN_180006060(&local_58,uVar4), uVar4 != 0)) {
          uVar5 = (ulonglong)local_50;
          local_50 = local_50 + uVar7;
          ((undefined1 *)(uVar5 + (longlong)local_58))[uVar7] = 0;
          memcpy((undefined1 *)(uVar5 + (longlong)local_58),pvVar2,(ulonglong)uVar7);
        }
      }
      if ((local_50 + 7 <= uStack_4c) || (uVar7 = FUN_180006060(&local_58,local_50 + 7), uVar7 != 0)
         ) {
        local_50 = 6;
        *(undefined1 *)((longlong)local_58 + 6) = 0;
        *(undefined4 *)local_58 = 0x61760a3b;
        *(undefined2 *)((longlong)local_58 + 4) = 0x2072;
      }
      uVar7 = *(uint *)(param_5 + 1);
      pvVar2 = (void *)*param_5;
      if (0 < (int)uVar7) {
        uVar4 = uVar7 * 3;
        if (((int)*(char *)(param_5 + 2) << 8 | (int)(char)local_48) != 0x102) {
          uVar4 = uVar7;
        }
        uVar4 = uVar4 + local_50 + 1;
        if ((uVar4 <= uStack_4c) || (uVar4 = FUN_180006060(&local_58,uVar4), uVar4 != 0)) {
          *(undefined1 *)((ulonglong)uVar7 + (longlong)local_58) = 0;
          local_50 = uVar7;
          memcpy(local_58,pvVar2,(ulonglong)uVar7);
        }
      }
      if ((local_50 + 7 <= uStack_4c) || (uVar7 = FUN_180006060(&local_58,local_50 + 7), uVar7 != 0)
         ) {
        local_50 = 6;
        *(undefined1 *)((longlong)local_58 + 6) = 0;
        *(undefined4 *)local_58 = 0x61760a3b;
        *(undefined2 *)((longlong)local_58 + 4) = 0x2072;
      }
      uVar7 = *(uint *)(param_6 + 1);
      pvVar2 = (void *)*param_6;
      if (0 < (int)uVar7) {
        uVar4 = uVar7 * 3;
        if (((int)*(char *)(param_6 + 2) << 8 | (int)(char)local_48) != 0x102) {
          uVar4 = uVar7;
        }
        uVar4 = uVar4 + local_50 + 1;
        if ((uVar4 <= uStack_4c) || (uVar4 = FUN_180006060(&local_58,uVar4), uVar4 != 0)) {
          *(undefined1 *)((ulonglong)uVar7 + (longlong)local_58) = 0;
          local_50 = uVar7;
          memcpy(local_58,pvVar2,(ulonglong)uVar7);
        }
      }
      if (*(int *)(param_7 + 1) != 0) {
        if ((local_50 + 7 <= uStack_4c) ||
           (uVar7 = FUN_180006060(&local_58,local_50 + 7), uVar7 != 0)) {
          local_50 = 6;
          *(undefined1 *)((longlong)local_58 + 6) = 0;
          *(undefined4 *)local_58 = 0x61760a3b;
          *(undefined2 *)((longlong)local_58 + 4) = 0x2072;
        }
        uVar7 = *(uint *)(param_7 + 1);
        pvVar2 = (void *)*param_7;
        if (0 < (int)uVar7) {
          uVar4 = uVar7 * 3;
          if (((int)*(char *)(param_7 + 2) << 8 | (int)(char)local_48) != 0x102) {
            uVar4 = uVar7;
          }
          uVar4 = uVar4 + local_50 + 1;
          if ((uVar4 <= uStack_4c) || (uVar4 = FUN_180006060(&local_58,uVar4), uVar4 != 0)) {
            *(undefined1 *)((ulonglong)uVar7 + (longlong)local_58) = 0;
            local_50 = uVar7;
            memcpy(local_58,pvVar2,(ulonglong)uVar7);
          }
        }
        bVar9 = 1;
      }
      if (*(int *)(param_8 + 1) != 0) {
        if ((local_50 + 7 <= uStack_4c) ||
           (uVar7 = FUN_180006060(&local_58,local_50 + 7), uVar7 != 0)) {
          local_50 = 6;
          *(undefined1 *)((longlong)local_58 + 6) = 0;
          *(undefined4 *)local_58 = 0x61760a3b;
          *(undefined2 *)((longlong)local_58 + 4) = 0x2072;
        }
        uVar7 = *(uint *)(param_8 + 1);
        pvVar2 = (void *)*param_8;
        if (0 < (int)uVar7) {
          uVar4 = uVar7 * 3;
          if (((int)*(char *)(param_8 + 2) << 8 | (int)(char)local_48) != 0x102) {
            uVar4 = uVar7;
          }
          uVar4 = uVar4 + local_50 + 1;
          if ((uVar4 <= uStack_4c) || (uVar4 = FUN_180006060(&local_58,uVar4), uVar4 != 0)) {
            *(undefined1 *)((ulonglong)uVar7 + (longlong)local_58) = 0;
            local_50 = uVar7;
            memcpy(local_58,pvVar2,(ulonglong)uVar7);
          }
        }
        bVar9 = bVar9 | 2;
      }
      FUN_18002a660((longlong *)&local_58,";\nvar $$$=[%.*s,%.*s];",0,(ulonglong)local_64);
      uVar5 = FUN_18005a4b0(param_1,bVar9,param_2,&local_58);
      bVar9 = (byte)uVar5;
    }
    if (local_58 != &DAT_180089844) {
      free(local_58);
    }
    return (undefined1 *)(ulonglong)bVar9;
  }
  return &stack0x00000000;
}


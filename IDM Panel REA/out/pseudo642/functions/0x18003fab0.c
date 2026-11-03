// rea decompile_all
// name: FUN_18003fab0
// address: 0x18003fab0
// body: available
// range: 0x18003fab0-0x18003fe25 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_18003fab0(longlong param_1)

{
  short sVar1;
  longlong lVar2;
  ulonglong uVar3;
  char *pcVar4;
  bool bVar5;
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
  uint local_c8;
  undefined8 *local_c0;
  undefined4 local_b8;
  undefined8 local_b0;
  ulonglong uStack_a8;
  undefined8 local_a0;
  ulonglong uStack_98;
  undefined8 local_90;
  ulonglong uStack_88;
  undefined8 local_80;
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
  
  lVar2 = DAT_180084840;
  uVar3 = FUN_18000f2d0((ulonglong *)(param_1 + 0x410),(wchar_t *)(DAT_180084840 + 0x1308));
  bVar5 = *(char *)(param_1 + 0x3f1) == '\x02';
  pcVar4 = (char *)(lVar2 + 0x11b1);
  if (!bVar5) {
    pcVar4 = (char *)(lVar2 + 0x11b0);
  }
  local_108 = &DAT_1800847c4;
  local_100 = 0;
  local_f8 = 0;
  local_f0 = (void *)0x0;
  local_e0 = 0;
  local_e8 = 0;
  local_d8 = 0;
  local_d4 = 0;
  local_d0 = 4;
  local_cc = 5;
  local_b8 = 4;
  local_70 = 0;
  local_68 = 0;
  local_60 = 0;
  local_58 = 0;
  local_c0 = &local_b0;
  local_50 = 0;
  local_c8 = -(uint)(*(char *)(lVar2 + 0x11a5) != '\0') & 0x400 |
             -(uint)(*(char *)(lVar2 + 0x11ac) != '\0') & 0x20 |
             -(uint)(*(char *)(lVar2 + 0x11ab) != '\0') & 2 | -(uint)(*pcVar4 != '\0') & 0x200 |
             -(uint)(*(char *)((ulonglong)bVar5 + 0x11ae + lVar2) != '\0') & 0x100 |
             ((uint)uVar3 & 0xff) << 6;
  uStack_a8 = (ulonglong)*(byte *)(lVar2 + 0x2080);
  uStack_98 = (ulonglong)*(byte *)(lVar2 + 0x2081);
  uStack_88 = (ulonglong)*(uint *)(lVar2 + 0x1194);
  local_48 = 0;
  local_40 = 0;
  local_38 = 0;
  local_30 = 0;
  local_28 = 0;
  local_20 = 0;
  local_18 = 0;
  local_b0 = 0;
  local_a0 = 0;
  local_90 = 1;
  local_80 = 1;
  uStack_78 = (ulonglong)*(uint *)(lVar2 + 0x119c);
  FUN_180042920((longlong)&local_108,0xd,(undefined2 **)(lVar2 + 0x12f0));
  FUN_180042920((longlong)&local_108,1,(undefined2 **)(lVar2 + 0x11b8));
  FUN_180042920((longlong)&local_108,3,(undefined2 **)(lVar2 + 0x11e8));
  FUN_180042920((longlong)&local_108,2,(undefined2 **)(lVar2 + 0x11d0));
  FUN_180042920((longlong)&local_108,4,(undefined2 **)(lVar2 + 0x1200));
  FUN_180042920((longlong)&local_108,9,(undefined2 **)(lVar2 + 0x1248));
  FUN_180042920((longlong)&local_108,0xb,(undefined2 **)(lVar2 + 0x1260));
  FUN_180042920((longlong)&local_108,0xc,(undefined2 **)(lVar2 + 0x1278));
  FUN_180042920((longlong)&local_108,0x14,(undefined2 **)(lVar2 + 0x12c0));
  FUN_180042920((longlong)&local_108,0x15,(undefined2 **)(lVar2 + 0x12d8));
  FUN_180042850((longlong)&local_108,0x17,&DAT_180085e90,0xf8);
  if (*(char *)(param_1 + 0x49) == '\0') {
    FUN_180042920((longlong)&local_108,0x13,(undefined2 **)(lVar2 + 0x1290));
    FUN_180042920((longlong)&local_108,10,(undefined2 **)(lVar2 + 0x1218));
    FUN_180042850((longlong)&local_108,0x11,
                  "*://*.internetdownloadmanager.com/autoreg.html?*|*://*.internetdownloadmanager.com/fillregform.html?*"
                  ,0x65);
    sVar1 = *(short *)(lVar2 + 0x13f8);
    if (sVar1 == 1) {
      if (*(ushort *)(param_1 + 0x20) < 6) goto LAB_18003fdd7;
    }
    else if (sVar1 == 2) {
      if (*(ushort *)(param_1 + 0x20) < 8) goto LAB_18003fdd7;
    }
    else if ((1 < (ushort)(sVar1 - 3U)) || (*(ushort *)(param_1 + 0x20) < 0xc)) goto LAB_18003fdd7;
    FUN_180042920((longlong)&local_108,0x12,(undefined2 **)(lVar2 + 0x12a8));
  }
LAB_18003fdd7:
  *(undefined4 *)(param_1 + 0x50) = *(undefined4 *)(lVar2 + 0x1190);
  FUN_180039620(param_1,(longlong *)&local_108);
  if (local_f0 != (void *)0x0) {
    free(local_f0);
  }
  if (local_108 != &DAT_1800847c4) {
    free(local_108);
  }
  return;
}


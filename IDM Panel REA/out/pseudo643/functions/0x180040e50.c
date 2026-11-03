// rea decompile_all
// name: FUN_180040e50
// address: 0x180040e50
// body: available
// range: 0x180040e50-0x180041010 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180040e50(longlong param_1)

{
  ushort uVar1;
  longlong lVar2;
  longlong lVar3;
  uint uVar4;
  uint uVar5;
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
  undefined8 local_70;
  ulonglong uStack_68;
  undefined8 local_60;
  ulonglong uStack_58;
  undefined8 local_50;
  ulonglong uStack_48;
  undefined8 local_40;
  ulonglong uStack_38;
  undefined8 local_30;
  ulonglong uStack_28;
  undefined1 local_20;
  undefined8 local_18;
  
  lVar3 = DAT_1800898c0;
  lVar2 = *(longlong *)(param_1 + 0x20);
  uVar4 = FUN_180048c40((HWND)0x0);
  uVar1 = *(ushort *)(*(longlong *)(param_1 + 0x20) + 0x1192);
  uStack_28 = (ulonglong)uVar1;
  if ((*(ushort *)(param_1 + 0x28) < 0x5b) && (uVar1 != 100)) {
    uVar5 = 0x60;
    if (uVar4 != 0) {
      uVar5 = uVar4;
    }
    uVar4 = (uVar5 * uVar1) / 100;
  }
  local_d0 = 3;
  local_100 = 0;
  local_f8 = 0;
  local_c0 = &local_b0;
  local_f0 = (void *)0x0;
  local_e0 = 0;
  local_e8 = 0;
  local_d8 = 0;
  local_d4 = 0;
  local_20 = 0;
  local_18 = 0;
  local_108 = &DAT_180089844;
  local_cc = 4;
  local_b8 = 9;
  uStack_a8 = (ulonglong)*(ushort *)(lVar2 + 0x20e8);
  local_b0 = 0;
  uStack_98 = (ulonglong)*(ushort *)(lVar2 + 0x20ea);
  local_a0 = 0;
  uStack_88 = (ulonglong)*(ushort *)(lVar2 + 0x20ec);
  local_90 = 0;
  uStack_78 = (ulonglong)*(ushort *)(lVar2 + 0x20ee);
  uStack_68 = (ulonglong)uVar4;
  uStack_58 = (ulonglong)*(uint *)(lVar3 + 0x118c);
  uStack_48 = (ulonglong)*(uint *)(param_1 + 0x38);
  local_80 = 0;
  local_70 = 1;
  local_60 = 1;
  local_50 = 1;
  uStack_38 = (ulonglong)*(uint *)(lVar2 + 0x20f4);
  local_30 = 0;
  local_40 = 1;
  FUN_1800444c0((longlong)&local_108,0xd,(undefined8 **)(lVar3 + 0x1300));
  FUN_18003a940(param_1,(longlong *)&local_108);
  if (local_f0 != (void *)0x0) {
    free(local_f0);
  }
  if (local_108 != &DAT_180089844) {
    free(local_108);
  }
  return;
}


// rea decompile_all
// name: FUN_18003ba40
// address: 0x18003ba40
// body: available
// range: 0x18003ba40-0x18003bc1b inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_18003ba40(longlong param_1,ulonglong param_2,undefined8 param_3,byte param_4,
                  undefined8 param_5,void *param_6,int param_7)

{
  longlong lVar1;
  uint uVar2;
  ulonglong uVar3;
  undefined8 *local_118;
  undefined8 local_110;
  undefined2 local_108;
  void *local_100;
  ulonglong local_f8;
  ulonglong local_f0;
  char local_e8;
  undefined4 local_e4;
  undefined4 local_e0;
  undefined8 local_dc;
  undefined8 *local_d0;
  undefined4 local_c8;
  undefined8 local_c0;
  ulonglong uStack_b8;
  undefined1 local_b0;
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
  
  if ((param_4 & 1) != 0) {
    local_d0 = &local_c0;
    uStack_b8 = param_2 & 0xffffffff;
    local_118 = &DAT_180089844;
    local_110 = 0;
    local_108 = 0;
    local_100 = (void *)0x0;
    local_f0 = 0;
    local_f8 = 0;
    local_e8 = '\0';
    local_e4 = 0;
    local_e0 = 100;
    local_dc = 1;
    local_c8 = 1;
    local_b0 = 0;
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
    local_c0 = 1;
    uVar2 = param_7 - 1;
    if (((uVar2 != 0) && (lVar1 = FUN_180003340(&local_100,1), lVar1 != 0)) &&
       (local_f8 + (longlong)local_100 != 0)) {
      *(undefined1 *)(local_f8 + (longlong)local_100) = 0x2c;
      local_f8 = 1;
      if ((local_e8 == '\0') && (param_6 != (void *)0x0)) {
        uVar3 = (ulonglong)uVar2 + 1;
        if ((uVar3 <= local_f0) ||
           ((lVar1 = FUN_180003340(&local_100,uVar3), lVar1 != 0 &&
            (local_f8 + (longlong)local_100 != 0)))) {
          memcpy((void *)((longlong)local_100 + local_f8),param_6,(ulonglong)uVar2);
          local_f8 = uVar3;
        }
      }
    }
    FUN_18003a940(param_1,(longlong *)&local_118);
    if (local_100 != (void *)0x0) {
      free(local_100);
    }
    if (local_118 != &DAT_180089844) {
      free(local_118);
    }
  }
  return;
}


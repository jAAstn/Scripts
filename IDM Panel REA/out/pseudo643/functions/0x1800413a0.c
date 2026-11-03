// rea decompile_all
// name: FUN_1800413a0
// address: 0x1800413a0
// body: available
// range: 0x1800413a0-0x18004170c inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_1800413a0(longlong param_1)

{
  undefined8 uVar1;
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
  ulonglong *local_c0;
  int local_b8;
  ulonglong local_b0 [4];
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
  
  local_c0 = local_b0;
  local_100 = 0;
  local_f8 = 0;
  local_f0 = (void *)0x0;
  local_e0 = 0;
  local_108 = &DAT_180089844;
  local_e8 = 0;
  local_d8 = 0;
  local_d4 = 0;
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
  local_b0[0] = 0;
  local_b0[1] = 0;
  local_d0 = 0x12;
  local_b0[2] = 0;
  local_b0[3] = 0;
  local_cc = 2;
  local_b8 = 2;
  FUN_18004c220((longlong)&local_108,(ushort *)(param_1 + 0x28),*(char *)(param_1 + 0x421));
  FUN_18003a940(param_1,(longlong *)&local_108);
  local_d4 = 0;
  local_d8 = 0;
  memset(local_c0,0,(ulonglong)(uint)(local_b8 << 4));
  local_e8 = 0;
  FUN_18001fbf0((longlong)&local_108,(ushort *)(param_1 + 0x28),*(char *)(param_1 + 0x421));
  FUN_18003a940(param_1,(longlong *)&local_108);
  uVar1 = 0;
  local_d4 = 0;
  local_d8 = 0;
  memset(local_c0,0,(ulonglong)(uint)(local_b8 << 4));
  local_e8 = 0;
  FUN_180049710((longlong)&local_108,uVar1,*(char *)(param_1 + 0x421));
  FUN_18003a940(param_1,(longlong *)&local_108);
  local_d4 = 0;
  local_d8 = 0;
  memset(local_c0,0,(ulonglong)(uint)(local_b8 << 4));
  local_e8 = 0;
  FUN_180030530((longlong)&local_108,(ushort *)(param_1 + 0x28));
  FUN_18003a940(param_1,(longlong *)&local_108);
  local_d4 = 0;
  local_d8 = 0;
  memset(local_c0,0,(ulonglong)(uint)(local_b8 << 4));
  local_e8 = 0;
  FUN_180035c00((longlong)&local_108);
  FUN_18003a940(param_1,(longlong *)&local_108);
  local_d4 = 0;
  local_d8 = 0;
  memset(local_c0,0,(ulonglong)(uint)(local_b8 << 4));
  local_e8 = 0;
  local_b0[0] = local_b0[0] & 0xffffffffffffff00;
  local_b0[1] = 6;
  FUN_1800443f0((longlong)&local_108,0x65,"hydrax.to",9);
  FUN_1800443f0((longlong)&local_108,0x66,"hydrax\\.to/public/dist/index\\.html\\?",0x24);
  FUN_1800443f0((longlong)&local_108,0x6f,"^/playlist/\\w+/(\\d+)|^/hls/\\w+/\\w+",0x22);
  FUN_18003a940(param_1,(longlong *)&local_108);
  local_d4 = 0;
  local_d8 = 0;
  memset(local_c0,0,(ulonglong)(uint)(local_b8 << 4));
  local_e8 = 0;
  local_b0[0] = local_b0[0] & 0xffffffffffffff00;
  local_b0[1] = 7;
  local_b0[2] = local_b0[2] & 0xffffffffffffff00;
  local_b0[3] = 1;
  FUN_1800443f0((longlong)&local_108,0x65,"~udemy.com",10);
  FUN_1800443f0((longlong)&local_108,0x66,"www\\.udemy\\.com/course/",0x17);
  FUN_1800443f0((longlong)&local_108,0x6f,"\\.(m3u8|mpd)(\\?|$)",0x12);
  FUN_1800443f0((longlong)&local_108,0x70,"~< section ~= aria-label",0x18);
  FUN_18003a940(param_1,(longlong *)&local_108);
  if (local_f0 != (void *)0x0) {
    free(local_f0);
  }
  if (local_108 != &DAT_180089844) {
    free(local_108);
  }
  return;
}


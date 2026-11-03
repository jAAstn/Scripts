// rea decompile_all
// name: FUN_1800240d0
// address: 0x1800240d0
// body: available
// range: 0x1800240d0-0x1800242da inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_1800240d0(longlong param_1,undefined1 param_2,undefined1 param_3,char param_4,uint param_5,
                  undefined4 param_6,undefined8 *param_7,undefined4 param_8)

{
  uint *puVar1;
  short sVar2;
  uint uVar3;
  longlong lVar4;
  
  sVar2 = *(short *)(*(longlong *)
                      ((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0x58 + param_1) + 0x22);
  *(undefined1 *)(param_1 + 0xa1) = param_2;
  *(undefined1 *)(param_1 + 0xa0) = param_3;
  *(uint *)(param_1 + 0xb4) = param_5;
  *(char *)(param_1 + 0xb0) = param_4;
  *(undefined8 *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0x2c + param_1) = *param_7;
  *(undefined4 *)(param_1 + 0xb8) = param_8;
  *(undefined4 *)(param_1 + 0xbc) = param_6;
  *(undefined1 *)(param_1 + 0xc1) = 0;
  *(byte *)(param_1 + 0xc0) = (byte)param_5 & 1;
  *(undefined2 *)(param_1 + 0xc3) = 0;
  *(bool *)(param_1 + 0xc2) = (param_5 & 0x10) != 0;
  *(undefined1 *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0x51 + param_1) = 1;
  *(undefined1 *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0x52 + param_1) = 1;
  *(undefined4 *)(param_1 + 200) = 0;
  *(undefined4 *)(param_1 + 0xa4) = 0;
  *(undefined8 *)(param_1 + 0x70) = 0;
  *(undefined4 *)(param_1 + 0xa8) = 45000;
  if (param_4 == '\x01') {
    *(undefined4 *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xd4 + param_1) = 8;
  }
  else if (param_4 == '\x02') {
    *(undefined4 *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xd4 + param_1) = 0x10;
  }
  else if (param_4 == '\x03') {
    *(undefined4 *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xd4 + param_1) = 0x800;
  }
  else if (param_4 == '\x04') {
    *(undefined4 *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xd4 + param_1) = 0x100;
    *(undefined1 *)(param_1 + 0xc1) = 1;
  }
  puVar1 = (uint *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xd4 + param_1);
  *puVar1 = *puVar1 | 0x100000;
  lVar4 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8);
  uVar3 = *(uint *)(lVar4 + 0xd4 + param_1);
  if ((((uVar3 & 0x110) != 0) && ((ushort)(sVar2 - 0x51U) < 2)) &&
     (*(uint *)(lVar4 + 0xd4 + param_1) = uVar3 & 0xfffffeff, (param_5 & 0x10) != 0)) {
    puVar1 = (uint *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xd4 + param_1);
    *puVar1 = *puVar1 | 0x1000;
  }
  if ((char)(byte)param_5 < '\0') {
    puVar1 = (uint *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xd4 + param_1);
    *puVar1 = *puVar1 | 0x4000000;
  }
  if ((param_5 >> 8 & 1) == 0) {
    if ((param_5 >> 9 & 1) != 0) {
      puVar1 = (uint *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xd4 + param_1);
      *puVar1 = *puVar1 | 0x400000;
    }
  }
  else {
    puVar1 = (uint *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xd4 + param_1);
    *puVar1 = *puVar1 | 0x2000000;
  }
  if (((*(uint *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xd4 + param_1) & 0x1000000)
       != 0) && (*(uint *)(DAT_180084840 + 0x1194) < 0x6210100)) {
    *(undefined1 *)(param_1 + 0xc4) = 3;
  }
  return;
}


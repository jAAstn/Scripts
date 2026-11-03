// rea decompile_all
// name: FUN_18003e3a0
// address: 0x18003e3a0
// body: available
// range: 0x18003e3a0-0x18003e4aa inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_18003e3a0(void)

{
  undefined4 in_R9D;
  LPCWSTR in_stack_00000030;
  uint in_stack_00000038;
  longlong in_stack_00000040;
  undefined2 *local_88;
  undefined4 local_80;
  undefined2 *local_78;
  undefined8 local_70;
  undefined2 local_68;
  undefined2 *local_60;
  undefined8 local_58;
  undefined2 local_50;
  undefined2 local_48 [4];
  undefined2 **local_40;
  undefined2 local_38;
  undefined2 **local_30;
  undefined1 local_28 [8];
  undefined8 local_20;
  undefined1 local_18 [8];
  undefined8 local_10;
  
  local_40 = &local_60;
  local_30 = &local_78;
  local_60 = &DAT_1800847c4;
  local_88 = local_48;
  local_58 = 0;
  local_50 = 0;
  local_78 = &DAT_1800847c4;
  local_70 = 0;
  local_68 = 0;
  local_48[0] = 0x57a;
  local_38 = 0x579;
  local_80 = 2;
  FUN_18003a200(&local_88,in_stack_00000030,in_stack_00000038,(undefined8 *)0x0);
  if (*(longlong *)(in_stack_00000040 + 0x38) != 0) {
    local_88 = local_48;
    local_28[0] = 0;
    local_20 = 0;
    local_18[0] = 0;
    local_10 = 0;
    local_80 = 2;
    FUN_180040300(*(longlong *)(in_stack_00000040 + 0x38),*(uint *)(in_stack_00000040 + 0x2c),in_R9D
                  ,0,(ulonglong *)local_18,(ulonglong *)local_28,&local_88);
  }
  if (local_78 != &DAT_1800847c4) {
    free(local_78);
  }
  if (local_60 != &DAT_1800847c4) {
    free(local_60);
  }
  return;
}


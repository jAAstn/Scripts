// rea decompile_all
// name: FUN_1800615d0
// address: 0x1800615d0
// body: available
// range: 0x1800615d0-0x180061761 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_1800615d0(undefined8 *param_1,uint param_2,uint param_3,uint param_4)

{
  int iVar1;
  undefined4 uVar2;
  longlong lVar3;
  
  if (*(int *)(param_1 + 2) == 0) {
    iVar1 = *(int *)((longlong)param_1 + 0x24);
    if (*(int *)(param_1 + 4) <= iVar1) {
      FUN_1800617e0(param_1,((*(int *)(param_1 + 4) + 1) / 2) * 3);
    }
    *(uint *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) = param_3 | param_2;
    *(int *)((longlong)param_1 + 0x24) = *(int *)((longlong)param_1 + 0x24) + 1;
    lVar3 = param_1[3];
    uVar2 = *(undefined4 *)(lVar3 + (longlong)iVar1 * 4);
    if ((int)param_4 <= *(int *)((longlong)param_1 + 0x3c)) {
      *(int *)((longlong)param_1 + 0x3c) = *(int *)((longlong)param_1 + 0x3c) + 1;
    }
    if ((int)param_4 <= *(int *)((longlong)param_1 + 100)) {
      *(int *)((longlong)param_1 + 100) = *(int *)((longlong)param_1 + 100) + 1;
    }
    if ((int)param_4 <= *(int *)(param_1 + 8)) {
      *(int *)(param_1 + 8) = *(int *)(param_1 + 8) + 1;
    }
    if ((int)param_4 <= *(int *)(param_1 + 0xd)) {
      *(int *)(param_1 + 0xd) = *(int *)(param_1 + 0xd) + 1;
    }
    if ((int)param_4 <= *(int *)((longlong)param_1 + 0x44)) {
      *(int *)((longlong)param_1 + 0x44) = *(int *)((longlong)param_1 + 0x44) + 1;
    }
    if ((int)param_4 <= *(int *)((longlong)param_1 + 0x6c)) {
      *(int *)((longlong)param_1 + 0x6c) = *(int *)((longlong)param_1 + 0x6c) + 1;
    }
    if ((int)param_4 <= *(int *)(param_1 + 9)) {
      *(int *)(param_1 + 9) = *(int *)(param_1 + 9) + 1;
    }
    if ((int)param_4 <= *(int *)(param_1 + 0xe)) {
      *(int *)(param_1 + 0xe) = *(int *)(param_1 + 0xe) + 1;
    }
    if ((int)param_4 <= *(int *)((longlong)param_1 + 0x4c)) {
      *(int *)((longlong)param_1 + 0x4c) = *(int *)((longlong)param_1 + 0x4c) + 1;
    }
    if ((int)param_4 <= *(int *)((longlong)param_1 + 0x74)) {
      *(int *)((longlong)param_1 + 0x74) = *(int *)((longlong)param_1 + 0x74) + 1;
    }
    if ((int)param_4 <= *(int *)(param_1 + 10)) {
      *(int *)(param_1 + 10) = *(int *)(param_1 + 10) + 1;
    }
    if ((int)param_4 <= *(int *)(param_1 + 0xf)) {
      *(int *)(param_1 + 0xf) = *(int *)(param_1 + 0xf) + 1;
    }
    if ((int)param_4 <= *(int *)((longlong)param_1 + 0x54)) {
      *(int *)((longlong)param_1 + 0x54) = *(int *)((longlong)param_1 + 0x54) + 1;
    }
    if ((int)param_4 <= *(int *)((longlong)param_1 + 0x7c)) {
      *(int *)((longlong)param_1 + 0x7c) = *(int *)((longlong)param_1 + 0x7c) + 1;
    }
    if ((int)param_4 <= *(int *)(param_1 + 0xb)) {
      *(int *)(param_1 + 0xb) = *(int *)(param_1 + 0xb) + 1;
    }
    if ((int)param_4 <= *(int *)(param_1 + 0x10)) {
      *(int *)(param_1 + 0x10) = *(int *)(param_1 + 0x10) + 1;
    }
    if ((int)param_4 <= *(int *)((longlong)param_1 + 0x5c)) {
      *(int *)((longlong)param_1 + 0x5c) = *(int *)((longlong)param_1 + 0x5c) + 1;
    }
    if ((int)param_4 <= *(int *)((longlong)param_1 + 0x84)) {
      *(int *)((longlong)param_1 + 0x84) = *(int *)((longlong)param_1 + 0x84) + 1;
    }
    memmove((void *)(lVar3 + (longlong)(int)(param_4 + 1) * 4),
            (void *)(lVar3 + (longlong)(int)param_4 * 4),
            (longlong)(int)(~param_4 + *(int *)((longlong)param_1 + 0x24)) << 2);
    *(undefined4 *)((longlong)(int)param_4 * 4 + param_1[3]) = uVar2;
  }
  return;
}


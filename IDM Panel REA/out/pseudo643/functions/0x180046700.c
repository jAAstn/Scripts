// rea decompile_all
// name: FUN_180046700
// address: 0x180046700
// body: available
// range: 0x180046700-0x180046b4c inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_180046700(longlong param_1,longlong *param_2)

{
  ulonglong *puVar1;
  longlong lVar2;
  ulonglong uVar3;
  ulonglong uVar4;
  undefined8 *local_48;
  undefined8 local_40;
  undefined2 local_38;
  
  puVar1 = (ulonglong *)(param_2 + 1);
  uVar4 = *puVar1;
  uVar3 = uVar4 + 1;
  if ((uVar3 <= (ulonglong)param_2[2]) ||
     ((lVar2 = FUN_180003340(param_2,uVar3), lVar2 != 0 && (uVar4 = *puVar1, *param_2 + uVar4 != 0))
     )) {
    *(undefined1 *)(uVar4 + *param_2) = 0x1e;
    *puVar1 = uVar3;
  }
  local_48 = &DAT_180089844;
  local_40 = 0;
  local_38 = 0xff;
  lVar2 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8);
  FUN_180007aa0((longlong *)&local_48,*(LPCWSTR *)(lVar2 + 0x70 + param_1),
                *(uint *)(lVar2 + 0x78 + param_1),*(byte *)(lVar2 + 0x80 + param_1),0);
  FUN_1800085c0(&local_48,param_2);
  if (local_48 != &DAT_180089844) {
    free((void *)((longlong)local_48 + -4));
  }
  lVar2 = param_2[1];
  uVar3 = lVar2 + 1;
  if ((uVar3 <= (ulonglong)param_2[2]) ||
     ((lVar2 = FUN_180003340(param_2,uVar3), lVar2 != 0 &&
      (lVar2 = param_2[1], *param_2 + lVar2 != 0)))) {
    *(undefined1 *)(lVar2 + *param_2) = 0x22;
    param_2[1] = uVar3;
  }
  local_48 = &DAT_180089844;
  local_40 = 0;
  local_38 = 0xff;
  FUN_180007aa0((longlong *)&local_48,*(LPCWSTR *)(param_1 + 0x178),*(uint *)(param_1 + 0x180),
                *(byte *)(param_1 + 0x188),0);
  FUN_1800085c0(&local_48,param_2);
  if (local_48 != &DAT_180089844) {
    free((void *)((longlong)local_48 + -4));
  }
  lVar2 = param_2[1];
  uVar3 = lVar2 + 1;
  if ((uVar3 <= (ulonglong)param_2[2]) ||
     ((lVar2 = FUN_180003340(param_2,uVar3), lVar2 != 0 &&
      (lVar2 = param_2[1], *param_2 + lVar2 != 0)))) {
    *(undefined1 *)(lVar2 + *param_2) = 0x21;
    param_2[1] = uVar3;
  }
  local_48 = &DAT_180089844;
  local_40 = 0;
  local_38 = 0xff;
  FUN_180007aa0((longlong *)&local_48,*(LPCWSTR *)(param_1 + 0x160),*(uint *)(param_1 + 0x168),
                *(byte *)(param_1 + 0x170),0);
  FUN_1800085c0(&local_48,param_2);
  if (local_48 != &DAT_180089844) {
    free((void *)((longlong)local_48 + -4));
  }
  lVar2 = param_2[1];
  uVar3 = lVar2 + 1;
  if ((uVar3 <= (ulonglong)param_2[2]) ||
     ((lVar2 = FUN_180003340(param_2,uVar3), lVar2 != 0 &&
      (lVar2 = param_2[1], *param_2 + lVar2 != 0)))) {
    *(undefined1 *)(lVar2 + *param_2) = 0x1f;
    param_2[1] = uVar3;
  }
  local_48 = &DAT_180089844;
  local_40 = 0;
  local_38 = 0xff;
  FUN_180007aa0((longlong *)&local_48,*(LPCWSTR *)(param_1 + 0x130),*(uint *)(param_1 + 0x138),
                *(byte *)(param_1 + 0x140),0);
  FUN_1800085c0(&local_48,param_2);
  if (local_48 != &DAT_180089844) {
    free((void *)((longlong)local_48 + -4));
  }
  lVar2 = param_2[1];
  uVar3 = lVar2 + 1;
  if ((uVar3 <= (ulonglong)param_2[2]) ||
     ((lVar2 = FUN_180003340(param_2,uVar3), lVar2 != 0 &&
      (lVar2 = param_2[1], *param_2 + lVar2 != 0)))) {
    *(undefined1 *)(lVar2 + *param_2) = 0x20;
    param_2[1] = uVar3;
  }
  local_48 = &DAT_180089844;
  local_40 = 0;
  local_38 = 0xff;
  FUN_180007aa0((longlong *)&local_48,*(LPCWSTR *)(param_1 + 0x148),*(uint *)(param_1 + 0x150),
                *(byte *)(param_1 + 0x158),0);
  FUN_1800085c0(&local_48,param_2);
  if (local_48 != &DAT_180089844) {
    free((void *)((longlong)local_48 + -4));
  }
  lVar2 = param_2[1];
  uVar3 = lVar2 + 1;
  if ((uVar3 <= (ulonglong)param_2[2]) ||
     ((lVar2 = FUN_180003340(param_2,uVar3), lVar2 != 0 &&
      (lVar2 = param_2[1], *param_2 + lVar2 != 0)))) {
    *(undefined1 *)(lVar2 + *param_2) = 0x23;
    param_2[1] = uVar3;
  }
  local_48 = &DAT_180089844;
  local_40 = 0;
  local_38 = 0xff;
  FUN_180007aa0((longlong *)&local_48,*(LPCWSTR *)(param_1 + 400),*(uint *)(param_1 + 0x198),
                *(byte *)(param_1 + 0x1a0),0);
  FUN_1800085c0(&local_48,param_2);
  if (local_48 != &DAT_180089844) {
    free((void *)((longlong)local_48 + -4));
  }
  lVar2 = param_2[1];
  uVar3 = lVar2 + 1;
  if ((uVar3 <= (ulonglong)param_2[2]) ||
     ((lVar2 = FUN_180003340(param_2,uVar3), lVar2 != 0 &&
      (lVar2 = param_2[1], *param_2 + lVar2 != 0)))) {
    *(undefined1 *)(lVar2 + *param_2) = 4;
    param_2[1] = uVar3;
  }
  local_48 = &DAT_180089844;
  local_40 = 0;
  local_38 = 0x1ff;
  FUN_180007aa0((longlong *)&local_48,*(LPCWSTR *)(param_1 + 0x28),*(uint *)(param_1 + 0x30),
                *(byte *)(param_1 + 0x38),0);
  FUN_1800085c0(&local_48,param_2);
  if (local_48 != &DAT_180089844) {
    free((void *)((longlong)local_48 + -4));
  }
  lVar2 = param_2[1];
  uVar3 = lVar2 + 1;
  if ((uVar3 <= (ulonglong)param_2[2]) ||
     ((lVar2 = FUN_180003340(param_2,uVar3), lVar2 != 0 &&
      (lVar2 = param_2[1], *param_2 + lVar2 != 0)))) {
    *(undefined1 *)(lVar2 + *param_2) = 0x24;
    param_2[1] = uVar3;
  }
  uVar3 = FUN_1800085c0((undefined8 *)(param_1 + 0x1a8),param_2);
  return CONCAT71((int7)(uVar3 >> 8),1);
}


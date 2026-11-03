// rea decompile_all
// name: FUN_180023850
// address: 0x180023850
// body: available
// range: 0x180023850-0x180023a57 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 * FUN_180023850(undefined8 *param_1,longlong param_2,undefined8 *param_3)

{
  uint uVar1;
  void *pvVar2;
  void *pvVar3;
  void *pvVar4;
  
  *param_1 = BasicRequest::vftable;
  *(undefined4 *)(param_1 + 2) = 0;
  param_1[3] = 0;
  *(undefined4 *)(param_1 + 4) = 0;
  *(undefined8 *)((longlong)param_1 + 0x24) = *(undefined8 *)(param_2 + 0x24);
  *(undefined4 *)((longlong)param_1 + 0x2c) = *(undefined4 *)(param_2 + 0x2c);
  uVar1 = *(uint *)(param_2 + 0x38);
  pvVar2 = *(void **)(param_2 + 0x30);
  *(undefined2 *)(param_1 + 8) = 0x1ff;
  if ((int)uVar1 < 1) {
LAB_1800238f5:
    param_1[6] = &DAT_1800847c4;
    param_1[7] = 0;
  }
  else {
    *(uint *)((longlong)param_1 + 0x3c) = uVar1 * 2 + 0x20;
    pvVar3 = malloc((ulonglong)(uVar1 * 2 + 0x24));
    pvVar4 = (void *)((longlong)pvVar3 + 4);
    if (pvVar3 == (void *)0x0) {
      pvVar4 = (void *)0x0;
    }
    param_1[6] = pvVar4;
    if (pvVar4 == (void *)0x0) goto LAB_1800238f5;
    *(uint *)(param_1 + 7) = uVar1;
    *(undefined2 *)((longlong)pvVar4 + (ulonglong)uVar1 * 2) = 0;
    memcpy(pvVar4,pvVar2,(ulonglong)(uVar1 * 2));
  }
  *(undefined1 *)(param_1 + 9) = *(undefined1 *)(param_2 + 0x48);
  *(undefined1 *)((longlong)param_1 + 0x49) = *(undefined1 *)(param_2 + 0x49);
  *(undefined1 *)((longlong)param_1 + 0x4a) = *(undefined1 *)(param_2 + 0x4a);
  param_1[10] = *(undefined8 *)(param_2 + 0x50);
  *(undefined4 *)(param_1 + 0xb) = *(undefined4 *)(param_2 + 0x58);
  param_1[0xc] = *(undefined8 *)(param_2 + 0x60);
  uVar1 = *(uint *)(param_3 + 1);
  pvVar2 = (void *)*param_3;
  *(undefined1 *)(param_1 + 0xf) = *(undefined1 *)(param_3 + 2);
  *(undefined1 *)((longlong)param_1 + 0x79) = 0;
  if ((int)uVar1 < 1) {
LAB_18002396e:
    param_1[0xd] = &DAT_1800847c4;
    param_1[0xe] = 0;
  }
  else {
    *(uint *)((longlong)param_1 + 0x74) = uVar1 + 0x10;
    pvVar4 = malloc((ulonglong)(uVar1 + 0x10));
    param_1[0xd] = pvVar4;
    if (pvVar4 == (void *)0x0) goto LAB_18002396e;
    *(uint *)(param_1 + 0xe) = uVar1;
    *(undefined1 *)((ulonglong)uVar1 + (longlong)pvVar4) = 0;
    memcpy(pvVar4,pvVar2,(ulonglong)uVar1);
  }
  uVar1 = *(uint *)(param_2 + 0x88);
  pvVar2 = *(void **)(param_2 + 0x80);
  *(undefined1 *)(param_1 + 0x12) = *(undefined1 *)(param_2 + 0x90);
  *(undefined1 *)((longlong)param_1 + 0x91) = 0;
  if (0 < (int)uVar1) {
    *(uint *)((longlong)param_1 + 0x8c) = uVar1 + 0x10;
    pvVar4 = malloc((ulonglong)(uVar1 + 0x10));
    param_1[0x10] = pvVar4;
    if (pvVar4 != (void *)0x0) {
      *(uint *)(param_1 + 0x11) = uVar1;
      *(undefined1 *)((ulonglong)uVar1 + (longlong)pvVar4) = 0;
      memcpy(pvVar4,pvVar2,(ulonglong)uVar1);
      goto LAB_1800239e0;
    }
  }
  param_1[0x10] = &DAT_1800847c4;
  param_1[0x11] = 0;
LAB_1800239e0:
  param_1[0x13] = &DAT_1800847c4;
  param_1[0x14] = 0;
  *(undefined2 *)(param_1 + 0x15) = 0x100;
  param_1[0x16] = &DAT_1800847c4;
  param_1[0x17] = 0;
  *(undefined2 *)(param_1 + 0x18) = 0xff;
  *(undefined1 *)(param_1 + 0x19) = 0;
  *(undefined4 *)((longlong)param_1 + 0xcc) = 0;
  param_1[0x1a] = 0;
  param_1[0x1b] = 0;
  param_1[0x1c] = 0;
  param_1[0x1d] = 0;
  return param_1;
}


// rea decompile_all
// name: FUN_180011160
// address: 0x180011160
// body: available
// range: 0x180011160-0x1800112fb inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


longlong * FUN_180011160(longlong *param_1,longlong param_2)

{
  uint uVar1;
  void *pvVar2;
  void *pvVar3;
  
  *(undefined ***)((longlong)*(int *)(*param_1 + 8) + (longlong)param_1) = FullHTTPRequest::vftable;
  *(undefined1 *)(param_1 + 1) = *(undefined1 *)(param_2 + 8);
  uVar1 = *(uint *)(param_2 + 0x18);
  pvVar2 = *(void **)(param_2 + 0x10);
  *(undefined1 *)(param_1 + 4) = *(undefined1 *)(param_2 + 0x20);
  *(undefined1 *)((longlong)param_1 + 0x21) = 1;
  if ((int)uVar1 < 1) {
LAB_1800111ec:
    param_1[2] = (longlong)&DAT_1800847c4;
    param_1[3] = 0;
  }
  else {
    *(uint *)((longlong)param_1 + 0x1c) = uVar1 + 0x10;
    pvVar3 = malloc((ulonglong)(uVar1 + 0x10));
    param_1[2] = (longlong)pvVar3;
    if (pvVar3 == (void *)0x0) goto LAB_1800111ec;
    *(uint *)(param_1 + 3) = uVar1;
    *(undefined1 *)((ulonglong)uVar1 + (longlong)pvVar3) = 0;
    memcpy(pvVar3,pvVar2,(ulonglong)uVar1);
  }
  uVar1 = *(uint *)(param_2 + 0x30);
  pvVar2 = *(void **)(param_2 + 0x28);
  *(undefined1 *)(param_1 + 7) = *(undefined1 *)(param_2 + 0x38);
  *(undefined1 *)((longlong)param_1 + 0x39) = 1;
  if ((int)uVar1 < 1) {
LAB_180011239:
    param_1[5] = (longlong)&DAT_1800847c4;
    param_1[6] = 0;
  }
  else {
    *(uint *)((longlong)param_1 + 0x34) = uVar1 + 0x10;
    pvVar3 = malloc((ulonglong)(uVar1 + 0x10));
    param_1[5] = (longlong)pvVar3;
    if (pvVar3 == (void *)0x0) goto LAB_180011239;
    *(uint *)(param_1 + 6) = uVar1;
    *(undefined1 *)((ulonglong)uVar1 + (longlong)pvVar3) = 0;
    memcpy(pvVar3,pvVar2,(ulonglong)uVar1);
  }
  uVar1 = *(uint *)(param_2 + 0x48);
  pvVar2 = *(void **)(param_2 + 0x40);
  *(undefined1 *)(param_1 + 10) = *(undefined1 *)(param_2 + 0x50);
  *(undefined1 *)((longlong)param_1 + 0x51) = 0;
  if (0 < (int)uVar1) {
    *(uint *)((longlong)param_1 + 0x4c) = uVar1 + 0x10;
    pvVar3 = malloc((ulonglong)(uVar1 + 0x10));
    param_1[8] = (longlong)pvVar3;
    if (pvVar3 != (void *)0x0) {
      *(uint *)(param_1 + 9) = uVar1;
      *(undefined1 *)((ulonglong)uVar1 + (longlong)pvVar3) = 0;
      memcpy(pvVar3,pvVar2,(ulonglong)uVar1);
      goto LAB_18001128e;
    }
  }
  param_1[8] = (longlong)&DAT_1800847c4;
  param_1[9] = 0;
LAB_18001128e:
  uVar1 = *(uint *)(param_2 + 0x60);
  pvVar2 = *(void **)(param_2 + 0x58);
  *(undefined1 *)(param_1 + 0xd) = *(undefined1 *)(param_2 + 0x68);
  *(undefined1 *)((longlong)param_1 + 0x69) = 0;
  if (0 < (int)uVar1) {
    *(uint *)((longlong)param_1 + 100) = uVar1 + 0x10;
    pvVar3 = malloc((ulonglong)(uVar1 + 0x10));
    param_1[0xb] = (longlong)pvVar3;
    if (pvVar3 != (void *)0x0) {
      *(uint *)(param_1 + 0xc) = uVar1;
      *(undefined1 *)((ulonglong)uVar1 + (longlong)pvVar3) = 0;
      memcpy(pvVar3,pvVar2,(ulonglong)uVar1);
      return param_1;
    }
  }
  param_1[0xb] = (longlong)&DAT_1800847c4;
  param_1[0xc] = 0;
  return param_1;
}


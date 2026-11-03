// rea decompile_all
// name: FUN_180010880
// address: 0x180010880
// body: available
// range: 0x180010880-0x180010ebe inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


longlong * FUN_180010880(longlong *param_1,longlong param_2)

{
  longlong *plVar1;
  int *piVar2;
  uint uVar3;
  void *pvVar4;
  ulonglong _Size;
  void *pvVar5;
  longlong lVar6;
  
  *(undefined ***)((longlong)*(int *)(*param_1 + 8) + (longlong)param_1) = BasicHTTPRequest::vftable
  ;
  *(undefined1 *)(param_1 + 1) = *(undefined1 *)(param_2 + 8);
  *(undefined1 *)((longlong)param_1 + 9) = *(undefined1 *)(param_2 + 9);
  uVar3 = *(uint *)(param_2 + 0x18);
  pvVar4 = *(void **)(param_2 + 0x10);
  *(undefined1 *)(param_1 + 4) = *(undefined1 *)(param_2 + 0x20);
  *(undefined1 *)((longlong)param_1 + 0x21) = 0;
  if ((int)uVar3 < 1) {
LAB_180010913:
    param_1[2] = (longlong)&DAT_180089844;
    param_1[3] = 0;
  }
  else {
    *(uint *)((longlong)param_1 + 0x1c) = uVar3 + 0x10;
    pvVar5 = malloc((ulonglong)(uVar3 + 0x10));
    param_1[2] = (longlong)pvVar5;
    if (pvVar5 == (void *)0x0) goto LAB_180010913;
    *(uint *)(param_1 + 3) = uVar3;
    *(undefined1 *)((ulonglong)uVar3 + (longlong)pvVar5) = 0;
    memcpy(pvVar5,pvVar4,(ulonglong)uVar3);
  }
  uVar3 = *(uint *)(param_2 + 0x30);
  pvVar4 = *(void **)(param_2 + 0x28);
  *(undefined1 *)(param_1 + 7) = *(undefined1 *)(param_2 + 0x38);
  *(undefined1 *)((longlong)param_1 + 0x39) = 0;
  if ((int)uVar3 < 1) {
LAB_180010960:
    param_1[5] = (longlong)&DAT_180089844;
    param_1[6] = 0;
  }
  else {
    *(uint *)((longlong)param_1 + 0x34) = uVar3 + 0x10;
    pvVar5 = malloc((ulonglong)(uVar3 + 0x10));
    param_1[5] = (longlong)pvVar5;
    if (pvVar5 == (void *)0x0) goto LAB_180010960;
    *(uint *)(param_1 + 6) = uVar3;
    *(undefined1 *)((ulonglong)uVar3 + (longlong)pvVar5) = 0;
    memcpy(pvVar5,pvVar4,(ulonglong)uVar3);
  }
  uVar3 = *(uint *)(param_2 + 0x48);
  pvVar4 = *(void **)(param_2 + 0x40);
  *(undefined1 *)(param_1 + 10) = *(undefined1 *)(param_2 + 0x50);
  *(undefined1 *)((longlong)param_1 + 0x51) = 0;
  if ((int)uVar3 < 1) {
LAB_1800109ad:
    param_1[8] = (longlong)&DAT_180089844;
    param_1[9] = 0;
  }
  else {
    *(uint *)((longlong)param_1 + 0x4c) = uVar3 + 0x10;
    pvVar5 = malloc((ulonglong)(uVar3 + 0x10));
    param_1[8] = (longlong)pvVar5;
    if (pvVar5 == (void *)0x0) goto LAB_1800109ad;
    *(uint *)(param_1 + 9) = uVar3;
    *(undefined1 *)((ulonglong)uVar3 + (longlong)pvVar5) = 0;
    memcpy(pvVar5,pvVar4,(ulonglong)uVar3);
  }
  uVar3 = *(uint *)(param_2 + 0x60);
  pvVar4 = *(void **)(param_2 + 0x58);
  *(undefined1 *)(param_1 + 0xd) = *(undefined1 *)(param_2 + 0x68);
  *(undefined1 *)((longlong)param_1 + 0x69) = 0;
  if ((int)uVar3 < 1) {
LAB_1800109fa:
    param_1[0xb] = (longlong)&DAT_180089844;
    param_1[0xc] = 0;
  }
  else {
    *(uint *)((longlong)param_1 + 100) = uVar3 + 0x10;
    pvVar5 = malloc((ulonglong)(uVar3 + 0x10));
    param_1[0xb] = (longlong)pvVar5;
    if (pvVar5 == (void *)0x0) goto LAB_1800109fa;
    *(uint *)(param_1 + 0xc) = uVar3;
    *(undefined1 *)((ulonglong)uVar3 + (longlong)pvVar5) = 0;
    memcpy(pvVar5,pvVar4,(ulonglong)uVar3);
  }
  uVar3 = *(uint *)(param_2 + 0x78);
  pvVar4 = *(void **)(param_2 + 0x70);
  *(undefined1 *)(param_1 + 0x10) = *(undefined1 *)(param_2 + 0x80);
  *(undefined1 *)((longlong)param_1 + 0x81) = 0;
  if ((int)uVar3 < 1) {
LAB_180010a50:
    param_1[0xe] = (longlong)&DAT_180089844;
    param_1[0xf] = 0;
  }
  else {
    *(uint *)((longlong)param_1 + 0x7c) = uVar3 + 0x10;
    pvVar5 = malloc((ulonglong)(uVar3 + 0x10));
    param_1[0xe] = (longlong)pvVar5;
    if (pvVar5 == (void *)0x0) goto LAB_180010a50;
    *(uint *)(param_1 + 0xf) = uVar3;
    *(undefined1 *)((ulonglong)uVar3 + (longlong)pvVar5) = 0;
    memcpy(pvVar5,pvVar4,(ulonglong)uVar3);
  }
  uVar3 = *(uint *)(param_2 + 0x90);
  pvVar4 = *(void **)(param_2 + 0x88);
  *(undefined1 *)(param_1 + 0x13) = *(undefined1 *)(param_2 + 0x98);
  *(undefined1 *)((longlong)param_1 + 0x99) = 0;
  if ((int)uVar3 < 1) {
LAB_180010ab5:
    param_1[0x11] = (longlong)&DAT_180089844;
    param_1[0x12] = 0;
  }
  else {
    *(uint *)((longlong)param_1 + 0x94) = uVar3 + 0x10;
    pvVar5 = malloc((ulonglong)(uVar3 + 0x10));
    param_1[0x11] = (longlong)pvVar5;
    if (pvVar5 == (void *)0x0) goto LAB_180010ab5;
    *(uint *)(param_1 + 0x12) = uVar3;
    *(undefined1 *)((ulonglong)uVar3 + (longlong)pvVar5) = 0;
    memcpy(pvVar5,pvVar4,(ulonglong)uVar3);
  }
  uVar3 = *(uint *)(param_2 + 0xa8);
  pvVar4 = *(void **)(param_2 + 0xa0);
  *(undefined1 *)(param_1 + 0x16) = *(undefined1 *)(param_2 + 0xb0);
  *(undefined1 *)((longlong)param_1 + 0xb1) = 1;
  if ((int)uVar3 < 1) {
LAB_180010b20:
    param_1[0x14] = (longlong)&DAT_180089844;
    param_1[0x15] = 0;
  }
  else {
    *(uint *)((longlong)param_1 + 0xac) = uVar3 + 0x10;
    pvVar5 = malloc((ulonglong)(uVar3 + 0x10));
    param_1[0x14] = (longlong)pvVar5;
    if (pvVar5 == (void *)0x0) goto LAB_180010b20;
    *(uint *)(param_1 + 0x15) = uVar3;
    *(undefined1 *)((ulonglong)uVar3 + (longlong)pvVar5) = 0;
    memcpy(pvVar5,pvVar4,(ulonglong)uVar3);
  }
  uVar3 = *(uint *)(param_2 + 0xc0);
  pvVar4 = *(void **)(param_2 + 0xb8);
  *(undefined1 *)(param_1 + 0x19) = *(undefined1 *)(param_2 + 200);
  *(undefined1 *)((longlong)param_1 + 0xc9) = 1;
  if ((int)uVar3 < 1) {
LAB_180010b8b:
    param_1[0x17] = (longlong)&DAT_180089844;
    param_1[0x18] = 0;
  }
  else {
    *(uint *)((longlong)param_1 + 0xc4) = uVar3 + 0x10;
    pvVar5 = malloc((ulonglong)(uVar3 + 0x10));
    param_1[0x17] = (longlong)pvVar5;
    if (pvVar5 == (void *)0x0) goto LAB_180010b8b;
    *(uint *)(param_1 + 0x18) = uVar3;
    *(undefined1 *)((ulonglong)uVar3 + (longlong)pvVar5) = 0;
    memcpy(pvVar5,pvVar4,(ulonglong)uVar3);
  }
  uVar3 = *(uint *)(param_2 + 0xd8);
  pvVar4 = *(void **)(param_2 + 0xd0);
  *(undefined1 *)(param_1 + 0x1c) = *(undefined1 *)(param_2 + 0xe0);
  *(undefined1 *)((longlong)param_1 + 0xe1) = 1;
  if ((int)uVar3 < 1) {
LAB_180010bf6:
    param_1[0x1a] = (longlong)&DAT_180089844;
    param_1[0x1b] = 0;
  }
  else {
    *(uint *)((longlong)param_1 + 0xdc) = uVar3 + 0x10;
    pvVar5 = malloc((ulonglong)(uVar3 + 0x10));
    param_1[0x1a] = (longlong)pvVar5;
    if (pvVar5 == (void *)0x0) goto LAB_180010bf6;
    *(uint *)(param_1 + 0x1b) = uVar3;
    *(undefined1 *)((ulonglong)uVar3 + (longlong)pvVar5) = 0;
    memcpy(pvVar5,pvVar4,(ulonglong)uVar3);
  }
  uVar3 = *(uint *)(param_2 + 0xf0);
  pvVar4 = *(void **)(param_2 + 0xe8);
  *(undefined1 *)(param_1 + 0x1f) = *(undefined1 *)(param_2 + 0xf8);
  *(undefined1 *)((longlong)param_1 + 0xf9) = 1;
  if ((int)uVar3 < 1) {
LAB_180010c61:
    param_1[0x1d] = (longlong)&DAT_180089844;
    param_1[0x1e] = 0;
  }
  else {
    *(uint *)((longlong)param_1 + 0xf4) = uVar3 + 0x10;
    pvVar5 = malloc((ulonglong)(uVar3 + 0x10));
    param_1[0x1d] = (longlong)pvVar5;
    if (pvVar5 == (void *)0x0) goto LAB_180010c61;
    *(uint *)(param_1 + 0x1e) = uVar3;
    *(undefined1 *)((ulonglong)uVar3 + (longlong)pvVar5) = 0;
    memcpy(pvVar5,pvVar4,(ulonglong)uVar3);
  }
  uVar3 = *(uint *)(param_2 + 0x108);
  pvVar4 = *(void **)(param_2 + 0x100);
  *(undefined1 *)(param_1 + 0x22) = *(undefined1 *)(param_2 + 0x110);
  *(undefined1 *)((longlong)param_1 + 0x111) = 1;
  if ((int)uVar3 < 1) {
LAB_180010ccc:
    param_1[0x20] = (longlong)&DAT_180089844;
    param_1[0x21] = 0;
  }
  else {
    *(uint *)((longlong)param_1 + 0x10c) = uVar3 + 0x10;
    pvVar5 = malloc((ulonglong)(uVar3 + 0x10));
    param_1[0x20] = (longlong)pvVar5;
    if (pvVar5 == (void *)0x0) goto LAB_180010ccc;
    *(uint *)(param_1 + 0x21) = uVar3;
    *(undefined1 *)((ulonglong)uVar3 + (longlong)pvVar5) = 0;
    memcpy(pvVar5,pvVar4,(ulonglong)uVar3);
  }
  uVar3 = *(uint *)(param_2 + 0x120);
  pvVar4 = *(void **)(param_2 + 0x118);
  *(undefined1 *)(param_1 + 0x25) = *(undefined1 *)(param_2 + 0x128);
  *(undefined1 *)((longlong)param_1 + 0x129) = 0;
  if ((int)uVar3 < 1) {
LAB_180010d37:
    param_1[0x23] = (longlong)&DAT_180089844;
    param_1[0x24] = 0;
  }
  else {
    *(uint *)((longlong)param_1 + 0x124) = uVar3 + 0x10;
    pvVar5 = malloc((ulonglong)(uVar3 + 0x10));
    param_1[0x23] = (longlong)pvVar5;
    if (pvVar5 == (void *)0x0) goto LAB_180010d37;
    *(uint *)(param_1 + 0x24) = uVar3;
    *(undefined1 *)((ulonglong)uVar3 + (longlong)pvVar5) = 0;
    memcpy(pvVar5,pvVar4,(ulonglong)uVar3);
  }
  uVar3 = *(uint *)(param_2 + 0x138);
  pvVar4 = *(void **)(param_2 + 0x130);
  *(undefined1 *)(param_1 + 0x28) = *(undefined1 *)(param_2 + 0x140);
  *(undefined1 *)((longlong)param_1 + 0x141) = 0;
  if ((int)uVar3 < 1) {
LAB_180010da2:
    param_1[0x26] = (longlong)&DAT_180089844;
    param_1[0x27] = 0;
  }
  else {
    *(uint *)((longlong)param_1 + 0x13c) = uVar3 + 0x10;
    pvVar5 = malloc((ulonglong)(uVar3 + 0x10));
    param_1[0x26] = (longlong)pvVar5;
    if (pvVar5 == (void *)0x0) goto LAB_180010da2;
    *(uint *)(param_1 + 0x27) = uVar3;
    *(undefined1 *)((ulonglong)uVar3 + (longlong)pvVar5) = 0;
    memcpy(pvVar5,pvVar4,(ulonglong)uVar3);
  }
  uVar3 = *(uint *)(param_2 + 0x150);
  pvVar4 = *(void **)(param_2 + 0x148);
  *(undefined1 *)(param_1 + 0x2b) = *(undefined1 *)(param_2 + 0x158);
  *(undefined1 *)((longlong)param_1 + 0x159) = 0;
  if (0 < (int)uVar3) {
    *(uint *)((longlong)param_1 + 0x154) = uVar3 + 0x10;
    pvVar5 = malloc((ulonglong)(uVar3 + 0x10));
    param_1[0x29] = (longlong)pvVar5;
    if (pvVar5 != (void *)0x0) {
      *(uint *)(param_1 + 0x2a) = uVar3;
      *(undefined1 *)((ulonglong)uVar3 + (longlong)pvVar5) = 0;
      memcpy(pvVar5,pvVar4,(ulonglong)uVar3);
      goto LAB_180010e1b;
    }
  }
  param_1[0x29] = (longlong)&DAT_180089844;
  param_1[0x2a] = 0;
LAB_180010e1b:
  plVar1 = param_1 + 0x2c;
  *plVar1 = 0;
  param_1[0x2e] = 0;
  param_1[0x2d] = 0;
  _Size = *(ulonglong *)(param_2 + 0x168);
  if (_Size != 0) {
    pvVar4 = *(void **)(param_2 + 0x160);
    lVar6 = FUN_180003340(plVar1,_Size);
    if (lVar6 != 0) {
      if (*plVar1 + param_1[0x2d] != 0) {
        memcpy((void *)(param_1[0x2d] + *plVar1),pvVar4,_Size);
        param_1[0x2d] = _Size;
      }
    }
  }
  *(undefined4 *)(param_1 + 0x2f) = *(undefined4 *)(param_2 + 0x178);
  lVar6 = *(longlong *)(param_2 + 0x180);
  param_1[0x30] = lVar6;
  if (lVar6 != 0) {
    piVar2 = (int *)((longlong)*(int *)(*(longlong *)(lVar6 + 0x18) + 4) + 0x18 + lVar6);
    *piVar2 = *piVar2 + 1;
  }
  return param_1;
}


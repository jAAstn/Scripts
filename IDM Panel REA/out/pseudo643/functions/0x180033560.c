// rea decompile_all
// name: FUN_180033560
// address: 0x180033560
// body: available
// range: 0x180033560-0x1800336e6 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180033560(longlong param_1,char *param_2,double param_3,char *param_4)

{
  void *pvVar1;
  int iVar2;
  uint uVar3;
  undefined8 *puVar4;
  size_t sVar5;
  
  puVar4 = malloc(0x70);
  if (puVar4 == (undefined8 *)0x0) {
    return;
  }
  *puVar4 = CM3UParser::MediaSegment::vftable;
  puVar4[2] = &DAT_180089844;
  puVar4[3] = 0;
  *(undefined2 *)(puVar4 + 4) = 0;
  puVar4[5] = &DAT_180089844;
  puVar4[6] = 0;
  *(undefined2 *)(puVar4 + 7) = 0;
  puVar4[0xd] = 0;
  puVar4[8] = 0;
  puVar4[1] = 0;
  puVar4[9] = 0;
  puVar4[10] = 0;
  *(undefined1 *)(puVar4 + 0xc) = 0;
  *(undefined4 *)((longlong)puVar4 + 100) = 0;
  if (param_2 == (char *)0x0) {
    *(undefined1 *)(puVar4 + 7) = 0;
LAB_18003363b:
    *(undefined4 *)(puVar4 + 6) = 0;
    *(undefined1 *)puVar4[5] = 0;
  }
  else {
    sVar5 = strlen(param_2);
    *(undefined1 *)(puVar4 + 7) = 0;
    iVar2 = (int)sVar5;
    if ((iVar2 < 1) ||
       ((*(uint *)((longlong)puVar4 + 0x34) < iVar2 + 1U &&
        (uVar3 = FUN_180006060(puVar4 + 5,iVar2 + 1U), uVar3 == 0)))) goto LAB_18003363b;
    pvVar1 = (void *)puVar4[5];
    *(int *)(puVar4 + 6) = iVar2;
    *(undefined1 *)((sVar5 & 0xffffffff) + (longlong)pvVar1) = 0;
    memcpy(pvVar1,param_2,sVar5 & 0xffffffff);
  }
  puVar4[8] = param_3;
  if (param_4 == (char *)0x0) {
    *(undefined1 *)(puVar4 + 4) = 0;
  }
  else {
    sVar5 = strlen(param_4);
    *(undefined1 *)(puVar4 + 4) = 0;
    iVar2 = (int)sVar5;
    if ((0 < iVar2) &&
       ((iVar2 + 1U <= *(uint *)((longlong)puVar4 + 0x1c) ||
        (uVar3 = FUN_180006060(puVar4 + 2,iVar2 + 1U), uVar3 != 0)))) {
      pvVar1 = (void *)puVar4[2];
      *(int *)(puVar4 + 3) = iVar2;
      *(undefined1 *)((sVar5 & 0xffffffff) + (longlong)pvVar1) = 0;
      memcpy(pvVar1,param_4,sVar5 & 0xffffffff);
      goto LAB_1800336a5;
    }
  }
  *(undefined4 *)(puVar4 + 3) = 0;
  *(undefined1 *)puVar4[2] = 0;
LAB_1800336a5:
  if (*(longlong *)(param_1 + 0x18) == 0) {
    *(undefined8 **)(param_1 + 0x18) = puVar4;
  }
  else {
    *(undefined8 **)(*(longlong *)(param_1 + 0x20) + 0x68) = puVar4;
  }
  *(undefined8 **)(param_1 + 0x20) = puVar4;
  *(double *)(param_1 + 0x60) = param_3 + *(double *)(param_1 + 0x60);
  return;
}


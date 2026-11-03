// rea decompile_all
// name: FUN_18002ebe0
// address: 0x18002ebe0
// body: available
// range: 0x18002ebe0-0x18002ed36 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


bool FUN_18002ebe0(longlong param_1)

{
  uint uVar1;
  void *_Src;
  void *_Dst;
  int iVar2;
  uint uVar3;
  ulonglong uVar4;
  undefined8 *puVar5;
  longlong lVar6;
  longlong lVar7;
  bool bVar8;
  
  lVar7 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc);
  if ((*(int *)(lVar7 + 0x38 + param_1) == 0) ||
     (uVar4 = FUN_18000c2b0((longlong *)(param_1 + 0x30 + lVar7),
                            (longlong *)
                            ((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0x70 + param_1)),
     (char)uVar4 == '\0')) {
    return false;
  }
  lVar6 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8);
  lVar7 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc);
  uVar1 = *(uint *)(lVar7 + 0x38 + param_1);
  if ((uVar1 == *(uint *)(lVar6 + 0x78 + param_1)) &&
     (iVar2 = strncmp(*(char **)(lVar7 + 0x30 + param_1),*(char **)(lVar6 + 0x70 + param_1),
                      (ulonglong)uVar1), iVar2 == 0)) {
    return false;
  }
  lVar6 = *(int *)(*(longlong *)(param_1 + 8) + 0xc) + param_1;
  lVar7 = *(longlong *)(lVar6 + 0x168);
  if (lVar7 == 0) {
    puVar5 = malloc(0x2c8);
    if (puVar5 == (undefined8 *)0x0) {
      bVar8 = true;
    }
    else {
      puVar5 = FUN_180010290(puVar5,param_1,0,1);
      bVar8 = puVar5 == (undefined8 *)0x0;
      if (!bVar8) {
        *(undefined1 *)((longlong)puVar5 + 0x2f) = 1;
        return puVar5 != (undefined8 *)0x0;
      }
    }
    return !bVar8;
  }
  _Src = *(void **)(lVar6 + 0x30);
  uVar1 = *(uint *)(lVar6 + 0x38);
  lVar7 = *(int *)(*(longlong *)(lVar7 + 0x18) + 0xc) + lVar7;
  *(undefined1 *)(lVar7 + 0x50) = *(undefined1 *)(lVar6 + 0x40);
  if ((0 < (int)uVar1) &&
     ((uVar1 + 1 <= *(uint *)(lVar7 + 0x4c) ||
      (uVar3 = FUN_180005e30((undefined8 *)(lVar7 + 0x40),uVar1 + 1), uVar3 != 0)))) {
    _Dst = *(void **)(lVar7 + 0x40);
    *(uint *)(lVar7 + 0x48) = uVar1;
    *(undefined1 *)((ulonglong)uVar1 + (longlong)_Dst) = 0;
    memcpy(_Dst,_Src,(ulonglong)uVar1);
    return true;
  }
  *(undefined4 *)(lVar7 + 0x48) = 0;
  **(undefined1 **)(lVar7 + 0x40) = 0;
  return true;
}


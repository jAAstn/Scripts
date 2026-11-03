// rea decompile_all
// name: FUN_180028a30
// address: 0x180028a30
// body: available
// range: 0x180028a30-0x180028b61 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_180028a30(longlong param_1,longlong param_2)

{
  uint uVar1;
  void *_Src;
  void *_Dst;
  longlong *plVar2;
  uint uVar3;
  undefined8 in_RAX;
  undefined8 uVar4;
  undefined8 *puVar5;
  longlong lVar6;
  
  if ((*(char *)(param_1 + 0x2e) == '\0') || (*(char *)(param_2 + 0xc1) == '\0'))
  goto LAB_180028b3d;
  lVar6 = (longlong)*(int *)(*(longlong *)(param_1 + 0x18) + 8);
  in_RAX = FUN_180026a40((longlong)*(int *)(*(longlong *)(param_2 + 8) + 8) + 8 + param_2,
                         (undefined8 *)(param_1 + 200 + lVar6),*(byte *)(lVar6 + 0xe0 + param_1));
  if ((char)in_RAX == '\0') goto LAB_180028b3d;
  lVar6 = (longlong)*(int *)(*(longlong *)(param_1 + 0x18) + 0xc);
  uVar1 = *(uint *)(lVar6 + 0x120 + param_1);
  _Src = *(void **)(lVar6 + 0x118 + param_1);
  puVar5 = (undefined8 *)((longlong)*(int *)(*(longlong *)(param_2 + 8) + 0xc) + 0x108 + param_2);
  *(undefined1 *)(puVar5 + 2) = *(undefined1 *)(lVar6 + 0x128 + param_1);
  if ((int)uVar1 < 1) {
LAB_180028b02:
    *(undefined4 *)(puVar5 + 1) = 0;
    *(undefined1 *)*puVar5 = 0;
  }
  else {
    if (*(uint *)((longlong)puVar5 + 0xc) < uVar1 + 1) {
      uVar3 = FUN_180006060(puVar5,uVar1 + 1);
      if (uVar3 == 0) goto LAB_180028b02;
    }
    _Dst = (void *)*puVar5;
    *(uint *)(puVar5 + 1) = uVar1;
    *(undefined1 *)((ulonglong)uVar1 + (longlong)_Dst) = 0;
    memcpy(_Dst,_Src,(ulonglong)uVar1);
  }
  in_RAX = FUN_18000f140((longlong *)
                         ((longlong)*(int *)(*(longlong *)(param_2 + 8) + 8) + 0xb8 + param_2),
                         0x103 - *(int *)(param_2 + 0x30));
LAB_180028b3d:
  plVar2 = *(longlong **)(param_1 + 0x60);
  if (plVar2 != (longlong *)0x0) {
                    /* WARNING: Could not recover jumptable at 0x000180028b56. Too many branches */
                    /* WARNING: Treating indirect jump as call */
    uVar4 = (**(code **)(*plVar2 + 0x20))(plVar2,param_2);
    return uVar4;
  }
  return CONCAT71((int7)((ulonglong)in_RAX >> 8),6);
}


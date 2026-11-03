// rea decompile_all
// name: FUN_180025ae0
// address: 0x180025ae0
// body: available
// range: 0x180025ae0-0x180025c7c inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_180025ae0(longlong param_1,longlong param_2)

{
  undefined8 *_Dst;
  void *_Src;
  ulonglong uVar1;
  uint uVar2;
  longlong lVar3;
  undefined8 *local_28;
  undefined8 local_20;
  undefined1 local_18;
  undefined1 local_17;
  
  if ((*(char *)(param_1 + 0x7c) != '\0') && ((*(uint *)(DAT_180084840 + 0x119c) & 0x20000000) == 0)
     ) {
    local_28 = (undefined8 *)&DAT_1800847c4;
    lVar3 = *(int *)(*(longlong *)(param_1 + 8) + 8) + param_1;
    local_20 = 0;
    local_17 = 0;
    local_18 = *(undefined1 *)(lVar3 + 0x80);
    uVar2 = *(int *)(lVar3 + 0x78) + 9;
    if ((uVar2 == 0) || (uVar2 = FUN_180005e30(&local_28,uVar2), uVar2 != 0)) {
      local_18 = *(undefined1 *)(lVar3 + 0x80);
      _Dst = local_28 + 1;
      *(undefined1 *)_Dst = 0;
      *local_28 = 0x2f2f3a65706d7472;
      uVar2 = *(uint *)(lVar3 + 0x78);
      _Src = *(void **)(lVar3 + 0x70);
      *(undefined1 *)((ulonglong)uVar2 + (longlong)_Dst) = 0;
      local_20 = CONCAT44(local_20._4_4_,uVar2 + 8);
      memcpy(_Dst,_Src,(ulonglong)uVar2);
    }
    FUN_180042920(param_2,6,(undefined2 **)&local_28);
    if (local_28 != (undefined8 *)&DAT_1800847c4) {
      free(local_28);
    }
  }
  FUN_180042920(param_2,6,
                (undefined2 **)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0x70 + param_1)
               );
  FUN_180042920(param_2,4,(undefined2 **)(param_1 + 0x28));
  FUN_180042820(param_2,8);
  FUN_180042920(param_2,0x86,(undefined2 **)(param_1 + 0x58));
  FUN_1800427f0(param_2,0x6d);
  uVar1 = *(ulonglong *)(param_1 + 8);
  lVar3 = *(longlong *)((longlong)*(int *)(uVar1 + 8) + 0xd8 + param_1);
  if ((lVar3 != 0) && (*(char *)(lVar3 + 0x31) == '\0')) {
    uVar1 = FUN_180042920(param_2,7,
                          (undefined2 **)
                          ((longlong)*(int *)(*(longlong *)(lVar3 + 0x18) + 8) + 0x80 + lVar3));
  }
  return CONCAT71((int7)(uVar1 >> 8),1);
}


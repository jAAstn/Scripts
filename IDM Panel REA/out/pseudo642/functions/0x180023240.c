// rea decompile_all
// name: FUN_180023240
// address: 0x180023240
// body: available
// range: 0x180023240-0x180023318 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


uint FUN_180023240(longlong *param_1,undefined8 *param_2)

{
  uint *puVar1;
  undefined8 *puVar2;
  uint uVar3;
  void *_Src;
  int iVar4;
  void *_Dst;
  
  if (*(uint *)(param_1 + 2) <= *(uint *)(param_1 + 1)) {
    iVar4 = FUN_1800031a0(param_1,*(uint *)(param_1 + 2) + 0x14,0x18,param_1 + 3);
    if (iVar4 == 0) {
      return 0xffffffff;
    }
    *(int *)(param_1 + 2) = iVar4;
  }
  puVar1 = (uint *)(param_1 + 1);
  puVar2 = (undefined8 *)(*param_1 + (ulonglong)*puVar1 * 0x18);
  if (puVar2 != (undefined8 *)0x0) {
    uVar3 = *(uint *)(param_2 + 1);
    _Src = (void *)*param_2;
    *(undefined1 *)(puVar2 + 2) = *(undefined1 *)(param_2 + 2);
    *(undefined1 *)((longlong)puVar2 + 0x11) = 0;
    if (0 < (int)uVar3) {
      *(uint *)((longlong)puVar2 + 0xc) = uVar3 + 0x10;
      _Dst = malloc((ulonglong)(uVar3 + 0x10));
      *puVar2 = _Dst;
      if (_Dst != (void *)0x0) {
        *(uint *)(puVar2 + 1) = uVar3;
        *(undefined1 *)((ulonglong)uVar3 + (longlong)_Dst) = 0;
        memcpy(_Dst,_Src,(ulonglong)uVar3);
        goto LAB_1800232fa;
      }
    }
    *puVar2 = &DAT_1800847c4;
    puVar2[1] = 0;
  }
LAB_1800232fa:
  uVar3 = *puVar1;
  *puVar1 = uVar3 + 1;
  return uVar3;
}


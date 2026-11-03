// rea decompile_all
// name: FUN_18000e960
// address: 0x18000e960
// body: available
// range: 0x18000e960-0x18000ea4e inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


longlong * FUN_18000e960(longlong *param_1,longlong *param_2)

{
  byte bVar1;
  int iVar2;
  longlong lVar3;
  ulonglong uVar4;
  uint uVar5;
  uint uVar6;
  ulonglong uVar7;
  
  lVar3 = param_2[1];
  uVar4 = 0;
  param_1[1] = 0;
  iVar2 = (int)lVar3 * 3;
  *(undefined2 *)(param_1 + 2) = 0;
  *param_1 = (longlong)&DAT_1800847c4;
  if ((0 < iVar2) && (uVar5 = iVar2 + 1, uVar5 != 0)) {
    FUN_180005e30(param_1,uVar5);
  }
  bVar1 = *(byte *)*param_2;
  uVar5 = 0;
  uVar7 = uVar4;
  while (bVar1 != 0) {
    uVar5 = (uint)uVar4;
    if ((&DAT_18006a8f0)[bVar1] == '\0') {
      *(byte *)(uVar4 + *param_1) = bVar1;
    }
    else {
      *(byte *)(uVar4 + *param_1) = 0x25;
      uVar6 = uVar5 + 1;
      uVar5 = uVar5 + 2;
      *(char *)((ulonglong)uVar6 + *param_1) = "0123456789ABCDEF"[bVar1 >> 4];
      *(char *)((ulonglong)uVar5 + *param_1) = "0123456789ABCDEF"[bVar1 & 0xf];
    }
    uVar7 = (ulonglong)((int)uVar7 + 1);
    uVar5 = uVar5 + 1;
    uVar4 = (ulonglong)uVar5;
    bVar1 = *(byte *)(uVar7 + *param_2);
  }
  uVar6 = *(int *)((longlong)param_1 + 0xc) - 1;
  if (*(int *)((longlong)param_1 + 0xc) == 0) {
    uVar6 = 0;
  }
  if (uVar5 <= uVar6) {
    *(uint *)(param_1 + 1) = uVar5;
    *(undefined1 *)((ulonglong)uVar5 + *param_1) = 0;
  }
  return param_1;
}


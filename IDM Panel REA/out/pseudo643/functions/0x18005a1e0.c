// rea decompile_all
// name: FUN_18005a1e0
// address: 0x18005a1e0
// body: available
// range: 0x18005a1e0-0x18005a24f inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


int FUN_18005a1e0(longlong *param_1,undefined8 *param_2)

{
  undefined8 *puVar1;
  uint uVar2;
  longlong lVar3;
  undefined8 uVar4;
  int iVar5;
  
  if (*(uint *)(param_1 + 2) <= *(uint *)(param_1 + 1)) {
    iVar5 = FUN_180003260(param_1,*(uint *)(param_1 + 2) + 0x32,0x14,
                          (void *)((longlong)param_1 + 0x14));
    if (iVar5 == 0) {
      return -1;
    }
    *(int *)(param_1 + 2) = iVar5;
  }
  uVar2 = *(uint *)(param_1 + 1);
  uVar4 = param_2[1];
  lVar3 = *param_1;
  puVar1 = (undefined8 *)(lVar3 + (ulonglong)uVar2 * 0x14);
  *puVar1 = *param_2;
  puVar1[1] = uVar4;
  *(undefined4 *)(lVar3 + (ulonglong)uVar2 * 0x14 + 0x10) = *(undefined4 *)(param_2 + 2);
  lVar3 = param_1[1];
  *(int *)(param_1 + 1) = (int)lVar3 + 1;
  return (int)lVar3;
}


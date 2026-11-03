// rea decompile_all
// name: FUN_18001a300
// address: 0x18001a300
// body: available
// range: 0x18001a300-0x18001a3c5 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


bool FUN_18001a300(longlong param_1,longlong param_2)

{
  int iVar1;
  uint *puVar2;
  ulonglong uVar3;
  ulonglong uVar4;
  longlong lVar5;
  longlong local_res10;
  
  uVar3 = 0;
  lVar5 = *(longlong *)(param_2 + 0x70);
  if (*(longlong *)(param_2 + 0x70) == 0) {
    local_res10 = 0;
    if (*(uint *)(param_2 + 0x160) == 0) {
      return true;
    }
    iVar1 = FUN_18000f6c0(*(byte **)(param_2 + 0x158),&local_res10,*(uint *)(param_2 + 0x160));
    if (iVar1 == 0) {
      return true;
    }
    lVar5 = local_res10;
    if (local_res10 == 0) {
      return true;
    }
  }
  puVar2 = (uint *)(param_1 + 0x1408);
  uVar4 = uVar3;
  while( true ) {
    if (*puVar2 == 0) {
      return true;
    }
    if ((*(uint *)(param_2 + 0x30) == *puVar2) &&
       (iVar1 = _strnicmp(*(char **)(param_2 + 0x28),*(char **)(puVar2 + -2),
                          (ulonglong)*(uint *)(param_2 + 0x30)), iVar1 == 0)) break;
    uVar3 = (ulonglong)((int)uVar3 + 1);
    uVar4 = uVar4 + 1;
    puVar2 = puVar2 + 8;
    if (99 < (longlong)uVar4) {
      return true;
    }
  }
  return (longlong)(ulonglong)*(uint *)((longlong)(int)uVar3 * 0x20 + 0x1418 + param_1) <= lVar5;
}


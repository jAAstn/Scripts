// rea decompile_all
// name: FUN_18000f030
// address: 0x18000f030
// body: available
// range: 0x18000f030-0x18000f0c5 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_18000f030(longlong *param_1,uint param_2)

{
  uint uVar1;
  uint uVar2;
  char cVar3;
  uint uVar4;
  undefined *puVar5;
  bool bVar6;
  
  if ((param_2 != 0) && (param_2 < *(uint *)(param_1 + 1))) {
    *(uint *)(param_1 + 1) = param_2;
    *(undefined2 *)(*param_1 + (ulonglong)param_2 * 2) = 0;
  }
  uVar1 = *(uint *)(param_1 + 1);
  if (uVar1 != 0) {
    uVar2 = uVar1;
    do {
      uVar4 = uVar2;
      uVar2 = uVar4 - 1;
      bVar6 = *(short *)(*param_1 + (ulonglong)uVar2 * 2) == 0x2e;
      if (!bVar6) goto LAB_18000f08a;
    } while (uVar2 != 0);
    bVar6 = true;
LAB_18000f08a:
    if (!bVar6) {
      uVar2 = uVar4;
    }
    if (uVar2 < uVar1) {
      *(uint *)(param_1 + 1) = uVar2;
      *(undefined2 *)(*param_1 + (ulonglong)uVar2 * 2) = 0;
    }
  }
  puVar5 = &DAT_1800721c0;
  cVar3 = '\r';
  do {
    FUN_180007ae0(param_1,(short)cVar3);
    cVar3 = puVar5[1];
    puVar5 = puVar5 + 1;
  } while (cVar3 != '\0');
  return;
}


// rea decompile_all
// name: FUN_180017630
// address: 0x180017630
// body: available
// range: 0x180017630-0x1800176fd inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180017630(longlong param_1,uint param_2)

{
  byte bVar1;
  undefined8 *puVar2;
  char cVar3;
  bool bVar4;
  
  bVar1 = *(byte *)(param_1 + 0x2080);
  if ((bVar1 == 0) || ((DAT_1800847e6 & bVar1) != bVar1)) {
    cVar3 = '\0';
  }
  else {
    cVar3 = '\x01';
  }
  bVar4 = *(char *)(param_1 + 0x1130) == cVar3;
  if (!bVar4) {
    *(char *)(param_1 + 0x1130) = cVar3;
  }
  bVar1 = *(byte *)(param_1 + 0x2081);
  if ((bVar1 == 0) || ((DAT_1800847e6 & bVar1) != bVar1)) {
    cVar3 = '\0';
  }
  else {
    cVar3 = '\x01';
  }
  if (*(char *)(param_1 + 0x1131) == cVar3) {
    if (bVar4) goto LAB_1800176c2;
  }
  else {
    *(char *)(param_1 + 0x1131) = cVar3;
  }
  FUN_180036360((longlong *)(param_1 + 0x2168),param_2);
LAB_1800176c2:
  if ((((DAT_1800847e6 & 0x20) != 0) && (*(char *)(param_1 + 0x1130) != '\0')) &&
     ((*(byte *)(param_1 + 0x2080) & 8) != 0)) {
    puVar2 = FUN_180041e40((undefined8 *)(param_1 + 0x2438),param_2);
    if (puVar2 != (undefined8 *)0x0) {
      FUN_180041cf0((longlong)puVar2);
    }
  }
  return;
}


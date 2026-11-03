// rea decompile_all
// name: FUN_1800586a0
// address: 0x1800586a0
// body: available
// range: 0x1800586a0-0x180058774 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined1 FUN_1800586a0(longlong param_1,longlong *param_2)

{
  int *piVar1;
  char cVar2;
  longlong lVar3;
  undefined1 uVar4;
  byte bVar5;
  uint uVar6;
  longlong lVar7;
  undefined8 *puVar8;
  
  uVar4 = FUN_180057310(*(longlong *)(param_1 + 0x38),*(int *)(param_1 + 0x40),
                        *(undefined4 *)(param_1 + 0x44),(undefined8 *)(param_1 + 0x48),param_2,
                        '\x01');
  lVar7 = FUN_180049680(DAT_180084840 + 0x1138,*(longlong *)(param_1 + 0x38),
                        *(int *)(param_1 + 0x40));
  if (lVar7 != 0) {
    piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar7 + 0x18) + 4) + 0x18 + lVar7);
    *piVar1 = *piVar1 + 1;
    bVar5 = 0;
    lVar3 = *(longlong *)(lVar7 + 0x60);
    if ((lVar3 != 0) &&
       (cVar2 = *(char *)(lVar3 + 8), *(undefined1 *)(lVar3 + 8) = 0, cVar2 != '\0')) {
      if (*(longlong *)(lVar7 + 0x40) != 0) {
        uVar6 = FUN_180027830(lVar7,0,0);
        bVar5 = (byte)uVar6 ^ 1;
      }
      if ((*(char *)(lVar7 + 0x32) != '\0') || (bVar5 != 0)) {
        FUN_180028030(lVar7,bVar5);
      }
    }
    piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar7 + 0x18) + 4) + 0x18 + lVar7);
    *piVar1 = *piVar1 + -1;
    if (*piVar1 == 0) {
      puVar8 = (undefined8 *)((longlong)*(int *)(*(longlong *)(lVar7 + 0x18) + 8) + 0x18 + lVar7);
      (**(code **)*puVar8)(puVar8,1);
    }
  }
  return uVar4;
}


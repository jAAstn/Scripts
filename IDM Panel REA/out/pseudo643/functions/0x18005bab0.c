// rea decompile_all
// name: FUN_18005bab0
// address: 0x18005bab0
// body: available
// range: 0x18005bab0-0x18005bb92 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_18005bab0(longlong param_1,longlong *param_2)

{
  int *piVar1;
  char cVar2;
  longlong lVar3;
  byte bVar4;
  byte bVar5;
  uint uVar6;
  ulonglong in_RAX;
  longlong lVar7;
  undefined8 *puVar8;
  
  if (*(longlong *)(param_1 + 0x30) == 0) {
    return in_RAX & 0xffffffffffffff00;
  }
  bVar4 = FUN_18005a710(*(longlong *)(param_1 + 0x30),*(int *)(param_1 + 0x48),
                        *(undefined4 *)(param_1 + 0x4c),(undefined8 *)(param_1 + 0x50),param_2,
                        '\x01');
  lVar7 = FUN_18004b160(DAT_1800898c0 + 0x1130,*(longlong *)(param_1 + 0x30),
                        *(int *)(param_1 + 0x48));
  if (lVar7 != 0) {
    piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar7 + 0x18) + 4) + 0x18 + lVar7);
    *piVar1 = *piVar1 + 1;
    bVar5 = 0;
    lVar3 = *(longlong *)(lVar7 + 0x60);
    if ((lVar3 != 0) &&
       (cVar2 = *(char *)(lVar3 + 8), *(undefined1 *)(lVar3 + 8) = 0, cVar2 != '\0')) {
      if (*(longlong *)(lVar7 + 0x40) != 0) {
        uVar6 = FUN_1800281c0(lVar7,0,0);
        bVar5 = (byte)uVar6 ^ 1;
      }
      if ((*(char *)(lVar7 + 0x32) != '\0') || (bVar5 != 0)) {
        FUN_1800289c0(lVar7,bVar5);
      }
    }
    piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar7 + 0x18) + 4) + 0x18 + lVar7);
    *piVar1 = *piVar1 + -1;
    if (*piVar1 == 0) {
      puVar8 = (undefined8 *)((longlong)*(int *)(*(longlong *)(lVar7 + 0x18) + 8) + 0x18 + lVar7);
      (**(code **)*puVar8)(puVar8,1);
    }
  }
  return (ulonglong)bVar4;
}


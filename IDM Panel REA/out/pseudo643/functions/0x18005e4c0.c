// rea decompile_all
// name: FUN_18005e4c0
// address: 0x18005e4c0
// body: available
// range: 0x18005e4c0-0x18005e5e4 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


longlong FUN_18005e4c0(longlong param_1,longlong *param_2,longlong param_3,ulonglong param_4)

{
  uint uVar1;
  int iVar2;
  longlong lVar3;
  ulonglong uVar4;
  ulonglong uVar5;
  longlong lVar6;
  
  if (((*(char *)(param_1 + 0x60) == '\0') && (param_3 != 0)) && (param_4 != 0)) {
    *(longlong *)(param_1 + 8) = param_3;
    *(int *)(param_1 + 0x10) = (int)param_4;
    uVar5 = param_4 & 0xffffffff;
    do {
      uVar1 = 0x100;
      if (0x100 < (uint)uVar5) {
        uVar1 = (uint)uVar5;
      }
      uVar1 = uVar1 * 8;
      *(uint *)(param_1 + 0x20) = uVar1;
      lVar3 = FUN_180003340(param_2,param_2[1] + (ulonglong)uVar1);
      if (lVar3 == 0) {
        *(undefined8 *)(param_1 + 0x18) = 0;
        return -4;
      }
      lVar3 = *param_2;
      lVar6 = param_2[1];
      *(longlong *)(param_1 + 0x18) = lVar3 + lVar6;
      if (lVar3 + lVar6 == 0) {
        return -4;
      }
      uVar4 = FUN_18005e670((longlong *)(param_1 + 8),0);
      iVar2 = (int)uVar4;
      if (iVar2 < 0) {
        return (longlong)iVar2;
      }
      if (iVar2 == 2) goto LAB_18005e5c5;
      lVar6 = (ulonglong)uVar1 - (ulonglong)*(uint *)(param_1 + 0x20);
      lVar3 = FUN_180003340(param_2,param_2[1] + lVar6);
      if (lVar3 == 0) {
        return -4;
      }
      if (*param_2 + param_2[1] == 0) {
        return -4;
      }
      param_2[1] = param_2[1] + lVar6;
      uVar5 = (ulonglong)*(uint *)(param_1 + 0x10);
    } while ((*(uint *)(param_1 + 0x10) != 0) && (*(int *)(param_1 + 0x20) == 0));
    if (iVar2 == 1) {
      *(char *)(param_1 + 0x60) = (char)uVar4;
    }
    lVar3 = param_4 - uVar5;
  }
  else {
LAB_18005e5c5:
    lVar3 = -3;
  }
  return lVar3;
}


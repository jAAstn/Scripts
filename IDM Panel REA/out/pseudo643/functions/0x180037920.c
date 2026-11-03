// rea decompile_all
// name: FUN_180037920
// address: 0x180037920
// body: available
// range: 0x180037920-0x180037a0d inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


bool FUN_180037920(longlong param_1)

{
  longlong lVar1;
  uint uVar2;
  bool bVar3;
  undefined4 local_28;
  undefined4 uStack_24;
  undefined4 uStack_20;
  undefined4 uStack_1c;
  undefined4 local_18;
  undefined4 uStack_14;
  undefined4 uStack_10;
  undefined4 uStack_c;
  
  if (((*(int *)(param_1 + 0x78) != 0) || (*(char *)(param_1 + 0x75) == '\0')) ||
     (DAT_1800898f0 == (code *)0x0)) {
    return false;
  }
  bVar3 = false;
  if (*(longlong *)(param_1 + 0x30) == 0) {
    if ((*(int *)(param_1 + 0x40) < *(int *)(param_1 + 0x48)) &&
       (*(int *)(param_1 + 0x44) < *(int *)(param_1 + 0x4c))) {
      uVar2 = *(uint *)(param_1 + 0x2c);
      if (0x3f < DAT_180089908) {
        uVar2 = (uint)*(ushort *)(*(longlong *)(*(longlong *)(param_1 + 0x18) + 0x18) + 0x350) <<
                0x10 | uVar2 & 0xffff;
      }
      local_28 = *(undefined4 *)(param_1 + 0x40);
      uStack_24 = *(undefined4 *)(param_1 + 0x44);
      uStack_20 = *(undefined4 *)(param_1 + 0x48);
      uStack_1c = *(undefined4 *)(param_1 + 0x4c);
      local_18 = *(undefined4 *)(param_1 + 0x60);
      uStack_14 = *(undefined4 *)(param_1 + 100);
      uStack_10 = *(undefined4 *)(param_1 + 0x68);
      uStack_c = *(undefined4 *)(param_1 + 0x6c);
      lVar1 = (*DAT_1800898f0)(*(undefined8 *)(param_1 + 0x38),&local_18,&local_28,param_1,uVar2);
      *(longlong *)(param_1 + 0x30) = lVar1;
      if ((lVar1 != 0) && ((*(byte *)(param_1 + 0x2c) & 0x80) == 0)) {
        *(undefined1 *)(param_1 + 0x76) = 1;
        return lVar1 != 0;
      }
      *(undefined1 *)(param_1 + 0x76) = 0;
      return lVar1 != 0;
    }
    bVar3 = true;
  }
  return !bVar3;
}


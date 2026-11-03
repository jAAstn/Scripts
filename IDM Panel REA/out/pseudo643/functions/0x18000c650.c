// rea decompile_all
// name: FUN_18000c650
// address: 0x18000c650
// body: available
// range: 0x18000c650-0x18000c758 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


uint * FUN_18000c650(uint *param_1,longlong *param_2,char param_3)

{
  longlong lVar1;
  uint uVar2;
  uint uVar3;
  ulonglong uVar4;
  uint uVar5;
  ulonglong uVar6;
  
  uVar6 = 0;
  while( true ) {
    uVar2 = (uint)uVar6;
    if (uVar2 < *(uint *)(param_2 + 1)) {
      uVar4 = (ulonglong)*(byte *)(uVar6 + *param_2);
    }
    else {
      uVar4 = 0;
    }
    if ((*(byte *)(&DAT_18006e420 + uVar4) & 0x96) == 0) break;
    uVar6 = (ulonglong)(uVar2 + 1);
  }
  if (uVar2 + 4 <= *(uint *)(param_2 + 1)) {
    lVar1 = *param_2;
    if (((*(char *)(lVar1 + uVar6) == ':') && (*(char *)((ulonglong)(uVar2 + 1) + lVar1) == '/')) &&
       (uVar5 = uVar2 + 3, *(char *)((ulonglong)(uVar2 + 2) + lVar1) == '/')) {
      uVar2 = FUN_180006cd0(param_2,0x2f,uVar5,0xffffffff,'\0');
      if ((int)uVar2 < 0) {
        uVar2 = *(uint *)(param_2 + 1);
      }
      if (((param_3 == '\0') &&
          (uVar3 = FUN_180006cd0(param_2,0x40,uVar5,0xffffffff,'\0'), -1 < (int)uVar3)) &&
         (uVar3 < uVar2)) {
        uVar5 = uVar3 + 1;
      }
      *param_1 = uVar5;
      param_1[1] = uVar2 - uVar5;
      return param_1;
    }
  }
  param_1[0] = 0;
  param_1[1] = 0;
  return param_1;
}


// rea decompile_all
// name: FUN_1800123d0
// address: 0x1800123d0
// body: available
// range: 0x1800123d0-0x1800124af inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_1800123d0(undefined8 param_1,longlong *param_2,longlong *param_3)

{
  uint uVar1;
  uint uVar2;
  int iVar3;
  ulonglong uVar4;
  uint uVar5;
  
  uVar1 = FUN_180006cd0(param_2,0x3a,0,0xffffffff,'\0');
  uVar2 = FUN_180006cd0(param_3,0x3a,0,0xffffffff,'\0');
  if (((int)uVar1 < 0) || ((int)uVar2 < 0)) {
    uVar2 = 0;
    uVar1 = 0;
  }
  uVar5 = (int)param_3[1] - uVar2;
  if (((uVar2 <= *(uint *)(param_3 + 1)) && (uVar1 <= *(uint *)(param_2 + 1))) &&
     (iVar3 = strncmp((char *)((longlong)(int)uVar2 + *param_3),
                      (char *)((longlong)(int)uVar1 + *param_2),(ulonglong)uVar5), iVar3 == 0)) {
    iVar3 = FUN_1800124b0(param_2);
    if (iVar3 - uVar1 == uVar5) {
      return CONCAT71((uint7)(uint3)(iVar3 - uVar1 >> 8),1);
    }
  }
  uVar4 = FUN_18000b9c0(param_2,param_3,'\x01',0,0,(byte *)0x0);
  return uVar4;
}


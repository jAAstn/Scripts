// rea decompile_all
// name: FUN_18005a3d0
// address: 0x18005a3d0
// body: available
// range: 0x18005a3d0-0x18005a4ae inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8
FUN_18005a3d0(longlong param_1,int param_2,int param_3,undefined8 param_4,undefined8 **param_5,
             undefined8 *param_6,char param_7,uint param_8)

{
  int *piVar1;
  longlong lVar2;
  longlong lVar3;
  undefined8 *puVar4;
  undefined8 uVar5;
  
  lVar2 = FUN_18004b160(DAT_1800898c0 + 0x1130,param_1,param_2);
  if (lVar2 != 0) {
    piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar2 + 0x18) + 4) + 0x18 + lVar2);
    *piVar1 = *piVar1 + 1;
    lVar3 = FUN_1800015f8(*(longlong **)(lVar2 + 0x60),0,0x180088100,0x1800882b8,0);
    if (lVar3 != 0) {
      if (param_3 != 0) {
        *(int *)(lVar3 + 0x188) = param_3;
      }
      FUN_18005dc40(lVar3,param_5,param_6,param_7,param_8);
      uVar5 = 1;
      goto LAB_18005a46f;
    }
  }
  uVar5 = 0;
  if (lVar2 == 0) {
    return 0;
  }
LAB_18005a46f:
  piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar2 + 0x18) + 4) + 0x18 + lVar2);
  *piVar1 = *piVar1 + -1;
  if (*piVar1 == 0) {
    puVar4 = (undefined8 *)((longlong)*(int *)(*(longlong *)(lVar2 + 0x18) + 8) + 0x18 + lVar2);
    (**(code **)*puVar4)(puVar4,1);
  }
  return uVar5;
}


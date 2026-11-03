// rea decompile_all
// name: FUN_180045c60
// address: 0x180045c60
// body: available
// range: 0x180045c60-0x180045dbf inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_180045c60(undefined8 param_1,longlong *param_2,longlong *param_3,longlong param_4)

{
  char cVar1;
  uint uVar2;
  uint uVar3;
  int iVar4;
  undefined4 extraout_var;
  undefined4 extraout_var_00;
  undefined4 extraout_var_01;
  ulonglong uVar5;
  undefined4 in_stack_ffffffffffffffe8;
  undefined4 in_stack_ffffffffffffffec;
  
  if ((param_4 != 0) && (*(short *)(param_4 + 0x40) != 0)) {
    uVar2 = *(uint *)(param_3 + 1);
    uVar3 = uVar2 - 1;
    cVar1 = ((char *)*param_3)[uVar3];
    if ((cVar1 == '*') ||
       ((cVar1 == '?' &&
        ((*(uint *)(param_2 + 1) == uVar3 ||
         ((uVar3 < *(uint *)(param_2 + 1) && (*(char *)((ulonglong)uVar3 + *param_2) == '?'))))))))
    {
      iVar4 = strncmp((char *)*param_3,(char *)*param_2,(ulonglong)uVar3);
      return CONCAT71((int7)(CONCAT44(extraout_var_01,iVar4) >> 8),iVar4 == 0);
    }
    iVar4 = FUN_180006bd0(param_3,(byte *)".vkuser.net/",0,0xffffffff,
                          CONCAT44(in_stack_ffffffffffffffec,in_stack_ffffffffffffffe8),'\0');
    if (iVar4 < 0) {
      iVar4 = FUN_180006bd0(param_3,(byte *)".mycdn.me/",0,0xffffffff,
                            CONCAT44(in_stack_ffffffffffffffec,in_stack_ffffffffffffffe8),'\0');
      if (iVar4 < 0) goto LAB_180045d94;
    }
    iVar4 = strncmp((char *)*param_3,(char *)*param_2,(ulonglong)uVar2);
    uVar5 = CONCAT44(extraout_var,iVar4);
    if (((iVar4 == 0) && (uVar5 = 0, -1 < (int)uVar2)) &&
       (uVar5 = (ulonglong)(uVar2 + 7), uVar2 + 7 <= *(uint *)(param_2 + 1))) {
      iVar4 = strncmp((char *)((longlong)(int)uVar2 + *param_2),"&bytes=",7);
      uVar5 = CONCAT44(extraout_var_00,iVar4);
      if (iVar4 == 0) {
        return CONCAT71((int7)(uVar5 >> 8),1);
      }
    }
    return uVar5 & 0xffffffffffffff00;
  }
LAB_180045d94:
  uVar5 = FUN_18000b780(param_2,param_3,'\x01',0,0,(byte *)0x0);
  return uVar5;
}


// rea decompile_all
// name: FUN_180022f70
// address: 0x180022f70
// body: available
// range: 0x180022f70-0x1800230c9 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_180022f70(longlong param_1)

{
  uint uVar1;
  uint *in_RAX;
  undefined4 extraout_var;
  undefined4 extraout_var_00;
  undefined4 extraout_var_01;
  ulonglong uVar2;
  undefined4 extraout_var_02;
  undefined4 extraout_var_03;
  int iVar3;
  longlong lVar4;
  longlong lVar5;
  uint local_res8 [2];
  
  if (*(char *)(param_1 + 0xc1) == '\0') goto LAB_1800230b5;
  iVar3 = *(int *)(param_1 + 0x108) + -10;
  in_RAX = (uint *)0x0;
  if (iVar3 < 0) goto LAB_1800230b5;
  iVar3 = _strnicmp((char *)((longlong)iVar3 + *(longlong *)(param_1 + 0x100)),".fbcdn.net",10);
  in_RAX = (uint *)CONCAT44(extraout_var,iVar3);
  if (iVar3 != 0) goto LAB_1800230b5;
  lVar5 = *(int *)(*(longlong *)(param_1 + 8) + 8) + param_1;
  in_RAX = FUN_18000c650(local_res8,(longlong *)(lVar5 + 0x70));
  uVar1 = *in_RAX;
  lVar4 = (longlong)(int)uVar1;
  if (((int)uVar1 < 0) ||
     (in_RAX = (uint *)(ulonglong)(uVar1 + 4), *(uint *)(lVar5 + 0x78) < uVar1 + 4)) {
LAB_18002301c:
    if ((int)uVar1 < 0) goto LAB_1800230b5;
    in_RAX = (uint *)(ulonglong)(uVar1 + 7);
    if (uVar1 + 7 <= *(uint *)(lVar5 + 0x78)) {
      iVar3 = strncmp((char *)(*(longlong *)(lVar5 + 0x70) + lVar4),"/o1/v/t",7);
      in_RAX = (uint *)CONCAT44(extraout_var_01,iVar3);
      if (iVar3 == 0) goto LAB_18002304e;
    }
  }
  else {
    iVar3 = strncmp((char *)(*(longlong *)(lVar5 + 0x70) + lVar4),"/v/t",4);
    in_RAX = (uint *)CONCAT44(extraout_var_00,iVar3);
    if (iVar3 != 0) goto LAB_18002301c;
LAB_18002304e:
    uVar2 = FUN_18000c870((longlong *)(lVar5 + 0x70),"bytestart");
    in_RAX = (uint *)(uVar2 >> 0x1f & 1);
    if ((char)in_RAX == '\0') goto LAB_1800230b1;
  }
  if ((-1 < (int)uVar1) &&
     (in_RAX = (uint *)(ulonglong)(uVar1 + 8), uVar1 + 8 <= *(uint *)(lVar5 + 0x78))) {
    iVar3 = strncmp((char *)(*(longlong *)(lVar5 + 0x70) + lVar4),"/hvideo-",8);
    in_RAX = (uint *)CONCAT44(extraout_var_02,iVar3);
    if ((iVar3 == 0) && (1 < *(uint *)(param_1 + 0x30))) {
      iVar3 = _strnicmp(*(char **)(param_1 + 0x28),"M4",2);
      in_RAX = (uint *)CONCAT44(extraout_var_03,iVar3);
      if (iVar3 == 0) {
LAB_1800230b1:
        return CONCAT71((int7)((ulonglong)in_RAX >> 8),1);
      }
    }
  }
LAB_1800230b5:
  return CONCAT71((int7)((ulonglong)in_RAX >> 8),6);
}


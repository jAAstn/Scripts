// rea decompile_all
// name: FUN_18000c2b0
// address: 0x18000c2b0
// body: available
// range: 0x18000c2b0-0x18000c535 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_18000c2b0(longlong *param_1,longlong *param_2)

{
  longlong lVar1;
  int iVar2;
  uint uVar3;
  uint uVar4;
  uint *puVar5;
  undefined4 extraout_var;
  undefined4 extraout_var_00;
  ulonglong uVar6;
  uint uVar7;
  uint local_res18;
  int iStackX_1c;
  byte bVar9;
  ulonglong uVar8;
  
  puVar5 = FUN_18000c540(&local_res18,param_1,'\x01');
  if (0 < (int)puVar5[1]) {
    return CONCAT71((int7)((ulonglong)puVar5 >> 8),1);
  }
  puVar5 = FUN_18000c540(&local_res18,param_2,'\x01');
  if (iStackX_1c < 1) goto LAB_18000c51d;
  if ((*(uint *)(param_1 + 1) == 0) || (*(char *)*param_1 != '/')) {
    uVar8 = 0;
    uVar6 = uVar8;
    do {
      uVar7 = (uint)uVar8;
      if (((uVar8 >> 0x1f == 0) && (uVar7 + 2 <= *(uint *)(param_1 + 1))) &&
         (iVar2 = strncmp((char *)((longlong)(int)uVar7 + *param_1),"./",2), iVar2 == 0)) {
        iVar2 = 2;
      }
      else {
        uVar4 = (uint)uVar6;
        if (((uVar8 >> 0x1f != 0) || (*(uint *)(param_1 + 1) < uVar7 + 3)) ||
           (iVar2 = strncmp((char *)((longlong)(int)uVar7 + *param_1),"../",3), iVar2 != 0))
        goto LAB_18000c3e1;
        uVar6 = (ulonglong)(uVar4 + 1);
        iVar2 = 3;
      }
      for (uVar7 = uVar7 + iVar2;
          (uVar8 = (ulonglong)uVar7, uVar7 < *(uint *)(param_1 + 1) &&
          (*(char *)(uVar8 + *param_1) == '/')); uVar7 = uVar7 + 1) {
      }
    } while( true );
  }
  if ((*(uint *)(param_1 + 1) < 2) || (((char *)*param_1)[1] != '/')) {
    local_res18 = local_res18 + iStackX_1c;
  }
  else {
    local_res18 = local_res18 - 2;
  }
  uVar7 = *(uint *)(param_2 + 1);
  if (((int)uVar7 < 0) || (uVar7 <= local_res18)) {
    local_res18 = uVar7;
  }
  bVar9 = *(byte *)(param_2 + 2);
LAB_18000c483:
  uVar6 = FUN_180006970(param_1,0,0,(LPCWSTR)*param_2,local_res18,bVar9);
  return uVar6;
LAB_18000c3e1:
  if (uVar7 != 0) {
    FUN_180006ed0(param_1,0,uVar7);
  }
  uVar7 = FUN_180006aa0(param_2,0x3f,0,0xffffffff,'\0');
  uVar3 = FUN_180006c60(param_2,0x2f,uVar7 - 1);
  puVar5 = (uint *)CONCAT44(extraout_var,uVar3);
  uVar8 = (ulonglong)local_res18;
  if (local_res18 < uVar3) {
    while (uVar4 != 0) {
      uVar4 = FUN_180006c60(param_2,0x2f,(int)puVar5 - 1);
      puVar5 = (uint *)CONCAT44(extraout_var_00,uVar4);
      if (uVar4 <= (uint)uVar8) goto LAB_18000c51d;
      uVar4 = (int)uVar6 - 1;
      uVar6 = (ulonglong)uVar4;
    }
  }
  else if (uVar4 != 0) goto LAB_18000c51d;
  uVar4 = *(uint *)(param_2 + 1);
  if (uVar3 <= local_res18) {
    if ((int)uVar7 < 0) {
      puVar5 = (uint *)FUN_180006970(param_1,0,0,(LPCWSTR)*param_2,uVar4 + 1,*(byte *)(param_2 + 2))
      ;
      if ((char)puVar5 != '\0') {
        uVar7 = *(uint *)(param_2 + 1);
        puVar5 = (uint *)(ulonglong)uVar7;
        if (uVar7 < *(uint *)(param_1 + 1)) {
          lVar1 = *param_1;
          *(undefined1 *)((ulonglong)uVar7 + lVar1) = 0x2f;
          return CONCAT71((int7)((ulonglong)lVar1 >> 8),1);
        }
      }
    }
    else {
      if (((int)uVar4 < 0) || (uVar3 = uVar7 + 1, uVar4 <= uVar7 + 1)) {
        uVar3 = uVar4;
      }
      puVar5 = (uint *)FUN_180006970(param_1,0,0,(LPCWSTR)*param_2,uVar3,*(byte *)(param_2 + 2));
      if (((char)puVar5 != '\0') && (uVar7 < *(uint *)(param_1 + 1))) {
        lVar1 = *param_1;
        *(undefined1 *)((ulonglong)uVar7 + lVar1) = 0x2f;
        return CONCAT71((int7)((ulonglong)lVar1 >> 8),1);
      }
    }
LAB_18000c51d:
    return (ulonglong)puVar5 & 0xffffffffffffff00;
  }
  local_res18 = (int)puVar5 + 1;
  if (((int)uVar4 < 0) || (uVar4 <= local_res18)) {
    local_res18 = uVar4;
  }
  bVar9 = *(byte *)(param_2 + 2);
  goto LAB_18000c483;
}


// rea decompile_all
// name: FUN_18002ff80
// address: 0x18002ff80
// body: available
// range: 0x18002ff80-0x1800304cb inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_18002ff80(longlong *param_1,longlong param_2,ulonglong param_3,char param_4,
                  undefined8 param_5,int param_6)

{
  undefined1 uVar1;
  int iVar2;
  int iVar3;
  ulonglong *puVar4;
  byte *pbVar5;
  uint uVar6;
  ulonglong uVar7;
  int iVar8;
  ulonglong uVar9;
  uint in_stack_ffffffffffffff5c;
  undefined8 local_88;
  byte *local_80;
  undefined8 local_78;
  int local_70 [2];
  uint local_68;
  uint uStack_64;
  byte *local_60;
  uint local_58;
  int iStack_54;
  int local_48 [4];
  
  iVar8 = param_6 + 1;
  if (5 < param_6) {
    return;
  }
  uVar1 = *(undefined1 *)(param_1[2] + 0x33);
  local_80 = (byte *)((param_3 & 0xffffffff) + param_2);
  uVar7 = param_3 >> 0x20;
  param_6 = iVar8;
  FUN_18001f660(&local_60,(byte *)"media_type",local_80,uVar7,uVar1,0,0);
  pbVar5 = local_60;
  local_88 = (byte *)((ulonglong)local_88._4_4_ << 0x20);
  iVar3 = 0;
  if ((local_58 != 0) &&
     (iVar2 = FUN_18000f840(local_60,(int *)&local_88,local_58), iVar3 = 0, iVar2 != 0)) {
    iVar3 = (uint)local_88;
  }
  if (pbVar5 != (byte *)&DAT_1800847c4) {
    free(pbVar5);
  }
  if (iVar3 != 0) {
    if (iVar3 == 2) {
      FUN_1800304d0(param_1,param_2,param_3,param_4,0);
      return;
    }
    if (iVar3 != 8) {
      return;
    }
    puVar4 = (ulonglong *)FUN_18000a620(local_70,"carousel_media",(char *)local_80,uVar7,1);
    *(int *)puVar4 = (int)*puVar4 + (int)param_3;
    uVar7 = *puVar4;
    if ((int)(uVar7 >> 0x20) < 1) {
      return;
    }
    local_88 = (byte *)CONCAT44(local_88._4_4_,1);
    local_78 = uVar7;
    puVar4 = (ulonglong *)
             FUN_18000a800(local_70,(byte *)(param_2 + (uVar7 & 0xffffffff)),uVar7 >> 0x20,0,'\0');
    *(int *)puVar4 = (int)*puVar4 + (int)uVar7;
    uVar9 = *puVar4;
    iVar8 = (int)(uVar9 >> 0x20);
    while (0 < iVar8) {
      local_80 = (byte *)(uVar9 & 0xffffffff);
      FUN_18001f660(&local_60,(byte *)"media_type",(byte *)(param_2 + (longlong)local_80),
                    uVar9 >> 0x20,uVar1,0,0);
      pbVar5 = local_60;
      param_6 = 0;
      iVar8 = 0;
      if ((local_58 != 0) && (iVar3 = FUN_18000f840(local_60,&param_6,local_58), iVar3 != 0)) {
        iVar8 = param_6;
      }
      if (pbVar5 != (byte *)&DAT_1800847c4) {
        free(pbVar5);
      }
      if (iVar8 == 2) {
        uVar6 = (uint)local_88;
        FUN_1800304d0(param_1,param_2,uVar9,'\x01',(uint)local_88);
        local_88 = (byte *)CONCAT44(local_88._4_4_,uVar6 + 1);
      }
      iVar8 = (int)(uVar9 >> 0x20);
      uVar6 = (int)uVar9 + iVar8;
      uStack_64 = local_78._4_4_ + (((int)uVar7 - (int)local_80) - iVar8);
      uVar7 = CONCAT44(uStack_64,uVar6);
      local_78 = uVar7;
      local_68 = uVar6;
      puVar4 = (ulonglong *)
               FUN_18000a800(local_70,(byte *)((ulonglong)uVar6 + param_2),(ulonglong)uStack_64,0,
                             '\0');
      *(uint *)puVar4 = (int)*puVar4 + uVar6;
      uVar9 = *puVar4;
      iVar8 = (int)(uVar9 >> 0x20);
    }
    return;
  }
  local_78 = param_3 & 0xffffffff;
  local_80 = (byte *)(local_78 + param_2);
  FUN_18001f660(&local_60,(byte *)"__typename",local_80,uVar7,uVar1,0,0);
  _strlwr((char *)local_60);
  if (iStack_54 == 0) {
    local_88 = (byte *)&DAT_1800847c4;
    pbVar5 = (byte *)&DAT_1800847c4;
    local_58 = 0;
    if (local_60 != (byte *)&DAT_1800847c4) {
      free(local_60);
      pbVar5 = local_88;
    }
  }
  else {
    local_88 = local_60;
    pbVar5 = local_60;
    if ((local_58 == 10) && (iVar3 = strncmp((char *)local_60,"graphvideo",10), iVar3 == 0)) {
      FUN_1800304d0(param_1,param_2,param_3,'\0',0);
      goto LAB_180030490;
    }
  }
  if ((local_58 == 0xc) && (iVar3 = strncmp((char *)pbVar5,"graphsidecar",0xc), iVar3 == 0)) {
    puVar4 = (ulonglong *)
             FUN_18000a620(local_70,"edge_sidecar_to_children",(char *)local_80,uVar7,0);
    *(int *)puVar4 = (int)*puVar4 + (int)local_78;
    uVar7 = *puVar4;
    puVar4 = (ulonglong *)
             FUN_18000a620(local_70,"edges",(char *)(param_2 + (uVar7 & 0xffffffff)),uVar7 >> 0x20,1
                          );
    *(int *)puVar4 = (int)*puVar4 + (int)uVar7;
    uVar7 = *puVar4;
    pbVar5 = (byte *)(uVar7 & 0xffffffff);
    uVar9 = uVar7 >> 0x20;
    local_80 = pbVar5;
    puVar4 = (ulonglong *)FUN_18000a800(local_70,pbVar5 + param_2,uVar7 >> 0x20,0,'\0');
    *(int *)puVar4 = (int)*puVar4 + (int)uVar7;
    uVar7 = *puVar4;
    iVar8 = (int)(uVar7 >> 0x20);
    while (0 < iVar8) {
      local_78 = uVar7 & 0xffffffff;
      puVar4 = (ulonglong *)
               FUN_18000a620(local_48,"node",(char *)(param_2 + local_78),uVar7 >> 0x20,0);
      *(int *)puVar4 = (int)*puVar4 + (int)local_78;
      if ((int)(*puVar4 >> 0x20) < 1) {
        iVar8 = (int)local_80;
      }
      else {
        FUN_18002ff80(param_1,param_2,*puVar4,'\0',(ulonglong)in_stack_ffffffffffffff5c << 0x20,
                      param_6);
        iVar8 = (int)pbVar5;
      }
      iVar3 = (int)(uVar7 >> 0x20);
      uVar6 = (int)uVar7 + iVar3;
      pbVar5 = (byte *)(ulonglong)uVar6;
      uStack_64 = iVar8 + (((int)uVar9 - (int)local_78) - iVar3);
      local_68 = uVar6;
      puVar4 = (ulonglong *)FUN_18000a800(local_70,pbVar5 + param_2,(ulonglong)uStack_64,0,'\0');
      local_80 = (byte *)CONCAT44(local_80._4_4_,uVar6);
      uVar9 = (ulonglong)uStack_64;
      *(uint *)puVar4 = (int)*puVar4 + uVar6;
      uVar7 = *puVar4;
      iVar8 = (int)(uVar7 >> 0x20);
    }
  }
  else {
    puVar4 = (ulonglong *)FUN_18000a620(local_48,"explore_story",(char *)local_80,uVar7,0);
    *(int *)puVar4 = (int)*puVar4 + (int)local_78;
    uVar7 = *puVar4;
    if ((int)(uVar7 >> 0x20) != 0 && -1 < (longlong)uVar7) {
      param_3 = uVar7;
    }
    puVar4 = (ulonglong *)
             FUN_18000a620(local_48,"media",(char *)((param_3 & 0xffffffff) + param_2),
                           param_3 >> 0x20,0);
    *(int *)puVar4 = (int)*puVar4 + (int)param_3;
    if (0 < (int)(*puVar4 >> 0x20)) {
      FUN_18002ff80(param_1,param_2,*puVar4,'\x01',(ulonglong)in_stack_ffffffffffffff5c << 0x20,
                    iVar8);
    }
  }
LAB_180030490:
  if (local_88 != (byte *)&DAT_1800847c4) {
    free(local_88);
  }
  return;
}


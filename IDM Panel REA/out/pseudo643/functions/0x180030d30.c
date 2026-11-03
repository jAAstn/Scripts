// rea decompile_all
// name: FUN_180030d30
// address: 0x180030d30
// body: available
// range: 0x180030d30-0x1800313fa inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180030d30(longlong *param_1,longlong param_2,ulonglong param_3,char param_4,
                  undefined8 param_5,int param_6)

{
  undefined1 uVar1;
  int iVar2;
  int iVar3;
  ulonglong *puVar4;
  byte *pbVar5;
  uint uVar6;
  int iVar7;
  uint uVar8;
  byte *pbVar9;
  int iVar10;
  ulonglong uVar11;
  ulonglong uVar12;
  uint in_stack_ffffffffffffff5c;
  undefined8 local_88;
  undefined8 local_80;
  undefined8 local_78;
  undefined8 local_70;
  uint local_68;
  uint uStack_64;
  ulonglong local_60;
  byte *local_58;
  uint local_50;
  int iStack_4c;
  int local_40 [2];
  
  local_68 = 0;
  iVar10 = param_6 + 1;
  if (5 < param_6) {
    return;
  }
  uVar1 = *(undefined1 *)(param_1[2] + 0x33);
  iVar7 = (int)param_3;
  local_70 = (byte *)((param_3 & 0xffffffff) + param_2);
  uVar12 = param_3 >> 0x20;
  param_6 = iVar10;
  FUN_18001fa40(&local_58,(byte *)"media_type",local_70,uVar12,uVar1,0,0);
  local_78 = (byte *)((ulonglong)local_78._4_4_ << 0x20);
  iVar3 = 0;
  if ((local_50 != 0) &&
     (iVar2 = FUN_18000f940(local_58,(int *)&local_78,local_50), iVar3 = 0, iVar2 != 0)) {
    iVar3 = (uint)local_78;
  }
  if (local_58 != (byte *)&DAT_180089844) {
    free(local_58);
  }
  if (iVar3 != 0) {
    if (iVar3 == 2) {
      FUN_180031400(param_1,param_2,param_3,param_4,0);
      return;
    }
    if (iVar3 != 8) {
      return;
    }
    puVar4 = (ulonglong *)FUN_18000a860((int *)&local_60,"carousel_media",(char *)local_70,uVar12,1)
    ;
    *(int *)puVar4 = (int)*puVar4 + iVar7;
    local_88 = *puVar4;
    if ((int)(local_88 >> 0x20) < 1) {
      return;
    }
    local_78 = (byte *)CONCAT44(local_78._4_4_,1);
    local_80 = (byte *)local_88;
    puVar4 = (ulonglong *)
             FUN_18000aa40((int *)&local_68,(byte *)(param_2 + (local_88 & 0xffffffff)),
                           local_88 >> 0x20,0,'\0');
    *(int *)puVar4 = (int)*puVar4 + (int)local_88;
    uVar12 = *puVar4;
    iVar10 = (int)(uVar12 >> 0x20);
    while (0 < iVar10) {
      local_70 = (byte *)(uVar12 & 0xffffffff);
      FUN_18001fa40(&local_58,(byte *)"media_type",(byte *)(param_2 + (longlong)local_70),
                    uVar12 >> 0x20,uVar1,0,0);
      pbVar9 = local_58;
      param_6 = 0;
      iVar10 = 0;
      if ((local_50 != 0) && (iVar3 = FUN_18000f940(local_58,&param_6,local_50), iVar3 != 0)) {
        iVar10 = param_6;
      }
      if (pbVar9 != (byte *)&DAT_180089844) {
        free(pbVar9);
      }
      if (iVar10 == 2) {
        uVar6 = (uint)local_78;
        FUN_180031400(param_1,param_2,uVar12,'\x01',(uint)local_78);
        local_78 = (byte *)CONCAT44(local_78._4_4_,uVar6 + 1);
      }
      iVar10 = (int)(uVar12 >> 0x20);
      uVar8 = (int)uVar12 + iVar10;
      uVar6 = local_80._4_4_ + (((int)local_88 - iVar10) - (int)local_70);
      local_88 = CONCAT44(uVar6,uVar8);
      local_80 = (byte *)local_88;
      puVar4 = (ulonglong *)
               FUN_18000aa40((int *)&local_68,(byte *)((ulonglong)uVar8 + param_2),(ulonglong)uVar6,
                             0,'\0');
      *(uint *)puVar4 = (int)*puVar4 + uVar8;
      uVar12 = *puVar4;
      iVar10 = (int)(uVar12 >> 0x20);
    }
    return;
  }
  local_80 = (byte *)((param_3 & 0xffffffff) + param_2);
  FUN_18001fa40(&local_58,(byte *)"__typename",local_80,uVar12,uVar1,0,0);
  pbVar9 = local_58;
  _strlwr((char *)local_58);
  uVar6 = local_50;
  if (iStack_4c == 0) {
    local_78 = (byte *)&DAT_180089844;
    pbVar5 = (byte *)&DAT_180089844;
    uVar6 = 0;
    if (pbVar9 != (byte *)&DAT_180089844) {
      free(pbVar9);
      pbVar5 = local_78;
    }
  }
  else {
    local_78 = pbVar9;
    pbVar5 = pbVar9;
    if ((local_50 == 10) && (iVar3 = strncmp((char *)pbVar9,"graphvideo",10), iVar3 == 0)) {
      FUN_180031400(param_1,param_2,param_3,'\0',0);
      goto LAB_1800313c5;
    }
  }
  if (uVar6 == 0xc) {
    iVar3 = strncmp((char *)pbVar5,"graphsidecar",0xc);
    if (iVar3 == 0) {
      puVar4 = (ulonglong *)
               FUN_18000a860((int *)&local_60,"edge_sidecar_to_children",(char *)local_80,uVar12,0);
      *(int *)puVar4 = (int)*puVar4 + iVar7;
      uVar12 = *puVar4;
      puVar4 = (ulonglong *)
               FUN_18000a860((int *)&local_60,"edges",(char *)(param_2 + (uVar12 & 0xffffffff)),
                             uVar12 >> 0x20,1);
      *(int *)puVar4 = (int)*puVar4 + (int)uVar12;
      uVar12 = *puVar4;
      pbVar9 = (byte *)(uVar12 >> 0x20);
      local_70 = pbVar9;
      puVar4 = (ulonglong *)
               FUN_18000aa40((int *)&local_60,(byte *)(param_2 + (uVar12 & 0xffffffff)),
                             uVar12 >> 0x20,0,'\0');
      *(int *)puVar4 = (int)*puVar4 + (int)uVar12;
      uVar11 = *puVar4;
      if (0 < (int)(uVar11 >> 0x20)) {
        uVar12 = uVar12 & 0xffffffff;
        local_80 = (byte *)(uVar11 >> 0x20);
        do {
          iVar3 = (int)uVar12;
          iVar10 = (int)uVar11;
          puVar4 = (ulonglong *)
                   FUN_18000a860(local_40,"node",(char *)(param_2 + (uVar11 & 0xffffffff)),
                                 uVar11 >> 0x20,0);
          *(int *)puVar4 = (int)*puVar4 + iVar10;
          if ((int)(*puVar4 >> 0x20) < 1) {
            iVar7 = (int)local_70;
          }
          else {
            FUN_180030d30(param_1,param_2,*puVar4,'\0',(ulonglong)in_stack_ffffffffffffff5c << 0x20,
                          param_6);
            iVar7 = (int)pbVar9;
          }
          uVar6 = (int)local_80 + iVar10;
          uVar12 = (ulonglong)uVar6;
          uStack_64 = iVar7 + ((iVar3 - (int)(uVar11 >> 0x20)) - iVar10);
          local_68 = uVar6;
          puVar4 = (ulonglong *)
                   FUN_18000aa40((int *)&local_60,(byte *)(uVar12 + param_2),(ulonglong)uStack_64,0,
                                 '\0');
          *(uint *)puVar4 = (int)*puVar4 + uVar6;
          uVar11 = *puVar4;
          local_80 = (byte *)(uVar11 >> 0x20);
          pbVar9 = (byte *)(ulonglong)uStack_64;
          local_70 = (byte *)CONCAT44(local_70._4_4_,uStack_64);
        } while (0 < (int)(uVar11 >> 0x20));
      }
      goto LAB_1800313c5;
    }
  }
  else if ((uVar6 == 0xb) && (iVar3 = strncmp((char *)pbVar5,"xdtreeldict",0xb), iVar3 == 0)) {
    puVar4 = (ulonglong *)FUN_18000a860(local_40,"items",(char *)local_80,uVar12,1);
    *(int *)puVar4 = (int)*puVar4 + iVar7;
    pbVar9 = (byte *)*puVar4;
    puVar4 = (ulonglong *)
             FUN_18000aa40((int *)&local_80,(byte *)(param_2 + ((ulonglong)pbVar9 & 0xffffffff)),
                           (ulonglong)pbVar9 >> 0x20,0,'\0');
    *(int *)puVar4 = (int)*puVar4 + (int)pbVar9;
    uVar12 = *puVar4;
    iVar10 = (int)(uVar12 >> 0x20);
    while (0 < iVar10) {
      local_60 = uVar12 & 0xffffffff;
      FUN_18001fa40(&local_58,(byte *)"media_type",(byte *)(param_2 + local_60),uVar12 >> 0x20,uVar1
                    ,0,0);
      pbVar5 = local_58;
      param_6 = 0;
      iVar10 = 0;
      if ((local_50 != 0) && (iVar3 = FUN_18000f940(local_58,&param_6,local_50), iVar3 != 0)) {
        iVar10 = param_6;
      }
      if (pbVar5 != (byte *)&DAT_180089844) {
        free(pbVar5);
      }
      uVar6 = local_68;
      if (iVar10 == 2) {
        FUN_180031400(param_1,param_2,uVar12,'\x01',local_68);
        local_68 = uVar6 + 1;
      }
      local_88._4_4_ = (int)((ulonglong)pbVar9 >> 0x20);
      iVar10 = (int)(uVar12 >> 0x20);
      uVar8 = (int)uVar12 + iVar10;
      uVar6 = ((local_88._4_4_ - iVar10) - (int)local_60) + (int)pbVar9;
      local_70 = (byte *)CONCAT44(uVar6,uVar8);
      pbVar9 = local_70;
      puVar4 = (ulonglong *)
               FUN_18000aa40((int *)&local_80,(byte *)((ulonglong)uVar8 + param_2),(ulonglong)uVar6,
                             0,'\0');
      *(uint *)puVar4 = (int)*puVar4 + uVar8;
      uVar12 = *puVar4;
      iVar10 = (int)(uVar12 >> 0x20);
    }
    goto LAB_1800313c5;
  }
  puVar4 = (ulonglong *)FUN_18000a860(local_40,"explore_story",(char *)local_80,uVar12,0);
  *(int *)puVar4 = (int)*puVar4 + iVar7;
  uVar12 = *puVar4;
  if ((int)(uVar12 >> 0x20) != 0 && -1 < (longlong)uVar12) {
    param_3 = uVar12;
  }
  puVar4 = (ulonglong *)
           FUN_18000a860(local_40,"media",(char *)((param_3 & 0xffffffff) + param_2),param_3 >> 0x20
                         ,0);
  *(int *)puVar4 = (int)*puVar4 + (int)param_3;
  if (0 < (int)(*puVar4 >> 0x20)) {
    FUN_180030d30(param_1,param_2,*puVar4,'\x01',(ulonglong)in_stack_ffffffffffffff5c << 0x20,iVar10
                 );
  }
LAB_1800313c5:
  if (local_78 != (byte *)&DAT_180089844) {
    free(local_78);
  }
  return;
}


// rea decompile_all
// name: FUN_18002fae0
// address: 0x18002fae0
// body: available
// range: 0x18002fae0-0x18002ff7b inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_18002fae0(longlong *param_1,byte *param_2,uint param_3)

{
  undefined1 uVar1;
  bool bVar2;
  ulonglong uVar3;
  bool bVar4;
  int iVar5;
  int iVar6;
  uint uVar7;
  undefined1 (*pauVar8) [16];
  ulonglong *puVar9;
  undefined2 *puVar10;
  undefined2 *extraout_RAX;
  uint uVar11;
  byte *pbVar12;
  bool bVar13;
  uint uVar14;
  ulonglong uVar15;
  int iVar16;
  ulonglong uVar17;
  undefined8 local_res18;
  uint in_stack_ffffffffffffff38;
  undefined4 in_stack_ffffffffffffff3c;
  uint uStack_a4;
  byte *local_a0;
  int local_88 [2];
  byte *local_80;
  uint local_78;
  int local_74;
  undefined8 local_70;
  int local_68 [2];
  int local_60 [2];
  int local_58 [2];
  int local_50 [2];
  int local_48 [2];
  int local_40 [2];
  
  bVar13 = false;
  uVar11 = 0;
  uVar1 = *(undefined1 *)(param_1[2] + 0x33);
  local_a0 = (byte *)&DAT_1800847c4;
  bVar2 = false;
  iVar5 = _strnicmp((char *)param_2,"<script",7);
  uVar7 = 0;
  uStack_a4 = param_3;
  if (iVar5 != 0) goto LAB_18002fc90;
  in_stack_ffffffffffffff38 = 0;
  pauVar8 = (undefined1 (*) [16])
            FUN_180009f80((int *)&local_80,(byte *)"request",param_2,(ulonglong)param_3,6,0xc,'\x06'
                         );
  local_70 = *(undefined8 *)pauVar8[1];
  uVar7 = 0;
  uStack_a4 = param_3;
  if (SUB164(*pauVar8,4) == 0 || SUB168(*pauVar8,0) < 0) goto LAB_18002fc90;
  in_stack_ffffffffffffff38 = in_stack_ffffffffffffff38 & 0xffffff00;
  puVar9 = (ulonglong *)FUN_18000a620(local_88,"result",(char *)param_2,(ulonglong)param_3,0);
  uVar15 = *puVar9;
  if ((int)(uVar15 >> 0x20) < 1) {
LAB_18002fc59:
    local_a0 = (byte *)&DAT_1800847c4;
    pbVar12 = local_80;
LAB_18002fc5e:
    bVar4 = false;
  }
  else {
    in_stack_ffffffffffffff38 = CONCAT31((int3)(in_stack_ffffffffffffff38 >> 8),uVar1);
    FUN_18001f660(&local_80,(byte *)"response",param_2 + (uVar15 & 0xffffffff),uVar15 >> 0x20,uVar1,
                  0,0);
    bVar13 = true;
    if (local_74 == 0) goto LAB_18002fc59;
    pbVar12 = (byte *)&DAT_1800847c4;
    local_a0 = local_80;
    uVar11 = local_78;
    if (local_78 == 0) goto LAB_18002fc5e;
    bVar4 = true;
  }
  if ((bVar13) && (pbVar12 != (byte *)&DAT_1800847c4)) {
    free(pbVar12);
  }
  param_2 = local_a0;
  uStack_a4 = uVar11;
  if (bVar4) {
LAB_18002fc90:
    pbVar12 = param_2 + uVar7;
    uVar15 = (ulonglong)uStack_a4;
    in_stack_ffffffffffffff38 = in_stack_ffffffffffffff38 & 0xffffff00;
    puVar9 = (ulonglong *)FUN_18000a620(local_68,"media_or_ad",(char *)pbVar12,uVar15,0);
    *(uint *)puVar9 = (int)*puVar9 + uVar7;
    local_res18 = *puVar9;
    iVar5 = (int)(local_res18 >> 0x20);
    if (iVar5 == 0 || (longlong)local_res18 < 0) {
      in_stack_ffffffffffffff38 = CONCAT31((int3)(in_stack_ffffffffffffff38 >> 8),1);
      puVar9 = (ulonglong *)FUN_18000a620(local_60,"edges",(char *)pbVar12,uVar15,1);
      *(uint *)puVar9 = (int)*puVar9 + uVar7;
      local_res18 = *puVar9;
      iVar6 = (int)(local_res18 >> 0x20);
      bVar2 = 0 < iVar6;
      if (iVar6 == 0 || (longlong)local_res18 < 0) {
        in_stack_ffffffffffffff38 = CONCAT31((int3)(in_stack_ffffffffffffff38 >> 8),1);
        puVar9 = (ulonglong *)FUN_18000a620(local_58,"items",(char *)pbVar12,uVar15,1);
        *(uint *)puVar9 = (int)*puVar9 + uVar7;
        local_res18 = *puVar9;
        iVar6 = (int)(local_res18 >> 0x20);
        bVar2 = 0 < iVar6;
        if (iVar6 == 0 || (longlong)local_res18 < 0) {
          in_stack_ffffffffffffff38 = in_stack_ffffffffffffff38 & 0xffffff00;
          puVar9 = (ulonglong *)FUN_18000a620(local_50,"shortcode_media",(char *)pbVar12,uVar15,0);
          *(uint *)puVar9 = (int)*puVar9 + uVar7;
          local_res18 = *puVar9;
          if ((int)(local_res18 >> 0x20) < 1) {
            in_stack_ffffffffffffff38 = in_stack_ffffffffffffff38 & 0xffffff00;
            puVar9 = (ulonglong *)FUN_18000a620(local_48,"node",(char *)pbVar12,uVar15,0);
            *(uint *)puVar9 = (int)*puVar9 + uVar7;
            local_res18 = *puVar9;
            if ((int)(local_res18 >> 0x20) < 1) goto LAB_18002ff12;
          }
        }
      }
    }
    iVar6 = (int)local_res18;
    iVar16 = (int)(local_res18 >> 0x20);
    uStack_a4 = uStack_a4 + ((uVar7 - iVar6) - iVar16);
    uVar7 = iVar6 + iVar16;
    if (bVar2) {
      in_stack_ffffffffffffff38 = in_stack_ffffffffffffff38 & 0xffffff00;
      puVar9 = (ulonglong *)
               FUN_18000a800(local_88,param_2 + (local_res18 & 0xffffffff),local_res18 >> 0x20,0,
                             '\0');
      *(int *)puVar9 = (int)*puVar9 + iVar6;
      uVar15 = *puVar9;
      iVar5 = (int)(uVar15 >> 0x20);
      uVar3 = local_res18;
      while (0 < iVar5) {
        iVar5 = (int)uVar15;
        in_stack_ffffffffffffff38 = in_stack_ffffffffffffff38 & 0xffffff00;
        puVar9 = (ulonglong *)
                 FUN_18000a620(local_40,"node",(char *)(param_2 + (uVar15 & 0xffffffff)),
                               uVar15 >> 0x20,0);
        *(int *)puVar9 = (int)*puVar9 + iVar5;
        uVar17 = *puVar9;
        if ((int)(uVar17 >> 0x20) == 0 || (longlong)uVar17 < 0) {
          uVar17 = uVar15;
        }
        FUN_18002ff80(param_1,(longlong)param_2,uVar17,'\x01',
                      CONCAT44(in_stack_ffffffffffffff3c,in_stack_ffffffffffffff38),0);
        local_res18._4_4_ = (int)(uVar3 >> 0x20);
        iVar6 = (int)(uVar15 >> 0x20);
        in_stack_ffffffffffffff38 = in_stack_ffffffffffffff38 & 0xffffff00;
        uVar14 = iVar5 + iVar6;
        uVar11 = ((local_res18._4_4_ - iVar6) - iVar5) + (int)uVar3;
        uVar3 = CONCAT44(uVar11,uVar14);
        puVar9 = (ulonglong *)FUN_18000a800(local_88,param_2 + uVar14,(ulonglong)uVar11,0,'\0');
        *(uint *)puVar9 = (int)*puVar9 + uVar14;
        uVar15 = *puVar9;
        iVar5 = (int)(uVar15 >> 0x20);
      }
    }
    else {
      FUN_18002ff80(param_1,(longlong)param_2,local_res18,0 < iVar5,
                    CONCAT44(in_stack_ffffffffffffff3c,in_stack_ffffffffffffff38),0);
    }
    goto LAB_18002fc90;
  }
LAB_18002ff23:
  puVar10 = &DAT_1800847c4;
  if (local_a0 != (byte *)&DAT_1800847c4) {
    free(local_a0);
    puVar10 = extraout_RAX;
  }
  return CONCAT71((int7)((ulonglong)puVar10 >> 8),1);
LAB_18002ff12:
  *(undefined8 *)(param_1[2] + 0x40) = 0;
  goto LAB_18002ff23;
}


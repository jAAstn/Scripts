// rea decompile_all
// name: FUN_180059a60
// address: 0x180059a60
// body: available
// range: 0x180059a60-0x180059e44 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_180059a60(undefined8 param_1,longlong *param_2,longlong *param_3)

{
  char cVar1;
  uint uVar2;
  byte *pbVar3;
  uint uVar4;
  int iVar5;
  uint uVar6;
  uint uVar7;
  int iVar8;
  uint *puVar9;
  undefined4 extraout_var;
  undefined4 extraout_var_00;
  undefined4 extraout_var_01;
  uint *extraout_RAX;
  undefined4 extraout_var_02;
  undefined4 extraout_var_03;
  int iVar10;
  uint uVar11;
  uint uVar12;
  char *pcVar13;
  char *pcVar14;
  byte bVar15;
  uint uVar16;
  uint uVar17;
  short sVar18;
  short sVar19;
  ulonglong uVar20;
  short local_88 [4];
  uint local_80;
  int iStack_7c;
  undefined8 local_78;
  char *local_70;
  byte *local_68;
  undefined *local_60;
  undefined2 local_58;
  byte *local_50;
  undefined *local_48;
  undefined *local_40;
  char *local_38;
  
  FUN_18000c650(&local_80,param_2,'\0');
  puVar9 = FUN_18000c650((uint *)&local_78,param_3,'\0');
  if ((0 < iStack_7c) && (iVar5 = local_78._4_4_, 0 < local_78._4_4_)) {
    iVar10 = iStack_7c + local_80;
    puVar9 = (uint *)0x0;
    uVar4 = (uint)local_78;
    if ((-1 < iVar10) &&
       (puVar9 = (uint *)(ulonglong)(iVar10 + 0xfU), iVar10 + 0xfU <= *(uint *)(param_2 + 1))) {
      iVar10 = strncmp((char *)((longlong)iVar10 + *param_2),&DAT_18008af20,0xf);
      puVar9 = (uint *)CONCAT44(extraout_var,iVar10);
      if (iVar10 == 0) {
        iVar10 = uVar4 + iVar5;
        puVar9 = (uint *)0x0;
        if ((-1 < iVar10) &&
           (puVar9 = (uint *)(ulonglong)(iVar10 + 0xfU), iVar10 + 0xfU <= *(uint *)(param_3 + 1))) {
          iVar10 = strncmp((char *)((longlong)iVar10 + *param_3),&DAT_18008af20,0xf);
          puVar9 = (uint *)CONCAT44(extraout_var_00,iVar10);
          if (iVar10 == 0) {
            local_68 = (byte *)&DAT_180089844;
            local_60 = (undefined *)0x0;
            sVar18 = 0;
            local_58 = 0;
            FUN_18000cf30(&local_68,param_2,"sabr");
            local_88[0] = 0;
            if (((uint)local_60 != 0) &&
               (iVar10 = FUN_18000f8d0(local_68,local_88,(uint)local_60), iVar10 != 0)) {
              sVar18 = local_88[0];
            }
            if (local_68 != (byte *)&DAT_180089844) {
              free(local_68);
            }
            local_68 = (byte *)&DAT_180089844;
            local_60 = (undefined *)0x0;
            local_58 = 0;
            puVar9 = (uint *)FUN_18000cf30(&local_68,param_3,"sabr");
            local_88[0] = 0;
            sVar19 = 0;
            if ((uint)local_60 != 0) {
              iVar10 = FUN_18000f8d0(local_68,local_88,(uint)local_60);
              puVar9 = (uint *)CONCAT44(extraout_var_01,iVar10);
              if (iVar10 != 0) {
                sVar19 = local_88[0];
              }
            }
            if (local_68 != (byte *)&DAT_180089844) {
              free(local_68);
              puVar9 = extraout_RAX;
            }
            if (sVar18 == sVar19) {
              local_68 = &DAT_180077bcc;
              local_60 = &DAT_18007b1a4;
              uVar20 = 3;
              if (sVar18 != 0) {
                uVar20 = 1;
              }
              local_50 = &DAT_18007b1a8;
              local_48 = &DAT_18007ac78;
              local_40 = &DAT_18007b1ac;
              local_38 = "xtags";
              local_78 = &local_68;
              if (sVar18 == 0) {
                local_78 = &local_50;
              }
              local_78 = local_78 + uVar20;
              while( true ) {
                pbVar3 = *local_78;
                uVar6 = FUN_18000c980(param_2,(char *)pbVar3);
                uVar7 = FUN_18000c980(param_3,(char *)pbVar3);
                puVar9 = (uint *)CONCAT44(extraout_var_02,uVar7);
                bVar15 = -(char)((int)uVar6 >> 0x1f);
                if (bVar15 != (byte)(uVar7 >> 0x1f)) break;
                iVar10 = (int)uVar20;
                if (bVar15 == 0) {
                  uVar2 = *(uint *)(param_2 + 1);
                  local_70 = (char *)(*param_2 + (longlong)(int)uVar6);
                  for (pcVar13 = local_70; pcVar13 < (char *)(*param_2 + (ulonglong)uVar2);
                      pcVar13 = pcVar13 + 1) {
                    cVar1 = *pcVar13;
                    if (cVar1 == '&') {
                      iVar8 = 0;
                    }
                    else if (cVar1 == ';') {
                      iVar8 = 1;
                    }
                    else {
                      iVar8 = 2;
                      if (cVar1 != '#') {
                        iVar8 = -1;
                      }
                    }
                    if (-1 < iVar8) {
                      uVar11 = (int)pcVar13 - (int)*param_2;
                      goto LAB_180059d18;
                    }
                  }
                  uVar11 = 0xffffffff;
LAB_180059d18:
                  uVar17 = uVar2;
                  if (-1 < (int)uVar11) {
                    uVar17 = uVar11;
                  }
                  uVar11 = *(uint *)(param_3 + 1);
                  pcVar13 = (char *)(*param_3 + (longlong)(int)uVar7);
                  for (pcVar14 = pcVar13; pcVar14 < (char *)(*param_3 + (ulonglong)uVar11);
                      pcVar14 = pcVar14 + 1) {
                    cVar1 = *pcVar14;
                    if (cVar1 == '&') {
                      iVar8 = 0;
                    }
                    else if (cVar1 == ';') {
                      iVar8 = 1;
                    }
                    else {
                      iVar8 = 2;
                      if (cVar1 != '#') {
                        iVar8 = -1;
                      }
                    }
                    if (-1 < iVar8) {
                      uVar12 = (int)pcVar14 - (int)*param_3;
                      goto LAB_180059d85;
                    }
                  }
                  uVar12 = 0xffffffff;
LAB_180059d85:
                  puVar9 = (uint *)0x0;
                  uVar16 = uVar11;
                  if (-1 < (int)uVar12) {
                    uVar16 = uVar12;
                  }
                  if (((uVar17 - uVar6 != uVar16 - uVar7) || (uVar2 < uVar6)) || (uVar11 < uVar7))
                  break;
                  iVar8 = strncmp(local_70,pcVar13,(ulonglong)(uVar17 - uVar6));
                  puVar9 = (uint *)CONCAT44(extraout_var_03,iVar8);
                  if (iVar8 != 0) break;
                }
                else if (iVar10 < 1) {
                  if (iVar10 < 0) goto LAB_180059cb6;
                  goto LAB_180059dec;
                }
                local_78 = local_78 + -1;
                uVar20 = (ulonglong)(iVar10 - 1U);
                if ((int)(iVar10 - 1U) < 0) {
                  return CONCAT71((int7)((ulonglong)local_78 >> 8),1);
                }
              }
            }
            goto LAB_180059e22;
          }
        }
      }
    }
LAB_180059dec:
    if (((local_80 == uVar4) && (iStack_7c == iVar5)) &&
       (puVar9 = (uint *)FUN_18000b9c0(param_2,param_3,'\x01',0,1,&DAT_18008ab00),
       (char)puVar9 != '\0')) {
LAB_180059cb6:
      return CONCAT71((int7)((ulonglong)puVar9 >> 8),1);
    }
  }
LAB_180059e22:
  return (ulonglong)puVar9 & 0xffffffffffffff00;
}


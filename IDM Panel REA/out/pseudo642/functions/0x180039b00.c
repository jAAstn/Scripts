// rea decompile_all
// name: FUN_180039b00
// address: 0x180039b00
// body: available
// range: 0x180039b00-0x18003a116 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180039b00(longlong param_1,int *param_2,uint param_3,longlong param_4)

{
  byte bVar1;
  int *piVar2;
  uint uVar3;
  uint uVar4;
  size_t sVar5;
  ulonglong *puVar6;
  ulonglong uVar7;
  byte *pbVar8;
  byte *pbVar9;
  byte *pbVar10;
  byte *pbVar11;
  LPCWSTR pWVar12;
  ulonglong uVar13;
  int iVar14;
  undefined7 uVar16;
  undefined8 uVar15;
  uint uVar17;
  char cVar18;
  uint uVar19;
  uint local_res10 [2];
  uint local_res18 [2];
  longlong local_res20;
  undefined8 in_stack_ffffffffffffff68;
  undefined8 in_stack_ffffffffffffff70;
  float fVar20;
  undefined8 in_stack_ffffffffffffff78;
  ulonglong *puVar21;
  byte local_78 [4];
  int local_74;
  undefined1 local_70 [8];
  undefined8 local_68;
  undefined1 local_60 [8];
  undefined8 local_58;
  undefined1 local_50 [8];
  undefined8 local_48;
  
  if (((param_3 < 2) || ((char)*param_2 != '\"')) ||
     (*(char *)((ulonglong)(param_3 - 1) + (longlong)param_2) != '\"')) {
    cVar18 = '\0';
  }
  else {
    cVar18 = '\x01';
  }
  uVar4 = param_3 - 2;
  piVar2 = (int *)((longlong)param_2 + 1);
  if (cVar18 == '\0') {
    uVar4 = param_3;
    piVar2 = param_2;
  }
  uVar19 = 0;
  local_res20 = param_4;
  if ((0xb < uVar4) && (*piVar2 == 0x2347534d)) {
    pbVar8 = (byte *)(piVar2 + 1);
    uVar16 = (undefined7)((ulonglong)param_4 >> 8);
    uVar3 = FUN_18000f650(pbVar8,(int *)local_res10,uVar4 - 4,10);
    if (uVar3 != 0) {
      if (pbVar8[uVar3] == 0x23) {
        uVar17 = (uVar4 - 4) - (uVar3 + 1);
        pbVar8 = pbVar8 + (uVar3 + 1);
        uVar4 = FUN_18000f650(pbVar8,&local_74,uVar17,10);
        if (uVar4 != 0) {
          if (pbVar8[uVar4] == 0x23) {
            uVar17 = uVar17 - (uVar4 + 1);
            pbVar8 = pbVar8 + (uVar4 + 1);
            uVar4 = FUN_18000f650(pbVar8,(int *)local_78,uVar17,10);
            if (uVar4 != 0) {
              if (pbVar8[uVar4] == 0x23) {
                uVar17 = uVar17 - (uVar4 + 1);
                uVar13 = (ulonglong)uVar17;
                uVar15 = CONCAT71(uVar16,10);
                uVar3 = FUN_18000f650(pbVar8 + (uVar4 + 1),(int *)local_res18,uVar17,10);
                fVar20 = (float)in_stack_ffffffffffffff78;
                if (uVar3 != 0) {
                  pbVar9 = pbVar8 + (uVar4 + 1) + uVar3;
                  pbVar8 = pbVar9 + (uVar17 - uVar3);
                  pbVar10 = pbVar9;
                  pbVar11 = pbVar9;
                  if (pbVar9 < pbVar8) {
                    do {
                      if (*pbVar10 == 0x2c) {
                        if (pbVar10 == (byte *)0x0) goto LAB_180039c47;
                        goto LAB_180039c95;
                      }
                      pbVar10 = pbVar10 + 1;
                    } while (pbVar10 < pbVar8);
                  }
                  else {
LAB_180039c47:
                    if (pbVar8 <= pbVar9) goto LAB_180039c5d;
                  }
                  do {
                    if (*pbVar11 == 0x3b) {
                      pbVar10 = pbVar11;
                      if (pbVar11 != (byte *)0x0) goto LAB_180039c95;
                      break;
                    }
                    pbVar11 = pbVar11 + 1;
                  } while (pbVar11 < pbVar8);
                }
              }
            }
          }
        }
      }
    }
  }
LAB_180039c5d:
  FUN_180038260(param_1,'\x01');
  FUN_180037dc0(param_1);
  return;
LAB_180039c95:
  if (pbVar9 < pbVar10) {
    bVar1 = *pbVar9;
    pbVar8 = pbVar9;
    while (bVar1 == 0x3a) {
      sVar5 = strspn((char *)(pbVar8 + 1),"0123456789.-");
      fVar20 = (float)in_stack_ffffffffffffff78;
      uVar19 = uVar19 + 1;
      pbVar8 = pbVar8 + 1 + (sVar5 & 0xffffffff);
      param_4 = local_res20;
      bVar1 = *pbVar8;
    }
    if (pbVar8 != pbVar10) goto LAB_180039c5d;
  }
  pbVar9 = pbVar9 + 1;
  pWVar12 = (LPCWSTR)(pbVar10 + 1);
  uVar4 = ((int)pbVar9 - (int)pWVar12) + -1 + (uVar17 - uVar3);
  uVar7 = (ulonglong)uVar4;
  if (param_4 != 0) {
    if (*(longlong *)(param_1 + 0x40) != 0) goto LAB_180039c5d;
    if (local_74 != 0xd) {
      puVar21 = (ulonglong *)local_70;
      puVar6 = (ulonglong *)local_50;
      goto LAB_180039d21;
    }
  }
  iVar14 = (int)uVar15;
  if (*(char *)(param_1 + 0x3f0) == '\0') {
    if (local_74 == 2) {
      if (3 < uVar19) {
        *(undefined1 *)(param_1 + 0x3f0) = 1;
        FUN_18003adc0(param_1,(ulonglong)local_res10[0],local_78[0],local_res18[0],(char *)pbVar9,
                      pWVar12,uVar4,cVar18);
        return;
      }
    }
    else if (local_74 == 0x11) {
      if (1 < uVar19) {
        FUN_18003ad60(param_1,uVar7,uVar13,iVar14,(char *)pbVar9);
        return;
      }
    }
    else {
      if (local_74 == 0x65) {
        *(undefined1 *)(param_1 + 0x3f0) = 3;
        FUN_18003a910(param_1,local_res10[0],uVar13,(ulonglong)local_res18[0]);
        return;
      }
      if ((local_74 == 0x96) && (2 < uVar19)) {
        *(undefined1 *)(param_1 + 0x3f0) = 2;
        FUN_180041130(param_1,local_res10[0],(char)uVar13,(ulonglong)local_res18[0],(char *)pbVar9,
                      in_stack_ffffffffffffff70,fVar20);
        return;
      }
    }
  }
  else {
    switch(local_74) {
    case 1:
      if (uVar19 != 0) {
        FUN_18003ac00(param_1,uVar7,0,local_res18[0],(char *)pbVar9,pWVar12,uVar4);
        return;
      }
      break;
    default:
      if ((local_res18[0] & 1) == 0) {
        return;
      }
      puVar21 = (ulonglong *)local_50;
      puVar6 = (ulonglong *)local_70;
LAB_180039d21:
      local_48 = 0;
      local_50[0] = 0;
      local_58 = 0;
      local_60[0] = 0;
      local_68 = 0;
      local_70[0] = 0;
      FUN_1800401a0(param_1,local_res10[0],0,0,puVar6,(ulonglong *)local_60,puVar21);
      return;
    case 5:
      if (uVar19 != 0) {
        FUN_18003b560(param_1,uVar7,0x180000000,local_res18[0],(char *)pbVar9,
                      in_stack_ffffffffffffff70,(int)fVar20);
        return;
      }
      break;
    case 6:
      if (6 < uVar19) {
        FUN_18003b6a0(param_1,local_res10[0],local_78[0],local_res18[0],(char *)pbVar9,pWVar12,uVar4
                     );
        return;
      }
      break;
    case 7:
      if (4 < uVar19) {
        FUN_18003bbd0(param_1,uVar7,0,local_res18[0],(char *)pbVar9);
        return;
      }
      break;
    case 8:
      if (uVar19 != 0) {
        FUN_18003bd00(param_1,uVar7,0,local_res18[0],(char *)pbVar9);
        return;
      }
      break;
    case 9:
      if (5 < uVar19) {
        FUN_18003bde0(param_1,uVar4,0x180000000,(ulonglong)local_res18[0],(char *)pbVar9);
        return;
      }
      break;
    case 10:
      if (5 < uVar19) {
        FUN_18003c100(param_1,uVar4,0,local_res18[0],(char *)pbVar9,in_stack_ffffffffffffff70,fVar20
                     );
        return;
      }
      break;
    case 0xd:
      if (5 < uVar19) {
        FUN_18003c320(param_1,local_res10[0],local_78[0],local_res18[0],(char *)pbVar9,pWVar12,uVar4
                      ,param_4);
        return;
      }
      break;
    case 0xe:
      FUN_18003c770(param_1,local_res10[0],(ulonglong)local_78[0],(ulonglong)local_res18[0],
                    (char *)pbVar9,pWVar12,uVar4);
      return;
    case 0xf:
      if (uVar19 != 0) {
        FUN_18003dbb0(param_1,local_res10[0],0,(byte)local_res18[0],(char *)pbVar9,pWVar12,uVar4);
        return;
      }
      break;
    case 0x10:
      if (1 < uVar19) {
        FUN_18003de30(param_1,uVar4,0,local_res18[0],(char *)pbVar9,pWVar12,uVar4);
        return;
      }
      break;
    case 0x13:
      if (2 < uVar19) {
        FUN_18003e5f0(param_1,uVar4,'\0',uVar15,(char *)pbVar9,pWVar12,uVar4);
        return;
      }
      break;
    case 0x15:
      if (4 < uVar19) {
        FUN_18003e970(param_1,uVar7,0,iVar14,(char *)pbVar9,pWVar12,uVar4);
        return;
      }
      break;
    case 0x17:
      if (3 < uVar19) {
        FUN_18003ebc0(param_1,(ulonglong)local_res10[0],local_78[0],local_res18[0],(char *)pbVar9,
                      pWVar12,uVar4);
        return;
      }
      break;
    case 100:
      FUN_18003a730(param_1,(ulonglong)local_res10[0],0x180000000,(byte)local_res18[0],
                    in_stack_ffffffffffffff68,pWVar12,uVar4);
      return;
    case 0x98:
      if (1 < uVar19) {
        FUN_180041250(param_1,local_res10[0],0x180000000,local_res18[0],(char *)pbVar9,pWVar12,uVar4
                     );
        return;
      }
      break;
    case 0x99:
      if (uVar19 != 0) {
        FUN_180041400(param_1,local_res10[0],0,uVar15,(char *)pbVar9);
        return;
      }
      break;
    case 0x9b:
      FUN_180041560(param_1,local_res10[0],0x180000000,iVar14,(char *)pbVar9,pWVar12,uVar4);
      return;
    }
  }
  goto LAB_180039c5d;
}


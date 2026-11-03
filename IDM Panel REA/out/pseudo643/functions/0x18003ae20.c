// rea decompile_all
// name: FUN_18003ae20
// address: 0x18003ae20
// body: available
// range: 0x18003ae20-0x18003b3f9 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_18003ae20(longlong *param_1,int *param_2,uint param_3,longlong *param_4)

{
  byte bVar1;
  int *piVar2;
  uint uVar3;
  uint uVar4;
  size_t sVar5;
  ulonglong uVar6;
  byte *pbVar7;
  byte *pbVar8;
  byte *pbVar9;
  byte *pbVar10;
  LPCWSTR pWVar11;
  ulonglong uVar12;
  int iVar13;
  undefined7 uVar15;
  undefined8 uVar14;
  uint uVar16;
  char cVar17;
  uint uVar18;
  uint local_res10 [2];
  uint local_res18 [2];
  longlong *local_res20;
  undefined8 in_stack_ffffffffffffff98;
  undefined8 in_stack_ffffffffffffffa0;
  float in_stack_ffffffffffffffa8;
  byte local_48 [4];
  int local_44 [3];
  
  if (((param_3 < 2) || ((char)*param_2 != '\"')) ||
     (*(char *)((ulonglong)(param_3 - 1) + (longlong)param_2) != '\"')) {
    cVar17 = '\0';
  }
  else {
    cVar17 = '\x01';
  }
  uVar4 = param_3 - 2;
  piVar2 = (int *)((longlong)param_2 + 1);
  if (cVar17 == '\0') {
    uVar4 = param_3;
    piVar2 = param_2;
  }
  uVar18 = 0;
  local_res20 = param_4;
  if ((0xb < uVar4) && (*piVar2 == 0x2347534d)) {
    pbVar7 = (byte *)(piVar2 + 1);
    uVar15 = (undefined7)((ulonglong)param_4 >> 8);
    uVar3 = FUN_18000f360(pbVar7,(int *)local_res10,uVar4 - 4,10);
    if (uVar3 != 0) {
      if (pbVar7[uVar3] == 0x23) {
        uVar16 = (uVar4 - 4) - (uVar3 + 1);
        pbVar7 = pbVar7 + (uVar3 + 1);
        uVar4 = FUN_18000f360(pbVar7,local_44,uVar16,10);
        if (uVar4 != 0) {
          if (pbVar7[uVar4] == 0x23) {
            uVar16 = uVar16 - (uVar4 + 1);
            pbVar7 = pbVar7 + (uVar4 + 1);
            uVar4 = FUN_18000f360(pbVar7,(int *)local_48,uVar16,10);
            if (uVar4 != 0) {
              if (pbVar7[uVar4] == 0x23) {
                uVar16 = uVar16 - (uVar4 + 1);
                uVar12 = (ulonglong)uVar16;
                uVar14 = CONCAT71(uVar15,10);
                uVar3 = FUN_18000f360(pbVar7 + (uVar4 + 1),(int *)local_res18,uVar16,10);
                if (uVar3 != 0) {
                  pbVar8 = pbVar7 + (uVar4 + 1) + uVar3;
                  pbVar7 = pbVar8 + (uVar16 - uVar3);
                  pbVar9 = pbVar8;
                  pbVar10 = pbVar8;
                  if (pbVar8 < pbVar7) {
                    do {
                      if (*pbVar9 == 0x2c) {
                        if (pbVar9 == (byte *)0x0) goto LAB_18003af5b;
                        goto LAB_18003afa2;
                      }
                      pbVar9 = pbVar9 + 1;
                    } while (pbVar9 < pbVar7);
                  }
                  else {
LAB_18003af5b:
                    if (pbVar7 <= pbVar8) goto LAB_18003af70;
                  }
                  do {
                    if (*pbVar10 == 0x3b) {
                      pbVar9 = pbVar10;
                      if (pbVar10 != (byte *)0x0) goto LAB_18003afa2;
                      break;
                    }
                    pbVar10 = pbVar10 + 1;
                  } while (pbVar10 < pbVar7);
                }
              }
            }
          }
        }
      }
    }
  }
LAB_18003af70:
  FUN_1800395e0((longlong)param_1,'\x01');
  FUN_180039110((longlong)param_1);
  return;
LAB_18003afa2:
  if (pbVar8 < pbVar9) {
    bVar1 = *pbVar8;
    pbVar7 = pbVar8;
    while (bVar1 == 0x3a) {
      sVar5 = strspn((char *)(pbVar7 + 1),"0123456789.-");
      uVar18 = uVar18 + 1;
      pbVar7 = pbVar7 + 1 + (sVar5 & 0xffffffff);
      param_4 = local_res20;
      bVar1 = *pbVar7;
    }
    if (pbVar7 != pbVar9) goto LAB_18003af70;
  }
  pbVar8 = pbVar8 + 1;
  pWVar11 = (LPCWSTR)(pbVar9 + 1);
  uVar4 = ((int)pbVar8 - (int)pWVar11) + -1 + (uVar16 - uVar3);
  uVar6 = (ulonglong)uVar4;
  if (param_4 != (longlong *)0x0) {
    if (param_1[0x83] != 0) goto LAB_18003af70;
    if (local_44[0] != 0xd) goto LAB_18003b32d;
  }
  iVar13 = (int)uVar14;
  if ((char)param_1[0x57] == '\0') {
    if (local_44[0] == 2) {
      if (3 < uVar18) {
        *(undefined1 *)(param_1 + 0x57) = 1;
        FUN_18003c130((longlong)param_1,(ulonglong)local_res10[0],local_48[0],local_res18[0],
                      (char *)pbVar8,pWVar11,uVar4,cVar17);
        return;
      }
    }
    else if (local_44[0] == 0x11) {
      if (1 < uVar18) {
        FUN_18003c0d0((longlong)param_1,uVar6,uVar12,iVar13,(char *)pbVar8);
        return;
      }
    }
    else {
      if (local_44[0] == 0x65) {
        *(undefined1 *)(param_1 + 0x57) = 3;
        FUN_18003bc20((longlong)param_1,local_res10[0],uVar12,local_res18[0]);
        return;
      }
      if ((local_44[0] == 0x96) && (2 < uVar18)) {
        *(undefined1 *)(param_1 + 0x57) = 2;
        FUN_180042a50(param_1,local_res10[0],(char)uVar12,(ulonglong)local_res18[0],(char *)pbVar8,
                      in_stack_ffffffffffffffa0,in_stack_ffffffffffffffa8);
        return;
      }
    }
  }
  else {
    switch(local_44[0]) {
    case 1:
      if (uVar18 != 0) {
        FUN_18003bf70((longlong)param_1,uVar6,0,local_res18[0],(char *)pbVar8,pWVar11,uVar4);
        return;
      }
      break;
    default:
      if ((local_res18[0] & 1) == 0) {
        return;
      }
LAB_18003b32d:
      (**(code **)(*param_1 + 8))(param_1,local_res10[0],0);
      return;
    case 5:
      if (uVar18 != 0) {
        FUN_18003c910((longlong)param_1,uVar6,0x180000000,local_res18[0],(char *)pbVar8,
                      in_stack_ffffffffffffffa0,(int)in_stack_ffffffffffffffa8);
        return;
      }
      break;
    case 6:
      if (6 < uVar18) {
        FUN_18003ca50(param_1,local_res10[0],local_48[0],local_res18[0],(char *)pbVar8,pWVar11,uVar4
                     );
        return;
      }
      break;
    case 7:
      if (4 < uVar18) {
        FUN_18003cf60((longlong)param_1,uVar6,0,local_res18[0],(char *)pbVar8);
        return;
      }
      break;
    case 8:
      if (uVar18 != 0) {
        FUN_18003d090((longlong)param_1,uVar6,0,local_res18[0],(char *)pbVar8);
        return;
      }
      break;
    case 9:
      if (5 < uVar18) {
        FUN_18003d170((longlong)param_1,uVar4,0x180000000,(ulonglong)local_res18[0],(char *)pbVar8);
        return;
      }
      break;
    case 10:
      if (5 < uVar18) {
        FUN_18003d490((longlong)param_1,uVar4,0,local_res18[0],(char *)pbVar8,
                      in_stack_ffffffffffffffa0,in_stack_ffffffffffffffa8);
        return;
      }
      break;
    case 0xd:
      if (5 < uVar18) {
        FUN_18003d6b0(param_1,local_res10[0],local_48[0],local_res18[0],(char *)pbVar8,pWVar11,uVar4
                      ,param_4);
        return;
      }
      break;
    case 0xe:
      FUN_18003dad0(param_1,local_res10[0],(ulonglong)local_48[0],(ulonglong)local_res18[0],
                    (char *)pbVar8,pWVar11,uVar4);
      return;
    case 0xf:
      if (uVar18 != 0) {
        FUN_18003ee60((longlong)param_1,local_res10[0],0,(byte)local_res18[0],(char *)pbVar8,pWVar11
                      ,uVar4);
        return;
      }
      break;
    case 0x10:
      if (1 < uVar18) {
        FUN_18003f0b0((longlong)param_1,uVar4,0,local_res18[0],(char *)pbVar8,pWVar11,uVar4);
        return;
      }
      break;
    case 0x13:
      if (2 < uVar18) {
        FUN_18003f8f0((longlong)param_1,uVar4,'\0',uVar14,(char *)pbVar8,pWVar11,uVar4);
        return;
      }
      break;
    case 0x15:
      if (4 < uVar18) {
        FUN_18003fc70((longlong)param_1,uVar6,0,iVar13,(char *)pbVar8,pWVar11,uVar4);
        return;
      }
      break;
    case 0x17:
      if (3 < uVar18) {
        FUN_18003fec0((longlong)param_1,(ulonglong)local_res10[0],local_48[0],local_res18[0],
                      (char *)pbVar8,pWVar11,uVar4);
        return;
      }
      break;
    case 100:
      FUN_18003ba40((longlong)param_1,(ulonglong)local_res10[0],0x180000000,(byte)local_res18[0],
                    in_stack_ffffffffffffff98,pWVar11,uVar4);
      return;
    case 0x98:
      if (1 < uVar18) {
        FUN_180042b20(param_1,local_res10[0],0x180000000,local_res18[0],(char *)pbVar8,pWVar11,uVar4
                     );
        return;
      }
      break;
    case 0x99:
      if (uVar18 != 0) {
        FUN_180042c60(param_1,local_res10[0],0,uVar14,(char *)pbVar8);
        return;
      }
      break;
    case 0x9b:
      FUN_180042db0(param_1,local_res10[0],0x180000000,iVar13,(char *)pbVar8,pWVar11,uVar4);
      return;
    case 0x9d:
      FUN_180042ee0(param_1,local_res10[0],0x180000000,local_res18[0]);
      return;
    case 0x9e:
      FUN_180042f40(param_1,local_res10[0],0,local_res18[0],(char *)pbVar8,pWVar11,uVar4);
      return;
    }
  }
  goto LAB_18003af70;
}


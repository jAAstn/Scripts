// rea decompile_all
// name: FUN_18002e730
// address: 0x18002e730
// body: available
// range: 0x18002e730-0x18002ebdc inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_18002e730(longlong param_1,longlong *param_2)

{
  byte *_Str2;
  longlong lVar1;
  int iVar2;
  uint uVar3;
  uint uVar4;
  uint uVar5;
  uint uVar6;
  undefined4 extraout_var;
  ulonglong uVar7;
  undefined4 extraout_var_00;
  undefined4 extraout_var_01;
  undefined4 extraout_var_02;
  undefined4 extraout_var_03;
  longlong lVar8;
  undefined4 extraout_var_04;
  undefined4 extraout_var_05;
  char *pcVar9;
  byte *_Src;
  byte *pbVar10;
  uint uVar11;
  uint uVar12;
  ulonglong _Size;
  uint uVar13;
  longlong local_res18;
  longlong local_res20;
  uint in_stack_ffffffffffffff78;
  undefined4 in_stack_ffffffffffffff7c;
  undefined2 local_78;
  char local_76 [22];
  byte local_60 [32];
  
  pcVar9 = *(char **)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) + 0x120 + param_1);
  iVar2 = _strnicmp(pcVar9,"bytes",5);
  uVar7 = CONCAT44(extraout_var,iVar2);
  if (iVar2 == 0) {
    pcVar9 = pcVar9 + 5;
    uVar7 = strspn(pcVar9," \t");
    if ((int)uVar7 != 0) {
      _Src = (byte *)(pcVar9 + (uVar7 & 0xffffffff));
      uVar3 = FUN_18000f6c0(_Src,&local_res18,0);
      uVar7 = CONCAT44(extraout_var_00,uVar3);
      if ((uVar3 - 1 < 0xf) && (pbVar10 = _Src + uVar3, *pbVar10 == 0x2d)) {
        _Str2 = pbVar10 + 1;
        uVar4 = FUN_18000f6c0(pbVar10 + 1,&local_res20,0);
        uVar7 = CONCAT44(extraout_var_01,uVar4);
        _Size = (ulonglong)uVar4;
        if ((uVar4 - 1 < 0xf) && ((pbVar10[_Size + 1] == 0x2f && (local_res18 <= local_res20)))) {
          uVar5 = FUN_18000f6c0(pbVar10 + _Size + 2,param_2,0);
          uVar7 = CONCAT44(extraout_var_02,uVar5);
          if (uVar5 < 0x10) {
            if (*(int *)(param_1 + 0xbc) == 0xce) {
              uVar7 = (ulonglong)*(int *)(*(longlong *)(param_1 + 8) + 0xc);
              if ((*(int *)(uVar7 + 0x110 + param_1) == 0) && (local_res20 < *param_2)) {
                in_stack_ffffffffffffff78 = in_stack_ffffffffffffff78 & 0xffffff00;
                uVar5 = FUN_180006aa0((longlong *)
                                      ((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0x70 +
                                      param_1),0x3f,0,0xffffffff,'\0');
                uVar7 = 0;
                if (-1 < (int)uVar5) {
                  memcpy(local_60 + 1,_Src,(ulonglong)uVar3);
                  memcpy((void *)((longlong)&local_78 + 1),_Str2,_Size);
                  local_78 = CONCAT11(local_78._1_1_,0x3d);
                  local_60[0] = 0x3d;
                  local_76[(ulonglong)(uVar4 + 1) - 2] = '\0';
                  local_60[uVar3 + 1] = 0;
                  iVar2 = FUN_180006bd0((longlong *)
                                        ((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0x70 +
                                        param_1),local_60,uVar5,0xffffffff,
                                        CONCAT44(in_stack_ffffffffffffff7c,in_stack_ffffffffffffff78
                                                ),'\0');
                  uVar7 = CONCAT44(extraout_var_03,iVar2);
                  if (-1 < iVar2) {
                    while( true ) {
                      uVar13 = iVar2 + 1;
                      lVar8 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8);
                      uVar12 = uVar13 + uVar3;
                      uVar7 = (ulonglong)uVar12;
                      uVar6 = *(uint *)(lVar8 + 0x78 + param_1);
                      lVar8 = lVar8 + param_1;
                      if (uVar6 == uVar12) break;
                      lVar1 = *(longlong *)(lVar8 + 0x70);
                      if (*(char *)(uVar7 + lVar1) == '&') break;
                      uVar12 = uVar12 + 1;
                      if (*(char *)(uVar7 + lVar1) == '-') {
                        uVar11 = uVar12 + uVar4;
                        if ((((uVar6 != uVar11) && (*(char *)((ulonglong)uVar11 + lVar1) != '&')) ||
                            (_Str2 == (byte *)0x0)) ||
                           ((((int)uVar12 < 0 || (uVar6 < uVar11)) ||
                            (iVar2 = strncmp((char *)((int)uVar12 + lVar1),(char *)_Str2,_Size),
                            iVar2 != 0)))) goto LAB_18002ea7d;
                        local_78 = L'ⴰ';
                        iVar2 = FUN_18000f940(local_76,*param_2 - 1);
                        uVar5 = iVar2 + 2;
                        FUN_180006ed0((longlong *)
                                      ((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0x70 +
                                      param_1),uVar13,uVar11 - uVar13);
                        uVar3 = uVar13;
                        goto LAB_18002ebaa;
                      }
LAB_18002ea7d:
                      iVar2 = FUN_180006bd0((longlong *)
                                            ((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) +
                                             0x70 + param_1),local_60,uVar12,0xffffffff,
                                            CONCAT44(in_stack_ffffffffffffff7c,
                                                     in_stack_ffffffffffffff78),'\0');
                      if (iVar2 < 0) {
                        return CONCAT71((int7)(CONCAT44(extraout_var_04,iVar2) >> 8),1);
                      }
                    }
                    if (local_res18 < 100) {
                      uVar6 = FUN_180006c60((undefined8 *)(lVar8 + 0x70),0x26,uVar13);
                      if (((int)uVar6 < 0) || (uVar6 < uVar5)) {
                        uVar6 = uVar5 + 1;
                      }
                      uVar11 = (uVar13 - uVar6) - 1;
                      if ((uVar11 < 5) ||
                         ((iVar2 = FUN_180006bd0((longlong *)(lVar8 + 0x70),(byte *)"begin",uVar6,
                                                 uVar11,CONCAT44(in_stack_ffffffffffffff7c,
                                                                 in_stack_ffffffffffffff78),'\0'),
                          iVar2 < 0 &&
                          (iVar2 = FUN_180006bd0((longlong *)
                                                 ((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8)
                                                  + 0x70 + param_1),(byte *)"start",uVar6,uVar11,
                                                 CONCAT44(in_stack_ffffffffffffff7c,
                                                          in_stack_ffffffffffffff78),'\0'),
                          iVar2 < 0)))) goto LAB_18002ea7d;
                    }
                    iVar2 = FUN_180006bd0((longlong *)
                                          ((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0x70
                                          + param_1),(byte *)&local_78,uVar5,0xffffffff,
                                          CONCAT44(in_stack_ffffffffffffff7c,
                                                   in_stack_ffffffffffffff78),'\0');
                    uVar7 = CONCAT44(extraout_var_05,iVar2);
                    if (-1 < iVar2) {
                      uVar3 = iVar2 + 1;
                      uVar4 = uVar3 + uVar4;
                      lVar8 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8);
                      if ((*(uint *)(lVar8 + 0x78 + param_1) == uVar4) ||
                         (uVar7 = *(ulonglong *)(lVar8 + 0x70 + param_1),
                         *(char *)(uVar4 + uVar7) == '&')) {
                        uVar5 = FUN_18000f940((char *)&local_78,*param_2 - 1);
                        if (uVar13 < uVar3) {
                          uVar3 = iVar2 + 2 + (uVar13 - uVar12);
                        }
                        FUN_180006ed0((longlong *)
                                      ((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0x70 +
                                      param_1),uVar13,uVar12 - uVar13);
                        FUN_180006970((longlong *)
                                      ((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0x70 +
                                      param_1),uVar13,0,L"0",1,0);
                        FUN_180006ed0((longlong *)
                                      ((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0x70 +
                                      param_1),uVar3,uVar4 - uVar3);
LAB_18002ebaa:
                        uVar7 = FUN_180006970((longlong *)
                                              ((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) +
                                               0x70 + param_1),uVar3,0,&local_78,uVar5,0);
                      }
                    }
                  }
                }
              }
            }
            return CONCAT71((int7)(uVar7 >> 8),1);
          }
        }
      }
    }
  }
  return uVar7 & 0xffffffffffffff00;
}


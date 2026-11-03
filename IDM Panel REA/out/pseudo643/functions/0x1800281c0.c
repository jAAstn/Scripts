// rea decompile_all
// name: FUN_1800281c0
// address: 0x1800281c0
// body: available
// range: 0x1800281c0-0x1800289b7 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


uint FUN_1800281c0(longlong param_1,undefined8 param_2,undefined4 param_3)

{
  uint uVar1;
  uint uVar2;
  uint uVar3;
  int iVar4;
  ulonglong *puVar5;
  longlong *plVar6;
  longlong extraout_RAX;
  longlong lVar7;
  ulonglong uVar8;
  undefined *puVar9;
  ulonglong uVar10;
  longlong *plVar11;
  undefined8 *puVar12;
  LPCWSTR _Str1;
  undefined1 uVar13;
  char *_Dst;
  ulonglong uVar14;
  uint local_res8;
  uint uStackX_c;
  undefined8 local_res10;
  undefined4 local_res18;
  undefined8 local_res20;
  int local_a8 [2];
  int local_a0 [2];
  char *local_98;
  undefined8 local_90;
  ushort local_88;
  LPCWSTR local_80;
  undefined8 local_78;
  ushort local_70;
  undefined8 *local_68 [5];
  
  lVar7 = 0;
  *(undefined1 *)(param_1 + 0x32) = 0;
  local_res10 = param_2;
  local_res18 = param_3;
  if (-1 < *(int *)(param_1 + 0x50)) goto LAB_180028969;
  uVar13 = *(undefined1 *)(param_1 + 0x33);
  local_98 = (char *)&DAT_180089844;
  local_90 = 0;
  local_88 = local_88 & 0xff;
  puVar9 = &DAT_180089830;
  if (*(undefined **)(param_1 + 0x38) != (undefined *)0x0) {
    puVar9 = *(undefined **)(param_1 + 0x38);
  }
  FUN_18000b6b0((int *)&local_res8,"body",(longlong)puVar9,0,*(uint *)(param_1 + 0x40));
  uVar2 = uStackX_c;
  uVar3 = local_res8;
  uVar8 = (ulonglong)local_res8;
  uVar14 = (ulonglong)uStackX_c;
  local_88 = CONCAT11(local_88._1_1_,uVar13);
  _Dst = (char *)&DAT_180089844;
  if (((int)uStackX_c < 1) ||
     ((uStackX_c + 1 != 0 &&
      (uVar1 = FUN_180006060(&local_98,uStackX_c + 1), _Dst = local_98, uVar1 == 0)))) {
    local_90 = local_90 & 0xffffffff00000000;
    *_Dst = '\0';
  }
  else {
    local_90 = CONCAT44(local_90._4_4_,uVar2);
    _Dst[uVar14] = '\0';
    memcpy(_Dst,puVar9 + uVar8,uVar14);
  }
  uVar2 = 0xffffffff;
  if (0 < (int)uStackX_c) {
    uVar2 = uVar3;
  }
  *(uint *)(param_1 + 0x50) = uVar2;
  if (*(int *)((longlong)*(int *)(*(longlong *)(param_1 + 0x18) + 0xc) + 0x120 + param_1) == 0) {
    _Str1 = (LPCWSTR)&DAT_180089844;
    local_78 = 0;
    local_80 = (LPCWSTR)&DAT_180089844;
    uVar8 = 0;
    local_70 = 0x100;
LAB_1800282f0:
    uVar3 = *(uint *)(param_1 + 0x50);
    if ((int)uVar3 < 0) {
      uVar3 = *(uint *)(param_1 + 0x40);
    }
    uVar13 = *(undefined1 *)(param_1 + 0x33);
    puVar9 = &DAT_180089830;
    if (*(undefined **)(param_1 + 0x38) != (undefined *)0x0) {
      puVar9 = *(undefined **)(param_1 + 0x38);
    }
    FUN_18000b6b0((int *)&local_res20,"meta",(longlong)puVar9,uVar8,uVar3);
    uVar8 = local_res20;
    local_88 = CONCAT11(local_88._1_1_,uVar13);
    uVar14 = local_res20 >> 0x20;
    uVar3 = (uint)(local_res20 >> 0x20);
    if ((int)uVar3 < 1) {
LAB_18002837e:
      uVar14 = 0;
      local_90 = local_90 & 0xffffffff00000000;
      uVar3 = 0;
      *_Dst = '\0';
    }
    else {
      if (local_90._4_4_ < uVar3 + 1) {
        uVar2 = FUN_180006060(&local_98,uVar3 + 1);
        _Dst = local_98;
        uVar13 = (undefined1)local_88;
        if (uVar2 == 0) goto LAB_18002837e;
      }
      local_90 = CONCAT44(local_90._4_4_,uVar3);
      _Dst[uVar14] = '\0';
      memcpy(_Dst,puVar9 + (uVar8 & 0xffffffff),uVar14);
    }
    local_res8 = 0xffffffff;
    if (0 < local_res20._4_4_) {
      local_res8 = (uint)uVar8;
    }
    if ((int)local_res8 < 0) goto LAB_1800285dd;
    puVar5 = (ulonglong *)FUN_18000b7b0(local_a8,"http-equiv",_Dst,uVar3);
    local_70 = CONCAT11(local_70._1_1_,uVar13);
    uVar8 = *puVar5;
    uVar10 = uVar8 >> 0x20;
    iVar4 = (int)(uVar8 >> 0x20);
    if (0 < iVar4) {
      if ((local_78._4_4_ < iVar4 + 1U) &&
         (uVar3 = FUN_180006060(&local_80,iVar4 + 1U), _Str1 = local_80, uVar3 == 0))
      goto LAB_18002857a;
      local_78 = CONCAT44(local_78._4_4_,iVar4);
      *(char *)(uVar10 + (longlong)_Str1) = '\0';
      memcpy(_Str1,_Dst + (uVar8 & 0xffffffff),uVar10);
      iVar4 = FUN_180006cd0((longlong *)&local_80,0x26,0,0xffffffff,'\0');
      if (-1 < iVar4) {
        FUN_18000f1d0((longlong *)&local_80);
        uVar10 = local_78 & 0xffffffff;
        _Str1 = local_80;
      }
      if (((int)uVar10 != 0xc) || (iVar4 = _strnicmp((char *)_Str1,"content-type",0xc), iVar4 != 0))
      goto LAB_180028584;
      puVar5 = (ulonglong *)FUN_18000b7b0(local_a0,"content",_Dst,(uint)uVar14);
      local_70 = CONCAT11(local_70._1_1_,uVar13);
      uVar8 = *puVar5;
      uVar10 = uVar8 >> 0x20;
      iVar4 = (int)(uVar8 >> 0x20);
      if (0 < iVar4) {
        if ((local_78._4_4_ < iVar4 + 1U) &&
           (uVar3 = FUN_180006060(&local_80,iVar4 + 1U), _Str1 = local_80, uVar3 == 0))
        goto LAB_18002857a;
        local_78 = CONCAT44(local_78._4_4_,iVar4);
        *(char *)(uVar10 + (longlong)_Str1) = '\0';
        memcpy(_Str1,_Dst + (uVar8 & 0xffffffff),uVar10);
        iVar4 = FUN_180006cd0((longlong *)&local_80,0x26,0,0xffffffff,'\0');
        if (-1 < iVar4) {
          FUN_18000f1d0((longlong *)&local_80);
          uVar10 = local_78 & 0xffffffff;
          _Str1 = local_80;
        }
        if ((int)uVar10 == 0) goto LAB_180028584;
        plVar6 = FUN_18000d840((longlong *)local_68,&local_80,"charset",(byte *)0x0,'\x01');
        plVar11 = (longlong *)
                  ((longlong)*(int *)(*(longlong *)(param_1 + 0x18) + 0xc) + 0x118 + param_1);
        if ((undefined8 *)*plVar11 != &DAT_180089844) {
          free((undefined8 *)*plVar11);
        }
        *(char *)(plVar11 + 2) = (char)plVar6[2];
        iVar4 = *(int *)((longlong)plVar6 + 0xc);
        *(int *)((longlong)plVar11 + 0xc) = iVar4;
        if (iVar4 == 0) {
          *plVar11 = (longlong)&DAT_180089844;
          plVar11[1] = 0;
        }
        else {
          *plVar11 = *plVar6;
          *(int *)(plVar11 + 1) = (int)plVar6[1];
          plVar6[1] = 0;
          *plVar6 = (longlong)&DAT_180089844;
        }
        if (local_68[0] != &DAT_180089844) {
          free(local_68[0]);
        }
        lVar7 = (longlong)*(int *)(*(longlong *)(param_1 + 0x18) + 0xc);
        if ((*(int *)(lVar7 + 0x120 + param_1) == 5) &&
           (iVar4 = _strnicmp(*(char **)(lVar7 + 0x118 + param_1),"utf-8",5), iVar4 == 0)) {
          *(undefined1 *)(param_1 + 0x33) = 2;
        }
LAB_1800285dd:
        if (_Str1 != (LPCWSTR)&DAT_180089844) {
          free(_Str1);
        }
        goto LAB_1800285f2;
      }
    }
LAB_18002857a:
    *(char *)_Str1 = '\0';
    local_78 = local_78 & 0xffffffff00000000;
LAB_180028584:
    uVar8 = (ulonglong)(local_res8 + (uint)uVar14);
    goto LAB_1800282f0;
  }
LAB_1800285f2:
  if ((-1 < (int)*(uint *)(param_1 + 0x50)) &&
     ((lVar7 = (longlong)*(int *)(*(longlong *)(param_1 + 0x18) + 8),
      *(byte *)(lVar7 + 0xe0 + param_1) < 0x33 || (*(int *)(lVar7 + 0xd0 + param_1) == 0)))) {
    uVar13 = *(undefined1 *)(param_1 + 0x33);
    puVar9 = &DAT_180089830;
    if (*(undefined **)(param_1 + 0x38) != (undefined *)0x0) {
      puVar9 = *(undefined **)(param_1 + 0x38);
    }
    FUN_18000b6b0((int *)&local_res8,"title",(longlong)puVar9,0,*(uint *)(param_1 + 0x50));
    uVar2 = uStackX_c;
    uVar3 = local_res8;
    uVar8 = (ulonglong)local_res8;
    uVar14 = (ulonglong)uStackX_c;
    local_88 = CONCAT11(local_88._1_1_,uVar13);
    if ((int)uStackX_c < 1) {
LAB_18002869d:
      local_90 = local_90 & 0xffffffff00000000;
      uVar2 = 0;
      *_Dst = '\0';
    }
    else {
      if ((local_90._4_4_ < uStackX_c + 1) &&
         (uVar1 = FUN_180006060(&local_98,uStackX_c + 1), _Dst = local_98, uVar1 == 0))
      goto LAB_18002869d;
      local_90 = CONCAT44(local_90._4_4_,uVar2);
      _Dst[uVar14] = '\0';
      memcpy(_Dst,puVar9 + uVar8,uVar14);
    }
    uVar8 = 0xffffffff;
    if (0 < (int)uStackX_c) {
      uVar8 = (ulonglong)uVar3;
    }
    if (uVar8 >> 0x1f == 0) {
      uVar2 = uVar2 + (int)uVar8;
      uVar3 = *(uint *)(param_1 + 0x50);
      if ((int)uVar3 < 0) {
        uVar3 = *(uint *)(param_1 + 0x40);
      }
      uVar13 = *(undefined1 *)(param_1 + 0x33);
      puVar9 = &DAT_180089830;
      if (*(undefined **)(param_1 + 0x38) != (undefined *)0x0) {
        puVar9 = *(undefined **)(param_1 + 0x38);
      }
      FUN_18000b6b0((int *)&local_res8,"/title",(longlong)puVar9,(ulonglong)uVar2,uVar3);
      uVar3 = local_res8;
      local_res20 = (ulonglong)local_res8;
      uVar8 = (ulonglong)uStackX_c;
      local_88 = CONCAT11(local_88._1_1_,uVar13);
      if ((int)uStackX_c < 1) {
LAB_180028755:
        *_Dst = '\0';
      }
      else {
        if ((local_90._4_4_ < uStackX_c + 1) &&
           (uVar1 = FUN_180006060(&local_98,uStackX_c + 1), _Dst = local_98, uVar1 == 0))
        goto LAB_180028755;
        _Dst[uVar8] = '\0';
        memcpy(_Dst,puVar9 + local_res20,uVar8);
      }
      uVar8 = 0xffffffff;
      if (0 < (int)uStackX_c) {
        uVar8 = (ulonglong)uVar3;
      }
      if (uVar8 >> 0x1f == 0) {
        puVar9 = &DAT_180089830;
        if (*(undefined **)(param_1 + 0x38) != (undefined *)0x0) {
          puVar9 = *(undefined **)(param_1 + 0x38);
        }
        uVar3 = (int)uVar8 - uVar2;
        local_70 = (ushort)*(byte *)(param_1 + 0x33);
        if ((int)uVar3 < 1) {
LAB_1800287d0:
          local_80 = (LPCWSTR)&DAT_180089844;
          local_78 = 0;
        }
        else {
          local_78._4_4_ = uVar3 + 0x10;
          local_80 = malloc((ulonglong)(uVar3 + 0x10));
          if (local_80 == (LPCWSTR)0x0) goto LAB_1800287d0;
          local_78 = CONCAT44(local_78._4_4_,uVar3);
          *(undefined1 *)((ulonglong)uVar3 + (longlong)local_80) = 0;
          memcpy(local_80,puVar9 + uVar2,(ulonglong)uVar3);
        }
        *(undefined1 *)((longlong)*(int *)(*(longlong *)(param_1 + 0x18) + 8) + 0xe0 + param_1) =
             0x32;
        FUN_18000f1d0((longlong *)&local_80);
        FUN_180007330((ulonglong *)&local_80);
        if (((*(char *)(param_1 + 0x33) == '\0') || (*(char *)(param_1 + 0x33) == '\x01')) &&
           (lVar7 = (longlong)*(int *)(*(longlong *)(param_1 + 0x18) + 0xc),
           *(int *)(lVar7 + 0x120 + param_1) != 0)) {
          local_98 = (char *)&DAT_180089844;
          local_90 = 0;
          local_88 = 0xff;
          FUN_1800060d0(&local_80,(longlong *)&local_98,(undefined8 *)(param_1 + 0x118 + lVar7));
          puVar12 = (undefined8 *)
                    ((longlong)*(int *)(*(longlong *)(param_1 + 0x18) + 8) + 200 + param_1);
          if ((undefined8 *)*puVar12 != &DAT_180089844) {
            free((void *)((longlong)*puVar12 + -4));
          }
          *(undefined1 *)(puVar12 + 2) = (undefined1)local_88;
          *(uint *)((longlong)puVar12 + 0xc) = local_90._4_4_;
          if (local_90._4_4_ == 0) {
            *puVar12 = &DAT_180089844;
            puVar12[1] = 0;
            if (local_98 != (char *)&DAT_180089844) {
              free(local_98 + -4);
            }
          }
          else {
            *puVar12 = local_98;
            *(undefined4 *)(puVar12 + 1) = (undefined4)local_90;
          }
        }
        else {
          FUN_180007aa0((longlong *)
                        ((longlong)*(int *)(*(longlong *)(param_1 + 0x18) + 8) + 200 + param_1),
                        local_80,(uint)local_78,(byte)local_70,0);
        }
        if (local_80 != (LPCWSTR)&DAT_180089844) {
          free(local_80);
        }
      }
    }
  }
  lVar7 = 0;
  if ((-1 < *(int *)(param_1 + 0x50)) &&
     (lVar7 = *(longlong *)(param_1 + 0x18),
     *(int *)((longlong)*(int *)(lVar7 + 8) + 0xd0 + param_1) != 0)) {
    lVar7 = FUN_180028050(param_1,'\0');
  }
  if (_Dst != (char *)&DAT_180089844) {
    free(_Dst);
    lVar7 = extraout_RAX;
  }
LAB_180028969:
  plVar6 = *(longlong **)(param_1 + 0x60);
  if (plVar6 == (longlong *)0x0) {
    return *(uint *)(param_1 + 0x50) >> 0x1f;
  }
  if ((char)plVar6[1] == '\0') {
    puVar9 = &DAT_180089830;
    if (*(undefined **)(param_1 + 0x38) != (undefined *)0x0) {
      puVar9 = *(undefined **)(param_1 + 0x38);
    }
    uVar3 = (**(code **)(*plVar6 + 0x10))
                      (plVar6,puVar9,*(undefined8 *)(param_1 + 0x40),local_res10,local_res18);
    return uVar3;
  }
  return (uint)CONCAT71((int7)((ulonglong)lVar7 >> 8),1);
}


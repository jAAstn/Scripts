// rea decompile_all
// name: FUN_18000dd10
// address: 0x18000dd10
// body: available
// range: 0x18000dd10-0x18000e34c inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_18000dd10(longlong *param_1,byte *param_2,uint param_3,char param_4,byte *param_5)

{
  byte bVar1;
  undefined1 *puVar2;
  bool bVar3;
  LPCWSTR pWVar4;
  uint uVar5;
  int iVar6;
  char *pcVar7;
  size_t sVar8;
  undefined8 *_Dst;
  ulonglong uVar9;
  ulonglong extraout_RAX;
  ulonglong extraout_RAX_00;
  ulonglong extraout_RAX_01;
  uint uVar10;
  size_t sVar11;
  byte *pbVar12;
  uint uVar13;
  byte *pbVar14;
  byte *pbVar15;
  byte *pbVar16;
  ulonglong uVar17;
  char cVar18;
  uint unaff_R13D;
  byte *_Dst_00;
  byte *pbVar19;
  byte *local_b0;
  byte *local_a8;
  byte *local_a0;
  undefined8 *local_98;
  undefined8 local_90;
  undefined2 local_88;
  uint local_80;
  ulonglong local_78;
  byte *local_70;
  uint local_68;
  byte *local_60;
  LPCWSTR local_58;
  undefined8 local_50;
  undefined2 local_48;
  byte *local_40;
  
  if ((param_3 == 0) ||
     ((*(uint *)((longlong)param_1 + 0xc) < param_3 + 1 &&
      (uVar5 = FUN_180006060(param_1,param_3 + 1), uVar5 == 0)))) {
    puVar2 = (undefined1 *)*param_1;
    *(undefined4 *)(param_1 + 1) = 0;
    *puVar2 = 0;
    return (ulonglong)puVar2 & 0xffffffffffffff00;
  }
  _Dst_00 = (byte *)*param_1;
  uVar5 = *(uint *)((longlong)param_1 + 0xc);
  uVar9 = (ulonglong)uVar5;
  pbVar14 = param_2 + param_3;
  if ((param_5 == (byte *)0x0) || (pbVar16 = param_5, *param_5 == 0)) {
    pbVar16 = (byte *)0x0;
  }
  local_68 = unaff_R13D & 0xffffff00;
  uVar10 = 0;
  local_78 = 0;
  sVar11 = 0;
  local_a8 = pbVar16;
  local_80 = uVar5;
  local_70 = _Dst_00;
  if (param_4 != '\0') {
    uVar13 = local_68;
    pbVar19 = param_2;
    if (param_4 != '\x01') goto LAB_18000e0d5;
    for (; pbVar19 < pbVar14; pbVar19 = pbVar19 + 1) {
      if (*pbVar19 == 0x27) {
        uVar10 = (int)pbVar19 - (int)param_2;
        local_78 = (ulonglong)uVar10;
        if (uVar10 != 0) {
          pbVar16 = param_2;
        }
        goto joined_r0x00018000deab;
      }
    }
  }
LAB_18000ddf1:
  uVar10 = (uint)local_78;
  bVar3 = false;
  pbVar16 = local_a8;
  uVar17 = local_78;
  pbVar19 = param_2;
  local_b0 = param_2;
  local_a0 = _Dst_00;
  if (uVar5 == 0) {
LAB_18000e089:
    _Dst_00 = local_70;
    uVar5 = FUN_18000e8c0(local_70,uVar9,param_2,(ulonglong)param_3);
    sVar11 = (size_t)uVar5;
    pbVar14 = _Dst_00;
    while (uVar5 != 0) {
      uVar5 = uVar5 - 1;
      if (*pbVar14 == 0) break;
      if ((char)*pbVar14 < '\0') {
        uVar13 = 1;
        goto LAB_18000e0d5;
      }
      pbVar14 = pbVar14 + 1;
    }
    uVar13 = 0;
    goto LAB_18000e0d5;
  }
  do {
    uVar10 = (uint)uVar17;
    if (pbVar14 <= pbVar19) break;
    pbVar15 = pbVar14;
    local_60 = (byte *)FUN_1800093b0((char *)pbVar19,"=?",(char *)pbVar14);
    if (local_60 == (byte *)0x0) break;
    pbVar12 = local_60 + 2;
    local_40 = pbVar12;
    pcVar7 = FUN_1800093b0((char *)pbVar12,"?=",(char *)pbVar15);
    if (pcVar7 == (char *)0x0) break;
    pbVar19 = (byte *)(pcVar7 + 2);
    for (pbVar15 = pbVar12; pbVar15 < pcVar7 + -2; pbVar15 = pbVar15 + 1) {
      pbVar16 = local_a8;
      if (*pbVar15 == 0x3f) {
        if ((pbVar15 == (byte *)0x0) ||
           (bVar1 = pbVar15[1], uVar17 = local_78, _Dst_00 = local_a0, pbVar15[2] != 0x3f)) break;
        uVar10 = (int)local_60 - (int)local_b0;
        if (uVar10 != 0) {
          uVar13 = uVar5;
          if (uVar10 < uVar5) {
            uVar13 = uVar10;
          }
          memcpy(local_a0,local_b0,(ulonglong)uVar13);
          local_a0 = local_a0 + uVar13;
          uVar5 = uVar5 - uVar13;
          local_b0 = local_60;
          pbVar12 = local_40;
        }
        uVar10 = ((int)pbVar19 - ((int)pbVar15 + 2)) - 3;
        if ((bVar1 + 0xbe & 0xdf) == 0) {
          uVar10 = FUN_18000e6c0(local_a0,(ulonglong)uVar5,pbVar15 + 3,(ulonglong)uVar10);
        }
        else {
          uVar17 = local_78;
          _Dst_00 = local_a0;
          if ((bVar1 + 0xaf & 0xdf) != 0) break;
          uVar10 = FUN_18000e7f0(local_a0,(ulonglong)uVar5,pbVar15 + 3,(ulonglong)uVar10);
        }
        uVar5 = uVar5 - uVar10;
        local_a0 = local_a0 + uVar10;
        bVar3 = true;
        uVar17 = local_78;
        _Dst_00 = local_a0;
        local_b0 = pbVar19;
        if (((int)local_78 == 0) &&
           (uVar10 = (int)pbVar15 - (int)pbVar12, local_78 = (ulonglong)uVar10, uVar17 = local_78,
           uVar10 != 0)) {
          pbVar16 = pbVar12;
          local_a8 = pbVar12;
        }
        break;
      }
    }
    uVar10 = (uint)uVar17;
  } while (uVar5 != 0);
  if (!bVar3) {
    uVar9 = (ulonglong)local_80;
    goto LAB_18000e089;
  }
  if (uVar5 == 0) {
    _Dst_00[-1] = 0;
    uVar5 = 1;
  }
  else {
    uVar13 = (int)pbVar14 - (int)local_b0;
    if (uVar5 - 1 <= uVar13) {
      uVar13 = uVar5 - 1;
    }
    if (uVar13 == 0) {
      *_Dst_00 = 0;
    }
    else {
      memcpy(_Dst_00,local_b0,(ulonglong)uVar13);
      uVar5 = uVar5 - uVar13;
      _Dst_00[uVar13] = 0;
    }
  }
  sVar11 = (size_t)(local_80 - uVar5);
  cVar18 = (char)local_68;
  _Dst_00 = local_70;
  goto LAB_18000e0d7;
  while (*pbVar19 != 0x27) {
joined_r0x00018000deab:
    pbVar19 = pbVar19 + 1;
    local_a8 = pbVar16;
    if (pbVar14 <= pbVar19) goto LAB_18000ddf1;
  }
  if (pbVar19 == (byte *)0x0) goto LAB_18000ddf1;
  uVar5 = FUN_18000e8c0(_Dst_00,uVar9,pbVar19 + 1,(longlong)pbVar14 - (longlong)(pbVar19 + 1));
  sVar11 = (size_t)uVar5;
  pbVar14 = _Dst_00;
  while (uVar5 != 0) {
    uVar5 = uVar5 - 1;
    if (*pbVar14 == 0) break;
    if ((char)*pbVar14 < '\0') {
      uVar13 = 1;
      goto LAB_18000e0d5;
    }
    pbVar14 = pbVar14 + 1;
  }
  uVar13 = 0;
LAB_18000e0d5:
  cVar18 = (char)uVar13;
LAB_18000e0d7:
  if (pbVar16 == (byte *)0x0) {
LAB_18000e177:
    if (cVar18 == '\x01') goto LAB_18000e17d;
  }
  else {
    if (uVar10 == 0) {
      sVar8 = strlen((char *)param_5);
      uVar10 = (uint)sVar8;
    }
    if (uVar10 == 5) {
      sVar8 = 5;
      pcVar7 = "utf-8";
LAB_18000e119:
      iVar6 = _strnicmp((char *)pbVar16,pcVar7,sVar8);
      if (iVar6 != 0) goto LAB_18000e12b;
      cVar18 = '\x02';
      goto LAB_18000e196;
    }
    if (uVar10 == 4) {
      sVar8 = 4;
      pcVar7 = "utf8";
      goto LAB_18000e119;
    }
LAB_18000e12b:
    if (cVar18 != '\0') goto LAB_18000e177;
    if (uVar10 == 8) {
      iVar6 = _strnicmp((char *)pbVar16,"us-ascii",8);
joined_r0x00018000e170:
      if (iVar6 == 0) goto LAB_18000e196;
    }
    else if (uVar10 == 5) {
      iVar6 = _strnicmp((char *)pbVar16,"ascii",5);
      goto joined_r0x00018000e170;
    }
    cVar18 = '\x01';
LAB_18000e17d:
    uVar5 = FUN_180009290((char *)_Dst_00,(uint)sVar11);
    if ((char)uVar5 != '\0') {
      cVar18 = '\x02';
    }
  }
LAB_18000e196:
  iVar6 = *(int *)((longlong)param_1 + 0xc);
  *(char *)(param_1 + 2) = cVar18;
  uVar5 = iVar6 - 1;
  if (iVar6 == 0) {
    uVar5 = 0;
  }
  if ((uVar5 <= (uint)sVar11) && (sVar11 = (size_t)(iVar6 - 1), iVar6 == 0)) {
    sVar11 = 0;
  }
  sVar11 = strnlen((char *)*param_1,sVar11);
  *(int *)(param_1 + 1) = (int)sVar11;
  uVar9 = *param_1;
  *(undefined1 *)((sVar11 & 0xffffffff) + uVar9) = 0;
  if ((cVar18 != '\x01') || (local_a8 == (byte *)0x0)) goto LAB_18000e301;
  local_88 = 0;
  if ((int)uVar10 < 1) {
LAB_18000e239:
    _Dst = &DAT_180089844;
    local_98 = &DAT_180089844;
    local_90 = 0;
  }
  else {
    local_90._4_4_ = uVar10 + 0x10;
    _Dst = malloc((ulonglong)local_90._4_4_);
    if (_Dst == (undefined8 *)0x0) goto LAB_18000e239;
    local_90 = CONCAT44(local_90._4_4_,uVar10);
    *(undefined1 *)((longlong)_Dst + (ulonglong)uVar10) = 0;
    local_98 = _Dst;
    memcpy(_Dst,local_a8,(ulonglong)uVar10);
  }
  local_58 = (LPCWSTR)&DAT_180089844;
  local_50 = 0;
  local_48 = 0xff;
  FUN_1800060d0(param_1,(longlong *)&local_58,&local_98);
  pWVar4 = local_58;
  local_98 = &DAT_180089844;
  local_90 = 0;
  local_88 = 2;
  FUN_1800063b0((longlong *)&local_98,local_58,(uint)local_50,(byte)local_48,0);
  if ((undefined8 *)*param_1 != &DAT_180089844) {
    free((undefined8 *)*param_1);
  }
  *(undefined1 *)(param_1 + 2) = (undefined1)local_88;
  *(uint *)((longlong)param_1 + 0xc) = local_90._4_4_;
  if (local_90._4_4_ == 0) {
    *param_1 = (longlong)&DAT_180089844;
    *(undefined4 *)((longlong)param_1 + 0xc) = 0;
    *(undefined4 *)(param_1 + 1) = 0;
    uVar9 = 0;
    if (local_98 != &DAT_180089844) {
      free(local_98);
      uVar9 = extraout_RAX;
    }
  }
  else {
    *param_1 = (longlong)local_98;
    uVar9 = local_90 & 0xffffffff;
    *(undefined4 *)(param_1 + 1) = (undefined4)local_90;
  }
  if (pWVar4 != (LPCWSTR)&DAT_180089844) {
    free(pWVar4 + -2);
    uVar9 = extraout_RAX_00;
  }
  if (_Dst != &DAT_180089844) {
    free(_Dst);
    uVar9 = extraout_RAX_01;
  }
LAB_18000e301:
  return CONCAT71((int7)(uVar9 >> 8),1);
}


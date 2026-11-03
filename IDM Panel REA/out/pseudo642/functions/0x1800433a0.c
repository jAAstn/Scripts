// rea decompile_all
// name: FUN_1800433a0
// address: 0x1800433a0
// body: available
// range: 0x1800433a0-0x18004435f inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_1800433a0(longlong *param_1,longlong param_2,LPWSTR param_3)

{
  int *piVar1;
  uint *puVar2;
  byte bVar3;
  ushort uVar4;
  undefined4 *puVar5;
  longlong lVar6;
  undefined2 *puVar7;
  bool bVar8;
  uint uVar9;
  int iVar10;
  int iVar11;
  undefined2 *puVar12;
  undefined8 *puVar13;
  void *pvVar14;
  size_t sVar15;
  ulonglong *puVar16;
  longlong lVar17;
  LPCWSTR _Dst;
  wchar_t *pwVar18;
  void *pvVar19;
  uint uVar20;
  LPWSTR pWVar21;
  ulonglong uVar22;
  ulonglong uVar23;
  LPWSTR pWVar24;
  longlong *plVar25;
  char *_Str;
  LPWSTR _Memory;
  undefined8 local_res20;
  LPWSTR in_stack_ffffffffffffff38;
  undefined2 *local_98;
  undefined8 local_90;
  undefined2 local_88;
  uint local_80;
  uint local_78;
  undefined4 uStack_74;
  LPWSTR local_70;
  int local_68;
  LPWSTR local_58;
  int local_50;
  
  _Memory = (LPWSTR)0x0;
  bVar8 = false;
  puVar12 = &DAT_1800847c4;
  local_98 = &DAT_1800847c4;
  local_90 = 0;
  local_88 = 0;
  if (*(char *)((longlong)param_1 + 0xa1) != '\x01') {
LAB_180044343:
    return (ulonglong)puVar12 & 0xffffffffffffff00;
  }
  pWVar24 = _Memory;
  if (param_3 != (LPWSTR)0x0) {
    do {
      pWVar21 = (LPWSTR)((longlong)pWVar24 + 1);
      switch(*(undefined1 *)((longlong)pWVar24 + param_2)) {
      case 1:
        pWVar21 = (LPWSTR)FUN_180007650(param_1 + 0x1d,param_2,(ulonglong)param_3,(longlong)pWVar21)
        ;
        break;
      case 2:
        pWVar21 = (LPWSTR)FUN_180007650(param_1 + 0x1a,param_2,(ulonglong)param_3,(longlong)pWVar21)
        ;
        break;
      case 3:
        pWVar21 = (LPWSTR)FUN_180007650(param_1 + 0x20,param_2,(ulonglong)param_3,(longlong)pWVar21)
        ;
        break;
      case 4:
        pWVar21 = (LPWSTR)FUN_180007650(param_1 + 5,param_2,(ulonglong)param_3,(longlong)pWVar21);
        break;
      case 5:
        pWVar21 = (LPWSTR)FUN_180008210((longlong *)
                                        ((longlong)*(int *)(param_1[1] + 8) + 0x38 +
                                        (longlong)param_1),param_2,(ulonglong)param_3,
                                        (longlong)pWVar21);
        break;
      default:
        pWVar21 = (LPWSTR)FUN_18000ea50(param_2,(ulonglong)param_3,(longlong)pWVar21);
        break;
      case 0x1e:
        pWVar21 = (LPWSTR)FUN_180007650(param_1 + 0x23,param_2,(ulonglong)param_3,(longlong)pWVar21)
        ;
        break;
      case 0x1f:
        pWVar21 = (LPWSTR)FUN_180007650(param_1 + 0x26,param_2,(ulonglong)param_3,(longlong)pWVar21)
        ;
        break;
      case 0x20:
        pWVar21 = (LPWSTR)FUN_180007650(param_1 + 0x29,param_2,(ulonglong)param_3,(longlong)pWVar21)
        ;
        break;
      case 0x21:
        pWVar21 = (LPWSTR)FUN_180007650(param_1 + 0x2c,param_2,(ulonglong)param_3,(longlong)pWVar21)
        ;
        break;
      case 0x22:
        pWVar21 = (LPWSTR)FUN_180007650(param_1 + 0x2f,param_2,(ulonglong)param_3,(longlong)pWVar21)
        ;
        break;
      case 0x23:
        pWVar21 = (LPWSTR)FUN_180007650(param_1 + 0x32,param_2,(ulonglong)param_3,(longlong)pWVar21)
        ;
        break;
      case 0x24:
        in_stack_ffffffffffffff38 = pWVar21;
        pWVar21 = (LPWSTR)FUN_18000ea80((longlong *)&local_78,&local_res20,param_2,
                                        (ulonglong)param_3,(longlong)pWVar21);
        if (-1 < (longlong)pWVar21) {
          sVar15 = 0x18;
          if (0x28 < *(ushort *)((longlong)DAT_180084840 + 0x218a)) {
            sVar15 = 0x1c;
          }
          if (CONCAT44(local_res20._4_4_,(uint)local_res20) == sVar15) {
            memcpy(param_1 + 0x38,(void *)CONCAT44(uStack_74,local_78),
                   CONCAT44(local_res20._4_4_,(uint)local_res20));
          }
        }
        break;
      case 0x27:
        pWVar21 = (LPWSTR)FUN_1800032e0(param_1 + 0x3c,param_2,(ulonglong)param_3,(longlong)pWVar21)
        ;
        break;
      case 0x7a:
        if ((*(byte *)((longlong)DAT_180084840 + 0x119c) & 1) == 0) {
          pWVar21 = (LPWSTR)FUN_180007650((longlong *)
                                          ((longlong)*(int *)(param_1[1] + 8) + 0x88 +
                                          (longlong)param_1),param_2,(ulonglong)param_3,
                                          (longlong)pWVar21);
        }
      }
      puVar12 = (undefined2 *)0x0;
      if ((longlong)pWVar21 < 0) goto LAB_180044343;
      pWVar24 = pWVar21;
    } while (pWVar21 < param_3);
  }
  iVar11 = *(int *)(param_1[1] + 8);
  if (*(longlong *)((longlong)param_1 + (longlong)iVar11 + 0x58) == 0) {
    iVar10 = *(int *)(param_1[1] + 8);
    puVar13 = FUN_180025fc0((longlong)DAT_180084840,
                            (longlong *)((longlong)param_1 + (longlong)iVar11 + 0x38));
    FUN_1800242e0((longlong)param_1 + (longlong)iVar10 + 8,(longlong)puVar13);
  }
  uVar20 = *(uint *)((longlong)param_1 + 0xb4);
  uVar22 = 0xffffffffffffffff;
  local_res20._0_4_ = uVar20 & 0x10000;
  puVar12 = (undefined2 *)(ulonglong)(uint)local_res20;
  local_78 = uVar20 & 0x20000;
  if (local_78 == 0) {
    if ((int)param_1[0x2d] == 0) goto LAB_180044343;
  }
  else {
    if (*(char *)((longlong)DAT_180084840 + 0x11a9) == '\0') goto LAB_1800436a2;
    pvVar14 = (void *)FUN_1800084f0(0x51ca);
    plVar25 = param_1 + 8;
    if (pvVar14 == (void *)0x0) {
LAB_180043707:
      *(undefined4 *)(param_1 + 9) = 0;
      *(undefined2 *)*plVar25 = 0;
    }
    else {
      uVar23 = 0xffffffffffffffff;
      do {
        uVar23 = uVar23 + 1;
      } while (*(short *)((longlong)pvVar14 + uVar23 * 2) != 0);
      iVar11 = (int)uVar23;
      if (iVar11 < 1) goto LAB_180043707;
      local_80 = iVar11 * 2;
      if ((*(uint *)((longlong)param_1 + 0x4c) < local_80 + 2) &&
         (uVar9 = FUN_1800077f0(plVar25,local_80 + 2), uVar9 == 0)) goto LAB_180043707;
      pvVar19 = (void *)*plVar25;
      *(int *)(param_1 + 9) = iVar11;
      *(undefined2 *)((longlong)pvVar19 + (uVar23 & 0xffffffff) * 2) = 0;
      memcpy(pvVar19,pvVar14,(ulonglong)local_80);
    }
    *(undefined1 *)(param_1 + 7) = 0;
    if ((*(uint *)((longlong)param_1 + 0x34) < 6) &&
       (uVar9 = FUN_180005e30(param_1 + 5,6), uVar9 == 0)) {
      *(undefined4 *)(param_1 + 6) = 0;
      *(undefined1 *)param_1[5] = 0;
    }
    else {
      puVar5 = (undefined4 *)param_1[5];
      *(undefined4 *)(param_1 + 6) = 5;
      *(undefined1 *)((longlong)puVar5 + 5) = 0;
      *puVar5 = 0x504d5452;
      *(undefined1 *)(puVar5 + 1) = 0x45;
    }
    *(undefined1 *)((longlong)*(int *)(param_1[1] + 8) + 0x52 + (longlong)param_1) = 0;
  }
  plVar25 = param_1 + 8;
  if (((uint)local_res20 != 0) || ((uVar20 & 0x40000) != 0)) {
    if (*(char *)((longlong)DAT_180084840 + 0x11a9) == '\0') {
LAB_1800436a2:
      return CONCAT71((int7)((ulonglong)DAT_180084840 >> 8),1);
    }
    pvVar14 = (void *)FUN_1800084f0(0x51ca);
    if (pvVar14 == (void *)0x0) {
LAB_1800437f6:
      *(undefined4 *)(param_1 + 9) = 0;
      *(undefined2 *)*plVar25 = 0;
    }
    else {
      do {
        uVar22 = uVar22 + 1;
      } while (*(short *)((longlong)pvVar14 + uVar22 * 2) != 0);
      iVar11 = (int)uVar22;
      if (iVar11 < 1) goto LAB_1800437f6;
      uVar9 = iVar11 * 2 + 2;
      if ((*(uint *)((longlong)param_1 + 0x4c) < uVar9) &&
         (uVar9 = FUN_1800077f0(plVar25,uVar9), uVar9 == 0)) goto LAB_1800437f6;
      pvVar19 = (void *)*plVar25;
      *(int *)(param_1 + 9) = iVar11;
      *(undefined2 *)((longlong)pvVar19 + (uVar22 & 0xffffffff) * 2) = 0;
      memcpy(pvVar19,pvVar14,(ulonglong)(uint)(iVar11 * 2));
    }
    if ((uint)local_res20 != 0) {
      puVar2 = (uint *)((longlong)*(int *)(param_1[1] + 8) + 0xd4 + (longlong)param_1);
      *puVar2 = *puVar2 | 0x400;
    }
    if ((uVar20 & 0x40000) != 0) {
      puVar2 = (uint *)((longlong)*(int *)(param_1[1] + 8) + 0xd4 + (longlong)param_1);
      *puVar2 = *puVar2 | 0x4000;
    }
    *(undefined1 *)((longlong)*(int *)(param_1[1] + 8) + 0x52 + (longlong)param_1) = 0;
  }
  iVar10 = FUN_180006bd0(param_1 + 0x23,&DAT_1800740c8,0,0xffffffff,in_stack_ffffffffffffff38,'\0');
  iVar11 = *(int *)(param_1[1] + 8);
  if (iVar10 < 0) {
    _Str = "rtmp://";
    if (local_78 != 0) {
      _Str = "rtmpe://";
    }
    sVar15 = strlen(_Str);
    *(undefined1 *)((longlong)param_1 + (longlong)iVar11 + 0x80) = 0;
    iVar10 = (int)sVar15;
    if ((iVar10 < 1) ||
       ((*(uint *)((longlong)param_1 + (longlong)iVar11 + 0x7c) < iVar10 + 1U &&
        (uVar20 = FUN_180005e30((undefined8 *)((longlong)param_1 + (longlong)iVar11 + 0x70),
                                iVar10 + 1U), uVar20 == 0)))) {
      *(undefined4 *)((longlong)param_1 + (longlong)iVar11 + 0x78) = 0;
      **(undefined1 **)((longlong)param_1 + (longlong)iVar11 + 0x70) = 0;
    }
    else {
      pvVar14 = *(void **)((longlong)param_1 + (longlong)iVar11 + 0x70);
      *(int *)((longlong)param_1 + (longlong)iVar11 + 0x78) = iVar10;
      *(undefined1 *)((sVar15 & 0xffffffff) + (longlong)pvVar14) = 0;
      memcpy(pvVar14,_Str,sVar15 & 0xffffffff);
    }
    uVar20 = *(uint *)(param_1 + 0x1b);
    pvVar14 = (void *)param_1[0x1a];
    iVar11 = *(int *)(param_1[1] + 8);
    if (0 < (int)uVar20) {
      uVar9 = uVar20 * 3;
      if (((int)(char)param_1[0x1c] << 8 |
          (int)*(char *)((longlong)param_1 + (longlong)iVar11 + 0x80)) != 0x102) {
        uVar9 = uVar20;
      }
      uVar9 = *(int *)((longlong)param_1 + (longlong)iVar11 + 0x78) + 1 + uVar9;
      if ((uVar9 <= *(uint *)((longlong)param_1 + (longlong)iVar11 + 0x7c)) ||
         (uVar9 = FUN_180005e30((undefined8 *)((longlong)param_1 + (longlong)iVar11 + 0x70),uVar9),
         uVar9 != 0)) {
        uVar9 = *(uint *)((longlong)param_1 + (longlong)iVar11 + 0x78);
        pvVar19 = (void *)(*(longlong *)((longlong)param_1 + (longlong)iVar11 + 0x70) +
                          (ulonglong)uVar9);
        *(uint *)((longlong)param_1 + (longlong)iVar11 + 0x78) = uVar9 + uVar20;
        *(undefined1 *)((longlong)pvVar19 + (ulonglong)uVar20) = 0;
        memcpy(pvVar19,pvVar14,(ulonglong)uVar20);
      }
    }
    iVar11 = *(int *)(param_1[1] + 8);
    uVar20 = *(int *)((longlong)param_1 + (longlong)iVar11 + 0x78) + 2;
    if ((uVar20 <= *(uint *)((longlong)param_1 + (longlong)iVar11 + 0x7c)) ||
       (uVar20 = FUN_180005e30((undefined8 *)((longlong)param_1 + (longlong)iVar11 + 0x70),uVar20),
       uVar20 != 0)) {
      *(undefined1 *)
       ((ulonglong)*(uint *)((longlong)param_1 + (longlong)iVar11 + 0x78) +
       *(longlong *)((longlong)param_1 + (longlong)iVar11 + 0x70)) = 0x2f;
      piVar1 = (int *)((longlong)param_1 + (longlong)iVar11 + 0x78);
      *piVar1 = *piVar1 + 1;
      *(undefined1 *)
       ((ulonglong)*(uint *)((longlong)param_1 + (longlong)iVar11 + 0x78) +
       *(longlong *)((longlong)param_1 + (longlong)iVar11 + 0x70)) = 0;
    }
    uVar20 = *(uint *)(param_1 + 0x30);
    pvVar14 = (void *)param_1[0x2f];
    iVar11 = *(int *)(param_1[1] + 8);
    if (0 < (int)uVar20) {
      uVar9 = uVar20 * 3;
      if (((int)(char)param_1[0x31] << 8 |
          (int)*(char *)((longlong)param_1 + (longlong)iVar11 + 0x80)) != 0x102) {
        uVar9 = uVar20;
      }
      uVar9 = *(int *)((longlong)param_1 + (longlong)iVar11 + 0x78) + 1 + uVar9;
      if ((uVar9 <= *(uint *)((longlong)param_1 + (longlong)iVar11 + 0x7c)) ||
         (uVar9 = FUN_180005e30((undefined8 *)((longlong)param_1 + (longlong)iVar11 + 0x70),uVar9),
         uVar9 != 0)) {
        uVar9 = *(uint *)((longlong)param_1 + (longlong)iVar11 + 0x78);
        pvVar19 = (void *)(*(longlong *)((longlong)param_1 + (longlong)iVar11 + 0x70) +
                          (ulonglong)uVar9);
        *(uint *)((longlong)param_1 + (longlong)iVar11 + 0x78) = uVar9 + uVar20;
        *(undefined1 *)((longlong)pvVar19 + (ulonglong)uVar20) = 0;
        memcpy(pvVar19,pvVar14,(ulonglong)uVar20);
      }
    }
    bVar8 = true;
  }
  else {
    uVar20 = *(uint *)(param_1 + 0x24);
    pvVar14 = (void *)param_1[0x23];
    *(char *)((longlong)param_1 + (longlong)iVar11 + 0x80) = (char)param_1[0x25];
    if (((int)uVar20 < 1) ||
       ((*(uint *)((longlong)param_1 + (longlong)iVar11 + 0x7c) < uVar20 + 1 &&
        (uVar9 = FUN_180005e30((undefined8 *)((longlong)param_1 + (longlong)iVar11 + 0x70),
                               uVar20 + 1), uVar9 == 0)))) {
      *(undefined4 *)((longlong)param_1 + (longlong)iVar11 + 0x78) = 0;
      **(undefined1 **)((longlong)param_1 + (longlong)iVar11 + 0x70) = 0;
    }
    else {
      pvVar19 = *(void **)((longlong)param_1 + (longlong)iVar11 + 0x70);
      *(uint *)((longlong)param_1 + (longlong)iVar11 + 0x78) = uVar20;
      *(undefined1 *)((ulonglong)uVar20 + (longlong)pvVar19) = 0;
      memcpy(pvVar19,pvVar14,(ulonglong)uVar20);
    }
    iVar11 = FUN_180006aa0((longlong *)
                           ((longlong)*(int *)(param_1[1] + 8) + 0x70 + (longlong)param_1),0x2f,
                           iVar10 + 3,0xffffffff,'\0');
    if (iVar11 < 0) {
      iVar11 = *(int *)(param_1[1] + 8);
      uVar20 = *(int *)((longlong)param_1 + (longlong)iVar11 + 0x78) + 2;
      if ((uVar20 <= *(uint *)((longlong)param_1 + (longlong)iVar11 + 0x7c)) ||
         (uVar20 = FUN_180005e30((undefined8 *)((longlong)param_1 + (longlong)iVar11 + 0x70),uVar20)
         , uVar20 != 0)) {
        *(undefined1 *)
         ((ulonglong)*(uint *)((longlong)param_1 + (longlong)iVar11 + 0x78) +
         *(longlong *)((longlong)param_1 + (longlong)iVar11 + 0x70)) = 0x2f;
        piVar1 = (int *)((longlong)param_1 + (longlong)iVar11 + 0x78);
        *piVar1 = *piVar1 + 1;
        *(undefined1 *)
         ((ulonglong)*(uint *)((longlong)param_1 + (longlong)iVar11 + 0x78) +
         *(longlong *)((longlong)param_1 + (longlong)iVar11 + 0x70)) = 0;
      }
      uVar20 = *(uint *)(param_1 + 0x30);
      pvVar14 = (void *)param_1[0x2f];
      iVar11 = *(int *)(param_1[1] + 8);
      if (0 < (int)uVar20) {
        uVar9 = uVar20 * 3;
        if (((int)(char)param_1[0x31] << 8 |
            (int)*(char *)((longlong)param_1 + (longlong)iVar11 + 0x80)) != 0x102) {
          uVar9 = uVar20;
        }
        uVar9 = *(int *)((longlong)param_1 + (longlong)iVar11 + 0x78) + 1 + uVar9;
        if ((uVar9 <= *(uint *)((longlong)param_1 + (longlong)iVar11 + 0x7c)) ||
           (uVar9 = FUN_180005e30((undefined8 *)((longlong)param_1 + (longlong)iVar11 + 0x70),uVar9)
           , uVar9 != 0)) {
          uVar9 = *(uint *)((longlong)param_1 + (longlong)iVar11 + 0x78);
          pvVar19 = (void *)(*(longlong *)((longlong)param_1 + (longlong)iVar11 + 0x70) +
                            (ulonglong)uVar9);
          *(uint *)((longlong)param_1 + (longlong)iVar11 + 0x78) = uVar9 + uVar20;
          *(undefined1 *)((longlong)pvVar19 + (ulonglong)uVar20) = 0;
          memcpy(pvVar19,pvVar14,(ulonglong)uVar20);
        }
      }
    }
  }
  puVar12 = local_98;
  if ((int)param_1[0x2d] != 0) {
    iVar11 = FUN_180006aa0(param_1 + 0x2c,0x2f,0,0xffffffff,'\0');
    if ((-1 < iVar11) && (iVar11 = FUN_180006aa0(param_1 + 0x2f,0x2f,0,0xffffffff,'\0'), iVar11 < 0)
       ) {
      iVar11 = *(int *)(param_1[1] + 8);
      uVar20 = *(int *)((longlong)param_1 + (longlong)iVar11 + 0x78) + 0xb;
      if ((uVar20 <= *(uint *)((longlong)param_1 + (longlong)iVar11 + 0x7c)) ||
         (uVar20 = FUN_180005e30((undefined8 *)((longlong)param_1 + (longlong)iVar11 + 0x70),uVar20)
         , uVar20 != 0)) {
        uVar20 = *(uint *)((longlong)param_1 + (longlong)iVar11 + 0x78);
        uVar22 = (ulonglong)uVar20;
        lVar6 = *(longlong *)((longlong)param_1 + (longlong)iVar11 + 0x70);
        *(uint *)((longlong)param_1 + (longlong)iVar11 + 0x78) = uVar20 + 10;
        *(undefined1 *)(lVar6 + 10 + uVar22) = 0;
        builtin_strncpy((char *)(lVar6 + uVar22),"/_defins",8);
        *(undefined2 *)(lVar6 + 8 + uVar22) = 0x5f74;
      }
    }
    iVar11 = *(int *)(param_1[1] + 8);
    uVar20 = *(int *)((longlong)param_1 + (longlong)iVar11 + 0x78) + 2;
    if ((uVar20 <= *(uint *)((longlong)param_1 + (longlong)iVar11 + 0x7c)) ||
       (uVar20 = FUN_180005e30((undefined8 *)((longlong)param_1 + (longlong)iVar11 + 0x70),uVar20),
       uVar20 != 0)) {
      *(undefined1 *)
       ((ulonglong)*(uint *)((longlong)param_1 + (longlong)iVar11 + 0x78) +
       *(longlong *)((longlong)param_1 + (longlong)iVar11 + 0x70)) = 0x2f;
      piVar1 = (int *)((longlong)param_1 + (longlong)iVar11 + 0x78);
      *piVar1 = *piVar1 + 1;
      *(undefined1 *)
       ((ulonglong)*(uint *)((longlong)param_1 + (longlong)iVar11 + 0x78) +
       *(longlong *)((longlong)param_1 + (longlong)iVar11 + 0x70)) = 0;
    }
    uVar20 = *(uint *)(param_1 + 0x2d);
    pvVar14 = (void *)param_1[0x2c];
    iVar11 = *(int *)(param_1[1] + 8);
    if (0 < (int)uVar20) {
      uVar9 = uVar20 * 3;
      if (((int)(char)param_1[0x2e] << 8 |
          (int)*(char *)((longlong)param_1 + (longlong)iVar11 + 0x80)) != 0x102) {
        uVar9 = uVar20;
      }
      uVar9 = *(int *)((longlong)param_1 + (longlong)iVar11 + 0x78) + 1 + uVar9;
      if ((uVar9 <= *(uint *)((longlong)param_1 + (longlong)iVar11 + 0x7c)) ||
         (uVar9 = FUN_180005e30((undefined8 *)((longlong)param_1 + (longlong)iVar11 + 0x70),uVar9),
         uVar9 != 0)) {
        uVar9 = *(uint *)((longlong)param_1 + (longlong)iVar11 + 0x78);
        pvVar19 = (void *)(*(longlong *)((longlong)param_1 + (longlong)iVar11 + 0x70) +
                          (ulonglong)uVar9);
        *(uint *)((longlong)param_1 + (longlong)iVar11 + 0x78) = uVar9 + uVar20;
        *(undefined1 *)((longlong)pvVar19 + (ulonglong)uVar20) = 0;
        memcpy(pvVar19,pvVar14,(ulonglong)uVar20);
      }
    }
    puVar13 = FUN_18000c730(&local_70,(int *)(param_1 + 0x2c));
    local_88 = CONCAT11(local_88._1_1_,*(undefined1 *)(puVar13 + 2));
    if (*(int *)((longlong)puVar13 + 0xc) == 0) {
      local_90 = local_90 & 0xffffffff;
    }
    else {
      local_98 = (undefined2 *)*puVar13;
      local_90 = CONCAT44(*(int *)((longlong)puVar13 + 0xc),*(undefined4 *)(puVar13 + 1));
      puVar13[1] = 0;
      *puVar13 = &DAT_1800847c4;
    }
    if (local_70 != &DAT_1800847c4) {
      free(local_70);
    }
    FUN_18000ef90((longlong *)&local_98);
    puVar12 = local_98;
    if ((int)param_1[6] == 0) {
      plVar25 = param_1 + 5;
      puVar16 = (ulonglong *)FUN_18000c1c0((int *)&local_res20,(longlong *)&local_98,0);
      puVar12 = local_98;
      uVar22 = *puVar16;
      pvVar14 = (void *)((uVar22 & 0xffffffff) + (longlong)local_98);
      *(byte *)(param_1 + 7) = (byte)local_88;
      iVar11 = (int)(uVar22 >> 0x20);
      if ((iVar11 < 1) ||
         ((*(uint *)((longlong)param_1 + 0x34) < iVar11 + 1U &&
          (uVar20 = FUN_180005e30(plVar25,iVar11 + 1U), uVar20 == 0)))) {
        *(undefined4 *)(param_1 + 6) = 0;
        *(undefined1 *)*plVar25 = 0;
        uVar20 = FUN_180006aa0(param_1 + 0x2c,0x3a,0,0xffffffff,'\0');
        if (-1 < (int)uVar20) {
          uVar9 = *(uint *)(param_1 + 0x2d);
          if (((int)uVar9 < 0) || (uVar9 <= uVar20)) {
            uVar20 = uVar9;
          }
          pvVar14 = (void *)param_1[0x2c];
          *(char *)(param_1 + 7) = (char)param_1[0x2e];
          if ((0 < (int)uVar20) &&
             ((uVar20 + 1 <= *(uint *)((longlong)param_1 + 0x34) ||
              (uVar9 = FUN_180005e30(plVar25,uVar20 + 1), uVar9 != 0)))) {
            pvVar19 = (void *)*plVar25;
            *(uint *)(param_1 + 6) = uVar20;
            *(undefined1 *)((ulonglong)uVar20 + (longlong)pvVar19) = 0;
            memcpy(pvVar19,pvVar14,(ulonglong)uVar20);
            goto LAB_180043e54;
          }
          *(undefined4 *)(param_1 + 6) = 0;
          *(undefined1 *)*plVar25 = 0;
        }
        plVar25 = param_1 + 5;
        *(undefined1 *)(param_1 + 7) = 0;
        if ((*(uint *)((longlong)param_1 + 0x34) < 4) &&
           (uVar20 = FUN_180005e30(plVar25,4), uVar20 == 0)) {
          *(undefined4 *)(param_1 + 6) = 0;
          *(undefined1 *)*plVar25 = 0;
        }
        else {
          puVar7 = (undefined2 *)*plVar25;
          *(undefined4 *)(param_1 + 6) = 3;
          *(undefined1 *)((longlong)puVar7 + 3) = 0;
          *puVar7 = 0x4c46;
          *(undefined1 *)(puVar7 + 1) = 0x56;
        }
      }
      else {
        pvVar19 = (void *)*plVar25;
        *(int *)(param_1 + 6) = iVar11;
        *(undefined1 *)((uVar22 >> 0x20) + (longlong)pvVar19) = 0;
        memcpy(pvVar19,pvVar14,uVar22 >> 0x20);
      }
    }
  }
LAB_180043e54:
  lVar17 = FUN_1800496d0((longlong)(DAT_180084840 + 0x227),
                         *(int *)((longlong)*(int *)(param_1[1] + 8) + 0x34 + (longlong)param_1),
                         param_1 + 0x29,0);
  iVar11 = *(int *)(param_1[1] + 8);
  lVar6 = *(longlong *)((longlong)iVar11 + 0xd8 + (longlong)param_1);
  if (lVar17 != lVar6) {
    if (lVar6 != 0) {
      piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar6 + 0x18) + 4) + 0x18 + lVar6);
      *piVar1 = *piVar1 + -1;
      if (*piVar1 == 0) {
        puVar13 = (undefined8 *)((longlong)*(int *)(*(longlong *)(lVar6 + 0x18) + 8) + 0x18 + lVar6)
        ;
        (**(code **)*puVar13)(puVar13,1);
      }
    }
    *(longlong *)((longlong)iVar11 + 0xd8 + (longlong)param_1) = lVar17;
    if (lVar17 != 0) {
      piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar17 + 0x18) + 4) + 0x18 + lVar17);
      *piVar1 = *piVar1 + 1;
    }
  }
  if (*(longlong *)((longlong)*(int *)(param_1[1] + 8) + 0xd8 + (longlong)param_1) == 0) {
    lVar17 = FUN_180049870((longlong)(DAT_180084840 + 0x227),
                           *(int *)((longlong)*(int *)(param_1[1] + 8) + 0x34 + (longlong)param_1),
                           param_1 + 0x26,0);
    iVar11 = *(int *)(param_1[1] + 8);
    lVar6 = *(longlong *)((longlong)iVar11 + 0xd8 + (longlong)param_1);
    if (lVar17 != lVar6) {
      if (lVar6 != 0) {
        piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar6 + 0x18) + 4) + 0x18 + lVar6);
        *piVar1 = *piVar1 + -1;
        if (*piVar1 == 0) {
          puVar13 = (undefined8 *)
                    ((longlong)*(int *)(*(longlong *)(lVar6 + 0x18) + 8) + lVar6 + 0x18);
          (**(code **)*puVar13)(puVar13,1);
        }
      }
      *(longlong *)((longlong)iVar11 + 0xd8 + (longlong)param_1) = lVar17;
      if (lVar17 != 0) {
        piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar17 + 0x18) + 4) + 0x18 + lVar17);
        *piVar1 = *piVar1 + 1;
      }
    }
  }
  iVar11 = *(int *)(param_1[1] + 8);
  lVar6 = *(longlong *)((longlong)param_1 + (longlong)iVar11 + 0xd8);
  if (((lVar6 != 0) &&
      (lVar17 = (longlong)*(int *)(*(longlong *)(lVar6 + 0x18) + 8),
      *(int *)(lVar17 + 0xd0 + lVar6) != 0)) &&
     ((bVar3 = *(byte *)(lVar17 + 0xe0 + lVar6),
      *(byte *)((longlong)param_1 + (longlong)iVar11 + 0xd0) <= bVar3 ||
      (*(int *)((longlong)param_1 + (longlong)iVar11 + 0xc0) == 0)))) {
    *(byte *)((longlong)param_1 + (longlong)iVar11 + 0xd0) = bVar3;
    puVar13 = (undefined8 *)((longlong)param_1 + (longlong)iVar11 + 0xb8);
    pvVar14 = *(void **)(lVar17 + 200 + lVar6);
    uVar20 = *(uint *)(lVar17 + 0xd0 + lVar6);
    if ((int)uVar20 < 1) {
LAB_180044010:
      *(undefined4 *)((longlong)param_1 + (longlong)iVar11 + 0xc0) = 0;
      *(undefined2 *)*puVar13 = 0;
    }
    else {
      uVar9 = uVar20 * 2 + 2;
      if ((*(uint *)((longlong)param_1 + (longlong)iVar11 + 0xc4) < uVar9) &&
         (uVar9 = FUN_1800077f0(puVar13,uVar9), uVar9 == 0)) goto LAB_180044010;
      pvVar19 = (void *)*puVar13;
      *(uint *)((longlong)param_1 + (longlong)iVar11 + 0xc0) = uVar20;
      *(undefined2 *)((longlong)pvVar19 + (ulonglong)uVar20 * 2) = 0;
      memcpy(pvVar19,pvVar14,(ulonglong)(uVar20 * 2));
    }
    if (*(int *)((longlong)param_1 + (longlong)iVar11 + 0xc0) != 0) {
      puVar13 = (undefined8 *)((longlong)param_1 + (longlong)*(int *)(param_1[1] + 8) + 0xa0);
      lVar6 = *(longlong *)((longlong)*(int *)(param_1[1] + 8) + 0xd8 + (longlong)param_1);
      lVar17 = (longlong)*(int *)(*(longlong *)(lVar6 + 0x18) + 8);
      uVar20 = *(uint *)(lVar17 + 0xb8 + lVar6);
      pvVar14 = *(void **)(lVar17 + 0xb0 + lVar6);
      *(undefined1 *)(puVar13 + 2) = *(undefined1 *)(lVar17 + 0xc0 + lVar6);
      if (((int)uVar20 < 1) ||
         ((*(uint *)((longlong)puVar13 + 0xc) < uVar20 + 1 &&
          (uVar9 = FUN_180005e30(puVar13,uVar20 + 1), uVar9 == 0)))) {
        *(undefined4 *)(puVar13 + 1) = 0;
        *(undefined1 *)*puVar13 = 0;
      }
      else {
        pvVar19 = (void *)*puVar13;
        *(uint *)(puVar13 + 1) = uVar20;
        *(undefined1 *)((ulonglong)uVar20 + (longlong)pvVar19) = 0;
        memcpy(pvVar19,pvVar14,(ulonglong)uVar20);
      }
      FUN_18000f030((longlong *)((longlong)*(int *)(param_1[1] + 8) + 0xb8 + (longlong)param_1),
                    0x104);
      goto LAB_180044147;
    }
  }
  puVar16 = (ulonglong *)FUN_18000edf0((uint *)&local_res20,(int *)&local_98,'\0');
  uVar22 = *puVar16;
  pWVar24 = (LPWSTR)(uVar22 >> 0x20);
  iVar11 = (int)(uVar22 >> 0x20);
  if ((iVar11 < 1) || (_Dst = malloc((ulonglong)(iVar11 + 0x10)), _Dst == (LPCWSTR)0x0)) {
    _Dst = &DAT_1800847c4;
    pWVar24 = _Memory;
  }
  else {
    *(undefined1 *)((longlong)_Dst + (longlong)pWVar24) = 0;
    memcpy(_Dst,(void *)((uVar22 & 0xffffffff) + (longlong)puVar12),(size_t)pWVar24);
  }
  FUN_180007870((longlong *)((longlong)*(int *)(param_1[1] + 8) + 0xb8 + (longlong)param_1),_Dst,
                (uint)pWVar24,(byte)local_88,0);
  if (_Dst != &DAT_1800847c4) {
    free(_Dst);
  }
LAB_180044147:
  FUN_18000e400((longlong *)&local_58,(byte *)param_1[0x3c],*(uint *)(param_1 + 0x3d),'\0');
  FUN_18000e400((longlong *)&local_70,(byte *)param_1[0x23],*(uint *)(param_1 + 0x24),'\0');
  iVar11 = local_50;
  FUN_180023520(param_1 + 0x35,
                L"capabilities=%u&audioCodecs=%u&videoCodecs=%u&videoFunction=%u&objectEncoding=%u&duration=%u"
                ,(ulonglong)(uint)(local_50 + 200 + local_68),
                (ulonglong)*(ushort *)((longlong)param_1 + 0x1c2));
  if (iVar11 != 0) {
    pWVar21 = FUN_180007380(&local_58);
    pWVar24 = local_58;
    if (pWVar21 != local_58) {
      pWVar24 = pWVar21;
    }
    FUN_180012450(param_1 + 0x35,L"&userArgs=%s",(ulonglong)(local_50 + 10),pWVar24);
    pWVar21 = _Memory;
    if (pWVar24 != local_58) {
      pWVar21 = pWVar24;
    }
    if (pWVar21 != (LPWSTR)0x0) {
      free(pWVar21);
    }
  }
  if ((local_68 != 0) && (bVar8)) {
    pWVar21 = FUN_180007380(&local_70);
    pWVar24 = local_70;
    if (pWVar21 != local_70) {
      pWVar24 = pWVar21;
    }
    FUN_180012450(param_1 + 0x35,L"&tcUrl=%s",(ulonglong)(local_68 + 7),pWVar24);
    if (pWVar24 != local_70) {
      _Memory = pWVar24;
    }
    if (_Memory != (LPWSTR)0x0) {
      free(_Memory);
    }
  }
  if (((((int)param_1[9] == 0) && (uVar4 = *(ushort *)((longlong)param_1 + 0x1d6), uVar4 != 0)) &&
      (*(short *)((longlong)param_1 + 0x1d4) != 0)) && ((int)param_1[0x3a] != 0)) {
    pwVar18 = (wchar_t *)FUN_1800084f0(0x51a1);
    FUN_180023520(param_1 + 8,pwVar18,100,(ulonglong)uVar4);
  }
  uVar22 = FUN_18001bb10(DAT_180084840,param_1);
  if (local_70 != &DAT_1800847c4) {
    free(local_70);
  }
  if (local_58 != &DAT_1800847c4) {
    free(local_58);
  }
  if (local_98 != &DAT_1800847c4) {
    free(local_98);
  }
  return uVar22 & 0xff;
}


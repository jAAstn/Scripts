// rea decompile_all
// name: FUN_180045070
// address: 0x180045070
// body: available
// range: 0x180045070-0x18004604d inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_180045070(longlong *param_1,longlong param_2,LPWSTR param_3)

{
  int *piVar1;
  uint *puVar2;
  byte bVar3;
  ushort uVar4;
  longlong lVar5;
  undefined4 *puVar6;
  undefined2 *puVar7;
  bool bVar8;
  uint uVar9;
  int iVar10;
  int iVar11;
  LPWSTR pWVar12;
  void *pvVar13;
  size_t sVar14;
  undefined8 *puVar15;
  ulonglong *puVar16;
  LPCWSTR _Dst;
  LPWSTR pWVar17;
  wchar_t *pwVar18;
  longlong lVar19;
  void *pvVar20;
  undefined8 *puVar21;
  uint uVar22;
  longlong *plVar23;
  ulonglong uVar24;
  ulonglong uVar25;
  LPWSTR pWVar26;
  LPWSTR _Memory;
  char *_Str;
  undefined8 local_res20;
  LPWSTR in_stack_ffffffffffffff38;
  undefined8 *local_98;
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
  pWVar12 = (LPWSTR)&DAT_180089844;
  local_98 = &DAT_180089844;
  local_90 = 0;
  local_88 = 0;
  if (*(char *)((longlong)param_1 + 0xa1) != '\x01') goto LAB_180046031;
  pWVar17 = _Memory;
  if (param_3 != (LPWSTR)0x0) {
    do {
      pWVar26 = (LPWSTR)((longlong)pWVar17 + 1);
      switch(*(undefined1 *)((longlong)pWVar17 + param_2)) {
      case 1:
        pWVar12 = (LPWSTR)FUN_180007880(param_1 + 0x1d,param_2,(ulonglong)param_3,(longlong)pWVar26)
        ;
        pWVar17 = pWVar12;
        break;
      case 2:
        pWVar12 = (LPWSTR)FUN_180007880(param_1 + 0x1a,param_2,(ulonglong)param_3,(longlong)pWVar26)
        ;
        pWVar17 = pWVar12;
        break;
      case 3:
        pWVar12 = (LPWSTR)FUN_180007880(param_1 + 0x20,param_2,(ulonglong)param_3,(longlong)pWVar26)
        ;
        pWVar17 = pWVar12;
        break;
      case 4:
        pWVar12 = (LPWSTR)FUN_180007880(param_1 + 5,param_2,(ulonglong)param_3,(longlong)pWVar26);
        pWVar17 = pWVar12;
        break;
      case 5:
        pWVar12 = (LPWSTR)FUN_180008450((longlong *)
                                        ((longlong)*(int *)(param_1[1] + 8) + 0x38 +
                                        (longlong)param_1),param_2,(ulonglong)param_3,
                                        (longlong)pWVar26);
        pWVar17 = pWVar12;
        break;
      default:
        pWVar12 = (LPWSTR)FUN_18000eb70(param_2,(ulonglong)param_3,(longlong)pWVar26);
        pWVar17 = pWVar12;
        break;
      case 0x1e:
        pWVar12 = (LPWSTR)FUN_180007880(param_1 + 0x23,param_2,(ulonglong)param_3,(longlong)pWVar26)
        ;
        pWVar17 = pWVar12;
        break;
      case 0x1f:
        pWVar12 = (LPWSTR)FUN_180007880(param_1 + 0x26,param_2,(ulonglong)param_3,(longlong)pWVar26)
        ;
        pWVar17 = pWVar12;
        break;
      case 0x20:
        pWVar12 = (LPWSTR)FUN_180007880(param_1 + 0x29,param_2,(ulonglong)param_3,(longlong)pWVar26)
        ;
        pWVar17 = pWVar12;
        break;
      case 0x21:
        pWVar12 = (LPWSTR)FUN_180007880(param_1 + 0x2c,param_2,(ulonglong)param_3,(longlong)pWVar26)
        ;
        pWVar17 = pWVar12;
        break;
      case 0x22:
        pWVar12 = (LPWSTR)FUN_180007880(param_1 + 0x2f,param_2,(ulonglong)param_3,(longlong)pWVar26)
        ;
        pWVar17 = pWVar12;
        break;
      case 0x23:
        pWVar12 = (LPWSTR)FUN_180007880(param_1 + 0x32,param_2,(ulonglong)param_3,(longlong)pWVar26)
        ;
        pWVar17 = pWVar12;
        break;
      case 0x24:
        pWVar17 = (LPWSTR)FUN_18000eba0((longlong *)&local_78,&local_res20,param_2,
                                        (ulonglong)param_3,(longlong)pWVar26);
        pWVar12 = (LPWSTR)0x0;
        in_stack_ffffffffffffff38 = pWVar26;
        if ((-1 < (longlong)pWVar17) && (CONCAT44(local_res20._4_4_,(uint)local_res20) == 0x1c)) {
          plVar23 = (longlong *)CONCAT44(uStack_74,local_78);
          lVar5 = plVar23[1];
          param_1[0x38] = *plVar23;
          param_1[0x39] = lVar5;
          param_1[0x3a] = plVar23[2];
          pWVar12 = (LPWSTR)(ulonglong)*(uint *)(plVar23 + 3);
          *(uint *)(param_1 + 0x3b) = *(uint *)(plVar23 + 3);
        }
        break;
      case 0x27:
        pWVar12 = (LPWSTR)FUN_1800033a0(param_1 + 0x3c,param_2,(ulonglong)param_3,(longlong)pWVar26)
        ;
        pWVar17 = pWVar12;
        break;
      case 0x7a:
        pWVar12 = DAT_1800898c0;
        pWVar17 = pWVar26;
        if ((DAT_1800898c0[0x8ca] & L'\x01') == L'\0') {
          pWVar12 = (LPWSTR)FUN_180007880((longlong *)
                                          ((longlong)*(int *)(param_1[1] + 8) + 0x88 +
                                          (longlong)param_1),param_2,(ulonglong)param_3,
                                          (longlong)pWVar26);
          pWVar17 = pWVar12;
        }
      }
      if ((longlong)pWVar17 < 0) goto LAB_180046031;
    } while (pWVar17 < param_3);
  }
  lVar19 = (longlong)*(int *)(param_1[1] + 8);
  lVar5 = *(longlong *)(lVar19 + 0x58 + (longlong)param_1);
  if (*(int *)(lVar5 + 0x2c8) == 0) {
    uVar22 = *(uint *)(lVar19 + 0x40 + (longlong)param_1);
    plVar23 = (longlong *)(lVar5 + 0x2c0);
    pvVar13 = *(void **)(lVar19 + 0x38 + (longlong)param_1);
    if ((int)uVar22 < 1) {
LAB_180045336:
      *(undefined4 *)(lVar5 + 0x2c8) = 0;
      *(undefined2 *)*plVar23 = 0;
    }
    else {
      uVar9 = uVar22 * 2 + 2;
      if ((*(uint *)(lVar5 + 0x2cc) < uVar9) && (uVar9 = FUN_180007a20(plVar23,uVar9), uVar9 == 0))
      goto LAB_180045336;
      pvVar20 = (void *)*plVar23;
      *(uint *)(lVar5 + 0x2c8) = uVar22;
      *(undefined2 *)((longlong)pvVar20 + (ulonglong)uVar22 * 2) = 0;
      memcpy(pvVar20,pvVar13,(ulonglong)(uVar22 * 2));
    }
    FUN_180009cd0(plVar23);
  }
  uVar22 = *(uint *)((longlong)param_1 + 0xb4);
  uVar24 = 0xffffffffffffffff;
  local_res20._0_4_ = uVar22 & 0x10000;
  pWVar12 = (LPWSTR)(ulonglong)(uint)local_res20;
  local_78 = uVar22 & 0x20000;
  if (local_78 == 0) {
    if ((int)param_1[0x2d] == 0) {
LAB_180046031:
      return (ulonglong)pWVar12 & 0xffffffffffffff00;
    }
  }
  else {
    if (*(char *)((longlong)DAT_1800898c0 + 0x11bd) == '\0') goto LAB_18004538d;
    pvVar13 = (void *)FUN_180008730(0x51ca);
    plVar23 = param_1 + 8;
    if (pvVar13 == (void *)0x0) {
LAB_1800453f5:
      *(undefined4 *)(param_1 + 9) = 0;
      *(undefined2 *)*plVar23 = 0;
    }
    else {
      uVar25 = 0xffffffffffffffff;
      do {
        uVar25 = uVar25 + 1;
      } while (*(short *)((longlong)pvVar13 + uVar25 * 2) != 0);
      iVar11 = (int)uVar25;
      if (iVar11 < 1) goto LAB_1800453f5;
      local_80 = iVar11 * 2;
      if ((*(uint *)((longlong)param_1 + 0x4c) < local_80 + 2) &&
         (uVar9 = FUN_180007a20(plVar23,local_80 + 2), uVar9 == 0)) goto LAB_1800453f5;
      pvVar20 = (void *)*plVar23;
      *(int *)(param_1 + 9) = iVar11;
      *(undefined2 *)((longlong)pvVar20 + (uVar25 & 0xffffffff) * 2) = 0;
      memcpy(pvVar20,pvVar13,(ulonglong)local_80);
    }
    *(undefined1 *)(param_1 + 7) = 0;
    if ((*(uint *)((longlong)param_1 + 0x34) < 6) &&
       (uVar9 = FUN_180006060(param_1 + 5,6), uVar9 == 0)) {
      *(undefined4 *)(param_1 + 6) = 0;
      *(undefined1 *)param_1[5] = 0;
    }
    else {
      puVar6 = (undefined4 *)param_1[5];
      *(undefined4 *)(param_1 + 6) = 5;
      *(undefined1 *)((longlong)puVar6 + 5) = 0;
      *puVar6 = 0x504d5452;
      *(undefined1 *)(puVar6 + 1) = 0x45;
    }
    *(undefined1 *)((longlong)*(int *)(param_1[1] + 8) + 0x52 + (longlong)param_1) = 0;
  }
  plVar23 = param_1 + 8;
  if (((uint)local_res20 != 0) || ((uVar22 & 0x40000) != 0)) {
    if (*(char *)((longlong)DAT_1800898c0 + 0x11bd) == '\0') {
LAB_18004538d:
      return CONCAT71((int7)((ulonglong)DAT_1800898c0 >> 8),1);
    }
    pvVar13 = (void *)FUN_180008730(0x51ca);
    if (pvVar13 == (void *)0x0) {
LAB_1800454e4:
      *(undefined4 *)(param_1 + 9) = 0;
      *(undefined2 *)*plVar23 = 0;
    }
    else {
      do {
        uVar24 = uVar24 + 1;
      } while (*(short *)((longlong)pvVar13 + uVar24 * 2) != 0);
      iVar11 = (int)uVar24;
      if (iVar11 < 1) goto LAB_1800454e4;
      uVar9 = iVar11 * 2 + 2;
      if ((*(uint *)((longlong)param_1 + 0x4c) < uVar9) &&
         (uVar9 = FUN_180007a20(plVar23,uVar9), uVar9 == 0)) goto LAB_1800454e4;
      pvVar20 = (void *)*plVar23;
      *(int *)(param_1 + 9) = iVar11;
      *(undefined2 *)((longlong)pvVar20 + (uVar24 & 0xffffffff) * 2) = 0;
      memcpy(pvVar20,pvVar13,(ulonglong)(uint)(iVar11 * 2));
    }
    if ((uint)local_res20 != 0) {
      puVar2 = (uint *)((longlong)*(int *)(param_1[1] + 8) + 0xd4 + (longlong)param_1);
      *puVar2 = *puVar2 | 0x400;
    }
    if ((uVar22 & 0x40000) != 0) {
      puVar2 = (uint *)((longlong)*(int *)(param_1[1] + 8) + 0xd4 + (longlong)param_1);
      *puVar2 = *puVar2 | 0x4000;
    }
    *(undefined1 *)((longlong)*(int *)(param_1[1] + 8) + 0x52 + (longlong)param_1) = 0;
  }
  iVar10 = FUN_180006e00(param_1 + 0x23,&DAT_180078438,0,0xffffffff,in_stack_ffffffffffffff38,'\0');
  iVar11 = *(int *)(param_1[1] + 8);
  if (iVar10 < 0) {
    _Str = "rtmp://";
    if (local_78 != 0) {
      _Str = "rtmpe://";
    }
    sVar14 = strlen(_Str);
    *(undefined1 *)((longlong)param_1 + (longlong)iVar11 + 0x80) = 0;
    iVar10 = (int)sVar14;
    if ((iVar10 < 1) ||
       ((*(uint *)((longlong)param_1 + (longlong)iVar11 + 0x7c) < iVar10 + 1U &&
        (uVar22 = FUN_180006060((undefined8 *)((longlong)param_1 + (longlong)iVar11 + 0x70),
                                iVar10 + 1U), uVar22 == 0)))) {
      *(undefined4 *)((longlong)param_1 + (longlong)iVar11 + 0x78) = 0;
      **(undefined1 **)((longlong)param_1 + (longlong)iVar11 + 0x70) = 0;
    }
    else {
      pvVar13 = *(void **)((longlong)param_1 + (longlong)iVar11 + 0x70);
      *(int *)((longlong)param_1 + (longlong)iVar11 + 0x78) = iVar10;
      *(undefined1 *)((sVar14 & 0xffffffff) + (longlong)pvVar13) = 0;
      memcpy(pvVar13,_Str,sVar14 & 0xffffffff);
    }
    uVar22 = *(uint *)(param_1 + 0x1b);
    pvVar13 = (void *)param_1[0x1a];
    iVar11 = *(int *)(param_1[1] + 8);
    if (0 < (int)uVar22) {
      uVar9 = uVar22 * 3;
      if (((int)(char)param_1[0x1c] << 8 |
          (int)*(char *)((longlong)param_1 + (longlong)iVar11 + 0x80)) != 0x102) {
        uVar9 = uVar22;
      }
      uVar9 = *(int *)((longlong)param_1 + (longlong)iVar11 + 0x78) + 1 + uVar9;
      if ((uVar9 <= *(uint *)((longlong)param_1 + (longlong)iVar11 + 0x7c)) ||
         (uVar9 = FUN_180006060((undefined8 *)((longlong)param_1 + (longlong)iVar11 + 0x70),uVar9),
         uVar9 != 0)) {
        uVar9 = *(uint *)((longlong)param_1 + (longlong)iVar11 + 0x78);
        pvVar20 = (void *)(*(longlong *)((longlong)param_1 + (longlong)iVar11 + 0x70) +
                          (ulonglong)uVar9);
        *(uint *)((longlong)param_1 + (longlong)iVar11 + 0x78) = uVar9 + uVar22;
        *(undefined1 *)((longlong)pvVar20 + (ulonglong)uVar22) = 0;
        memcpy(pvVar20,pvVar13,(ulonglong)uVar22);
      }
    }
    iVar11 = *(int *)(param_1[1] + 8);
    uVar22 = *(int *)((longlong)param_1 + (longlong)iVar11 + 0x78) + 2;
    if ((uVar22 <= *(uint *)((longlong)param_1 + (longlong)iVar11 + 0x7c)) ||
       (uVar22 = FUN_180006060((undefined8 *)((longlong)param_1 + (longlong)iVar11 + 0x70),uVar22),
       uVar22 != 0)) {
      *(undefined1 *)
       ((ulonglong)*(uint *)((longlong)param_1 + (longlong)iVar11 + 0x78) +
       *(longlong *)((longlong)param_1 + (longlong)iVar11 + 0x70)) = 0x2f;
      piVar1 = (int *)((longlong)param_1 + (longlong)iVar11 + 0x78);
      *piVar1 = *piVar1 + 1;
      *(undefined1 *)
       ((ulonglong)*(uint *)((longlong)param_1 + (longlong)iVar11 + 0x78) +
       *(longlong *)((longlong)param_1 + (longlong)iVar11 + 0x70)) = 0;
    }
    uVar22 = *(uint *)(param_1 + 0x30);
    pvVar13 = (void *)param_1[0x2f];
    iVar11 = *(int *)(param_1[1] + 8);
    if (0 < (int)uVar22) {
      uVar9 = uVar22 * 3;
      if (((int)(char)param_1[0x31] << 8 |
          (int)*(char *)((longlong)param_1 + (longlong)iVar11 + 0x80)) != 0x102) {
        uVar9 = uVar22;
      }
      uVar9 = *(int *)((longlong)param_1 + (longlong)iVar11 + 0x78) + 1 + uVar9;
      if ((uVar9 <= *(uint *)((longlong)param_1 + (longlong)iVar11 + 0x7c)) ||
         (uVar9 = FUN_180006060((undefined8 *)((longlong)param_1 + (longlong)iVar11 + 0x70),uVar9),
         uVar9 != 0)) {
        uVar9 = *(uint *)((longlong)param_1 + (longlong)iVar11 + 0x78);
        pvVar20 = (void *)(*(longlong *)((longlong)param_1 + (longlong)iVar11 + 0x70) +
                          (ulonglong)uVar9);
        *(uint *)((longlong)param_1 + (longlong)iVar11 + 0x78) = uVar9 + uVar22;
        *(undefined1 *)((ulonglong)uVar22 + (longlong)pvVar20) = 0;
        memcpy(pvVar20,pvVar13,(ulonglong)uVar22);
      }
    }
    bVar8 = true;
  }
  else {
    uVar22 = *(uint *)(param_1 + 0x24);
    pvVar13 = (void *)param_1[0x23];
    *(char *)((longlong)param_1 + (longlong)iVar11 + 0x80) = (char)param_1[0x25];
    if (((int)uVar22 < 1) ||
       ((*(uint *)((longlong)param_1 + (longlong)iVar11 + 0x7c) < uVar22 + 1 &&
        (uVar9 = FUN_180006060((undefined8 *)((longlong)param_1 + (longlong)iVar11 + 0x70),
                               uVar22 + 1), uVar9 == 0)))) {
      *(undefined4 *)((longlong)param_1 + (longlong)iVar11 + 0x78) = 0;
      **(undefined1 **)((longlong)param_1 + (longlong)iVar11 + 0x70) = 0;
    }
    else {
      pvVar20 = *(void **)((longlong)param_1 + (longlong)iVar11 + 0x70);
      *(uint *)((longlong)param_1 + (longlong)iVar11 + 0x78) = uVar22;
      *(undefined1 *)((ulonglong)uVar22 + (longlong)pvVar20) = 0;
      memcpy(pvVar20,pvVar13,(ulonglong)uVar22);
    }
    iVar11 = FUN_180006cd0((longlong *)
                           ((longlong)*(int *)(param_1[1] + 8) + 0x70 + (longlong)param_1),0x2f,
                           iVar10 + 3,0xffffffff,'\0');
    if (iVar11 < 0) {
      iVar11 = *(int *)(param_1[1] + 8);
      uVar22 = *(int *)((longlong)param_1 + (longlong)iVar11 + 0x78) + 2;
      if ((uVar22 <= *(uint *)((longlong)param_1 + (longlong)iVar11 + 0x7c)) ||
         (uVar22 = FUN_180006060((undefined8 *)((longlong)param_1 + (longlong)iVar11 + 0x70),uVar22)
         , uVar22 != 0)) {
        *(undefined1 *)
         ((ulonglong)*(uint *)((longlong)param_1 + (longlong)iVar11 + 0x78) +
         *(longlong *)((longlong)param_1 + (longlong)iVar11 + 0x70)) = 0x2f;
        piVar1 = (int *)((longlong)param_1 + (longlong)iVar11 + 0x78);
        *piVar1 = *piVar1 + 1;
        *(undefined1 *)
         ((ulonglong)*(uint *)((longlong)param_1 + (longlong)iVar11 + 0x78) +
         *(longlong *)((longlong)param_1 + (longlong)iVar11 + 0x70)) = 0;
      }
      uVar22 = *(uint *)(param_1 + 0x30);
      pvVar13 = (void *)param_1[0x2f];
      iVar11 = *(int *)(param_1[1] + 8);
      if (0 < (int)uVar22) {
        uVar9 = uVar22 * 3;
        if (((int)(char)param_1[0x31] << 8 |
            (int)*(char *)((longlong)param_1 + (longlong)iVar11 + 0x80)) != 0x102) {
          uVar9 = uVar22;
        }
        uVar9 = *(int *)((longlong)param_1 + (longlong)iVar11 + 0x78) + 1 + uVar9;
        if ((uVar9 <= *(uint *)((longlong)param_1 + (longlong)iVar11 + 0x7c)) ||
           (uVar9 = FUN_180006060((undefined8 *)((longlong)param_1 + (longlong)iVar11 + 0x70),uVar9)
           , uVar9 != 0)) {
          uVar9 = *(uint *)((longlong)param_1 + (longlong)iVar11 + 0x78);
          pvVar20 = (void *)(*(longlong *)((longlong)param_1 + (longlong)iVar11 + 0x70) +
                            (ulonglong)uVar9);
          *(uint *)((longlong)param_1 + (longlong)iVar11 + 0x78) = uVar9 + uVar22;
          *(undefined1 *)((longlong)pvVar20 + (ulonglong)uVar22) = 0;
          memcpy(pvVar20,pvVar13,(ulonglong)uVar22);
        }
      }
    }
  }
  puVar15 = local_98;
  if ((int)param_1[0x2d] != 0) {
    iVar11 = FUN_180006cd0(param_1 + 0x2c,0x2f,0,0xffffffff,'\0');
    if ((-1 < iVar11) && (iVar11 = FUN_180006cd0(param_1 + 0x2f,0x2f,0,0xffffffff,'\0'), iVar11 < 0)
       ) {
      iVar11 = *(int *)(param_1[1] + 8);
      uVar22 = *(int *)((longlong)param_1 + (longlong)iVar11 + 0x78) + 0xb;
      if ((uVar22 <= *(uint *)((longlong)param_1 + (longlong)iVar11 + 0x7c)) ||
         (uVar22 = FUN_180006060((undefined8 *)((longlong)param_1 + (longlong)iVar11 + 0x70),uVar22)
         , uVar22 != 0)) {
        uVar22 = *(uint *)((longlong)param_1 + (longlong)iVar11 + 0x78);
        uVar24 = (ulonglong)uVar22;
        lVar5 = *(longlong *)((longlong)param_1 + (longlong)iVar11 + 0x70);
        *(uint *)((longlong)param_1 + (longlong)iVar11 + 0x78) = uVar22 + 10;
        *(undefined1 *)(lVar5 + 10 + uVar24) = 0;
        *(undefined8 *)(lVar5 + uVar24) = 0x736e696665645f2f;
        *(undefined2 *)(lVar5 + 8 + uVar24) = 0x5f74;
      }
    }
    iVar11 = *(int *)(param_1[1] + 8);
    uVar22 = *(int *)((longlong)param_1 + (longlong)iVar11 + 0x78) + 2;
    if ((uVar22 <= *(uint *)((longlong)param_1 + (longlong)iVar11 + 0x7c)) ||
       (uVar22 = FUN_180006060((undefined8 *)((longlong)param_1 + (longlong)iVar11 + 0x70),uVar22),
       uVar22 != 0)) {
      *(undefined1 *)
       ((ulonglong)*(uint *)((longlong)param_1 + (longlong)iVar11 + 0x78) +
       *(longlong *)((longlong)param_1 + (longlong)iVar11 + 0x70)) = 0x2f;
      piVar1 = (int *)((longlong)param_1 + (longlong)iVar11 + 0x78);
      *piVar1 = *piVar1 + 1;
      *(undefined1 *)
       ((ulonglong)*(uint *)((longlong)param_1 + (longlong)iVar11 + 0x78) +
       *(longlong *)((longlong)param_1 + (longlong)iVar11 + 0x70)) = 0;
    }
    uVar22 = *(uint *)(param_1 + 0x2d);
    pvVar13 = (void *)param_1[0x2c];
    iVar11 = *(int *)(param_1[1] + 8);
    if (0 < (int)uVar22) {
      uVar9 = uVar22 * 3;
      if (((int)(char)param_1[0x2e] << 8 |
          (int)*(char *)((longlong)param_1 + (longlong)iVar11 + 0x80)) != 0x102) {
        uVar9 = uVar22;
      }
      uVar9 = *(int *)((longlong)param_1 + (longlong)iVar11 + 0x78) + 1 + uVar9;
      if ((uVar9 <= *(uint *)((longlong)param_1 + (longlong)iVar11 + 0x7c)) ||
         (uVar9 = FUN_180006060((undefined8 *)((longlong)param_1 + (longlong)iVar11 + 0x70),uVar9),
         uVar9 != 0)) {
        uVar9 = *(uint *)((longlong)param_1 + (longlong)iVar11 + 0x78);
        pvVar20 = (void *)(*(longlong *)((longlong)param_1 + (longlong)iVar11 + 0x70) +
                          (ulonglong)uVar9);
        *(uint *)((longlong)param_1 + (longlong)iVar11 + 0x78) = uVar9 + uVar22;
        *(undefined1 *)((ulonglong)uVar22 + (longlong)pvVar20) = 0;
        memcpy(pvVar20,pvVar13,(ulonglong)uVar22);
      }
    }
    puVar15 = FUN_18000c840(&local_70,(int *)(param_1 + 0x2c));
    local_88 = CONCAT11(local_88._1_1_,*(undefined1 *)(puVar15 + 2));
    if (*(int *)((longlong)puVar15 + 0xc) == 0) {
      local_90 = local_90 & 0xffffffff;
    }
    else {
      local_98 = (undefined8 *)*puVar15;
      local_90 = CONCAT44(*(int *)((longlong)puVar15 + 0xc),*(undefined4 *)(puVar15 + 1));
      puVar15[1] = 0;
      *puVar15 = &DAT_180089844;
    }
    if (local_70 != (LPWSTR)&DAT_180089844) {
      free(local_70);
    }
    FUN_18000f0b0((longlong *)&local_98);
    puVar15 = local_98;
    if ((int)param_1[6] == 0) {
      plVar23 = param_1 + 5;
      puVar16 = (ulonglong *)FUN_18000c2d0((int *)&local_res20,(longlong *)&local_98,0);
      puVar15 = local_98;
      uVar24 = *puVar16;
      pvVar13 = (void *)((uVar24 & 0xffffffff) + (longlong)local_98);
      *(byte *)(param_1 + 7) = (byte)local_88;
      iVar11 = (int)(uVar24 >> 0x20);
      if ((iVar11 < 1) ||
         ((*(uint *)((longlong)param_1 + 0x34) < iVar11 + 1U &&
          (uVar22 = FUN_180006060(plVar23,iVar11 + 1U), uVar22 == 0)))) {
        *(undefined4 *)(param_1 + 6) = 0;
        *(undefined1 *)*plVar23 = 0;
        uVar22 = FUN_180006cd0(param_1 + 0x2c,0x3a,0,0xffffffff,'\0');
        if (-1 < (int)uVar22) {
          uVar9 = *(uint *)(param_1 + 0x2d);
          if (((int)uVar9 < 0) || (uVar9 <= uVar22)) {
            uVar22 = uVar9;
          }
          pvVar13 = (void *)param_1[0x2c];
          *(char *)(param_1 + 7) = (char)param_1[0x2e];
          if ((0 < (int)uVar22) &&
             ((uVar22 + 1 <= *(uint *)((longlong)param_1 + 0x34) ||
              (uVar9 = FUN_180006060(plVar23,uVar22 + 1), uVar9 != 0)))) {
            pvVar20 = (void *)*plVar23;
            *(uint *)(param_1 + 6) = uVar22;
            *(undefined1 *)((ulonglong)uVar22 + (longlong)pvVar20) = 0;
            memcpy(pvVar20,pvVar13,(ulonglong)uVar22);
            goto LAB_180045b42;
          }
          *(undefined4 *)(param_1 + 6) = 0;
          *(undefined1 *)*plVar23 = 0;
        }
        plVar23 = param_1 + 5;
        *(undefined1 *)(param_1 + 7) = 0;
        if ((*(uint *)((longlong)param_1 + 0x34) < 4) &&
           (uVar22 = FUN_180006060(plVar23,4), uVar22 == 0)) {
          *(undefined4 *)(param_1 + 6) = 0;
          *(undefined1 *)*plVar23 = 0;
        }
        else {
          puVar7 = (undefined2 *)*plVar23;
          *(undefined4 *)(param_1 + 6) = 3;
          *(undefined1 *)((longlong)puVar7 + 3) = 0;
          *puVar7 = 0x4c46;
          *(undefined1 *)(puVar7 + 1) = 0x56;
        }
      }
      else {
        pvVar20 = (void *)*plVar23;
        *(int *)(param_1 + 6) = iVar11;
        *(undefined1 *)((uVar24 >> 0x20) + (longlong)pvVar20) = 0;
        memcpy(pvVar20,pvVar13,uVar24 >> 0x20);
      }
    }
  }
LAB_180045b42:
  lVar19 = FUN_18004b1b0((longlong)(DAT_1800898c0 + 0x898),
                         *(int *)((longlong)*(int *)(param_1[1] + 8) + 0x34 + (longlong)param_1),
                         param_1 + 0x29,0);
  iVar11 = *(int *)(param_1[1] + 8);
  lVar5 = *(longlong *)((longlong)iVar11 + 0xd8 + (longlong)param_1);
  if (lVar19 != lVar5) {
    if (lVar5 != 0) {
      piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar5 + 0x18) + 4) + 0x18 + lVar5);
      *piVar1 = *piVar1 + -1;
      if (*piVar1 == 0) {
        puVar21 = (undefined8 *)((longlong)*(int *)(*(longlong *)(lVar5 + 0x18) + 8) + 0x18 + lVar5)
        ;
        (**(code **)*puVar21)(puVar21,1);
      }
    }
    *(longlong *)((longlong)iVar11 + 0xd8 + (longlong)param_1) = lVar19;
    if (lVar19 != 0) {
      piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar19 + 0x18) + 4) + 0x18 + lVar19);
      *piVar1 = *piVar1 + 1;
    }
  }
  if (*(longlong *)((longlong)*(int *)(param_1[1] + 8) + 0xd8 + (longlong)param_1) == 0) {
    lVar19 = FUN_18004b350((longlong)(DAT_1800898c0 + 0x898),
                           *(int *)((longlong)*(int *)(param_1[1] + 8) + 0x34 + (longlong)param_1),
                           param_1 + 0x26,0);
    iVar11 = *(int *)(param_1[1] + 8);
    lVar5 = *(longlong *)((longlong)iVar11 + 0xd8 + (longlong)param_1);
    if (lVar19 != lVar5) {
      if (lVar5 != 0) {
        piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar5 + 0x18) + 4) + 0x18 + lVar5);
        *piVar1 = *piVar1 + -1;
        if (*piVar1 == 0) {
          puVar21 = (undefined8 *)
                    ((longlong)*(int *)(*(longlong *)(lVar5 + 0x18) + 8) + lVar5 + 0x18);
          (**(code **)*puVar21)(puVar21,1);
        }
      }
      *(longlong *)((longlong)iVar11 + 0xd8 + (longlong)param_1) = lVar19;
      if (lVar19 != 0) {
        piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar19 + 0x18) + 4) + 0x18 + lVar19);
        *piVar1 = *piVar1 + 1;
      }
    }
  }
  iVar11 = *(int *)(param_1[1] + 8);
  lVar5 = *(longlong *)((longlong)param_1 + (longlong)iVar11 + 0xd8);
  if (((lVar5 != 0) &&
      (lVar19 = (longlong)*(int *)(*(longlong *)(lVar5 + 0x18) + 8),
      *(int *)(lVar19 + 0xd0 + lVar5) != 0)) &&
     ((bVar3 = *(byte *)(lVar19 + 0xe0 + lVar5),
      *(byte *)((longlong)param_1 + (longlong)iVar11 + 0xd0) <= bVar3 ||
      (*(int *)((longlong)param_1 + (longlong)iVar11 + 0xc0) == 0)))) {
    *(byte *)((longlong)param_1 + (longlong)iVar11 + 0xd0) = bVar3;
    puVar21 = (undefined8 *)((longlong)param_1 + (longlong)iVar11 + 0xb8);
    pvVar13 = *(void **)(lVar19 + 200 + lVar5);
    uVar22 = *(uint *)(lVar19 + 0xd0 + lVar5);
    if ((int)uVar22 < 1) {
LAB_180045cfe:
      *(undefined4 *)((longlong)param_1 + (longlong)iVar11 + 0xc0) = 0;
      *(undefined2 *)*puVar21 = 0;
    }
    else {
      uVar9 = uVar22 * 2 + 2;
      if ((*(uint *)((longlong)param_1 + (longlong)iVar11 + 0xc4) < uVar9) &&
         (uVar9 = FUN_180007a20(puVar21,uVar9), uVar9 == 0)) goto LAB_180045cfe;
      pvVar20 = (void *)*puVar21;
      *(uint *)((longlong)param_1 + (longlong)iVar11 + 0xc0) = uVar22;
      *(undefined2 *)((longlong)pvVar20 + (ulonglong)uVar22 * 2) = 0;
      memcpy(pvVar20,pvVar13,(ulonglong)(uVar22 * 2));
    }
    if (*(int *)((longlong)param_1 + (longlong)iVar11 + 0xc0) != 0) {
      puVar15 = (undefined8 *)((longlong)param_1 + (longlong)*(int *)(param_1[1] + 8) + 0xa0);
      lVar5 = *(longlong *)((longlong)*(int *)(param_1[1] + 8) + 0xd8 + (longlong)param_1);
      lVar19 = (longlong)*(int *)(*(longlong *)(lVar5 + 0x18) + 8);
      uVar22 = *(uint *)(lVar19 + 0xb8 + lVar5);
      pvVar13 = *(void **)(lVar19 + 0xb0 + lVar5);
      *(undefined1 *)(puVar15 + 2) = *(undefined1 *)(lVar19 + 0xc0 + lVar5);
      if (((int)uVar22 < 1) ||
         ((*(uint *)((longlong)puVar15 + 0xc) < uVar22 + 1 &&
          (uVar9 = FUN_180006060(puVar15,uVar22 + 1), uVar9 == 0)))) {
        *(undefined4 *)(puVar15 + 1) = 0;
        *(undefined1 *)*puVar15 = 0;
      }
      else {
        pvVar20 = (void *)*puVar15;
        *(uint *)(puVar15 + 1) = uVar22;
        *(undefined1 *)((ulonglong)uVar22 + (longlong)pvVar20) = 0;
        memcpy(pvVar20,pvVar13,(ulonglong)uVar22);
      }
      FUN_18000f140((longlong *)((longlong)*(int *)(param_1[1] + 8) + 0xb8 + (longlong)param_1),
                    0x104);
      goto LAB_180045e35;
    }
  }
  puVar16 = (ulonglong *)FUN_18000ef10((uint *)&local_res20,(int *)&local_98,'\0');
  uVar24 = *puVar16;
  pWVar12 = (LPWSTR)(uVar24 >> 0x20);
  iVar11 = (int)(uVar24 >> 0x20);
  if ((iVar11 < 1) || (_Dst = malloc((ulonglong)(iVar11 + 0x10)), _Dst == (LPCWSTR)0x0)) {
    _Dst = (LPCWSTR)&DAT_180089844;
    pWVar12 = _Memory;
  }
  else {
    *(undefined1 *)((longlong)_Dst + (longlong)pWVar12) = 0;
    memcpy(_Dst,(void *)((uVar24 & 0xffffffff) + (longlong)puVar15),(size_t)pWVar12);
  }
  FUN_180007aa0((longlong *)((longlong)*(int *)(param_1[1] + 8) + 0xb8 + (longlong)param_1),_Dst,
                (uint)pWVar12,(byte)local_88,0);
  if (_Dst != (LPCWSTR)&DAT_180089844) {
    free(_Dst);
  }
LAB_180045e35:
  FUN_18000e520((longlong *)&local_58,(byte *)param_1[0x3c],*(uint *)(param_1 + 0x3d),'\0');
  FUN_18000e520((longlong *)&local_70,(byte *)param_1[0x23],*(uint *)(param_1 + 0x24),'\0');
  iVar11 = local_50;
  FUN_180024100(param_1 + 0x35,
                L"capabilities=%u&audioCodecs=%u&videoCodecs=%u&videoFunction=%u&objectEncoding=%u&duration=%u"
                ,(ulonglong)(uint)(local_50 + 200 + local_68),
                (ulonglong)*(ushort *)((longlong)param_1 + 0x1c2));
  if (iVar11 != 0) {
    pWVar17 = FUN_1800075b0(&local_58);
    pWVar12 = local_58;
    if (pWVar17 != local_58) {
      pWVar12 = pWVar17;
    }
    FUN_1800125d0(param_1 + 0x35,L"&userArgs=%s",(ulonglong)(local_50 + 10),pWVar12);
    pWVar17 = _Memory;
    if (pWVar12 != local_58) {
      pWVar17 = pWVar12;
    }
    if (pWVar17 != (LPWSTR)0x0) {
      free(pWVar17);
    }
  }
  if ((local_68 != 0) && (bVar8)) {
    pWVar17 = FUN_1800075b0(&local_70);
    pWVar12 = local_70;
    if (pWVar17 != local_70) {
      pWVar12 = pWVar17;
    }
    FUN_1800125d0(param_1 + 0x35,L"&tcUrl=%s",(ulonglong)(local_68 + 7),pWVar12);
    if (pWVar12 != local_70) {
      _Memory = pWVar12;
    }
    if (_Memory != (LPWSTR)0x0) {
      free(_Memory);
    }
  }
  if (((((int)param_1[9] == 0) && (uVar4 = *(ushort *)((longlong)param_1 + 0x1d6), uVar4 != 0)) &&
      (*(short *)((longlong)param_1 + 0x1d4) != 0)) && ((int)param_1[0x3a] != 0)) {
    pwVar18 = (wchar_t *)FUN_180008730(0x51a1);
    FUN_180024100(param_1 + 8,pwVar18,100,(ulonglong)uVar4);
  }
  uVar24 = FUN_18001c200((longlong)DAT_1800898c0,param_1);
  if (local_70 != (LPWSTR)&DAT_180089844) {
    free(local_70);
  }
  if (local_58 != (LPWSTR)&DAT_180089844) {
    free(local_58);
  }
  if (local_98 != &DAT_180089844) {
    free(local_98);
  }
  return uVar24 & 0xff;
}


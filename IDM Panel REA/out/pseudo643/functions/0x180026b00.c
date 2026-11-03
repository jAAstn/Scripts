// rea decompile_all
// name: FUN_180026b00
// address: 0x180026b00
// body: available
// range: 0x180026b00-0x180027092 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_180026b00(longlong *param_1,ulonglong param_2,ulonglong param_3)

{
  undefined1 *puVar1;
  byte bVar2;
  void *pvVar3;
  void *_Dst;
  bool bVar4;
  bool bVar5;
  uint uVar6;
  int iVar7;
  uint uVar8;
  undefined8 uVar9;
  ulonglong *puVar10;
  undefined8 *_Dst_00;
  undefined8 **ppuVar11;
  LPCWSTR _Dst_01;
  longlong lVar12;
  longlong lVar13;
  longlong *plVar14;
  ulonglong uVar15;
  ulonglong uVar16;
  undefined8 *_Memory;
  uint local_res8 [2];
  undefined8 *local_78;
  undefined8 local_70;
  ushort local_68;
  undefined8 *local_60;
  undefined8 local_58;
  undefined2 local_50;
  undefined8 *local_48 [4];
  
  uVar16 = 0;
  local_res8[0] = 0;
  local_78 = &DAT_180089844;
  local_70 = 0;
  local_68 = 0;
  local_60 = &DAT_180089844;
  local_58 = 0;
  local_50 = 0;
  if (*(char *)((longlong)param_1 + 0xa1) == '\x01') {
    uVar15 = param_2;
    if (param_3 != 0) {
      do {
        puVar1 = (undefined1 *)(uVar16 + param_2);
        uVar16 = uVar16 + 1;
        switch(*puVar1) {
        case 1:
          uVar15 = param_2;
          uVar16 = FUN_180007880(param_1 + 0x1d,param_2,param_3,uVar16);
          break;
        case 2:
          uVar15 = param_2;
          uVar16 = FUN_180007880(param_1 + 0x1a,param_2,param_3,uVar16);
          break;
        case 3:
          uVar15 = param_2;
          uVar16 = FUN_180007880(param_1 + 0x20,param_2,param_3,uVar16);
          break;
        case 4:
          uVar15 = param_2;
          uVar16 = FUN_180007880(param_1 + 5,param_2,param_3,uVar16);
          break;
        case 5:
          uVar15 = param_2;
          uVar16 = FUN_180008450((longlong *)
                                 ((longlong)*(int *)(param_1[1] + 8) + 0x38 + (longlong)param_1),
                                 param_2,param_3,uVar16);
          break;
        case 6:
          lVar12 = (longlong)*(int *)(param_1[1] + 8) + 0x70;
LAB_180026c45:
          uVar15 = param_2;
          uVar16 = FUN_180007880((longlong *)(lVar12 + (longlong)param_1),param_2,param_3,uVar16);
          break;
        default:
          uVar15 = param_3;
          uVar16 = FUN_18000eb70(param_2,param_3,uVar16);
          break;
        case 0x15:
          uVar15 = param_2;
          uVar16 = FUN_180007880((longlong *)&local_78,param_2,param_3,uVar16);
          break;
        case 0x16:
          uVar15 = param_2;
          uVar16 = FUN_180007880((longlong *)&local_60,param_2,param_3,uVar16);
          break;
        case 0x17:
          uVar15 = param_2;
          uVar16 = FUN_180007880(param_1 + 0x23,param_2,param_3,uVar16);
          break;
        case 0x18:
          uVar15 = param_2;
          uVar16 = FUN_180007880(param_1 + 0x26,param_2,param_3,uVar16);
          break;
        case 0x7a:
          if ((*(byte *)(DAT_1800898c0 + 0x1194) & 1) == 0) {
            lVar12 = (longlong)*(int *)(param_1[1] + 8) + 0x88;
            goto LAB_180026c45;
          }
          break;
        case 0x81:
          uVar16 = FUN_18000ebd0((int *)(param_1 + 0x10),uVar15,param_2,param_3,uVar16);
        }
        if ((longlong)uVar16 < 0) goto LAB_180026d9c;
      } while (uVar16 < param_3);
    }
    if ((*(int *)((longlong)*(int *)(param_1[1] + 8) + 0x78 + (longlong)param_1) != 0) ||
       (uVar9 = FUN_180027930((longlong)param_1,(longlong *)&local_78,(longlong *)&local_60),
       (char)uVar9 != '\0')) {
      _Memory = local_78;
      lVar13 = (longlong)*(int *)(param_1[1] + 8);
      lVar12 = *(longlong *)(lVar13 + 0x58 + (longlong)param_1);
      if (*(int *)(lVar12 + 0x2c8) == 0) {
        uVar8 = *(uint *)(lVar13 + 0x40 + (longlong)param_1);
        plVar14 = (longlong *)(lVar12 + 0x2c0);
        pvVar3 = *(void **)(lVar13 + 0x38 + (longlong)param_1);
        if ((int)uVar8 < 1) {
LAB_180026df2:
          *(undefined4 *)(lVar12 + 0x2c8) = 0;
          *(undefined2 *)*plVar14 = 0;
        }
        else {
          uVar6 = uVar8 * 2 + 2;
          if ((*(uint *)(lVar12 + 0x2cc) < uVar6) &&
             (uVar6 = FUN_180007a20(plVar14,uVar6), uVar6 == 0)) goto LAB_180026df2;
          _Dst = (void *)*plVar14;
          *(uint *)(lVar12 + 0x2c8) = uVar8;
          *(undefined2 *)((longlong)_Dst + (ulonglong)uVar8 * 2) = 0;
          memcpy(_Dst,pvVar3,(ulonglong)(uVar8 * 2));
        }
        FUN_180009cd0(plVar14);
      }
      iVar7 = _stricmp((char *)param_1[0x23],"anonymous");
      if (iVar7 == 0) {
        *(undefined4 *)(param_1 + 0x24) = 0;
        *(undefined1 *)param_1[0x23] = 0;
        *(undefined4 *)(param_1 + 0x27) = 0;
        *(undefined1 *)param_1[0x26] = 0;
      }
      if ((int)local_70 == 0) {
        ppuVar11 = (undefined8 **)
                   FUN_18000c840(local_48,(int *)((longlong)*(int *)(param_1[1] + 8) + 0x70 +
                                                 (longlong)param_1));
        bVar5 = false;
        bVar4 = true;
        _Dst_00 = local_78;
      }
      else {
        puVar10 = (ulonglong *)FUN_18000ef10(local_res8,(int *)&local_78,'\x01');
        uVar16 = *puVar10;
        local_68 = local_68 & 0xff;
        iVar7 = (int)(uVar16 >> 0x20);
        if (0 < iVar7) {
          local_70._4_4_ = iVar7 + 0x10U;
          _Dst_00 = malloc((ulonglong)(iVar7 + 0x10U));
          if (_Dst_00 != (undefined8 *)0x0) {
            local_70 = CONCAT44(local_70._4_4_,iVar7);
            *(undefined1 *)((longlong)_Dst_00 + (uVar16 >> 0x20)) = 0;
            local_78 = _Dst_00;
            memcpy(_Dst_00,(void *)((uVar16 & 0xffffffff) + (longlong)_Memory),uVar16 >> 0x20);
            ppuVar11 = &local_78;
            bVar5 = true;
            bVar4 = false;
            goto LAB_180026eef;
          }
        }
        local_70 = 0;
        local_78 = &DAT_180089844;
        ppuVar11 = &local_78;
        bVar5 = true;
        bVar4 = false;
        _Dst_00 = &DAT_180089844;
      }
LAB_180026eef:
      if ((undefined8 *)param_1[2] != &DAT_180089844) {
        free((undefined8 *)param_1[2]);
      }
      *(undefined1 *)(param_1 + 4) = *(undefined1 *)(ppuVar11 + 2);
      iVar7 = *(int *)((longlong)ppuVar11 + 0xc);
      *(int *)((longlong)param_1 + 0x1c) = iVar7;
      if (iVar7 == 0) {
        param_1[2] = (longlong)&DAT_180089844;
        param_1[3] = 0;
      }
      else {
        param_1[2] = (longlong)*ppuVar11;
        *(undefined4 *)(param_1 + 3) = *(undefined4 *)(ppuVar11 + 1);
        *ppuVar11 = &DAT_180089844;
        ppuVar11[1] = (undefined8 *)0x0;
        _Dst_00 = local_78;
      }
      if ((bVar4) && (local_48[0] != &DAT_180089844)) {
        free(local_48[0]);
      }
      if ((bVar5) && (_Dst_00 != &DAT_180089844)) {
        free(_Dst_00);
      }
      FUN_18000f0b0(param_1 + 2);
      puVar10 = (ulonglong *)FUN_18000ef10(local_res8,(int *)(param_1 + 2),'\0');
      lVar12 = param_1[2];
      bVar2 = *(byte *)(param_1 + 4);
      uVar16 = *puVar10;
      uVar15 = uVar16 >> 0x20;
      iVar7 = (int)(uVar16 >> 0x20);
      if ((iVar7 < 1) || (_Dst_01 = malloc((ulonglong)(iVar7 + 0x10)), _Dst_01 == (LPCWSTR)0x0)) {
        uVar15 = 0;
        _Dst_01 = (LPCWSTR)&DAT_180089844;
      }
      else {
        *(undefined1 *)(uVar15 + (longlong)_Dst_01) = 0;
        memcpy(_Dst_01,(void *)((uVar16 & 0xffffffff) + lVar12),uVar15);
      }
      FUN_180007aa0((longlong *)((longlong)*(int *)(param_1[1] + 8) + 0xb8 + (longlong)param_1),
                    _Dst_01,(uint)uVar15,bVar2,0);
      if (_Dst_01 != (LPCWSTR)&DAT_180089844) {
        free(_Dst_01);
      }
      if ((int)param_1[6] == 0) {
        puVar10 = (ulonglong *)FUN_18000c2d0((int *)local_res8,param_1 + 2,-1);
        lVar12 = param_1[2];
        uVar16 = *puVar10;
        *(char *)(param_1 + 7) = (char)param_1[4];
        iVar7 = (int)(uVar16 >> 0x20);
        if ((iVar7 < 1) ||
           ((*(uint *)((longlong)param_1 + 0x34) < iVar7 + 1U &&
            (uVar8 = FUN_180006060(param_1 + 5,iVar7 + 1U), uVar8 == 0)))) {
          *(undefined4 *)(param_1 + 6) = 0;
          *(undefined1 *)param_1[5] = 0;
        }
        else {
          pvVar3 = (void *)param_1[5];
          *(int *)(param_1 + 6) = iVar7;
          *(undefined1 *)((uVar16 >> 0x20) + (longlong)pvVar3) = 0;
          memcpy(pvVar3,(void *)(lVar12 + (uVar16 & 0xffffffff)),uVar16 >> 0x20);
        }
      }
      uVar16 = FUN_18001c200(DAT_1800898c0,param_1);
      uVar16 = uVar16 & 0xff;
      goto LAB_180026d9e;
    }
  }
LAB_180026d9c:
  uVar16 = 0;
  _Memory = local_78;
LAB_180026d9e:
  if (local_60 != &DAT_180089844) {
    free(local_60);
  }
  if (_Memory != &DAT_180089844) {
    free(_Memory);
  }
  return uVar16;
}


// rea decompile_all
// name: FUN_180029de0
// address: 0x180029de0
// body: available
// range: 0x180029de0-0x18002a652 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined1 FUN_180029de0(longlong *param_1,ulonglong param_2,ulonglong param_3)

{
  undefined1 *puVar1;
  int *piVar2;
  void *pvVar3;
  undefined1 uVar4;
  int iVar5;
  int iVar6;
  uint uVar7;
  uint uVar8;
  undefined8 *puVar9;
  undefined8 uVar10;
  ulonglong *puVar11;
  byte *_Dst;
  longlong lVar12;
  longlong lVar13;
  ulonglong uVar14;
  undefined8 *puVar15;
  longlong *plVar16;
  ulonglong uVar17;
  uint uVar18;
  undefined2 *_Memory;
  undefined2 *_Memory_00;
  void *pvVar19;
  int local_res8 [2];
  undefined2 *local_b8;
  ulonglong local_b0;
  undefined2 local_a8;
  undefined2 *local_a0;
  undefined8 local_98;
  undefined2 local_90;
  void *local_88;
  ulonglong local_80;
  undefined8 local_78;
  char *local_70;
  undefined8 local_68;
  undefined2 local_60;
  undefined2 *local_58;
  undefined8 local_50;
  undefined2 local_48;
  undefined2 *local_40;
  undefined8 local_38;
  undefined2 local_30;
  
  uVar17 = 0;
  local_38 = 0;
  local_40 = &DAT_1800847c4;
  local_30 = 0;
  uVar8 = 0;
  local_58 = &DAT_1800847c4;
  local_50 = 0;
  local_48 = 0;
  local_70 = (char *)&DAT_1800847c4;
  local_68 = 0;
  local_60 = 0;
  local_a0 = &DAT_1800847c4;
  local_98 = 0;
  local_90 = 0;
  local_b8 = &DAT_1800847c4;
  local_b0 = 0;
  local_a8 = 0;
  local_88 = (void *)0x0;
  local_78 = 0;
  local_80 = 0;
  if (*(char *)((longlong)param_1 + 0xa1) == '\x01') {
    uVar14 = param_2;
    uVar7 = uVar8;
    uVar18 = uVar8;
    if (param_3 != 0) {
      do {
        puVar1 = (undefined1 *)(uVar17 + param_2);
        uVar17 = uVar17 + 1;
        switch(*puVar1) {
        case 1:
          uVar14 = param_2;
          uVar17 = FUN_180007650(param_1 + 0x1d,param_2,param_3,uVar17);
          break;
        case 2:
          uVar14 = param_2;
          uVar17 = FUN_180007650(param_1 + 0x1a,param_2,param_3,uVar17);
          break;
        case 3:
          uVar14 = param_2;
          uVar17 = FUN_180007650(param_1 + 0x20,param_2,param_3,uVar17);
          break;
        case 4:
          uVar14 = param_2;
          uVar17 = FUN_180007650(param_1 + 5,param_2,param_3,uVar17);
          break;
        case 5:
          uVar14 = param_2;
          uVar17 = FUN_180008210((longlong *)
                                 ((longlong)*(int *)(param_1[1] + 8) + 0x38 + (longlong)param_1),
                                 param_2,param_3,uVar17);
          break;
        case 6:
          lVar13 = (longlong)*(int *)(param_1[1] + 8) + 0x70;
          goto LAB_180029f55;
        default:
          uVar14 = param_3;
          uVar17 = FUN_18000ea50(param_2,param_3,uVar17);
          break;
        case 10:
          uVar14 = param_2;
          uVar17 = FUN_180007650((longlong *)&local_40,param_2,param_3,uVar17);
          break;
        case 0xb:
          lVar13 = (longlong)*(int *)(param_1[1] + 0xc) + 0x138;
LAB_180029f55:
          uVar14 = param_2;
          uVar17 = FUN_180007650((longlong *)(lVar13 + (longlong)param_1),param_2,param_3,uVar17);
          break;
        case 0xc:
          uVar14 = param_2;
          uVar17 = FUN_180007650((longlong *)&local_58,param_2,param_3,uVar17);
          break;
        case 0xd:
          uVar14 = param_2;
          uVar17 = FUN_180007650(param_1 + 0x2e,param_2,param_3,uVar17);
          break;
        case 0xe:
          uVar14 = param_2;
          uVar17 = FUN_1800032e0((longlong *)
                                 ((longlong)*(int *)(param_1[1] + 0xc) + 0x150 + (longlong)param_1),
                                 param_2,param_3,uVar17);
          break;
        case 0x11:
          uVar14 = param_2;
          uVar17 = FUN_180007650((longlong *)&local_70,param_2,param_3,uVar17);
          break;
        case 0x12:
          uVar14 = param_2;
          uVar17 = FUN_180007650((longlong *)&local_a0,param_2,param_3,uVar17);
          break;
        case 0x13:
          uVar14 = param_2;
          uVar17 = FUN_1800032e0((longlong *)&local_88,param_2,param_3,uVar17);
          break;
        case 0x37:
          if ((*(byte *)(DAT_180084840 + 0x119c) & 1) == 0) {
            uVar14 = param_2;
            uVar17 = FUN_180007650((longlong *)&local_b8,param_2,param_3,uVar17);
          }
          break;
        case 100:
          uVar14 = param_2;
          uVar17 = FUN_180007650(param_1 + 2,param_2,param_3,uVar17);
          break;
        case 0x7a:
          if ((*(byte *)(DAT_180084840 + 0x119c) & 1) == 0) {
            lVar13 = (longlong)*(int *)(param_1[1] + 8) + 0x88;
            goto LAB_180029f55;
          }
          break;
        case 0x81:
          uVar17 = FUN_18000eab0((int *)(param_1 + 0x10),uVar14,param_2,param_3,uVar17);
        }
        if ((longlong)uVar17 < 0) goto LAB_18002a5bd;
      } while (uVar17 < param_3);
      uVar8 = (uint)local_50;
      uVar7 = (uint)local_68;
      uVar18 = (uint)local_98;
    }
    uVar17 = local_80;
    iVar6 = *(int *)(param_1[1] + 8);
    if (*(longlong *)((longlong)param_1 + (longlong)iVar6 + 0x58) == 0) {
      iVar5 = *(int *)(param_1[1] + 8);
      puVar9 = FUN_180025fc0(DAT_180084840,(longlong *)((longlong)param_1 + (longlong)iVar6 + 0x38))
      ;
      FUN_1800242e0((longlong)param_1 + (longlong)iVar5 + 8,(longlong)puVar9);
    }
    lVar13 = *(longlong *)((longlong)*(int *)(param_1[1] + 8) + 0x58 + (longlong)param_1);
    if (((((lVar13 == 0) || ((char)param_1[0x16] != '\x05')) ||
         ((*(uint *)(lVar13 + 0x28) & 0x400) == 0)) ||
        ((*(uint *)(lVar13 + 0x2c) >> (*(byte *)(param_1 + 0x14) - 1 & 0x1f) & 1) == 0)) &&
       (((*(int *)((longlong)*(int *)(param_1[1] + 8) + 0x78 + (longlong)param_1) != 0 ||
         (uVar10 = FUN_18002d830((longlong)param_1,(longlong *)&local_40), (char)uVar10 != '\0')) &&
        (((int)param_1[0x21] != 0 ||
         (uVar10 = FUN_18002f690(param_1 + 0x20,
                                 (longlong *)
                                 ((longlong)*(int *)(param_1[1] + 8) + 0x70 + (longlong)param_1)),
         (char)uVar10 != '\0')))))) {
      lVar13 = (longlong)*(int *)(param_1[1] + 0xc);
      if (*(char *)(lVar13 + 0x10 + (longlong)param_1) == '\0') {
        uVar4 = 3;
        if (*(longlong *)(lVar13 + 0x158 + (longlong)param_1) != 0) {
          uVar4 = 6;
        }
        *(undefined1 *)(lVar13 + 0x10 + (longlong)param_1) = uVar4;
      }
      if (uVar8 != 0) {
        puVar11 = (ulonglong *)FUN_180006d30(&local_58,local_res8,1,'\0');
        uVar14 = *puVar11;
        uVar8 = (uint)(uVar14 >> 0x20);
        if (((int)uVar8 < 1) || (_Dst = malloc((ulonglong)(uVar8 + 0x10)), _Dst == (byte *)0x0)) {
          _Dst = (byte *)&DAT_1800847c4;
LAB_18002a238:
          iVar6 = 0;
        }
        else {
          _Dst[uVar14 >> 0x20] = 0;
          memcpy(_Dst,(void *)((uVar14 & 0xffffffff) + (longlong)local_58),uVar14 >> 0x20);
          local_res8[0] = 0;
          iVar5 = FUN_18000f650(_Dst,local_res8,uVar8,10);
          iVar6 = local_res8[0];
          if (iVar5 == 0) goto LAB_18002a238;
        }
        *(int *)((longlong)param_1 + 0xbc) = iVar6;
        if (_Dst != (byte *)&DAT_1800847c4) {
          free(_Dst);
        }
      }
      FUN_18002dd20((longlong)param_1,
                    (longlong *)((longlong)*(int *)(param_1[1] + 0xc) + 0x138 + (longlong)param_1),
                    '\0');
      FUN_18002dd20((longlong)param_1,param_1 + 0x2e,'\x01');
      if ((*(char *)((longlong)*(int *)(param_1[1] + 0xc) + 0x11 + (longlong)param_1) != '\0') &&
         (*(byte *)(param_1 + 0x16) < 4)) {
        uVar4 = 1;
        _Memory = local_a0;
        _Memory_00 = local_b8;
        pvVar19 = local_88;
        goto LAB_18002a5cb;
      }
      lVar13 = (longlong)*(int *)(param_1[1] + 8);
      lVar12 = FUN_180049780(DAT_180084840 + 0x1138,*(int *)(lVar13 + 0x34 + (longlong)param_1),
                             (undefined8 *)((longlong)param_1 + lVar13 + 0x70),0);
      iVar6 = *(int *)(param_1[1] + 0xc);
      lVar13 = *(longlong *)((longlong)iVar6 + 0x168 + (longlong)param_1);
      if (lVar12 != lVar13) {
        if (lVar13 != 0) {
          piVar2 = (int *)((longlong)*(int *)(*(longlong *)(lVar13 + 0x18) + 4) + 0x18 + lVar13);
          *piVar2 = *piVar2 + -1;
          if (*piVar2 == 0) {
            puVar9 = (undefined8 *)
                     ((longlong)*(int *)(*(longlong *)(lVar13 + 0x18) + 8) + 0x18 + lVar13);
            (**(code **)*puVar9)(puVar9,1);
          }
        }
        *(longlong *)((longlong)iVar6 + 0x168 + (longlong)param_1) = lVar12;
        if (lVar12 != 0) {
          piVar2 = (int *)((longlong)*(int *)(*(longlong *)(lVar12 + 0x18) + 4) + 0x18 + lVar12);
          *piVar2 = *piVar2 + 1;
        }
      }
      _Memory = local_a0;
      _Memory_00 = local_b8;
      pvVar19 = local_88;
      if (uVar7 != 0) {
        lVar13 = *(longlong *)((longlong)*(int *)(param_1[1] + 0xc) + 0x168 + (longlong)param_1);
        if (lVar13 != 0) {
          lVar13 = *(int *)(*(longlong *)(lVar13 + 0x18) + 8) + lVar13;
          uVar8 = *(uint *)(lVar13 + 0x88);
          if ((uVar8 == uVar7) &&
             (iVar6 = strncmp(*(char **)(lVar13 + 0x80),local_70,(ulonglong)uVar8),
             _Memory = local_a0, _Memory_00 = local_b8, pvVar19 = local_88, iVar6 == 0))
          goto LAB_18002a5b0;
        }
        puVar9 = malloc(0x2c8);
        _Memory = local_a0;
        _Memory_00 = local_b8;
        pvVar19 = local_88;
        if ((puVar9 != (undefined8 *)0x0) &&
           (puVar9 = FUN_180023a60(puVar9,&local_70,(longlong)param_1,
                                   *(undefined1 *)
                                    ((longlong)*(int *)(param_1[1] + 0xc) + 0x10 + (longlong)param_1
                                    )), _Memory = local_a0, _Memory_00 = local_b8,
           pvVar19 = local_88, puVar9 != (undefined8 *)0x0)) {
          *(undefined1 *)((longlong)puVar9 + 0x2f) = 1;
          lVar13 = (longlong)*(int *)(param_1[1] + 8);
          uVar8 = *(uint *)(lVar13 + 0x78 + (longlong)param_1);
          iVar6 = *(int *)(puVar9[3] + 0xc);
          pvVar19 = *(void **)(lVar13 + 0x70 + (longlong)param_1);
          *(undefined1 *)((longlong)puVar9 + (longlong)iVar6 + 0x50) =
               *(undefined1 *)(lVar13 + 0x80 + (longlong)param_1);
          if (((int)uVar8 < 1) ||
             ((*(uint *)((longlong)puVar9 + (longlong)iVar6 + 0x4c) < uVar8 + 1 &&
              (uVar7 = FUN_180005e30((undefined8 *)((longlong)puVar9 + (longlong)iVar6 + 0x40),
                                     uVar8 + 1), uVar7 == 0)))) {
            *(undefined4 *)((longlong)puVar9 + (longlong)iVar6 + 0x48) = 0;
            **(undefined1 **)((longlong)puVar9 + (longlong)iVar6 + 0x40) = 0;
          }
          else {
            pvVar3 = *(void **)((longlong)puVar9 + (longlong)iVar6 + 0x40);
            *(uint *)((longlong)puVar9 + (longlong)iVar6 + 0x48) = uVar8;
            *(undefined1 *)((ulonglong)uVar8 + (longlong)pvVar3) = 0;
            memcpy(pvVar3,pvVar19,(ulonglong)uVar8);
          }
          lVar13 = 0;
          puVar15 = (undefined8 *)((longlong)*(int *)(puVar9[3] + 0xc) + 0x148 + (longlong)puVar9);
          *(undefined1 *)(puVar15 + 2) = (undefined1)local_90;
          if (((int)uVar18 < 1) ||
             ((*(uint *)((longlong)puVar15 + 0xc) < uVar18 + 1 &&
              (uVar8 = FUN_180005e30(puVar15,uVar18 + 1), uVar8 == 0)))) {
            *(undefined4 *)(puVar15 + 1) = 0;
            *(undefined1 *)*puVar15 = 0;
            _Memory = local_a0;
          }
          else {
            _Memory = local_a0;
            pvVar19 = (void *)*puVar15;
            *(uint *)(puVar15 + 1) = uVar18;
            *(undefined1 *)((longlong)pvVar19 + (ulonglong)uVar18) = 0;
            memcpy(pvVar19,local_a0,(ulonglong)uVar18);
          }
          plVar16 = (longlong *)((longlong)*(int *)(puVar9[3] + 0xc) + 0x160 + (longlong)puVar9);
          plVar16[1] = 0;
          pvVar19 = local_88;
          if ((uVar17 != 0) &&
             ((uVar17 <= (ulonglong)plVar16[2] ||
              ((lVar13 = FUN_180003280(plVar16,uVar17), pvVar19 = local_88, lVar13 != 0 &&
               (lVar13 = plVar16[1], *plVar16 + lVar13 != 0)))))) {
            pvVar19 = local_88;
            memcpy((void *)(*plVar16 + lVar13),local_88,uVar17);
            plVar16[1] = uVar17;
          }
          iVar6 = (int)local_b0;
          uVar17 = local_b0 & 0xffffffff;
          puVar15 = (undefined8 *)((longlong)*(int *)(puVar9[3] + 8) + 0x98 + (longlong)puVar9);
          *(undefined1 *)(puVar15 + 2) = (undefined1)local_a8;
          if (((int)local_b0 < 1) ||
             ((*(uint *)((longlong)puVar15 + 0xc) < (int)local_b0 + 1U &&
              (uVar8 = FUN_180005e30(puVar15,(int)local_b0 + 1U), uVar8 == 0)))) {
            *(undefined4 *)(puVar15 + 1) = 0;
            *(undefined1 *)*puVar15 = 0;
            _Memory_00 = local_b8;
          }
          else {
            _Memory_00 = local_b8;
            pvVar3 = (void *)*puVar15;
            *(int *)(puVar15 + 1) = iVar6;
            *(undefined1 *)((longlong)pvVar3 + uVar17) = 0;
            memcpy(pvVar3,local_b8,uVar17);
          }
          iVar6 = *(int *)(param_1[1] + 0xc);
          puVar15 = *(undefined8 **)((longlong)iVar6 + 0x168 + (longlong)param_1);
          if (puVar9 != puVar15) {
            if (puVar15 != (undefined8 *)0x0) {
              piVar2 = (int *)((longlong)*(int *)(puVar15[3] + 4) + 0x18 + (longlong)puVar15);
              *piVar2 = *piVar2 + -1;
              if (*piVar2 == 0) {
                puVar15 = (undefined8 *)
                          ((longlong)puVar15 + (longlong)*(int *)(puVar15[3] + 8) + 0x18);
                (**(code **)*puVar15)(puVar15,1);
              }
            }
            *(undefined8 **)((longlong)iVar6 + 0x168 + (longlong)param_1) = puVar9;
            piVar2 = (int *)((longlong)*(int *)(puVar9[3] + 4) + 0x18 + (longlong)puVar9);
            *piVar2 = *piVar2 + 1;
            uVar17 = FUN_18002b1c0(param_1);
            uVar4 = (undefined1)uVar17;
            goto LAB_18002a5cb;
          }
        }
      }
LAB_18002a5b0:
      uVar17 = FUN_18002b1c0(param_1);
      uVar4 = (undefined1)uVar17;
      goto LAB_18002a5cb;
    }
  }
LAB_18002a5bd:
  uVar4 = 0;
  _Memory = local_a0;
  _Memory_00 = local_b8;
  pvVar19 = local_88;
LAB_18002a5cb:
  if (pvVar19 != (void *)0x0) {
    free(pvVar19);
  }
  if (_Memory_00 != &DAT_1800847c4) {
    free(_Memory_00);
  }
  if (_Memory != &DAT_1800847c4) {
    free(_Memory);
  }
  if (local_70 != (char *)&DAT_1800847c4) {
    free(local_70);
  }
  if (local_58 != &DAT_1800847c4) {
    free(local_58);
  }
  if (local_40 != &DAT_1800847c4) {
    free(local_40);
  }
  return uVar4;
}


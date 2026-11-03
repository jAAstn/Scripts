// rea decompile_all
// name: FUN_18002a7a0
// address: 0x18002a7a0
// body: available
// range: 0x18002a7a0-0x18002b06e inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined1 FUN_18002a7a0(longlong *param_1,ulonglong param_2,ulonglong param_3)

{
  undefined1 *puVar1;
  int *piVar2;
  void *pvVar3;
  undefined1 uVar4;
  uint uVar5;
  int iVar6;
  int iVar7;
  uint uVar8;
  undefined8 uVar9;
  ulonglong *puVar10;
  byte *_Dst;
  undefined8 *puVar11;
  longlong lVar12;
  longlong lVar13;
  undefined8 *puVar14;
  ulonglong uVar15;
  undefined8 *puVar16;
  longlong *plVar17;
  ulonglong uVar18;
  undefined8 *_Memory;
  char *_Memory_00;
  void *pvVar19;
  int local_res8 [2];
  undefined8 *local_b8;
  ulonglong local_b0;
  undefined2 local_a8;
  undefined8 *local_a0;
  ulonglong local_98;
  undefined2 local_90;
  void *local_88;
  ulonglong local_80;
  undefined8 local_78;
  char *local_70;
  undefined8 local_68;
  undefined2 local_60;
  undefined8 *local_58;
  undefined8 local_50;
  undefined2 local_48;
  undefined8 *local_40;
  undefined8 local_38;
  undefined2 local_30;
  
  uVar18 = 0;
  local_40 = &DAT_180089844;
  local_38 = 0;
  local_30 = 0;
  local_58 = &DAT_180089844;
  local_50 = 0;
  local_48 = 0;
  local_70 = (char *)&DAT_180089844;
  local_68 = 0;
  local_60 = 0;
  local_a0 = &DAT_180089844;
  local_98 = 0;
  local_90 = 0;
  local_b8 = &DAT_180089844;
  local_b0 = 0;
  local_a8 = 0;
  local_88 = (void *)0x0;
  local_78 = 0;
  local_80 = 0;
  if (*(char *)((longlong)param_1 + 0xa1) == '\x01') {
    uVar15 = param_2;
    iVar6 = 0;
    if (param_3 != 0) {
      do {
        puVar1 = (undefined1 *)(uVar18 + param_2);
        uVar18 = uVar18 + 1;
        switch(*puVar1) {
        case 1:
          uVar15 = param_2;
          uVar18 = FUN_180007880(param_1 + 0x1d,param_2,param_3,uVar18);
          break;
        case 2:
          uVar15 = param_2;
          uVar18 = FUN_180007880(param_1 + 0x1a,param_2,param_3,uVar18);
          break;
        case 3:
          uVar15 = param_2;
          uVar18 = FUN_180007880(param_1 + 0x20,param_2,param_3,uVar18);
          break;
        case 4:
          uVar15 = param_2;
          uVar18 = FUN_180007880(param_1 + 5,param_2,param_3,uVar18);
          break;
        case 5:
          uVar15 = param_2;
          uVar18 = FUN_180008450((longlong *)
                                 ((longlong)*(int *)(param_1[1] + 8) + 0x38 + (longlong)param_1),
                                 param_2,param_3,uVar18);
          break;
        case 6:
          lVar13 = (longlong)*(int *)(param_1[1] + 8) + 0x70;
          goto LAB_18002a915;
        default:
          uVar15 = param_3;
          uVar18 = FUN_18000eb70(param_2,param_3,uVar18);
          break;
        case 10:
          uVar15 = param_2;
          uVar18 = FUN_180007880((longlong *)&local_40,param_2,param_3,uVar18);
          break;
        case 0xb:
          lVar13 = (longlong)*(int *)(param_1[1] + 0xc) + 0x150;
LAB_18002a915:
          uVar15 = param_2;
          uVar18 = FUN_180007880((longlong *)(lVar13 + (longlong)param_1),param_2,param_3,uVar18);
          break;
        case 0xc:
          uVar15 = param_2;
          uVar18 = FUN_180007880((longlong *)&local_58,param_2,param_3,uVar18);
          break;
        case 0xd:
          uVar15 = param_2;
          uVar18 = FUN_180007880(param_1 + 0x2e,param_2,param_3,uVar18);
          break;
        case 0xe:
          uVar15 = param_2;
          uVar18 = FUN_1800033a0((longlong *)
                                 ((longlong)*(int *)(param_1[1] + 0xc) + 0x168 + (longlong)param_1),
                                 param_2,param_3,uVar18);
          break;
        case 0x11:
          uVar15 = param_2;
          uVar18 = FUN_180007880((longlong *)&local_70,param_2,param_3,uVar18);
          break;
        case 0x12:
          uVar15 = param_2;
          uVar18 = FUN_180007880((longlong *)&local_a0,param_2,param_3,uVar18);
          break;
        case 0x13:
          uVar15 = param_2;
          uVar18 = FUN_1800033a0((longlong *)&local_88,param_2,param_3,uVar18);
          break;
        case 0x37:
          if ((*(byte *)(DAT_1800898c0 + 0x1194) & 1) == 0) {
            uVar15 = param_2;
            uVar18 = FUN_180007880((longlong *)&local_b8,param_2,param_3,uVar18);
          }
          break;
        case 100:
          uVar15 = param_2;
          uVar18 = FUN_180007880(param_1 + 2,param_2,param_3,uVar18);
          break;
        case 0x7a:
          if ((*(byte *)(DAT_1800898c0 + 0x1194) & 1) == 0) {
            lVar13 = (longlong)*(int *)(param_1[1] + 8) + 0x88;
            goto LAB_18002a915;
          }
          break;
        case 0x81:
          uVar18 = FUN_18000ebd0((int *)(param_1 + 0x10),uVar15,param_2,param_3,uVar18);
        }
        if ((longlong)uVar18 < 0) goto LAB_18002afd9;
      } while (uVar18 < param_3);
      iVar6 = (int)local_50;
    }
    lVar12 = (longlong)*(int *)(param_1[1] + 8);
    lVar13 = *(longlong *)(lVar12 + 0x58 + (longlong)param_1);
    if (*(int *)(lVar13 + 0x2c8) == 0) {
      uVar8 = *(uint *)(lVar12 + 0x40 + (longlong)param_1);
      pvVar19 = *(void **)(lVar12 + 0x38 + (longlong)param_1);
      plVar17 = (longlong *)(lVar13 + 0x2c0);
      if ((int)uVar8 < 1) {
LAB_18002aad8:
        *(undefined4 *)(lVar13 + 0x2c8) = 0;
        *(undefined2 *)*plVar17 = 0;
      }
      else {
        uVar5 = uVar8 * 2 + 2;
        if ((*(uint *)(lVar13 + 0x2cc) < uVar5) &&
           (uVar5 = FUN_180007a20(plVar17,uVar5), uVar5 == 0)) goto LAB_18002aad8;
        pvVar3 = (void *)*plVar17;
        *(uint *)(lVar13 + 0x2c8) = uVar8;
        *(undefined2 *)((longlong)pvVar3 + (ulonglong)uVar8 * 2) = 0;
        memcpy(pvVar3,pvVar19,(ulonglong)(uVar8 * 2));
      }
      FUN_180009cd0(plVar17);
    }
    iVar7 = 0;
    if (((((char)param_1[0x16] != '\x05') ||
         (lVar13 = *(longlong *)((longlong)*(int *)(param_1[1] + 8) + 0x58 + (longlong)param_1),
         (*(uint *)(lVar13 + 0x30) & 0x400) == 0)) ||
        ((*(uint *)(lVar13 + 0x34) >> (*(byte *)(param_1 + 0x14) - 1 & 0x1f) & 1) == 0)) &&
       ((*(int *)((longlong)*(int *)(param_1[1] + 8) + 0x78 + (longlong)param_1) != 0 ||
        (uVar9 = FUN_18002e430((longlong)param_1,(longlong *)&local_40), (char)uVar9 != '\0')))) {
      if (((int)param_1[0x21] != 0) ||
         (uVar9 = FUN_1800303a0(param_1 + 0x20,
                                (longlong *)
                                ((longlong)*(int *)(param_1[1] + 8) + 0x70 + (longlong)param_1)),
         (char)uVar9 != '\0')) {
        lVar13 = (longlong)*(int *)(param_1[1] + 0xc);
        if (*(char *)(lVar13 + 0x10 + (longlong)param_1) == '\0') {
          uVar4 = 3;
          if (*(longlong *)(lVar13 + 0x170 + (longlong)param_1) != 0) {
            uVar4 = 6;
          }
          *(undefined1 *)(lVar13 + 0x10 + (longlong)param_1) = uVar4;
        }
        if (iVar6 != 0) {
          puVar10 = (ulonglong *)FUN_180006f60(&local_58,local_res8,1,'\0');
          uVar18 = *puVar10;
          uVar8 = (uint)(uVar18 >> 0x20);
          if (((int)uVar8 < 1) || (_Dst = malloc((ulonglong)(uVar8 + 0x10)), _Dst == (byte *)0x0)) {
            _Dst = (byte *)&DAT_180089844;
          }
          else {
            _Dst[uVar18 >> 0x20] = 0;
            memcpy(_Dst,(void *)((uVar18 & 0xffffffff) + (longlong)local_58),uVar18 >> 0x20);
            local_res8[0] = 0;
            iVar6 = FUN_18000f360(_Dst,local_res8,uVar8,10);
            if (iVar6 != 0) {
              iVar7 = local_res8[0];
            }
          }
          *(int *)((longlong)param_1 + 0xbc) = iVar7;
          if (_Dst != (byte *)&DAT_180089844) {
            free(_Dst);
          }
        }
        FUN_18002e930((longlong)param_1,
                      (longlong *)((longlong)*(int *)(param_1[1] + 0xc) + 0x150 + (longlong)param_1)
                      ,'\0');
        FUN_18002e930((longlong)param_1,param_1 + 0x2e,'\x01');
        if ((*(char *)((longlong)*(int *)(param_1[1] + 0xc) + 0x11 + (longlong)param_1) != '\0') &&
           (*(byte *)(param_1 + 0x16) < 4)) {
          uVar4 = 1;
          _Memory = local_a0;
          _Memory_00 = local_70;
          puVar14 = local_b8;
          pvVar19 = local_88;
          goto LAB_18002afeb;
        }
        lVar13 = (longlong)*(int *)(param_1[1] + 8);
        lVar12 = FUN_18004b260(DAT_1800898c0 + 0x1130,*(int *)(lVar13 + 0x34 + (longlong)param_1),
                               (undefined8 *)((longlong)param_1 + lVar13 + 0x70),0);
        iVar6 = *(int *)(param_1[1] + 0xc);
        lVar13 = *(longlong *)((longlong)iVar6 + 0x188 + (longlong)param_1);
        if (lVar12 != lVar13) {
          if (lVar13 != 0) {
            piVar2 = (int *)((longlong)*(int *)(*(longlong *)(lVar13 + 0x18) + 4) + 0x18 + lVar13);
            *piVar2 = *piVar2 + -1;
            if (*piVar2 == 0) {
              puVar14 = (undefined8 *)
                        ((longlong)*(int *)(*(longlong *)(lVar13 + 0x18) + 8) + 0x18 + lVar13);
              (**(code **)*puVar14)(puVar14,1);
            }
          }
          *(longlong *)((longlong)iVar6 + 0x188 + (longlong)param_1) = lVar12;
          if (lVar12 != 0) {
            piVar2 = (int *)((longlong)*(int *)(*(longlong *)(lVar12 + 0x18) + 4) + 0x18 + lVar12);
            *piVar2 = *piVar2 + 1;
          }
        }
        _Memory_00 = local_70;
        _Memory = local_a0;
        puVar14 = local_b8;
        pvVar19 = local_88;
        if ((uint)local_68 != 0) {
          lVar13 = *(longlong *)((longlong)*(int *)(param_1[1] + 0xc) + 0x188 + (longlong)param_1);
          if (lVar13 != 0) {
            lVar13 = *(int *)(*(longlong *)(lVar13 + 0x18) + 8) + lVar13;
            uVar8 = *(uint *)(lVar13 + 0x88);
            if ((uVar8 == (uint)local_68) &&
               (iVar6 = strncmp(*(char **)(lVar13 + 0x80),local_70,(ulonglong)uVar8),
               _Memory = local_a0, puVar14 = local_b8, pvVar19 = local_88, iVar6 == 0))
            goto LAB_18002afcc;
          }
          puVar11 = malloc(0x2e8);
          _Memory = local_a0;
          puVar14 = local_b8;
          pvVar19 = local_88;
          if ((puVar11 != (undefined8 *)0x0) &&
             (puVar11 = FUN_180024650(puVar11,&local_70,(longlong)param_1,
                                      *(undefined1 *)
                                       ((longlong)*(int *)(param_1[1] + 0xc) + 0x10 +
                                       (longlong)param_1)), _Memory = local_a0, puVar14 = local_b8,
             pvVar19 = local_88, puVar11 != (undefined8 *)0x0)) {
            *(undefined1 *)((longlong)puVar11 + 0x2f) = 1;
            lVar13 = (longlong)*(int *)(param_1[1] + 8);
            uVar8 = *(uint *)(lVar13 + 0x78 + (longlong)param_1);
            iVar6 = *(int *)(puVar11[3] + 0xc);
            pvVar19 = *(void **)(lVar13 + 0x70 + (longlong)param_1);
            *(undefined1 *)((longlong)puVar11 + (longlong)iVar6 + 0x50) =
                 *(undefined1 *)(lVar13 + 0x80 + (longlong)param_1);
            if (((int)uVar8 < 1) ||
               ((*(uint *)((longlong)puVar11 + (longlong)iVar6 + 0x4c) < uVar8 + 1 &&
                (uVar5 = FUN_180006060((undefined8 *)((longlong)puVar11 + (longlong)iVar6 + 0x40),
                                       uVar8 + 1), uVar5 == 0)))) {
              *(undefined4 *)((longlong)puVar11 + (longlong)iVar6 + 0x48) = 0;
              **(undefined1 **)((longlong)puVar11 + (longlong)iVar6 + 0x40) = 0;
            }
            else {
              pvVar3 = *(void **)((longlong)puVar11 + (longlong)iVar6 + 0x40);
              *(uint *)((longlong)puVar11 + (longlong)iVar6 + 0x48) = uVar8;
              *(undefined1 *)((ulonglong)uVar8 + (longlong)pvVar3) = 0;
              memcpy(pvVar3,pvVar19,(ulonglong)uVar8);
            }
            lVar13 = 0;
            iVar6 = (int)local_98;
            uVar18 = local_98 & 0xffffffff;
            puVar14 = (undefined8 *)
                      ((longlong)*(int *)(puVar11[3] + 0xc) + 0x160 + (longlong)puVar11);
            *(undefined1 *)(puVar14 + 2) = (undefined1)local_90;
            if (((int)local_98 < 1) ||
               ((*(uint *)((longlong)puVar14 + 0xc) < (int)local_98 + 1U &&
                (uVar8 = FUN_180006060(puVar14,(int)local_98 + 1U), uVar8 == 0)))) {
              *(undefined4 *)(puVar14 + 1) = 0;
              *(undefined1 *)*puVar14 = 0;
              _Memory = local_a0;
            }
            else {
              _Memory = local_a0;
              pvVar19 = (void *)*puVar14;
              *(int *)(puVar14 + 1) = iVar6;
              *(undefined1 *)((longlong)pvVar19 + uVar18) = 0;
              memcpy(pvVar19,local_a0,uVar18);
            }
            uVar18 = local_80;
            plVar17 = (longlong *)((longlong)*(int *)(puVar11[3] + 0xc) + 0x178 + (longlong)puVar11)
            ;
            plVar17[1] = 0;
            pvVar19 = local_88;
            if ((local_80 != 0) &&
               ((local_80 <= (ulonglong)plVar17[2] ||
                ((lVar13 = FUN_180003340(plVar17,local_80), pvVar19 = local_88, lVar13 != 0 &&
                 (lVar13 = plVar17[1], *plVar17 + lVar13 != 0)))))) {
              pvVar19 = local_88;
              memcpy((void *)(*plVar17 + lVar13),local_88,uVar18);
              plVar17[1] = uVar18;
            }
            iVar6 = (int)local_b0;
            uVar18 = local_b0 & 0xffffffff;
            puVar16 = (undefined8 *)((longlong)*(int *)(puVar11[3] + 8) + 0x98 + (longlong)puVar11);
            *(undefined1 *)(puVar16 + 2) = (undefined1)local_a8;
            if (((int)local_b0 < 1) ||
               ((*(uint *)((longlong)puVar16 + 0xc) < (int)local_b0 + 1U &&
                (uVar8 = FUN_180006060(puVar16,(int)local_b0 + 1U), uVar8 == 0)))) {
              *(undefined4 *)(puVar16 + 1) = 0;
              *(undefined1 *)*puVar16 = 0;
              puVar14 = local_b8;
            }
            else {
              puVar14 = local_b8;
              pvVar3 = (void *)*puVar16;
              *(int *)(puVar16 + 1) = iVar6;
              *(undefined1 *)((longlong)pvVar3 + uVar18) = 0;
              memcpy(pvVar3,local_b8,uVar18);
            }
            iVar6 = *(int *)(param_1[1] + 0xc);
            puVar16 = *(undefined8 **)((longlong)iVar6 + 0x188 + (longlong)param_1);
            if (puVar11 != puVar16) {
              if (puVar16 != (undefined8 *)0x0) {
                piVar2 = (int *)((longlong)*(int *)(puVar16[3] + 4) + 0x18 + (longlong)puVar16);
                *piVar2 = *piVar2 + -1;
                if (*piVar2 == 0) {
                  puVar16 = (undefined8 *)
                            ((longlong)puVar16 + (longlong)*(int *)(puVar16[3] + 8) + 0x18);
                  (**(code **)*puVar16)(puVar16,1);
                }
              }
              *(undefined8 **)((longlong)iVar6 + 0x188 + (longlong)param_1) = puVar11;
              piVar2 = (int *)((longlong)*(int *)(puVar11[3] + 4) + 0x18 + (longlong)puVar11);
              *piVar2 = *piVar2 + 1;
              uVar18 = FUN_18002bbe0(param_1);
              uVar4 = (undefined1)uVar18;
              goto LAB_18002afeb;
            }
          }
        }
LAB_18002afcc:
        uVar18 = FUN_18002bbe0(param_1);
        uVar4 = (undefined1)uVar18;
        goto LAB_18002afeb;
      }
    }
  }
LAB_18002afd9:
  uVar4 = 0;
  _Memory = local_a0;
  _Memory_00 = local_70;
  puVar14 = local_b8;
  pvVar19 = local_88;
LAB_18002afeb:
  if (pvVar19 != (void *)0x0) {
    free(pvVar19);
  }
  if (puVar14 != &DAT_180089844) {
    free(puVar14);
  }
  if (_Memory != &DAT_180089844) {
    free(_Memory);
  }
  if (_Memory_00 != (char *)&DAT_180089844) {
    free(_Memory_00);
  }
  if (local_58 != &DAT_180089844) {
    free(local_58);
  }
  if (local_40 != &DAT_180089844) {
    free(local_40);
  }
  return uVar4;
}


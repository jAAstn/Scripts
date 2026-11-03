// rea decompile_all
// name: FUN_180061290
// address: 0x180061290
// body: available
// range: 0x180061290-0x1800619a4 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


int FUN_180061290(int *param_1,byte *param_2,uint param_3)

{
  byte bVar1;
  char cVar2;
  byte *pbVar3;
  byte *pbVar4;
  int iVar5;
  int iVar6;
  uint uVar7;
  uint uVar8;
  undefined4 *_Memory;
  void *pvVar9;
  undefined1 *puVar10;
  longlong lVar11;
  int iVar12;
  uint *puVar13;
  uint *puVar14;
  uint *puVar15;
  size_t sVar16;
  int iVar17;
  char *pcVar18;
  char *pcVar19;
  int iVar20;
  ulonglong uVar21;
  byte local_res18 [8];
  uint *local_res20;
  byte *local_c8;
  byte *local_c0;
  int local_b8;
  void *local_b0;
  int local_a8;
  int local_a4;
  undefined4 local_a0;
  undefined4 *local_98;
  undefined8 local_90;
  undefined8 local_88;
  undefined8 local_80;
  undefined8 local_78;
  undefined8 local_70;
  undefined8 local_68;
  undefined8 local_60;
  undefined8 local_58;
  undefined8 local_50;
  undefined8 local_48;
  
  if (((param_3 & 1) != 0) && ((param_3 & 0x10) != 0)) {
    return 0x10;
  }
  if ((param_3 & 0x20) == 0) {
    sVar16 = strlen((char *)param_2);
  }
  else {
    if (*(byte **)(param_1 + 4) < param_2) {
      return 0x10;
    }
    sVar16 = (longlong)*(byte **)(param_1 + 4) - (longlong)param_2;
  }
  _Memory = malloc(0x177);
  if (_Memory == (undefined4 *)0x0) {
    local_b8 = 0xc;
  }
  else {
    uVar21 = (sVar16 >> 1) * 3 + 1;
    if ((uVar21 < sVar16) || (0x1fffffff < uVar21)) {
      free(_Memory);
      local_b8 = 0x10;
    }
    else {
      local_a8 = (int)uVar21;
      local_b0 = malloc((longlong)local_a8 << 2);
      local_a4 = 0;
      if (local_b0 == (void *)0x0) {
        free(_Memory);
        local_b8 = 0xc;
      }
      else {
        local_c0 = param_2 + sVar16;
        local_b8 = 0;
        local_a0 = 0;
        local_90 = 0;
        local_68 = 0;
        local_88 = 0;
        local_60 = 0;
        local_80 = 0;
        local_58 = 0;
        local_78 = 0;
        local_50 = 0;
        local_70 = 0;
        local_48 = 0;
        *(undefined4 **)(_Memory + 0x12) = _Memory + 0x3c;
        *(undefined8 *)(_Memory + 4) = 0x100;
        *(undefined8 *)(_Memory + 6) = 0;
        *(undefined8 *)(_Memory + 8) = 0;
        _Memory[10] = param_3 & 0xffffff7f;
        *(undefined8 *)(_Memory + 0xe) = 0;
        _Memory[0x10] = 0;
        *(undefined8 *)(_Memory + 0x14) = 0;
        _Memory[0x16] = 0;
        *(undefined8 *)(_Memory + 0x18) = 0;
        _Memory[0x11] = 1;
        local_c8 = param_2;
        local_98 = _Memory;
        memset(_Memory + 0x1c,0,0x100);
        _Memory[0x1a] = 0;
        if (local_b8 == 0) {
          pvVar9 = local_b0;
          iVar5 = local_a8;
          if (((local_a8 <= local_a4) && (iVar20 = ((local_a8 + 1) / 2) * 3, local_a8 < iVar20)) &&
             (pvVar9 = realloc(local_b0,(longlong)iVar20 << 2), iVar5 = iVar20,
             pvVar9 == (void *)0x0)) {
            if (local_b8 == 0) {
              local_b8 = 0xc;
            }
            local_c8 = &DAT_180084228;
            local_c0 = &DAT_180084228;
            pvVar9 = local_b0;
            iVar5 = local_a8;
          }
          local_a8 = iVar5;
          local_b0 = pvVar9;
          *(undefined4 *)((longlong)local_b0 + (longlong)local_a4 * 4) = 0x4000000;
          local_a4 = local_a4 + 1;
        }
        _Memory[0xc] = local_a4 + -1;
        if ((param_3 & 1) == 0) {
          if ((param_3 & 0x10) == 0) {
            FUN_18005edc0((ulonglong *)&local_c8,0x80,0x80);
          }
          else if (local_c8 < local_c0) {
            do {
              bVar1 = *local_c8;
              local_c8 = local_c8 + 1;
              lVar11 = *(longlong *)(local_98 + 0x12);
              if ((((*(byte *)(local_98 + 10) & 2) == 0) ||
                  (iVar5 = isalpha((uint)bVar1), iVar5 == 0)) ||
                 (uVar8 = FUN_18005e1c0((int)(char)bVar1), pbVar4 = local_c0, pbVar3 = local_c8,
                 (byte)uVar8 == bVar1)) {
                if (local_b8 == 0) {
                  pvVar9 = local_b0;
                  iVar5 = local_a8;
                  if (local_a8 <= local_a4) {
                    iVar20 = local_a8 + 1;
                    if (iVar20 < 0) {
                      iVar20 = local_a8 + 2;
                    }
                    iVar20 = (iVar20 >> 1) * 3;
                    if ((local_a8 < iVar20) &&
                       (pvVar9 = realloc(local_b0,(longlong)iVar20 << 2), iVar5 = iVar20,
                       pvVar9 == (void *)0x0)) {
                      if (local_b8 == 0) {
                        local_b8 = 0xc;
                      }
                      local_c8 = &DAT_180084228;
                      local_c0 = &DAT_180084228;
                      pvVar9 = local_b0;
                      iVar5 = local_a8;
                    }
                  }
                  local_a8 = iVar5;
                  local_b0 = pvVar9;
                  *(uint *)((longlong)local_b0 + (longlong)local_a4 * 4) = bVar1 | 0x8000000;
                  local_a4 = local_a4 + 1;
                }
                if (*(char *)((char)bVar1 + lVar11) == '\0') {
                  *(undefined1 *)((char)bVar1 + lVar11) = *(undefined1 *)(local_98 + 0x11);
                  local_98[0x11] = local_98[0x11] + 1;
                }
              }
              else {
                local_c8 = local_res18;
                local_c0 = local_res18 + 2;
                local_res18[1] = 0x5d;
                local_res18[2] = 0;
                local_res18[0] = bVar1;
                FUN_18005e910((ulonglong *)&local_c8);
                local_c8 = pbVar3;
                local_c0 = pbVar4;
              }
            } while (local_c8 < local_c0);
          }
          else {
            if (local_b8 == 0) {
              local_b8 = 0xe;
            }
            local_c8 = &DAT_180084228;
            local_c0 = &DAT_180084228;
          }
        }
        else {
          FUN_18005f140((ulonglong *)&local_c8,0x80);
        }
        iVar20 = 0;
        iVar5 = 0;
        if (local_b8 == 0) {
          pvVar9 = local_b0;
          iVar17 = local_a8;
          if (((local_a8 <= local_a4) && (iVar6 = ((local_a8 + 1) / 2) * 3, local_a8 < iVar6)) &&
             (pvVar9 = realloc(local_b0,(longlong)iVar6 << 2), iVar17 = iVar6, pvVar9 == (void *)0x0
             )) {
            if (local_b8 == 0) {
              local_b8 = 0xc;
            }
            local_c8 = &DAT_180084228;
            local_c0 = &DAT_180084228;
            pvVar9 = local_b0;
            iVar17 = local_a8;
          }
          local_a8 = iVar17;
          local_b0 = pvVar9;
          *(undefined4 *)((longlong)local_b0 + (longlong)local_a4 * 4) = 0x4000000;
          local_a4 = local_a4 + 1;
        }
        _Memory[0xd] = local_a4 + -1;
        if (local_b8 == 0) {
          uVar21 = 0xffffff80;
          pcVar19 = (char *)(*(longlong *)(_Memory + 0x12) + -0x80);
LAB_1800616a5:
          do {
            iVar17 = (int)uVar21;
            if (*pcVar19 == '\0') {
              lVar11 = *(longlong *)(_Memory + 8);
              iVar6 = (int)(_Memory[5] + 7 + (_Memory[5] + 7 >> 0x1f & 7U)) >> 3;
              if (0 < iVar6) {
                iVar12 = iVar20;
                while (*(char *)((uVar21 & 0xff) + lVar11) == '\0') {
                  iVar12 = iVar12 + 1;
                  lVar11 = lVar11 + (int)_Memory[4];
                  if (iVar6 <= iVar12) goto LAB_1800616e5;
                }
                cVar2 = *(char *)(_Memory + 0x11);
                uVar8 = iVar17 + 1;
                _Memory[0x11] = _Memory[0x11] + 1;
                *pcVar19 = cVar2;
                if (0x7f < (int)uVar8) goto LAB_1800616e5;
                pcVar18 = pcVar19;
                do {
                  pcVar18 = pcVar18 + 1;
                  if (*pcVar18 == '\0') {
                    lVar11 = *(longlong *)(_Memory + 8);
                    iVar6 = (int)(_Memory[5] + 7 + (_Memory[5] + 7 >> 0x1f & 7U)) >> 3;
                    if (0 < iVar6) {
                      iVar12 = iVar20;
                      do {
                        if (*(char *)((uVar21 & 0xff) + lVar11) !=
                            *(char *)((ulonglong)(uVar8 & 0xff) + lVar11)) goto LAB_1800617ac;
                        iVar12 = iVar12 + 1;
                        lVar11 = lVar11 + (int)_Memory[4];
                      } while (iVar12 < iVar6);
                    }
                    *pcVar18 = cVar2;
                  }
LAB_1800617ac:
                  uVar8 = uVar8 + 1;
                } while ((int)uVar8 < 0x80);
                uVar21 = (ulonglong)(iVar17 + 1);
                pcVar19 = pcVar19 + 1;
                goto LAB_1800616a5;
              }
            }
LAB_1800616e5:
            uVar21 = (ulonglong)(iVar17 + 1U);
            pcVar19 = pcVar19 + 1;
          } while ((int)(iVar17 + 1U) < 0x80);
        }
        _Memory[0xb] = local_a4;
        pvVar9 = realloc(local_b0,(longlong)local_a4 << 2);
        *(void **)(_Memory + 2) = pvVar9;
        if (pvVar9 == (void *)0x0) {
          if (local_b8 == 0) {
            local_b8 = 0xc;
          }
          local_c8 = &DAT_180084228;
          local_c0 = &DAT_180084228;
          *(void **)(_Memory + 2) = local_b0;
          pvVar9 = local_b0;
        }
        if (local_b8 == 0) {
          puVar14 = (uint *)((longlong)pvVar9 + 4);
          puVar15 = local_res20;
          iVar17 = iVar20;
          do {
            uVar8 = *puVar14;
            puVar13 = puVar14 + 1;
            uVar7 = uVar8 & 0x7c000000;
            iVar6 = iVar17;
            if (uVar7 < 0x34000001) {
              if (uVar7 != 0x34000000) {
                if (uVar7 == 0x8000000) {
                  if (iVar17 == 0) {
                    local_res20 = puVar14;
                  }
                  iVar6 = iVar17 + 1;
                }
                else if (uVar7 != 0x24000000) {
                  if (uVar7 == 0x2c000000) goto LAB_180061880;
                  goto LAB_180061811;
                }
              }
            }
            else if (uVar7 != 0x38000000) {
              if (uVar7 == 0x3c000000) {
LAB_180061880:
                while( true ) {
                  puVar13 = puVar14 + (uVar8 & 0x3ffffff);
                  uVar8 = *puVar13;
                  uVar7 = uVar8 & 0x7c000000;
                  if ((uVar7 == 0x30000000) || (uVar7 == 0x48000000)) break;
                  puVar14 = puVar13;
                  if (uVar7 != 0x44000000) {
                    _Memory[0xe] = _Memory[0xe] | 4;
                    goto LAB_1800618e6;
                  }
                }
              }
LAB_180061811:
              iVar6 = iVar20;
              if ((int)_Memory[0x16] < iVar17) {
                _Memory[0x16] = iVar17;
                puVar15 = local_res20;
              }
            }
            iVar17 = iVar6;
            puVar14 = puVar13;
          } while ((uVar8 & 0x7c000000) != 0x4000000);
          if (_Memory[0x16] != 0) {
            puVar10 = malloc((longlong)(int)_Memory[0x16] + 1);
            *(undefined1 **)(_Memory + 0x14) = puVar10;
            if (puVar10 == (undefined1 *)0x0) {
              _Memory[0x16] = 0;
            }
            else {
              for (iVar17 = _Memory[0x16]; 0 < iVar17; iVar17 = iVar17 + -1) {
                do {
                  uVar8 = *puVar15;
                  puVar15 = puVar15 + 1;
                } while ((uVar8 & 0x7c000000) != 0x8000000);
                *puVar10 = (char)uVar8;
                puVar10 = puVar10 + 1;
              }
              *puVar10 = 0;
            }
          }
        }
LAB_1800618e6:
        if (local_b8 == 0) {
          puVar15 = (uint *)(*(longlong *)(_Memory + 2) + 4);
          iVar5 = iVar20;
          do {
            while( true ) {
              while( true ) {
                uVar8 = *puVar15;
                puVar15 = puVar15 + 1;
                uVar8 = uVar8 & 0x7c000000;
                if (uVar8 != 0x24000000) break;
                iVar20 = iVar20 + 1;
              }
              if (uVar8 != 0x28000000) break;
              if (iVar5 < iVar20) {
                iVar5 = iVar20;
              }
              iVar20 = iVar20 + -1;
            }
          } while (uVar8 != 0x4000000);
          if (iVar20 != 0) {
            _Memory[0xe] = _Memory[0xe] | 4;
          }
        }
        _Memory[0x1b] = iVar5;
        *_Memory = 0xd245;
        *(undefined8 *)(param_1 + 2) = *(undefined8 *)(_Memory + 0x18);
        *(undefined4 **)(param_1 + 6) = _Memory;
        *param_1 = 0xf265;
        if ((*(byte *)(_Memory + 0xe) & 4) != 0) {
          if (local_b8 == 0) {
            local_b8 = 0xf;
          }
          local_c8 = &DAT_180084228;
          local_c0 = &DAT_180084228;
        }
        if (local_b8 != 0) {
          FUN_180062380(param_1);
        }
      }
    }
  }
  return local_b8;
}


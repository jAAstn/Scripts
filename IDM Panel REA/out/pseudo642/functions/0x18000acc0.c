// rea decompile_all
// name: FUN_18000acc0
// address: 0x18000acc0
// body: available
// range: 0x18000acc0-0x18000b14f inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_18000acc0(ulonglong *param_1,uint *param_2,longlong *param_3,uint *param_4)

{
  char cVar1;
  byte bVar2;
  byte bVar3;
  uint uVar4;
  void *_Dst;
  ulonglong uVar5;
  longlong *plVar6;
  uint uVar7;
  uint uVar8;
  uint uVar9;
  uint uVar11;
  ulonglong uVar12;
  byte *pbVar13;
  char cVar14;
  char cVar15;
  short sVar16;
  undefined8 uVar17;
  uint uVar18;
  ulonglong uVar19;
  char cStack0000000000000028;
  undefined2 *local_58 [4];
  int iVar10;
  
  uVar18 = (uint)param_1[1];
  cVar14 = '\0';
  cStack0000000000000028 = '\0';
  while( true ) {
    uVar8 = *param_2;
    uVar19 = (ulonglong)uVar8;
    if (uVar8 < uVar18) {
      uVar5 = (ulonglong)*(byte *)(uVar19 + *param_1);
    }
    else {
      uVar5 = 0;
    }
    cVar15 = (char)uVar5;
    uVar9 = *(uint *)(&DAT_18006a4d0 + uVar5 * 4);
    if ((uVar9 & 1) == 0) break;
    *param_2 = uVar8 + 1;
  }
  if ((uVar9 >> 9 & 1) == 0) {
    uVar7 = uVar8;
    if ((uVar9 & 0x8000e) == 0) {
      if (((uVar9 >> 0xb & 1) == 0) && (cVar15 != '\0')) {
        return 0xfe;
      }
      return 0xff;
    }
    do {
      uVar7 = uVar7 + 1;
      uVar12 = (ulonglong)uVar7;
      *param_2 = uVar7;
      if (uVar7 < uVar18) {
        uVar5 = (ulonglong)*(byte *)(uVar12 + *param_1);
      }
      else {
        uVar5 = 0;
      }
    } while ((*(uint *)(&DAT_18006a4d0 + uVar5 * 4) & 0x8001e) != 0);
    uVar7 = uVar7 - uVar8;
  }
  else {
    uVar19 = (ulonglong)(uVar8 + 1);
    uVar12 = uVar19;
    while (uVar7 = (uint)uVar12, uVar7 < uVar18) {
      uVar5 = *param_1;
      cVar1 = *(char *)(uVar12 + uVar5);
      if ((cVar1 == '\0') || (cVar1 == cVar15)) break;
      if (cVar1 == '\\') {
        cVar14 = '\x01';
        uVar7 = uVar7 + 1;
      }
      *param_2 = uVar7 + 1;
      uVar12 = (ulonglong)(uVar7 + 1);
    }
    uVar12 = (ulonglong)(uVar7 + 1);
    *param_2 = uVar7 + 1;
    uVar7 = uVar7 - (uVar8 + 1);
    cStack0000000000000028 = cVar14;
    if (uVar7 == 0) goto LAB_18000ad7f;
  }
  while( true ) {
    if ((uint)uVar12 < uVar18) {
      uVar5 = (ulonglong)*(byte *)(uVar12 + *param_1);
    }
    else {
      uVar5 = 0;
    }
    if (((&DAT_18006a4d0)[uVar5 * 4] & 1) == 0) break;
    uVar8 = (uint)uVar12 + 1;
    uVar12 = (ulonglong)uVar8;
    *param_2 = uVar8;
  }
  if ((char)uVar5 == ':') {
    uVar8 = 0;
    do {
      iVar10 = (int)uVar12;
      uVar9 = iVar10 + 1;
      uVar12 = (ulonglong)uVar9;
      *param_2 = uVar9;
      if (uVar9 < uVar18) {
        uVar5 = (ulonglong)*(byte *)(uVar12 + *param_1);
      }
      else {
        uVar5 = 0;
      }
      cVar15 = (char)uVar5;
      uVar11 = *(uint *)(&DAT_18006a4d0 + uVar5 * 4);
    } while ((uVar11 & 1) != 0);
    if ((uVar11 >> 9 & 1) == 0) {
      if ((uVar11 >> 10 & 1) == 0) {
        if ((uVar11 & 0xe) == 0) {
          if ((uVar11 & 0xd0) == 0) goto LAB_18000ad7f;
          uVar17 = 3;
          do {
            uVar11 = (int)uVar12 + 1;
            uVar12 = (ulonglong)uVar11;
            *param_2 = uVar11;
            if (uVar11 < uVar18) {
              uVar5 = (ulonglong)*(byte *)(uVar12 + *param_1);
            }
            else {
              uVar5 = 0;
            }
          } while ((*(uint *)(&DAT_18006a4d0 + uVar5 * 4) & 0xd0) != 0);
          if ((*(uint *)(&DAT_18006a4d0 + uVar5 * 4) & 0x1e) == 0) {
            uVar8 = uVar11;
          }
        }
        else {
          uVar17 = 4;
          uVar8 = uVar9;
          do {
            uVar8 = uVar8 + 1;
            *param_2 = uVar8;
            if (uVar8 < uVar18) {
              uVar5 = (ulonglong)*(byte *)((ulonglong)uVar8 + *param_1);
            }
            else {
              uVar5 = 0;
            }
          } while (((&DAT_18006a4d0)[uVar5 * 4] & 0x1e) != 0);
        }
      }
      else {
        if (cVar15 == '{') {
          uVar17 = 6;
        }
        else {
          if (cVar15 != '[') goto LAB_18000ad7f;
          uVar17 = 5;
        }
        uVar9 = iVar10 + 2;
        sVar16 = 1;
        *param_2 = uVar9;
        uVar11 = uVar9;
        do {
          cVar14 = cStack0000000000000028;
          if (uVar18 <= uVar11) {
LAB_18000af10:
            uVar5 = (ulonglong)uVar11;
            if (sVar16 != 0) goto LAB_18000af29;
            break;
          }
          bVar2 = *(byte *)((ulonglong)uVar11 + *param_1);
          if (bVar2 == 0) goto LAB_18000af10;
          uVar4 = *(uint *)(&DAT_18006a4d0 + (ulonglong)bVar2 * 4);
          if ((uVar4 >> 10 & 1) == 0) {
            if ((uVar4 >> 0xb & 1) == 0) {
              if ((uVar4 >> 9 & 1) != 0) {
                uVar11 = uVar11 + 1;
                while (((uVar11 < uVar18 &&
                        (bVar3 = *(byte *)((ulonglong)uVar11 + *param_1), bVar3 != 0)) &&
                       (bVar3 != bVar2))) {
                  if (bVar3 == 0x5c) {
                    uVar11 = uVar11 + 1;
                  }
                  uVar11 = uVar11 + 1;
                  *param_2 = uVar11;
                }
              }
            }
            else {
              sVar16 = sVar16 + -1;
            }
          }
          else {
            sVar16 = sVar16 + 1;
          }
          uVar11 = uVar11 + 1;
          *param_2 = uVar11;
          uVar5 = (ulonglong)uVar11;
        } while (sVar16 != 0);
        uVar8 = (int)uVar5 - 1;
      }
    }
    else {
      uVar9 = iVar10 + 2;
      uVar17 = 1;
      *param_2 = uVar9;
      uVar11 = uVar9;
      while (uVar8 = 0, uVar11 < uVar18) {
        uVar5 = *param_1;
        cVar1 = *(char *)(uVar11 + uVar5);
        if (cVar1 == '\0') break;
        if (cVar1 == cVar15) {
          uVar5 = (ulonglong)(uVar11 + 1);
          *param_2 = uVar11 + 1;
          uVar8 = uVar11;
          break;
        }
        if (cVar1 == '\\') {
          uVar17 = 2;
          uVar11 = uVar11 + 1;
        }
        uVar11 = uVar11 + 1;
        *param_2 = uVar11;
      }
    }
LAB_18000af29:
    if ((uVar9 != 0) && (uVar8 != 0)) {
      uVar18 = (uint)uVar19;
      if (cVar14 == '\0') {
        uVar11 = (uint)param_1[1] - uVar18;
        if (((int)uVar11 < 0) || (uVar11 <= uVar7)) {
          uVar7 = uVar11;
        }
        uVar19 = *param_1;
        *(char *)(param_3 + 2) = (char)param_1[2];
        if (((int)uVar7 < 1) ||
           ((*(uint *)((longlong)param_3 + 0xc) < uVar7 + 1 &&
            (uVar11 = FUN_180005e30(param_3,uVar7 + 1), uVar11 == 0)))) {
          *(undefined4 *)(param_3 + 1) = 0;
          *(undefined1 *)*param_3 = 0;
        }
        else {
          _Dst = (void *)*param_3;
          *(uint *)(param_3 + 1) = uVar7;
          *(undefined1 *)((ulonglong)uVar7 + (longlong)_Dst) = 0;
          memcpy(_Dst,(void *)((longlong)(int)uVar18 + uVar19),(ulonglong)uVar7);
        }
      }
      else {
        if ((uint)param_1[1] < uVar18) {
          pbVar13 = (byte *)&DAT_1800847c4;
        }
        else {
          pbVar13 = (byte *)(uVar19 + *param_1);
        }
        plVar6 = FUN_18000a9c0((longlong *)local_58,pbVar13,uVar7,(char)param_1[2]);
        if ((undefined2 *)*param_3 != &DAT_1800847c4) {
          free((undefined2 *)*param_3);
        }
        *(char *)(param_3 + 2) = (char)plVar6[2];
        iVar10 = *(int *)((longlong)plVar6 + 0xc);
        *(int *)((longlong)param_3 + 0xc) = iVar10;
        if (iVar10 == 0) {
          *param_3 = (longlong)&DAT_1800847c4;
          param_3[1] = 0;
        }
        else {
          *param_3 = *plVar6;
          *(int *)(param_3 + 1) = (int)plVar6[1];
          plVar6[1] = 0;
          *plVar6 = (longlong)&DAT_1800847c4;
        }
        if (local_58[0] != &DAT_1800847c4) {
          free(local_58[0]);
        }
      }
      *param_4 = uVar9;
      param_4[1] = uVar8 - uVar9;
      uVar19 = param_1[1];
      while( true ) {
        uVar18 = *param_2;
        if (uVar18 < (uint)uVar19) {
          uVar5 = (ulonglong)*(byte *)((ulonglong)uVar18 + *param_1);
        }
        else {
          uVar5 = 0;
        }
        if (((&DAT_18006a4d0)[uVar5 * 4] & 1) == 0) break;
        *param_2 = uVar18 + 1;
      }
      if ((char)uVar5 != ',') {
        return uVar17;
      }
      *param_2 = uVar18 + 1;
      return uVar17;
    }
  }
LAB_18000ad7f:
  return CONCAT71((int7)(uVar5 >> 8),0xfe);
}


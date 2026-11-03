// rea decompile_all
// name: FUN_180060990
// address: 0x180060990
// body: available
// range: 0x180060990-0x180060cd6 inclusive
// range: 0x180060ce0-0x180060f39 inclusive
// non_contiguous: true
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8
FUN_180060990(int param_1,ushort *param_2,uint param_3,longlong *param_4,uint *param_5,
             undefined *param_6)

{
  longlong lVar1;
  ushort uVar2;
  uint uVar3;
  byte bVar4;
  ushort *puVar6;
  ulonglong uVar7;
  uint uVar8;
  ulonglong uVar9;
  longlong lVar10;
  ulonglong uVar11;
  ulonglong uVar12;
  uint uVar13;
  int iVar14;
  uint uVar15;
  uint uVar16;
  uint uVar17;
  int iVar18;
  uint uVar19;
  byte bVar20;
  uint uVar21;
  bool bVar22;
  bool bVar23;
  undefined4 local_res18;
  uint local_a8;
  uint local_a0;
  undefined *local_98;
  undefined *local_90;
  ushort local_88 [17];
  short local_66 [19];
  char cVar5;
  
  uVar12 = 0;
  uVar9 = (ulonglong)param_3;
  local_88[0] = 0;
  local_88[1] = 0;
  local_88[2] = 0;
  local_88[3] = 0;
  local_88[4] = 0;
  local_88[5] = 0;
  local_88[6] = 0;
  local_88[7] = 0;
  local_88[8] = 0;
  local_88[9] = 0;
  local_88[10] = 0;
  local_88[0xb] = 0;
  local_88[0xc] = 0;
  local_88[0xd] = 0;
  local_88[0xe] = 0;
  local_88[0xf] = 0;
  puVar6 = param_2;
  if (param_3 != 0) {
    do {
      local_88[*puVar6] = local_88[*puVar6] + 1;
      uVar9 = uVar9 - 1;
      puVar6 = puVar6 + 1;
    } while (uVar9 != 0);
  }
  uVar8 = 0xd;
  uVar9 = 0xf;
  do {
    uVar17 = (uint)uVar9;
    uVar16 = 0xffffffff;
    if (local_88[uVar9] != 0) goto LAB_180060a80;
    if (local_88[uVar8 + 1] != 0) {
      uVar17 = uVar17 - 1;
      goto LAB_180060a80;
    }
    if (local_88[uVar8] != 0) {
      uVar17 = uVar17 - 2;
      goto LAB_180060a80;
    }
    if (local_88[uVar8 - 1] != 0) {
      uVar17 = uVar17 - 3;
      goto LAB_180060a80;
    }
    if (local_88[uVar8 - 2] != 0) {
      uVar17 = uVar17 - 4;
      goto LAB_180060a80;
    }
    uVar9 = (ulonglong)(uVar17 - 5);
    uVar8 = uVar8 - 5;
  } while (uVar17 - 5 != 0);
  uVar17 = 0;
LAB_180060a80:
  uVar8 = uVar17;
  if (*param_5 <= uVar17) {
    uVar8 = *param_5;
  }
  if (uVar17 == 0) {
    *(undefined4 *)*param_4 = 0x140;
    *param_4 = *param_4 + 4;
    *(undefined4 *)*param_4 = 0x140;
    *param_4 = *param_4 + 4;
    *param_5 = 1;
    return 0;
  }
  uVar19 = 1;
  if (1 < uVar17) {
    puVar6 = local_88;
    do {
      puVar6 = puVar6 + 1;
      if (*puVar6 != 0) break;
      uVar19 = uVar19 + 1;
    } while (uVar19 < uVar17);
  }
  uVar9 = 1;
  uVar3 = uVar19;
  if (uVar19 <= uVar8) {
    uVar3 = uVar8;
  }
  iVar14 = 1;
  do {
    iVar14 = iVar14 * 2 - (uint)local_88[uVar9];
    if (iVar14 < 0) {
      return 0xffffffff;
    }
    uVar8 = (int)uVar9 + 1;
    uVar9 = (ulonglong)uVar8;
  } while (uVar8 < 0x10);
  if ((0 < iVar14) && ((param_1 == 0 || (uVar17 != 1)))) {
    return 0xffffffff;
  }
  local_66[0] = 0;
  lVar10 = 0xe;
  uVar9 = uVar12;
  do {
    *(short *)((longlong)local_88 + uVar9 + 0x24) =
         *(short *)((longlong)local_88 + uVar9 + 2) + *(short *)((longlong)local_88 + uVar9 + 0x22);
    uVar9 = uVar9 + 2;
    lVar10 = lVar10 + -1;
  } while (lVar10 != 0);
  puVar6 = param_2;
  if (param_3 != 0) {
    do {
      if (*puVar6 != 0) {
        *(short *)(param_6 + (ulonglong)local_88[(ulonglong)*puVar6 + 0x10] * 2) = (short)uVar12;
        local_88[(ulonglong)*puVar6 + 0x10] = local_88[(ulonglong)*puVar6 + 0x10] + 1;
      }
      uVar8 = (int)uVar12 + 1;
      uVar12 = (ulonglong)uVar8;
      puVar6 = puVar6 + 1;
    } while (uVar8 < param_3);
  }
  lVar10 = *param_4;
  uVar8 = 1 << ((byte)uVar3 & 0x1f);
  uVar9 = (ulonglong)uVar8;
  if (param_1 == 0) {
    local_98 = param_6;
    local_90 = param_6;
    local_a8 = 0x14;
  }
  else {
    if (param_1 == 1) {
      local_90 = &DAT_18006ccf0;
      local_98 = &DAT_18006cd30;
      local_a8 = 0x101;
    }
    else {
      local_a8 = 0;
      local_90 = &DAT_18006cd70;
      local_98 = &DAT_18006cdb0;
      if (param_1 != 1) {
        if ((param_1 == 2) && (0x250 < uVar8)) {
          return 1;
        }
        local_90 = &DAT_18006cd70;
        local_98 = &DAT_18006cdb0;
        local_a8 = 0;
        goto LAB_180060cc0;
      }
    }
    if (0x354 < uVar8) {
      return 1;
    }
  }
LAB_180060cc0:
  uVar7 = 0;
  local_a0 = 0;
  uVar11 = 0;
  uVar21 = 0;
  uVar12 = uVar9;
  do {
    cVar5 = (char)uVar19;
    bVar20 = (byte)uVar21;
    bVar4 = cVar5 - bVar20;
    uVar2 = *(ushort *)(param_6 + uVar7 * 2);
    if (uVar2 + 1 < local_a8) {
      local_res18 = (uint)CONCAT21(uVar2,bVar4) << 8;
    }
    else {
      local_res18._1_3_ = (uint3)bVar4;
      if (uVar2 < local_a8) {
        local_res18 = CONCAT31(local_res18._1_3_,0x60);
      }
      else {
        lVar1 = (ulonglong)(uVar2 - local_a8) * 2;
        local_res18 = CONCAT22(*(undefined2 *)(local_90 + lVar1),CONCAT11(bVar4,local_98[lVar1]));
      }
    }
    uVar13 = (uint)uVar11;
    iVar14 = 1 << (cVar5 - bVar20 & 0x1f);
    uVar11 = (ulonglong)((uVar13 >> (bVar20 & 0x1f)) + (int)uVar12);
    uVar7 = uVar12;
    do {
      uVar11 = (ulonglong)(uint)((int)uVar11 - iVar14);
      *(uint *)(lVar10 + uVar11 * 4) = local_res18;
      uVar15 = (int)uVar7 - iVar14;
      uVar7 = (ulonglong)uVar15;
    } while (uVar15 != 0);
    for (uVar15 = 1 << (cVar5 - 1U & 0x1f); (uVar13 & uVar15) != 0; uVar15 = uVar15 >> 1) {
    }
    if (uVar15 == 0) {
      uVar11 = 0;
    }
    else {
      uVar11 = (ulonglong)((uVar13 & uVar15 - 1) + uVar15);
    }
    local_a0 = local_a0 + 1;
    puVar6 = local_88 + uVar19;
    *puVar6 = *puVar6 - 1;
    if (*puVar6 == 0) {
      if (uVar19 == uVar17) {
        if ((uint)uVar11 != 0) {
          local_res18 = CONCAT31(local_res18._1_3_,0x40);
          local_res18 = local_res18 & 0xffff;
          *(uint *)(lVar10 + uVar11 * 4) = local_res18;
        }
        *param_4 = *param_4 + uVar9 * 4;
        *param_5 = uVar3;
        return 0;
      }
      uVar19 = (uint)param_2[*(ushort *)(param_6 + (ulonglong)local_a0 * 2)];
    }
    if (uVar3 < uVar19) {
      uVar13 = uVar8 - 1 & (uint)uVar11;
      if (uVar13 != uVar16) {
        lVar10 = lVar10 + uVar12 * 4;
        if (uVar21 == 0) {
          uVar21 = uVar3;
        }
        iVar18 = uVar19 - uVar21;
        bVar4 = (byte)iVar18;
        iVar14 = 1 << (bVar4 & 0x1f);
        for (uVar16 = uVar19; uVar16 < uVar17; uVar16 = uVar16 + 1) {
          bVar4 = (byte)iVar18;
          if ((int)(iVar14 - (uint)local_88[uVar16]) < 1) break;
          iVar18 = iVar18 + 1;
          bVar4 = (byte)iVar18;
          iVar14 = (iVar14 - (uint)local_88[uVar16]) * 2;
        }
        uVar16 = 1 << (bVar4 & 0x1f);
        uVar12 = (ulonglong)uVar16;
        uVar16 = (int)uVar9 + uVar16;
        uVar9 = (ulonglong)uVar16;
        if (param_1 == 1) {
          bVar22 = uVar16 < 0x354;
          bVar23 = uVar16 == 0x354;
LAB_180060e96:
          if (!bVar22 && !bVar23) {
            return 1;
          }
        }
        else if (param_1 == 2) {
          bVar22 = uVar16 < 0x250;
          bVar23 = uVar16 == 0x250;
          goto LAB_180060e96;
        }
        lVar1 = (ulonglong)uVar13 * 4;
        *(byte *)(lVar1 + *param_4) = bVar4;
        *(byte *)(lVar1 + 1 + *param_4) = (byte)uVar3;
        *(short *)(*param_4 + 2 + lVar1) = (short)(lVar10 - *param_4 >> 2);
        uVar16 = uVar13;
      }
    }
    uVar7 = (ulonglong)local_a0;
  } while( true );
}


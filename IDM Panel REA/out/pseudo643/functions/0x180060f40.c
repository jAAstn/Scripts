// rea decompile_all
// name: FUN_180060f40
// address: 0x180060f40
// body: available
// range: 0x180060f40-0x180061417 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180060f40(longlong *param_1,int param_2)

{
  byte bVar1;
  byte bVar2;
  undefined1 uVar3;
  uint uVar4;
  undefined4 uVar5;
  uint uVar6;
  undefined4 uVar7;
  longlong lVar8;
  undefined1 *puVar9;
  undefined1 *puVar10;
  longlong lVar11;
  longlong lVar12;
  uint uVar13;
  byte *pbVar14;
  char *pcVar15;
  uint uVar16;
  ulonglong uVar17;
  undefined1 *puVar18;
  uint uVar19;
  uint uVar20;
  uint uVar21;
  byte *pbVar22;
  byte *pbVar23;
  longlong lVar24;
  undefined1 *puVar25;
  undefined1 *puVar26;
  undefined1 *puVar27;
  undefined1 *puVar28;
  longlong lVar29;
  uint uVar30;
  int iVar31;
  int local_58;
  
  lVar8 = param_1[5];
  puVar9 = (undefined1 *)param_1[2];
  pbVar22 = (byte *)*param_1;
  lVar12 = param_1[3];
  pbVar14 = pbVar22 + ((int)param_1[1] - 5);
  lVar24 = *(longlong *)(lVar8 + 0x68);
  uVar4 = *(uint *)(lVar8 + 0x3c);
  puVar10 = *(undefined1 **)(lVar8 + 0x40);
  uVar21 = *(uint *)(lVar8 + 0x48);
  uVar5 = *(undefined4 *)(lVar8 + 0x70);
  uVar30 = *(uint *)(lVar8 + 0x4c);
  lVar11 = *(longlong *)(lVar8 + 0x60);
  local_58 = (int)puVar9 - (param_2 - (int)lVar12);
  iVar31 = *(int *)(lVar8 + 0x34);
  uVar6 = *(uint *)(lVar8 + 0x38);
  uVar7 = *(undefined4 *)(lVar8 + 0x74);
  puVar25 = puVar9;
LAB_180060fe5:
  if (uVar30 < 0xf) {
    uVar21 = uVar21 + ((uint)*pbVar22 << ((byte)uVar30 & 0x1f)) +
             ((uint)pbVar22[1] << ((byte)uVar30 + 8 & 0x1f));
    pbVar22 = pbVar22 + 2;
    uVar30 = uVar30 + 0x10;
  }
  uVar17 = (ulonglong)((1 << ((byte)uVar5 & 0x1f)) - 1U & uVar21);
  bVar1 = *(byte *)(lVar11 + 1 + uVar17 * 4);
  uVar21 = uVar21 >> (bVar1 & 0x1f);
  uVar30 = uVar30 - bVar1;
  bVar1 = *(byte *)(lVar11 + uVar17 * 4);
  while (lVar29 = lVar11 + uVar17 * 4, bVar1 != 0) {
    puVar27 = puVar25;
    if ((bVar1 & 0x10) != 0) {
      uVar13 = (uint)*(ushort *)(lVar29 + 2);
      uVar19 = bVar1 & 0xf;
      pbVar23 = pbVar22;
      if ((bVar1 & 0xf) != 0) {
        if (uVar30 < uVar19) {
          bVar1 = *pbVar22;
          pbVar22 = pbVar22 + 1;
          uVar21 = uVar21 + ((uint)bVar1 << ((byte)uVar30 & 0x1f));
          uVar30 = uVar30 + 8;
        }
        uVar13 = (1 << (sbyte)uVar19) - 1U & uVar21;
        uVar21 = uVar21 >> (sbyte)uVar19;
        uVar13 = *(ushort *)(lVar29 + 2) + uVar13;
        uVar30 = uVar30 - uVar19;
        pbVar23 = pbVar22;
      }
      if (uVar30 < 0xf) {
        uVar21 = uVar21 + ((uint)*pbVar23 << ((byte)uVar30 & 0x1f)) +
                 ((uint)pbVar23[1] << ((byte)uVar30 + 8 & 0x1f));
        pbVar23 = pbVar23 + 2;
        uVar30 = uVar30 + 0x10;
      }
      uVar17 = (ulonglong)((1 << ((byte)uVar7 & 0x1f)) - 1U & uVar21);
      bVar1 = *(byte *)(lVar24 + uVar17 * 4);
      bVar2 = *(byte *)(lVar24 + 1 + uVar17 * 4);
      uVar21 = uVar21 >> (bVar2 & 0x1f);
      uVar30 = uVar30 - bVar2;
      goto joined_r0x0001800610eb;
    }
    if ((bVar1 & 0x40) != 0) {
      if ((bVar1 & 0x20) == 0) {
        param_1[4] = (longlong)"invalid literal/length code";
        *(undefined4 *)(lVar8 + 8) = 0x3f51;
      }
      else {
        *(undefined4 *)(lVar8 + 8) = 0x3f3f;
      }
      goto LAB_1800613bf;
    }
    uVar17 = (ulonglong)((1 << (bVar1 & 0x1f)) - 1U & uVar21) + (ulonglong)*(ushort *)(lVar29 + 2);
    bVar1 = *(byte *)(lVar11 + 1 + uVar17 * 4);
    uVar21 = uVar21 >> (bVar1 & 0x1f);
    uVar30 = uVar30 - bVar1;
    bVar1 = *(byte *)(lVar11 + uVar17 * 4);
  }
  *puVar25 = *(undefined1 *)(lVar29 + 2);
  puVar27 = puVar25 + 1;
  goto LAB_18006134c;
joined_r0x0001800610eb:
  lVar29 = lVar24 + uVar17 * 4;
  if ((bVar1 & 0x10) != 0) goto LAB_180061126;
  if ((bVar1 & 0x40) != 0) {
    pcVar15 = "invalid distance code";
    goto LAB_18006139c;
  }
  uVar17 = (ulonglong)((1 << (bVar1 & 0x1f)) - 1U & uVar21) + (ulonglong)*(ushort *)(lVar29 + 2);
  bVar1 = *(byte *)(lVar24 + uVar17 * 4);
  bVar2 = *(byte *)(lVar24 + 1 + uVar17 * 4);
  uVar21 = uVar21 >> (bVar2 & 0x1f);
  uVar30 = uVar30 - bVar2;
  goto joined_r0x0001800610eb;
LAB_180061126:
  uVar20 = bVar1 & 0xf;
  pbVar22 = pbVar23;
  uVar19 = uVar30;
  if (uVar30 < uVar20) {
    uVar19 = uVar30 + 8;
    uVar21 = uVar21 + ((uint)*pbVar23 << ((byte)uVar30 & 0x1f));
    pbVar22 = pbVar23 + 1;
    if (uVar19 < uVar20) {
      uVar21 = uVar21 + ((uint)*pbVar22 << ((byte)uVar19 & 0x1f));
      pbVar22 = pbVar23 + 2;
      uVar19 = uVar30 + 0x10;
    }
  }
  uVar30 = uVar19 - uVar20;
  uVar19 = (1 << (sbyte)uVar20) - 1U & uVar21;
  uVar21 = uVar21 >> (sbyte)uVar20;
  uVar19 = *(ushort *)(lVar29 + 2) + uVar19;
  uVar20 = (int)puVar25 - local_58;
  if (uVar19 <= uVar20) {
    puVar28 = puVar25 + -(ulonglong)uVar19;
    do {
      puVar26 = puVar25;
      puVar18 = puVar28;
      *puVar26 = *puVar18;
      uVar13 = uVar13 - 3;
      puVar26[1] = puVar18[1];
      puVar26[2] = puVar18[2];
      puVar27 = puVar26 + 3;
      puVar28 = puVar18 + 3;
      puVar25 = puVar27;
    } while (2 < uVar13);
    if (uVar13 != 0) {
      *puVar27 = puVar18[3];
      puVar27 = puVar26 + 4;
      if (1 < uVar13) {
        puVar26[4] = puVar18[4];
        puVar27 = puVar26 + 5;
      }
    }
    goto LAB_18006134c;
  }
  uVar20 = uVar19 - uVar20;
  if ((uVar6 < uVar20) && (*(int *)(lVar8 + 0x1be0) != 0)) {
    pcVar15 = "invalid distance too far back";
    pbVar23 = pbVar22;
LAB_18006139c:
    param_1[4] = (longlong)pcVar15;
    *(undefined4 *)(lVar8 + 8) = 0x3f51;
    pbVar22 = pbVar23;
LAB_1800613bf:
    param_1[2] = (longlong)puVar27;
    lVar24 = (longlong)pbVar22 - (ulonglong)(uVar30 >> 3);
    *(int *)(param_1 + 3) = ((int)(puVar9 + ((int)lVar12 - 0x101)) - (int)puVar27) + 0x101;
    *param_1 = lVar24;
    iVar31 = uVar30 + (uVar30 >> 3) * -8;
    *(int *)(param_1 + 1) = ((int)pbVar14 - (int)lVar24) + 5;
    *(int *)(lVar8 + 0x4c) = iVar31;
    *(uint *)(lVar8 + 0x48) = (1 << ((byte)iVar31 & 0x1f)) - 1U & uVar21;
    return;
  }
  if (uVar4 == 0) {
    puVar28 = puVar10 + (iVar31 - uVar20);
    if (uVar20 < uVar13) {
      uVar13 = uVar13 - uVar20;
      do {
        uVar3 = *puVar28;
        puVar28 = puVar28 + 1;
        *puVar25 = uVar3;
        puVar25 = puVar25 + 1;
        uVar20 = uVar20 - 1;
      } while (uVar20 != 0);
LAB_180061263:
      puVar28 = puVar25 + -(ulonglong)uVar19;
    }
  }
  else if (uVar4 < uVar20) {
    uVar16 = uVar20 - uVar4;
    puVar28 = puVar10 + (iVar31 + (uVar4 - uVar20));
    if (uVar16 < uVar13) {
      uVar13 = uVar13 - uVar16;
      lVar29 = (longlong)(puVar10 + (iVar31 + (uVar4 - uVar20))) - (longlong)puVar25;
      do {
        *puVar25 = puVar25[lVar29];
        puVar25 = puVar25 + 1;
        uVar16 = uVar16 - 1;
      } while (uVar16 != 0);
      puVar28 = puVar10;
      if (uVar4 < uVar13) {
        uVar13 = uVar13 - uVar4;
        puVar27 = puVar10;
        uVar20 = uVar4;
        do {
          uVar3 = *puVar27;
          puVar27 = puVar27 + 1;
          *puVar25 = uVar3;
          puVar25 = puVar25 + 1;
          uVar20 = uVar20 - 1;
        } while (uVar20 != 0);
        goto LAB_180061263;
      }
    }
  }
  else {
    puVar28 = puVar10 + (uVar4 - uVar20);
    if (uVar20 < uVar13) {
      uVar13 = uVar13 - uVar20;
      do {
        uVar3 = *puVar28;
        puVar28 = puVar28 + 1;
        *puVar25 = uVar3;
        puVar25 = puVar25 + 1;
        uVar20 = uVar20 - 1;
      } while (uVar20 != 0);
      goto LAB_180061263;
    }
  }
  if (2 < uVar13) {
    uVar17 = (ulonglong)((uVar13 - 3) / 3 + 1);
    do {
      uVar13 = uVar13 - 3;
      *puVar25 = *puVar28;
      puVar25[1] = puVar28[1];
      puVar27 = puVar28 + 2;
      puVar28 = puVar28 + 3;
      puVar25[2] = *puVar27;
      puVar25 = puVar25 + 3;
      uVar17 = uVar17 - 1;
    } while (uVar17 != 0);
  }
  puVar27 = puVar25;
  if (uVar13 != 0) {
    *puVar25 = *puVar28;
    puVar27 = puVar25 + 1;
    if (1 < uVar13) {
      puVar25[1] = puVar28[1];
      puVar27 = puVar25 + 2;
    }
  }
LAB_18006134c:
  if ((pbVar14 <= pbVar22) || (puVar25 = puVar27, puVar9 + ((int)lVar12 - 0x101) <= puVar27))
  goto LAB_1800613bf;
  goto LAB_180060fe5;
}


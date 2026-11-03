// rea decompile_all
// name: FUN_180011800
// address: 0x180011800
// body: available
// range: 0x180011800-0x180011f2f inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180011800(longlong param_1)

{
  int *piVar1;
  int iVar2;
  longlong lVar3;
  longlong lVar4;
  undefined2 *puVar5;
  uint uVar6;
  undefined2 **ppuVar7;
  longlong lVar8;
  int iVar9;
  uint uVar10;
  int iVar11;
  uint uVar12;
  undefined8 uVar13;
  ulonglong uVar14;
  longlong *plVar15;
  longlong *plVar16;
  void *pvVar17;
  undefined *puVar18;
  undefined8 *puVar19;
  longlong *plVar20;
  undefined *puVar21;
  uint local_res10 [2];
  int local_res18 [2];
  int local_res20;
  undefined8 local_c8;
  longlong local_c0;
  uint local_b8;
  uint local_b4;
  undefined1 local_b0;
  byte *local_a8;
  uint local_a0;
  int local_90;
  int local_8c;
  undefined2 **local_78;
  undefined2 *local_68;
  uint local_60;
  
  lVar8 = DAT_180084840;
  FUN_18001d2a0(&local_c8);
  puVar21 = *(undefined **)(*(longlong *)(param_1 + 0x10) + 0xc0);
  puVar18 = &DAT_1800847b0;
  if (puVar21 != (undefined *)0x0) {
    puVar18 = puVar21;
  }
  uVar13 = FUN_18001ec60((undefined2 *)&local_c8,puVar18,
                         *(int *)(*(longlong *)(param_1 + 0x10) + 200));
  if (((int)uVar13 != 0) && (local_90 == 0)) {
    lVar3 = *(longlong *)(param_1 + 0x10);
    local_res10[0] = 0;
    iVar2 = *(int *)(*(longlong *)(lVar3 + 0xa0) + 8);
    lVar4 = *(longlong *)(lVar3 + 0xa8);
    piVar1 = (int *)(lVar4 + 0x20);
    *piVar1 = *piVar1 + 1;
    iVar11 = *(int *)(lVar4 + 0x20);
    local_res20 = iVar11;
    if ((local_a0 == 0) ||
       (iVar9 = FUN_18000f650(local_a8,(int *)local_res10,local_a0,10), uVar12 = local_res10[0],
       iVar9 == 0)) {
      uVar12 = 0;
    }
    local_res10[0] = uVar12;
    FUN_18004a2b0((longlong *)&local_68,uVar12,0);
    local_b0 = 2;
    ppuVar7 = local_78;
    if (((local_b8 != 0) && (*(char *)((ulonglong)(local_b8 - 1) + local_c0) != '/')) &&
       ((local_b8 + 2 <= local_b4 ||
        (uVar10 = FUN_180005e30(&local_c0,local_b8 + 2), ppuVar7 = local_78, uVar10 != 0)))) {
      *(undefined1 *)((ulonglong)local_b8 + local_c0) = 0x2f;
      local_b8 = local_b8 + 1;
      *(undefined1 *)((ulonglong)local_b8 + local_c0) = 0;
      ppuVar7 = local_78;
    }
    for (; ppuVar7 != (undefined2 **)0x0; ppuVar7 = (undefined2 **)ppuVar7[0x13]) {
      *(undefined1 *)(ppuVar7 + 2) = 2;
      plVar15 = &local_c0;
      if (local_b8 == 0) {
        plVar15 = (longlong *)(lVar3 + 0x108 + (longlong)iVar2);
      }
      uVar14 = FUN_18000c2b0((longlong *)ppuVar7,plVar15);
      if (((char)uVar14 != '\0') && (plVar15 = malloc(0x78), plVar15 != (longlong *)0x0)) {
        *(undefined4 *)(plVar15 + 0xe) = 1;
        plVar15[4] = 0;
        plVar15[1] = (longlong)&DAT_180072310;
        plVar15[3] = (longlong)&DAT_1800847c4;
        *(undefined2 *)(plVar15 + 2) = 0xfffe;
        *(undefined2 *)(plVar15 + 5) = 0;
        *plVar15 = (longlong)AdobeHDSRecord::vftable;
        plVar15[6] = (longlong)&DAT_1800847c4;
        plVar15[7] = 0;
        *(undefined2 *)(plVar15 + 8) = 0;
        plVar15[9] = (longlong)&DAT_1800847c4;
        plVar15[10] = 0;
        *(undefined2 *)(plVar15 + 0xb) = 0;
        plVar15[0xc] = 0;
        *(undefined4 *)(plVar15 + 0xd) = 0;
        *(undefined2 *)((longlong)plVar15 + 0x6c) = 0;
        if ((*(uint *)((longlong)plVar15 + 0x24) < 9) &&
           (uVar10 = FUN_180005e30(plVar15 + 3,9), uVar10 == 0)) {
          *(undefined4 *)(plVar15 + 4) = 0;
          *(undefined1 *)plVar15[3] = 0;
        }
        else {
          puVar19 = (undefined8 *)plVar15[3];
          *(undefined4 *)(plVar15 + 4) = 8;
          *(undefined1 *)(puVar19 + 1) = 0;
          *puVar19 = 0x6d64696f74736864;
        }
        plVar20 = plVar15;
        if (plVar15 == (longlong *)0xfffffffffffffff8) {
          plVar20 = (longlong *)0x0;
        }
        plVar16 = FUN_1800499a0(*(longlong *)(*(longlong *)(param_1 + 0x10) + 0xa8),
                                *(longlong *)(param_1 + 0x10) + 0x88,ppuVar7,iVar11,
                                -(ushort)(local_8c != 0) & 0x10,'\x01',plVar20);
        if (plVar20 != (longlong *)0x0) {
          piVar1 = (int *)((longlong)*(int *)(plVar20[1] + 4) + 8 + (longlong)plVar20);
          *piVar1 = *piVar1 + -1;
          if (*piVar1 == 0) {
            (**(code **)*plVar20)(plVar20,1);
          }
        }
        if (plVar16 != (longlong *)0x0) {
          if (local_8c != 0) {
            *(undefined1 *)(plVar15 + 5) = 0;
            if ((*(uint *)((longlong)plVar15 + 0x24) < 10) &&
               (uVar10 = FUN_180005e30(plVar15 + 3,10), uVar10 == 0)) {
              *(undefined4 *)(plVar15 + 4) = 0;
              *(undefined1 *)plVar15[3] = 0;
            }
            else {
              puVar19 = (undefined8 *)plVar15[3];
              *(undefined4 *)(plVar15 + 4) = 9;
              *(undefined1 *)((longlong)puVar19 + 9) = 0;
              *puVar19 = 0x64696f7432736864;
              *(undefined1 *)(puVar19 + 1) = 0x6d;
            }
            *(undefined1 *)((longlong)plVar15 + 0x6c) = 1;
          }
          plVar20 = plVar16 + 0x14;
          *(undefined1 *)(plVar16 + 0x16) = 0;
          if ((*(uint *)((longlong)plVar16 + 0xac) < 4) &&
             (uVar10 = FUN_180005e30(plVar20,4), uVar10 == 0)) {
            *(undefined4 *)(plVar16 + 0x15) = 0;
            *(undefined1 *)*plVar20 = 0;
          }
          else {
            puVar5 = (undefined2 *)*plVar20;
            *(undefined4 *)(plVar16 + 0x15) = 3;
            *(undefined1 *)((longlong)puVar5 + 3) = 0;
            *puVar5 = 0x4c46;
            *(undefined1 *)(puVar5 + 1) = 0x56;
          }
          *(uint *)(plVar15 + 0xc) = uVar12;
          local_res18[0] = 0;
          if ((*(uint *)(ppuVar7 + 0xd) == 0) ||
             (iVar11 = FUN_18000f650((byte *)ppuVar7[0xc],local_res18,*(uint *)(ppuVar7 + 0xd),10),
             iVar11 == 0)) {
            local_res18[0] = 0;
          }
          *(int *)((longlong)plVar15 + 100) = local_res18[0];
          local_res18[0] = 0;
          if ((*(uint *)(ppuVar7 + 0x10) == 0) ||
             (iVar9 = FUN_18000f650((byte *)ppuVar7[0xf],local_res18,*(uint *)(ppuVar7 + 0x10),10),
             iVar11 = local_res18[0], iVar9 == 0)) {
            iVar11 = 0;
          }
          *(int *)(plVar15 + 0xd) = iVar11;
          *(undefined1 *)(plVar15 + 8) = 0;
          if ((*(uint *)((longlong)plVar15 + 0x3c) < 0x10) &&
             (uVar12 = FUN_180005e30(plVar15 + 6,0x10), uVar12 == 0)) {
            *(undefined4 *)(plVar15 + 7) = 0;
            *(undefined1 *)plVar15[6] = 0;
          }
          else {
            puVar19 = (undefined8 *)plVar15[6];
            *(undefined4 *)(plVar15 + 7) = 0xf;
            *(undefined1 *)((longlong)puVar19 + 0xf) = 0;
            *puVar19 = 0x727473746f6f623c;
            *(undefined4 *)(puVar19 + 1) = 0x6e497061;
            *(undefined2 *)((longlong)puVar19 + 0xc) = 0x6f66;
            *(undefined1 *)((longlong)puVar19 + 0xe) = 0x3e;
          }
          uVar12 = *(uint *)(ppuVar7 + 7);
          puVar5 = ppuVar7[6];
          if (0 < (int)uVar12) {
            uVar10 = uVar12 * 3;
            if (((int)*(char *)(ppuVar7 + 8) << 8 | (int)(char)plVar15[8]) != 0x102) {
              uVar10 = uVar12;
            }
            uVar10 = (int)plVar15[7] + 1 + uVar10;
            if ((uVar10 <= *(uint *)((longlong)plVar15 + 0x3c)) ||
               (uVar10 = FUN_180005e30(plVar15 + 6,uVar10), uVar10 != 0)) {
              pvVar17 = (void *)(plVar15[6] + (ulonglong)*(uint *)(plVar15 + 7));
              *(uint *)(plVar15 + 7) = *(uint *)(plVar15 + 7) + uVar12;
              *(undefined1 *)((ulonglong)uVar12 + (longlong)pvVar17) = 0;
              memcpy(pvVar17,puVar5,(ulonglong)uVar12);
            }
          }
          uVar12 = (int)plVar15[7] + 0x1b;
          if ((uVar12 <= *(uint *)((longlong)plVar15 + 0x3c)) ||
             (uVar12 = FUN_180005e30(plVar15 + 6,uVar12), uVar12 != 0)) {
            uVar12 = *(uint *)(plVar15 + 7);
            *(uint *)(plVar15 + 7) = uVar12 + 0x1a;
            builtin_strncpy((char *)(plVar15[6] + (ulonglong)uVar12),"</bootstrapInfo><metadata>",
                            0x1b);
          }
          uVar12 = *(uint *)(ppuVar7 + 4);
          puVar5 = ppuVar7[3];
          if (0 < (int)uVar12) {
            uVar10 = uVar12 * 3;
            if (((int)*(char *)(ppuVar7 + 5) << 8 | (int)(char)plVar15[8]) != 0x102) {
              uVar10 = uVar12;
            }
            uVar10 = (int)plVar15[7] + 1 + uVar10;
            if ((uVar10 <= *(uint *)((longlong)plVar15 + 0x3c)) ||
               (uVar10 = FUN_180005e30(plVar15 + 6,uVar10), uVar10 != 0)) {
              pvVar17 = (void *)(plVar15[6] + (ulonglong)*(uint *)(plVar15 + 7));
              *(uint *)(plVar15 + 7) = *(uint *)(plVar15 + 7) + uVar12;
              *(undefined1 *)((ulonglong)uVar12 + (longlong)pvVar17) = 0;
              memcpy(pvVar17,puVar5,(ulonglong)uVar12);
            }
          }
          uVar12 = (int)plVar15[7] + 0xc;
          if ((uVar12 <= *(uint *)((longlong)plVar15 + 0x3c)) ||
             (uVar12 = FUN_180005e30(plVar15 + 6,uVar12), uVar12 != 0)) {
            puVar19 = (undefined8 *)(plVar15[6] + (ulonglong)*(uint *)(plVar15 + 7));
            *(uint *)(plVar15 + 7) = *(uint *)(plVar15 + 7) + 0xb;
            *(undefined1 *)((longlong)puVar19 + 0xb) = 0;
            *puVar19 = 0x61646174656d2f3c;
            *(undefined2 *)(puVar19 + 1) = 0x6174;
            *(undefined1 *)((longlong)puVar19 + 10) = 0x3e;
          }
          uVar12 = local_60;
          puVar5 = local_68;
          uVar14 = (ulonglong)local_60;
          plVar20 = plVar16 + 0x17;
          if ((int)local_60 < 1) {
LAB_180011de6:
            *(undefined4 *)(plVar16 + 0x18) = 0;
            *(undefined2 *)*plVar20 = 0;
          }
          else {
            uVar6 = local_60 * 2;
            uVar10 = uVar6 + 2;
            if ((*(uint *)((longlong)plVar16 + 0xc4) < uVar10) &&
               (uVar10 = FUN_1800077f0(plVar20,uVar10), uVar10 == 0)) goto LAB_180011de6;
            pvVar17 = (void *)*plVar20;
            *(uint *)(plVar16 + 0x18) = uVar12;
            *(undefined2 *)((longlong)pvVar17 + uVar14 * 2) = 0;
            memcpy(pvVar17,puVar5,(ulonglong)uVar6);
          }
          if (*(int *)((longlong)plVar15 + 100) != 0) {
            FUN_1800084f0(0x51ce);
            puVar21 = &DAT_180069de8;
            if ((int)plVar16[0x18] != 0) {
              puVar21 = &DAT_180072248;
            }
            FUN_180012450(plVar20,L"%s%s %up%s",0x23,puVar21);
          }
          if (((int)plVar15[0xd] != 0) && (*(int *)(ppuVar7 + 0x12) != 0)) {
            puVar21 = &DAT_180069de8;
            if ((int)plVar16[0x18] != 0) {
              puVar21 = &DAT_180072248;
            }
            FUN_180012450(plVar20,L"%s%u kbps",0xf,puVar21);
          }
          iVar11 = local_res20;
          uVar12 = local_res10[0];
          if ((short)plVar16[8] == 0) {
            FUN_18001c500(lVar8,plVar16);
            iVar11 = local_res20;
            uVar12 = local_res10[0];
          }
        }
      }
    }
    if (local_68 != &DAT_1800847c4) {
      free(local_68 + -2);
    }
  }
  FUN_18001d320(&local_c8);
  return;
}


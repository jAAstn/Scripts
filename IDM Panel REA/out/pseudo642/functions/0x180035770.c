// rea decompile_all
// name: FUN_180035770
// address: 0x180035770
// body: available
// range: 0x180035770-0x18003635e inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_180035770(longlong *param_1)

{
  undefined8 *puVar1;
  uint uVar2;
  BOOL BVar3;
  DWORD DVar4;
  ulonglong in_RAX;
  undefined8 uVar5;
  longlong lVar6;
  void *pvVar7;
  DWORD DVar8;
  uint uVar9;
  undefined2 *puVar10;
  void *pvVar11;
  ulonglong uVar12;
  byte bVar13;
  ulonglong uVar14;
  uint uVar15;
  bool bVar16;
  DWORD local_res8 [2];
  void *local_58;
  ulonglong local_50;
  ulonglong local_48;
  undefined2 *local_40;
  undefined8 local_38;
  undefined2 local_30;
  
  if ((char)param_1[4] != '\0') {
LAB_180036352:
    return in_RAX & 0xffffffffffffff00;
  }
  if (*(char *)(*param_1 + 0x11a4) == '\0') {
    bVar16 = (int)param_1[5] == -1;
  }
  else {
    bVar16 = (int)param_1[5] == *(int *)(*param_1 + 0x1190);
  }
  in_RAX = 0;
  if (bVar16) goto LAB_180036352;
  uVar5 = FUN_1800353d0(param_1);
  bVar13 = (byte)uVar5;
  if (bVar13 != 0) {
    if (*(char *)(*param_1 + 0x11a4) == '\0') goto LAB_180036334;
    FUN_18001b150(*param_1);
    local_58 = (void *)0x0;
    local_48 = 0;
    local_50 = 0;
    lVar6 = FUN_180003280(&local_58,0xc);
    if ((lVar6 == 0) ||
       (puVar1 = (undefined8 *)(local_50 + (longlong)local_58), puVar1 == (undefined8 *)0x0)) {
      bVar13 = 0;
      pvVar11 = local_58;
    }
    else {
      uVar12 = local_50 + 0xc;
      *puVar1 = 0;
      *(undefined4 *)(puVar1 + 1) = 0;
      uVar14 = local_50 + 0xd;
      *(undefined4 *)puVar1 = *(undefined4 *)*param_1;
      *(undefined4 *)((longlong)puVar1 + 4) = *(undefined4 *)(*param_1 + 0x1190);
      lVar6 = *param_1;
      local_50 = uVar12;
      if (*(char *)(lVar6 + 0x11a5) == '\0') {
        *(uint *)(puVar1 + 1) =
             -(uint)(*(char *)(lVar6 + 0x11a7) != '\0') & 0x80 |
             -(uint)(*(char *)(lVar6 + 0x11ad) != '\0') & 0x10 |
             -(uint)(*(char *)(lVar6 + 0x11a6) != '\0') & 8 |
             -(uint)(*(char *)(lVar6 + 0x11ab) != '\0') & 2 |
             -(uint)(*(char *)(lVar6 + 0x11a9) != '\0') & 4 |
             (uint)(*(char *)(lVar6 + 0x11a8) != '\0');
        if ((uVar14 <= local_48) ||
           ((lVar6 = FUN_180003280(&local_58,uVar14), lVar6 != 0 &&
            (local_50 + (longlong)local_58 != 0)))) {
          *(undefined1 *)(local_50 + (longlong)local_58) = 1;
          local_50 = uVar14;
        }
        FUN_1800074e0((undefined8 *)(*param_1 + 0x11b8),(longlong *)&local_58);
        uVar14 = local_50 + 1;
        if ((uVar14 <= local_48) ||
           ((lVar6 = FUN_180003280(&local_58,uVar14), lVar6 != 0 &&
            (local_50 + (longlong)local_58 != 0)))) {
          *(undefined1 *)(local_50 + (longlong)local_58) = 2;
          local_50 = uVar14;
        }
        FUN_1800074e0((undefined8 *)(*param_1 + 0x11d0),(longlong *)&local_58);
        uVar14 = local_50 + 1;
        if ((uVar14 <= local_48) ||
           ((lVar6 = FUN_180003280(&local_58,uVar14), lVar6 != 0 &&
            (local_50 + (longlong)local_58 != 0)))) {
          *(undefined1 *)(local_50 + (longlong)local_58) = 3;
          local_50 = uVar14;
        }
        FUN_1800074e0((undefined8 *)(*param_1 + 0x11e8),(longlong *)&local_58);
        uVar14 = local_50 + 1;
        if ((uVar14 <= local_48) ||
           ((lVar6 = FUN_180003280(&local_58,uVar14), lVar6 != 0 &&
            (local_50 + (longlong)local_58 != 0)))) {
          *(undefined1 *)(local_50 + (longlong)local_58) = 4;
          local_50 = uVar14;
        }
        FUN_1800074e0((undefined8 *)(*param_1 + 0x1200),(longlong *)&local_58);
        uVar14 = local_50 + 1;
        if ((uVar14 <= local_48) ||
           ((lVar6 = FUN_180003280(&local_58,uVar14), lVar6 != 0 &&
            (local_50 + (longlong)local_58 != 0)))) {
          *(undefined1 *)(local_50 + (longlong)local_58) = 10;
          local_50 = uVar14;
        }
        FUN_1800074e0((undefined8 *)(*param_1 + 0x1218),(longlong *)&local_58);
        uVar14 = local_50 + 1;
        if ((uVar14 <= local_48) ||
           ((lVar6 = FUN_180003280(&local_58,uVar14), lVar6 != 0 &&
            (local_50 + (longlong)local_58 != 0)))) {
          *(undefined1 *)(local_50 + (longlong)local_58) = 5;
          local_50 = uVar14;
        }
        FUN_1800074e0((undefined8 *)(*param_1 + 0x1230),(longlong *)&local_58);
        uVar14 = local_50 + 1;
        if ((uVar14 <= local_48) ||
           ((lVar6 = FUN_180003280(&local_58,uVar14), lVar6 != 0 &&
            (local_50 + (longlong)local_58 != 0)))) {
          *(undefined1 *)(local_50 + (longlong)local_58) = 8;
          local_50 = uVar14;
        }
        FUN_180008090((undefined8 *)(*param_1 + 0x1350),(longlong *)&local_58);
        uVar14 = local_50 + 1;
        if ((uVar14 <= local_48) ||
           ((lVar6 = FUN_180003280(&local_58,uVar14), lVar6 != 0 &&
            (local_50 + (longlong)local_58 != 0)))) {
          *(undefined1 *)(local_50 + (longlong)local_58) = 0x10;
          local_50 = uVar14;
        }
        FUN_180008090((undefined8 *)(*param_1 + 0x1368),(longlong *)&local_58);
        uVar14 = local_50 + 1;
        if ((uVar14 <= local_48) ||
           ((lVar6 = FUN_180003280(&local_58,uVar14), lVar6 != 0 &&
            (local_50 + (longlong)local_58 != 0)))) {
          *(undefined1 *)(local_50 + (longlong)local_58) = 9;
          local_50 = uVar14;
        }
        FUN_1800074e0((undefined8 *)(*param_1 + 0x1248),(longlong *)&local_58);
        uVar14 = local_50 + 1;
        if ((uVar14 <= local_48) ||
           ((lVar6 = FUN_180003280(&local_58,uVar14), lVar6 != 0 &&
            (local_50 + (longlong)local_58 != 0)))) {
          *(undefined1 *)(local_50 + (longlong)local_58) = 0xb;
          local_50 = uVar14;
        }
        FUN_1800074e0((undefined8 *)(*param_1 + 0x1260),(longlong *)&local_58);
        uVar14 = local_50 + 1;
        if ((uVar14 <= local_48) ||
           ((lVar6 = FUN_180003280(&local_58,uVar14), lVar6 != 0 &&
            (local_50 + (longlong)local_58 != 0)))) {
          *(undefined1 *)(local_50 + (longlong)local_58) = 0x12;
          local_50 = uVar14;
        }
        FUN_1800074e0((undefined8 *)(*param_1 + 0x12a8),(longlong *)&local_58);
        uVar14 = local_50 + 1;
        if ((uVar14 <= local_48) ||
           ((lVar6 = FUN_180003280(&local_58,uVar14), lVar6 != 0 &&
            (local_50 + (longlong)local_58 != 0)))) {
          *(undefined1 *)(local_50 + (longlong)local_58) = 0x14;
          local_50 = uVar14;
        }
        FUN_1800074e0((undefined8 *)(*param_1 + 0x12c0),(longlong *)&local_58);
        uVar14 = local_50 + 1;
        if ((uVar14 <= local_48) ||
           ((lVar6 = FUN_180003280(&local_58,uVar14), lVar6 != 0 &&
            (local_50 + (longlong)local_58 != 0)))) {
          *(undefined1 *)(local_50 + (longlong)local_58) = 0x15;
          local_50 = uVar14;
        }
        FUN_1800074e0((undefined8 *)(*param_1 + 0x12d8),(longlong *)&local_58);
        if (*(ushort *)((longlong)param_1 + 0x22) < 0x43) {
          local_30 = 0x1ff;
          uVar2 = *(uint *)(*param_1 + 0x1310);
          pvVar11 = *(void **)(*param_1 + 0x1308);
          if ((int)uVar2 < 1) {
LAB_180035f71:
            local_40 = &DAT_1800847c4;
            local_38 = 0;
            uVar2 = *(uint *)(*param_1 + 5000);
            pvVar11 = *(void **)(*param_1 + 0x1380);
            if (0 < (int)uVar2) {
              uVar15 = uVar2 * 2 + 2;
              if ((uVar15 == 0) || (uVar15 = FUN_1800077f0(&local_40,uVar15), uVar15 != 0)) {
                puVar10 = local_40;
                local_38 = CONCAT44(local_38._4_4_,uVar2);
                local_40[uVar2] = 0;
                memcpy(local_40,pvVar11,(ulonglong)(uVar2 * 2));
                goto LAB_180035f37;
              }
            }
            local_38 = local_38 & 0xffffffff00000000;
            *local_40 = 0;
            puVar10 = local_40;
          }
          else {
            uVar15 = uVar2 * 2 + 0x20;
            local_38._4_4_ = uVar15;
            pvVar7 = malloc((ulonglong)(uVar2 * 2 + 0x24));
            puVar10 = (undefined2 *)((longlong)pvVar7 + 4);
            if (pvVar7 == (void *)0x0) {
              puVar10 = (undefined2 *)0x0;
            }
            if (puVar10 == (undefined2 *)0x0) goto LAB_180035f71;
            local_38 = CONCAT44(local_38._4_4_,uVar2);
            puVar10[uVar2] = 0;
            local_40 = puVar10;
            memcpy(puVar10,pvVar11,(ulonglong)(uVar2 * 2));
            uVar9 = uVar2 * 2 + 4;
            uVar14 = (ulonglong)uVar2;
            if (uVar15 < uVar9) {
              uVar2 = FUN_1800077f0(&local_40,uVar9);
              uVar12 = local_38 & 0xffffffff;
              puVar10 = local_40;
              uVar14 = uVar12;
              if (uVar2 != 0) goto LAB_180035ec0;
            }
            else {
LAB_180035ec0:
              uVar2 = (int)uVar14 + 1;
              uVar12 = (ulonglong)uVar2;
              local_38 = CONCAT44(local_38._4_4_,uVar2);
              puVar10[uVar14] = 0x7c;
              puVar10[uVar12] = 0;
            }
            uVar2 = *(uint *)(*param_1 + 5000);
            pvVar11 = *(void **)(*param_1 + 0x1380);
            if (0 < (int)uVar2) {
              uVar15 = uVar2 * 2 + 2 + (int)uVar12 * 2;
              if (local_38._4_4_ < uVar15) {
                uVar15 = FUN_1800077f0(&local_40,uVar15);
                puVar10 = local_40;
                if (uVar15 == 0) goto LAB_180035f37;
                uVar12 = local_38 & 0xffffffff;
              }
              local_38 = CONCAT44(local_38._4_4_,(int)uVar12 + uVar2);
              (puVar10 + uVar12)[uVar2] = 0;
              memcpy(puVar10 + uVar12,pvVar11,(ulonglong)(uVar2 * 2));
            }
          }
LAB_180035f37:
          uVar14 = local_50 + 1;
          if ((uVar14 <= local_48) ||
             ((lVar6 = FUN_180003280(&local_58,uVar14), lVar6 != 0 &&
              (local_50 + (longlong)local_58 != 0)))) {
            *(undefined1 *)(local_50 + (longlong)local_58) = 6;
            local_50 = uVar14;
          }
          FUN_180008090(&local_40,(longlong *)&local_58);
          if (puVar10 != &DAT_1800847c4) {
            free(puVar10 + -2);
          }
        }
        else {
          uVar14 = local_50 + 1;
          if ((uVar14 <= local_48) ||
             ((lVar6 = FUN_180003280(&local_58,uVar14), lVar6 != 0 &&
              (local_50 + (longlong)local_58 != 0)))) {
            *(undefined1 *)(local_50 + (longlong)local_58) = 6;
            local_50 = uVar14;
          }
          FUN_180008090((undefined8 *)(*param_1 + 0x1308),(longlong *)&local_58);
          uVar14 = local_50 + 1;
          if ((uVar14 <= local_48) ||
             ((lVar6 = FUN_180003280(&local_58,uVar14), lVar6 != 0 &&
              (local_50 + (longlong)local_58 != 0)))) {
            *(undefined1 *)(local_50 + (longlong)local_58) = 0xe;
            local_50 = uVar14;
          }
          FUN_180008090((undefined8 *)(*param_1 + 0x1380),(longlong *)&local_58);
        }
        if (*(ushort *)((longlong)param_1 + 0x22) < 0x46) {
          local_30 = 0x1ff;
          uVar2 = *(uint *)(*param_1 + 0x1328);
          pvVar11 = *(void **)(*param_1 + 0x1320);
          if ((int)uVar2 < 1) {
LAB_1800361ed:
            local_40 = &DAT_1800847c4;
            local_38 = 0;
            uVar2 = *(uint *)(*param_1 + 0x1340);
            pvVar11 = *(void **)(*param_1 + 0x1338);
            if (0 < (int)uVar2) {
              uVar15 = uVar2 * 2 + 2;
              if ((uVar15 == 0) || (uVar15 = FUN_1800077f0(&local_40,uVar15), uVar15 != 0)) {
                puVar10 = local_40;
                local_38 = CONCAT44(local_38._4_4_,uVar2);
                local_40[uVar2] = 0;
                memcpy(local_40,pvVar11,(ulonglong)(uVar2 * 2));
                goto LAB_1800361b3;
              }
            }
            local_38 = local_38 & 0xffffffff00000000;
            *local_40 = 0;
            puVar10 = local_40;
          }
          else {
            uVar15 = uVar2 * 2 + 0x20;
            local_38._4_4_ = uVar15;
            pvVar7 = malloc((ulonglong)(uVar2 * 2 + 0x24));
            puVar10 = (undefined2 *)((longlong)pvVar7 + 4);
            if (pvVar7 == (void *)0x0) {
              puVar10 = (undefined2 *)0x0;
            }
            if (puVar10 == (undefined2 *)0x0) goto LAB_1800361ed;
            local_38 = CONCAT44(local_38._4_4_,uVar2);
            puVar10[uVar2] = 0;
            local_40 = puVar10;
            memcpy(puVar10,pvVar11,(ulonglong)(uVar2 * 2));
            uVar9 = uVar2 * 2 + 4;
            uVar14 = (ulonglong)uVar2;
            if (uVar15 < uVar9) {
              uVar2 = FUN_1800077f0(&local_40,uVar9);
              uVar12 = local_38 & 0xffffffff;
              puVar10 = local_40;
              uVar14 = uVar12;
              if (uVar2 != 0) goto LAB_18003613c;
            }
            else {
LAB_18003613c:
              uVar2 = (int)uVar14 + 1;
              uVar12 = (ulonglong)uVar2;
              local_38 = CONCAT44(local_38._4_4_,uVar2);
              puVar10[uVar14] = 0x7c;
              puVar10[uVar12] = 0;
            }
            uVar2 = *(uint *)(*param_1 + 0x1340);
            pvVar11 = *(void **)(*param_1 + 0x1338);
            if (0 < (int)uVar2) {
              uVar15 = uVar2 * 2 + 2 + (int)uVar12 * 2;
              if (local_38._4_4_ < uVar15) {
                uVar15 = FUN_1800077f0(&local_40,uVar15);
                puVar10 = local_40;
                if (uVar15 == 0) goto LAB_1800361b3;
                uVar12 = local_38 & 0xffffffff;
              }
              local_38 = CONCAT44(local_38._4_4_,(int)uVar12 + uVar2);
              (puVar10 + uVar12)[uVar2] = 0;
              memcpy(puVar10 + uVar12,pvVar11,(ulonglong)(uVar2 * 2));
            }
          }
LAB_1800361b3:
          uVar14 = local_50 + 1;
          if ((uVar14 <= local_48) ||
             ((lVar6 = FUN_180003280(&local_58,uVar14), lVar6 != 0 &&
              (local_50 + (longlong)local_58 != 0)))) {
            *(undefined1 *)(local_50 + (longlong)local_58) = 7;
            local_50 = uVar14;
          }
          FUN_180008090(&local_40,(longlong *)&local_58);
          if (puVar10 != &DAT_1800847c4) {
            free(puVar10 + -2);
          }
        }
        else {
          uVar14 = local_50 + 1;
          if ((uVar14 <= local_48) ||
             ((lVar6 = FUN_180003280(&local_58,uVar14), lVar6 != 0 &&
              (local_50 + (longlong)local_58 != 0)))) {
            *(undefined1 *)(local_50 + (longlong)local_58) = 0xf;
            local_50 = uVar14;
          }
          FUN_180008090((undefined8 *)(*param_1 + 0x1320),(longlong *)&local_58);
          uVar14 = local_50 + 1;
          if ((uVar14 <= local_48) ||
             ((lVar6 = FUN_180003280(&local_58,uVar14), lVar6 != 0 &&
              (local_50 + (longlong)local_58 != 0)))) {
            *(undefined1 *)(local_50 + (longlong)local_58) = 7;
            local_50 = uVar14;
          }
          FUN_180008090((undefined8 *)(*param_1 + 0x1338),(longlong *)&local_58);
        }
      }
      else {
        if ((uVar14 <= local_48) ||
           ((lVar6 = FUN_180003280(&local_58,uVar14), lVar6 != 0 &&
            (local_50 + (longlong)local_58 != 0)))) {
          *(undefined1 *)(local_50 + (longlong)local_58) = 6;
          local_50 = uVar14;
        }
        FUN_180008090(&PTR_DAT_180083048,(longlong *)&local_58);
        uVar14 = local_50 + 1;
        if ((uVar14 <= local_48) ||
           ((lVar6 = FUN_180003280(&local_58,uVar14), lVar6 != 0 &&
            (local_50 + (longlong)local_58 != 0)))) {
          *(undefined1 *)(local_50 + (longlong)local_58) = 0xe;
          local_50 = uVar14;
        }
        FUN_180008090(&PTR_DAT_180083048,(longlong *)&local_58);
      }
      pvVar11 = local_58;
      if ((HANDLE)param_1[2] != (HANDLE)0xffffffffffffffff) {
        BVar3 = DeviceIoControl((HANDLE)param_1[2],0x12c008,local_58,(DWORD)local_50,(LPVOID)0x0,0,
                                local_res8,(LPOVERLAPPED)0x0);
        if (BVar3 != 0) {
          bVar13 = 1;
          *(undefined4 *)(param_1 + 3) = 0;
          *(undefined4 *)(param_1 + 5) = *(undefined4 *)(*param_1 + 0x1190);
          goto LAB_180036311;
        }
      }
      if (param_1[2] == -1) {
        bVar13 = 0;
        *(undefined4 *)(param_1 + 3) = 6;
      }
      else {
        DVar4 = GetLastError();
        bVar13 = 0;
        DVar8 = 0x1f;
        if (DVar4 != 0) {
          DVar8 = DVar4;
        }
        *(DWORD *)(param_1 + 3) = DVar8;
      }
    }
LAB_180036311:
    if (pvVar11 != (void *)0x0) {
      free(pvVar11);
    }
    if (bVar13 != 0) goto LAB_180036334;
  }
  FUN_1800355f0(param_1);
LAB_180036334:
  FUN_18001b380(*param_1,'\0');
  return (ulonglong)bVar13;
}


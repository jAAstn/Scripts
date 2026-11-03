// rea decompile_all
// name: FUN_18005ad30
// address: 0x18005ad30
// body: available
// range: 0x18005ad30-0x18005c495 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_18005ad30(longlong *param_1,int param_2)

{
  longlong lVar1;
  int iVar2;
  char cVar3;
  undefined4 uVar4;
  int iVar5;
  uint uVar6;
  uint uVar7;
  undefined8 uVar8;
  ushort uVar9;
  longlong *plVar10;
  ulonglong uVar11;
  int iVar12;
  longlong lVar13;
  uint uVar14;
  uint uVar15;
  uint uVar16;
  uint *_Src;
  uint uVar17;
  uint uVar18;
  undefined2 uVar19;
  uint uVar20;
  undefined1 *puVar21;
  uint uVar22;
  ulonglong uVar23;
  uint local_res18;
  uint local_res20;
  uint local_58;
  undefined2 local_54;
  undefined1 local_52;
  undefined1 local_51;
  undefined4 local_50;
  uint local_4c;
  undefined1 *local_48;
  
  plVar10 = param_1;
  uVar8 = FUN_18005c7e0((longlong)param_1);
  if ((((int)uVar8 == 0) && (puVar21 = (undefined1 *)plVar10[2], puVar21 != (undefined1 *)0x0)) &&
     ((_Src = (uint *)*plVar10, _Src != (uint *)0x0 || ((int)plVar10[1] == 0)))) {
    lVar1 = plVar10[5];
    iVar5 = *(int *)(lVar1 + 8);
    if (iVar5 == 0x3f3f) {
      *(undefined4 *)(lVar1 + 8) = 0x3f40;
      iVar5 = 0x3f40;
      puVar21 = (undefined1 *)plVar10[2];
      _Src = (uint *)*plVar10;
    }
    local_res18 = *(uint *)(plVar10 + 3);
    uVar11 = (ulonglong)local_res18;
    uVar7 = iVar5 - 0x3f34;
    uVar17 = *(uint *)(plVar10 + 1);
    uVar16 = *(uint *)(lVar1 + 0x48);
    uVar14 = *(uint *)(lVar1 + 0x4c);
    local_res20 = 0;
    uVar23 = uVar11;
    local_58 = local_res18;
    local_4c = uVar17;
    local_48 = puVar21;
    if (uVar7 < 0x20) {
LAB_18005ade4:
      uVar18 = (uint)uVar11;
      uVar11 = 0;
      uVar20 = 0;
      uVar22 = (uint)uVar23;
      uVar15 = uVar17;
      uVar6 = local_50;
      switch((ulonglong)(&switchD_18005adf8::switchdataD_18005c498)[(int)uVar7] + 0x180000000) {
      case 0x18005adfa:
        uVar7 = *(uint *)(lVar1 + 0x10);
        if (uVar7 == 0) {
          *(undefined4 *)(lVar1 + 8) = 0x3f40;
          goto LAB_18005b48e;
        }
        for (; uVar14 < 0x10; uVar14 = uVar14 + 8) {
          uVar15 = 0;
          if (uVar17 == 0) goto LAB_18005b615;
          uVar17 = uVar17 - 1;
          uVar16 = uVar16 + ((uint)(byte)*_Src << ((byte)uVar14 & 0x1f));
          _Src = (uint *)((longlong)_Src + 1);
        }
        if (((uVar7 & 2) == 0) || (uVar16 != 0x8b1f)) {
          if (*(longlong *)(lVar1 + 0x28) != 0) {
            *(undefined4 *)(*(longlong *)(lVar1 + 0x28) + 0x40) = 0xffffffff;
            uVar7 = *(uint *)(lVar1 + 0x10);
          }
          if (((uVar7 & 1) == 0) ||
             (uVar7 = (uVar16 & 0xff) * 0x100 + (uVar16 >> 8), uVar7 != (uVar7 / 0x1f) * 0x1f)) {
            param_1[4] = (longlong)"incorrect header check";
            *(undefined4 *)(lVar1 + 8) = 0x3f51;
          }
          else if (((byte)uVar16 & 0xf) == 8) {
            uVar6 = (uVar16 >> 4 & 0xf) + 8;
            uVar7 = *(uint *)(lVar1 + 0x30);
            if (*(uint *)(lVar1 + 0x30) == 0) {
              *(uint *)(lVar1 + 0x30) = uVar6;
              uVar7 = uVar6;
            }
            if ((uVar6 < 0x10) && (uVar6 <= uVar7)) {
              *(undefined4 *)(lVar1 + 0x18) = 0;
              *(int *)(lVar1 + 0x1c) = 1 << (sbyte)uVar6;
              uVar7 = FUN_18005c930(0,(byte *)0x0,0);
              uVar14 = 0;
              *(uint *)(lVar1 + 0x20) = uVar7;
              *(uint *)((longlong)param_1 + 0x4c) = uVar7;
              *(uint *)(lVar1 + 8) = ~(uVar16 >> 0xc) & 2 | 0x3f3d;
              uVar16 = 0;
              goto LAB_18005b484;
            }
            param_1[4] = (longlong)"invalid window size";
            *(undefined4 *)(lVar1 + 8) = 0x3f51;
            uVar16 = uVar16 >> 4;
            uVar14 = uVar14 - 4;
          }
          else {
            param_1[4] = (longlong)"unknown compression method";
            *(undefined4 *)(lVar1 + 8) = 0x3f51;
          }
          goto LAB_18005b48e;
        }
        if (*(int *)(lVar1 + 0x30) == 0) {
          *(undefined4 *)(lVar1 + 0x30) = 0xf;
        }
        uVar4 = FUN_18005cc20(0,(uint *)0x0,0);
        *(undefined4 *)(lVar1 + 0x20) = uVar4;
        local_54 = 0x8b1f;
        uVar4 = FUN_18005cc20(*(uint *)(lVar1 + 0x20),(uint *)&local_54,2);
        *(undefined4 *)(lVar1 + 0x20) = uVar4;
        uVar16 = 0;
        uVar14 = 0;
        *(undefined4 *)(lVar1 + 8) = 0x3f35;
        goto LAB_18005b484;
      case 0x18005af91:
        for (; uVar14 < 0x10; uVar14 = uVar14 + 8) {
          uVar15 = 0;
          if (uVar17 == 0) goto LAB_18005b615;
          uVar17 = uVar17 - 1;
          uVar16 = uVar16 + ((uint)(byte)*_Src << ((byte)uVar14 & 0x1f));
          _Src = (uint *)((longlong)_Src + 1);
        }
        *(uint *)(lVar1 + 0x18) = uVar16;
        if ((char)uVar16 == '\b') {
          if ((uVar16 & 0xe000) == 0) {
            uVar7 = uVar16;
            if (*(uint **)(lVar1 + 0x28) != (uint *)0x0) {
              **(uint **)(lVar1 + 0x28) = uVar16 >> 8 & 1;
              uVar7 = *(uint *)(lVar1 + 0x18);
            }
            if (((uVar7 >> 9 & 1) != 0) && ((*(byte *)(lVar1 + 0x10) & 4) != 0)) {
              local_54 = (undefined2)uVar16;
              uVar4 = FUN_18005cc20(*(uint *)(lVar1 + 0x20),(uint *)&local_54,2);
              *(undefined4 *)(lVar1 + 0x20) = uVar4;
            }
            *(undefined4 *)(lVar1 + 8) = 0x3f36;
            uVar16 = uVar20;
            uVar14 = uVar20;
            do {
              uVar15 = 0;
              uVar6 = local_50;
              if (uVar17 == 0) goto LAB_18005b615;
              uVar17 = uVar17 - 1;
              uVar16 = uVar16 + ((uint)(byte)*_Src << ((byte)uVar14 & 0x1f));
              _Src = (uint *)((longlong)_Src + 1);
              uVar14 = uVar14 + 8;
joined_r0x00018005b054:
            } while (uVar14 < 0x20);
            if (*(longlong *)(lVar1 + 0x28) != 0) {
              *(uint *)(*(longlong *)(lVar1 + 0x28) + 4) = uVar16;
            }
            if (((*(uint *)(lVar1 + 0x18) & 0x200) != 0) && ((*(byte *)(lVar1 + 0x10) & 4) != 0)) {
              local_54 = (undefined2)uVar16;
              local_52 = (undefined1)(uVar16 >> 0x10);
              local_51 = (undefined1)(uVar16 >> 0x18);
              uVar4 = FUN_18005cc20(*(uint *)(lVar1 + 0x20),(uint *)&local_54,4);
              *(undefined4 *)(lVar1 + 0x20) = uVar4;
            }
            *(undefined4 *)(lVar1 + 8) = 0x3f37;
            uVar16 = uVar20;
            uVar14 = uVar20;
            do {
              uVar15 = 0;
              uVar6 = local_50;
              if (uVar17 == 0) goto LAB_18005b615;
              uVar17 = uVar17 - 1;
              uVar16 = uVar16 + ((uint)(byte)*_Src << ((byte)uVar14 & 0x1f));
              _Src = (uint *)((longlong)_Src + 1);
              uVar14 = uVar14 + 8;
joined_r0x00018005b0db:
            } while (uVar14 < 0x10);
            if (*(longlong *)(lVar1 + 0x28) != 0) {
              *(uint *)(*(longlong *)(lVar1 + 0x28) + 8) = uVar16 & 0xff;
              *(uint *)(*(longlong *)(lVar1 + 0x28) + 0xc) = uVar16 >> 8;
            }
            if (((*(uint *)(lVar1 + 0x18) & 0x200) != 0) && ((*(byte *)(lVar1 + 0x10) & 4) != 0)) {
              local_54 = (undefined2)uVar16;
              uVar4 = FUN_18005cc20(*(uint *)(lVar1 + 0x20),(uint *)&local_54,2);
              *(undefined4 *)(lVar1 + 0x20) = uVar4;
            }
            *(undefined4 *)(lVar1 + 8) = 0x3f38;
            uVar16 = uVar20;
            uVar14 = uVar20;
            goto switchD_18005adf8_caseD_8005b15a;
          }
          param_1[4] = (longlong)"unknown header flags set";
          *(undefined4 *)(lVar1 + 8) = 0x3f51;
        }
        else {
          param_1[4] = (longlong)"unknown compression method";
          *(undefined4 *)(lVar1 + 8) = 0x3f51;
        }
        goto LAB_18005b48e;
      case 0x18005b051:
        goto switchD_18005adf8_caseD_8005b051;
      case 0x18005b0d8:
        goto joined_r0x00018005b0db;
      case 0x18005b15a:
switchD_18005adf8_caseD_8005b15a:
        if ((*(uint *)(lVar1 + 0x18) & 0x400) == 0) {
          uVar20 = uVar16;
          if (*(longlong *)(lVar1 + 0x28) != 0) {
            *(undefined8 *)(*(longlong *)(lVar1 + 0x28) + 0x10) = 0;
          }
        }
        else {
          for (; uVar14 < 0x10; uVar14 = uVar14 + 8) {
            uVar15 = 0;
            uVar6 = local_50;
            if (uVar17 == 0) goto LAB_18005b615;
            uVar17 = uVar17 - 1;
            uVar16 = uVar16 + ((uint)(byte)*_Src << ((byte)uVar14 & 0x1f));
            _Src = (uint *)((longlong)_Src + 1);
          }
          *(uint *)(lVar1 + 0x50) = uVar16;
          if (*(longlong *)(lVar1 + 0x28) != 0) {
            *(uint *)(*(longlong *)(lVar1 + 0x28) + 0x18) = uVar16;
          }
          uVar14 = uVar20;
          if (((*(uint *)(lVar1 + 0x18) & 0x200) != 0) && ((*(byte *)(lVar1 + 0x10) & 4) != 0)) {
            local_54 = (undefined2)uVar16;
            uVar4 = FUN_18005cc20(*(uint *)(lVar1 + 0x20),(uint *)&local_54,2);
            *(undefined4 *)(lVar1 + 0x20) = uVar4;
          }
        }
        uVar16 = uVar20;
        *(undefined4 *)(lVar1 + 8) = 0x3f39;
      case 0x18005b1f1:
        uVar7 = *(uint *)(lVar1 + 0x18);
        if ((uVar7 >> 10 & 1) == 0) {
LAB_18005b296:
          *(undefined4 *)(lVar1 + 0x50) = 0;
          *(undefined4 *)(lVar1 + 8) = 0x3f3a;
switchD_18005adf8_caseD_8005b2a2:
          if ((*(uint *)(lVar1 + 0x18) & 0x800) == 0) {
            if (*(longlong *)(lVar1 + 0x28) != 0) {
              *(undefined8 *)(*(longlong *)(lVar1 + 0x28) + 0x20) = 0;
            }
LAB_18005b340:
            *(undefined4 *)(lVar1 + 0x50) = 0;
            *(undefined4 *)(lVar1 + 8) = 0x3f3b;
switchD_18005adf8_caseD_8005b34c:
            uVar23 = 0;
            if ((*(uint *)(lVar1 + 0x18) & 0x1000) == 0) {
              if (*(longlong *)(lVar1 + 0x28) != 0) {
                *(undefined8 *)(*(longlong *)(lVar1 + 0x28) + 0x30) = 0;
              }
LAB_18005b3e1:
              uVar23 = (ulonglong)local_58;
              *(undefined4 *)(lVar1 + 8) = 0x3f3c;
switchD_18005adf8_caseD_8005b3ee:
              if ((*(uint *)(lVar1 + 0x18) >> 9 & 1) != 0) {
                for (; uVar14 < 0x10; uVar14 = uVar14 + 8) {
                  uVar15 = 0;
                  uVar6 = local_50;
                  if (uVar17 == 0) goto LAB_18005b615;
                  uVar17 = uVar17 - 1;
                  uVar16 = uVar16 + ((uint)(byte)*_Src << ((byte)uVar14 & 0x1f));
                  _Src = (uint *)((longlong)_Src + 1);
                }
                if (((*(byte *)(lVar1 + 0x10) & 4) != 0) && (uVar16 != *(ushort *)(lVar1 + 0x20))) {
                  param_1[4] = (longlong)"header crc mismatch";
                  *(undefined4 *)(lVar1 + 8) = 0x3f51;
                  puVar21 = local_48;
                  goto LAB_18005b48e;
                }
                uVar16 = 0;
                uVar14 = uVar16;
              }
              if (*(longlong *)(lVar1 + 0x28) != 0) {
                *(uint *)(*(longlong *)(lVar1 + 0x28) + 0x3c) =
                     (int)*(uint *)(lVar1 + 0x18) >> 9 & 1;
                *(undefined4 *)(*(longlong *)(lVar1 + 0x28) + 0x40) = 1;
              }
              uVar4 = FUN_18005cc20(0,(uint *)0x0,0);
              *(undefined4 *)(lVar1 + 0x20) = uVar4;
              *(undefined4 *)((longlong)param_1 + 0x4c) = uVar4;
LAB_18005b47c:
              *(undefined4 *)(lVar1 + 8) = 0x3f3f;
LAB_18005b484:
              uVar23 = (ulonglong)local_58;
              puVar21 = local_48;
              goto LAB_18005b48e;
            }
            uVar15 = uVar17;
            uVar6 = local_50;
            if (uVar17 != 0) {
              do {
                uVar7 = (int)uVar23 + 1;
                cVar3 = *(char *)(uVar23 + (longlong)_Src);
                lVar13 = *(longlong *)(lVar1 + 0x28);
                if (((lVar13 != 0) && (*(longlong *)(lVar13 + 0x30) != 0)) &&
                   (*(uint *)(lVar1 + 0x50) < *(uint *)(lVar13 + 0x38))) {
                  *(char *)((ulonglong)*(uint *)(lVar1 + 0x50) + *(longlong *)(lVar13 + 0x30)) =
                       cVar3;
                  *(int *)(lVar1 + 0x50) = *(int *)(lVar1 + 0x50) + 1;
                }
              } while ((cVar3 != '\0') && (uVar23 = (ulonglong)uVar7, uVar7 < uVar17));
              if (((*(uint *)(lVar1 + 0x18) & 0x200) != 0) && ((*(byte *)(lVar1 + 0x10) & 4) != 0))
              {
                uVar4 = FUN_18005cc20(*(uint *)(lVar1 + 0x20),_Src,uVar7);
                *(undefined4 *)(lVar1 + 0x20) = uVar4;
              }
              uVar17 = uVar17 - uVar7;
              _Src = (uint *)((longlong)_Src + (ulonglong)uVar7);
              uVar15 = uVar17;
              uVar6 = local_50;
              if (cVar3 == '\0') goto LAB_18005b3e1;
            }
          }
          else {
            uVar15 = uVar17;
            uVar6 = local_50;
            if (uVar17 != 0) {
              do {
                uVar7 = (int)uVar11 + 1;
                cVar3 = *(char *)(uVar11 + (longlong)_Src);
                lVar13 = *(longlong *)(lVar1 + 0x28);
                if (((lVar13 != 0) && (*(longlong *)(lVar13 + 0x20) != 0)) &&
                   (*(uint *)(lVar1 + 0x50) < *(uint *)(lVar13 + 0x28))) {
                  *(char *)((ulonglong)*(uint *)(lVar1 + 0x50) + *(longlong *)(lVar13 + 0x20)) =
                       cVar3;
                  *(int *)(lVar1 + 0x50) = *(int *)(lVar1 + 0x50) + 1;
                }
              } while ((cVar3 != '\0') && (uVar11 = (ulonglong)uVar7, uVar7 < uVar17));
              if (((*(uint *)(lVar1 + 0x18) & 0x200) != 0) && ((*(byte *)(lVar1 + 0x10) & 4) != 0))
              {
                uVar4 = FUN_18005cc20(*(uint *)(lVar1 + 0x20),_Src,uVar7);
                *(undefined4 *)(lVar1 + 0x20) = uVar4;
              }
              uVar15 = uVar17 - uVar7;
              _Src = (uint *)((longlong)_Src + (ulonglong)uVar7);
              uVar17 = uVar15;
              uVar6 = local_50;
              if (cVar3 == '\0') goto LAB_18005b340;
            }
          }
        }
        else {
          uVar20 = *(uint *)(lVar1 + 0x50);
          uVar6 = uVar17;
          if (uVar20 <= uVar17) {
            uVar6 = uVar20;
          }
          uVar15 = uVar17;
          if (uVar6 != 0) {
            lVar13 = *(longlong *)(lVar1 + 0x28);
            if ((lVar13 != 0) && (*(longlong *)(lVar13 + 0x10) != 0)) {
              uVar15 = *(uint *)(lVar13 + 0x1c);
              uVar20 = *(int *)(lVar13 + 0x18) - uVar20;
              if (uVar20 < uVar15) {
                uVar7 = uVar6;
                if (uVar15 < uVar6 + uVar20) {
                  uVar7 = uVar15 - uVar20;
                }
                memcpy((void *)((ulonglong)uVar20 + *(longlong *)(lVar13 + 0x10)),_Src,
                       (ulonglong)uVar7);
                uVar7 = *(uint *)(lVar1 + 0x18);
              }
            }
            if (((uVar7 >> 9 & 1) != 0) && ((*(byte *)(lVar1 + 0x10) & 4) != 0)) {
              uVar4 = FUN_18005cc20(*(uint *)(lVar1 + 0x20),_Src,uVar6);
              *(undefined4 *)(lVar1 + 0x20) = uVar4;
            }
            uVar15 = uVar17 - uVar6;
            _Src = (uint *)((longlong)_Src + (ulonglong)uVar6);
            *(int *)(lVar1 + 0x50) = *(int *)(lVar1 + 0x50) - uVar6;
            uVar20 = *(uint *)(lVar1 + 0x50);
          }
          uVar17 = uVar15;
          uVar6 = local_50;
          if (uVar20 == 0) goto LAB_18005b296;
        }
LAB_18005b615:
        local_50 = uVar6;
        uVar23 = (ulonglong)local_res20;
        break;
      case 0x18005b2a2:
        goto switchD_18005adf8_caseD_8005b2a2;
      case 0x18005b34c:
        goto switchD_18005adf8_caseD_8005b34c;
      case 0x18005b3ee:
        goto switchD_18005adf8_caseD_8005b3ee;
      case 0x18005b4b9:
        for (; uVar14 < 0x20; uVar14 = uVar14 + 8) {
          uVar15 = 0;
          if (uVar17 == 0) goto LAB_18005b615;
          uVar17 = uVar17 - 1;
          uVar16 = uVar16 + ((uint)(byte)*_Src << ((byte)uVar14 & 0x1f));
          _Src = (uint *)((longlong)_Src + 1);
        }
        iVar5 = (uVar16 >> 8 & 0xff00) + ((uVar16 & 0xff00) + uVar16 * 0x10000) * 0x100 +
                (uVar16 >> 0x18);
        *(int *)(lVar1 + 0x20) = iVar5;
        *(int *)((longlong)param_1 + 0x4c) = iVar5;
        *(undefined4 *)(lVar1 + 8) = 0x3f3e;
        uVar16 = uVar20;
        uVar14 = uVar20;
      case 0x18005b518:
        if (*(int *)(lVar1 + 0x14) == 0) {
          param_1[2] = (longlong)puVar21;
          *(uint *)(param_1 + 3) = uVar22;
          *param_1 = (longlong)_Src;
          *(uint *)(param_1 + 1) = uVar17;
          *(uint *)(lVar1 + 0x48) = uVar16;
          *(uint *)(lVar1 + 0x4c) = uVar14;
          return 2;
        }
        uVar7 = FUN_18005c930(0,(byte *)0x0,0);
        uVar23 = (ulonglong)local_58;
        *(uint *)(lVar1 + 0x20) = uVar7;
        *(uint *)((longlong)param_1 + 0x4c) = uVar7;
        *(undefined4 *)(lVar1 + 8) = 0x3f3f;
switchD_18005adf8_caseD_8005b545:
        uVar15 = uVar17;
        uVar6 = local_50;
        if (1 < param_2 - 5U) {
switchD_18005adf8_caseD_8005b552:
          puVar21 = local_48;
          if (*(int *)(lVar1 + 0xc) == 0) {
            for (; uVar14 < 3; uVar14 = uVar14 + 8) {
              uVar15 = 0;
              uVar6 = local_50;
              if (uVar17 == 0) goto LAB_18005b615;
              uVar17 = uVar17 - 1;
              uVar16 = uVar16 + ((uint)(byte)*_Src << ((byte)uVar14 & 0x1f));
              _Src = (uint *)((longlong)_Src + 1);
            }
            *(uint *)(lVar1 + 0xc) = uVar16 & 1;
            uVar7 = uVar16 >> 1 & 3;
            if (uVar7 == 0) {
              *(undefined4 *)(lVar1 + 8) = 0x3f41;
            }
            else {
              if (uVar7 != 1) {
                if (uVar7 == 2) {
                  uVar16 = uVar16 >> 3;
                  uVar14 = uVar14 - 3;
                  *(undefined4 *)(lVar1 + 8) = 0x3f44;
                }
                else {
                  if (uVar7 != 3) goto LAB_18005b6b0;
                  uVar16 = uVar16 >> 3;
                  param_1[4] = (longlong)"invalid block type";
                  uVar14 = uVar14 - 3;
                  *(undefined4 *)(lVar1 + 8) = 0x3f51;
                }
                goto LAB_18005b48e;
              }
              FUN_18005ad00(lVar1);
              *(undefined4 *)(lVar1 + 8) = 0x3f47;
              if (param_2 == 6) {
                uVar16 = uVar16 >> 3;
                uVar14 = uVar14 - 3;
                uVar15 = uVar17;
                uVar6 = local_50;
                goto LAB_18005b615;
              }
            }
LAB_18005b6b0:
            uVar16 = uVar16 >> 3;
            uVar14 = uVar14 - 3;
            puVar21 = local_48;
          }
          else {
            *(undefined4 *)(lVar1 + 8) = 0x3f4e;
            uVar16 = uVar16 >> (sbyte)(uVar14 & 7);
            uVar14 = uVar14 - (uVar14 & 7);
          }
          goto LAB_18005b48e;
        }
        goto LAB_18005b615;
      case 0x18005b545:
        goto switchD_18005adf8_caseD_8005b545;
      case 0x18005b552:
        goto switchD_18005adf8_caseD_8005b552;
      case 0x18005b69e:
        goto LAB_18005c47e;
      case 0x18005b6bb:
        uVar16 = uVar16 >> (sbyte)(uVar14 & 7);
        for (uVar14 = uVar14 - (uVar14 & 7); uVar14 < 0x20; uVar14 = uVar14 + 8) {
          uVar15 = 0;
          if (uVar17 == 0) goto LAB_18005b615;
          uVar17 = uVar17 - 1;
          uVar16 = uVar16 + ((uint)(byte)*_Src << ((byte)uVar14 & 0x1f));
          _Src = (uint *)((longlong)_Src + 1);
        }
        if ((uVar16 & 0xffff) == ~uVar16 >> 0x10) {
          *(uint *)(lVar1 + 0x50) = uVar16 & 0xffff;
          *(undefined4 *)(lVar1 + 8) = 0x3f42;
          uVar15 = uVar17;
          uVar16 = uVar20;
          uVar14 = uVar20;
          if (param_2 == 6) goto LAB_18005b615;
          goto switchD_18005adf8_caseD_8005b731;
        }
        param_1[4] = (longlong)"invalid stored block lengths";
        *(undefined4 *)(lVar1 + 8) = 0x3f51;
        goto LAB_18005b48e;
      case 0x18005b731:
switchD_18005adf8_caseD_8005b731:
        *(undefined4 *)(lVar1 + 8) = 0x3f43;
      case 0x18005b739:
        uVar7 = *(uint *)(lVar1 + 0x50);
        if (uVar7 == 0) {
          *(undefined4 *)(lVar1 + 8) = 0x3f3f;
          goto LAB_18005b48e;
        }
        uVar15 = uVar17;
        if (uVar7 <= uVar17) {
          uVar15 = uVar7;
        }
        if (uVar15 <= uVar22) {
          uVar22 = uVar15;
        }
        uVar15 = uVar17;
        if (uVar22 != 0) {
          memcpy(puVar21,_Src,(ulonglong)uVar22);
          uVar17 = uVar17 - uVar22;
          local_58 = local_58 - uVar22;
          uVar23 = (ulonglong)local_58;
          local_48 = local_48 + uVar22;
          _Src = (uint *)((longlong)_Src + (ulonglong)uVar22);
          *(int *)(lVar1 + 0x50) = *(int *)(lVar1 + 0x50) - uVar22;
          puVar21 = local_48;
          goto LAB_18005b48e;
        }
        goto LAB_18005b615;
      case 0x18005b7a2:
        for (; uVar14 < 0xe; uVar14 = uVar14 + 8) {
          uVar15 = 0;
          if (uVar17 == 0) goto LAB_18005b615;
          uVar17 = uVar17 - 1;
          uVar16 = uVar16 + ((uint)(byte)*_Src << ((byte)uVar14 & 0x1f));
          _Src = (uint *)((longlong)_Src + 1);
        }
        uVar14 = uVar14 - 0xe;
        uVar15 = uVar16 >> 5;
        uVar7 = (uVar16 & 0x1f) + 0x101;
        uVar20 = uVar16 >> 10;
        *(uint *)(lVar1 + 0x7c) = uVar7;
        uVar16 = uVar16 >> 0xe;
        uVar15 = (uVar15 & 0x1f) + 1;
        *(uint *)(lVar1 + 0x80) = uVar15;
        *(uint *)(lVar1 + 0x78) = (uVar20 & 0xf) + 4;
        if ((uVar7 < 0x11f) && (uVar15 < 0x1f)) {
          *(undefined4 *)(lVar1 + 0x84) = 0;
          *(undefined4 *)(lVar1 + 8) = 0x3f45;
          goto switchD_18005adf8_caseD_8005b81e;
        }
        param_1[4] = (longlong)"too many length or distance symbols";
        *(undefined4 *)(lVar1 + 8) = 0x3f51;
LAB_18005b48e:
        iVar5 = *(int *)(lVar1 + 8);
        uVar7 = iVar5 - 0x3f34;
        if (0x1f < uVar7) {
          return 0xfffffffe;
        }
        uVar11 = (ulonglong)local_res18;
        goto LAB_18005ade4;
      case 0x18005b81e:
switchD_18005adf8_caseD_8005b81e:
        uVar7 = *(uint *)(lVar1 + 0x84);
        if (uVar7 < *(uint *)(lVar1 + 0x78)) {
          do {
            for (; uVar14 < 3; uVar14 = uVar14 + 8) {
              uVar15 = 0;
              if (uVar17 == 0) goto LAB_18005b615;
              uVar17 = uVar17 - 1;
              uVar16 = uVar16 + ((uint)(byte)*_Src << ((byte)uVar14 & 0x1f));
              _Src = (uint *)((longlong)_Src + 1);
            }
            uVar9 = (ushort)uVar16;
            uVar16 = uVar16 >> 3;
            uVar14 = uVar14 - 3;
            *(ushort *)
             (lVar1 + 0x90 +
             (ulonglong)*(ushort *)(&DAT_180067500 + (ulonglong)*(uint *)(lVar1 + 0x84) * 2) * 2) =
                 uVar9 & 7;
            *(int *)(lVar1 + 0x84) = *(int *)(lVar1 + 0x84) + 1;
            uVar7 = *(uint *)(lVar1 + 0x84);
          } while (uVar7 < *(uint *)(lVar1 + 0x78));
        }
        while (uVar7 < 0x13) {
          *(undefined2 *)
           (lVar1 + 0x90 +
           (ulonglong)*(ushort *)(&DAT_180067500 + (ulonglong)*(uint *)(lVar1 + 0x84) * 2) * 2) = 0;
          *(int *)(lVar1 + 0x84) = *(int *)(lVar1 + 0x84) + 1;
          uVar7 = *(uint *)(lVar1 + 0x84);
        }
        *(uint *)(lVar1 + 0x70) = 7;
        *(longlong *)(lVar1 + 0x60) = lVar1 + 0x550;
        *(longlong *)(lVar1 + 0x88) = lVar1 + 0x550;
        uVar8 = FUN_18005d050(0,(ushort *)(lVar1 + 0x90),0x13,(longlong *)(lVar1 + 0x88),
                              (uint *)(lVar1 + 0x70),(undefined *)(lVar1 + 0x310));
        local_res20 = (uint)uVar8;
        if (local_res20 != 0) {
          param_1[4] = (longlong)"invalid code lengths set";
          *(undefined4 *)(lVar1 + 8) = 0x3f51;
          goto LAB_18005b484;
        }
        *(undefined4 *)(lVar1 + 0x84) = 0;
        iVar5 = 0x3f46;
        *(undefined4 *)(lVar1 + 8) = 0x3f46;
      case 0x18005b95d:
        uVar7 = *(uint *)(lVar1 + 0x7c);
        if (*(uint *)(lVar1 + 0x84) < *(int *)(lVar1 + 0x80) + uVar7) {
          do {
            uVar20 = (1 << ((byte)*(undefined4 *)(lVar1 + 0x70) & 0x1f)) - 1;
            uVar6 = *(uint *)(*(longlong *)(lVar1 + 0x60) + (ulonglong)(uVar20 & uVar16) * 4);
            uVar7 = uVar6 >> 8;
            uVar9 = (ushort)(uVar6 >> 0x10);
            local_50 = uVar6;
            if (uVar14 < (uVar7 & 0xff)) {
              do {
                uVar15 = 0;
                uVar6 = local_50;
                if (uVar17 == 0) goto LAB_18005b615;
                uVar17 = uVar17 - 1;
                uVar16 = uVar16 + ((uint)(byte)*_Src << ((byte)uVar14 & 0x1f));
                _Src = (uint *)((longlong)_Src + 1);
                uVar14 = uVar14 + 8;
                uVar6 = *(uint *)(*(longlong *)(lVar1 + 0x60) + (ulonglong)(uVar20 & uVar16) * 4);
                uVar7 = uVar6 >> 8;
                uVar9 = (ushort)(uVar6 >> 0x10);
                local_50 = uVar6;
              } while (uVar14 < (uVar7 & 0xff));
            }
            local_50 = uVar6;
            if (0xf < uVar9) {
              uVar7 = uVar7 & 0xff;
              local_50._1_1_ = (byte)(uVar6 >> 8);
              if (uVar9 == 0x10) {
                for (; uVar14 < uVar7 + 2; uVar14 = uVar14 + 8) {
                  uVar15 = 0;
                  if (uVar17 == 0) goto LAB_18005b615;
                  uVar17 = uVar17 - 1;
                  uVar16 = uVar16 + ((uint)(byte)*_Src << ((byte)uVar14 & 0x1f));
                  _Src = (uint *)((longlong)_Src + 1);
                }
                uVar14 = uVar14 - local_50._1_1_;
                uVar16 = uVar16 >> (local_50._1_1_ & 0x1f);
                if (*(int *)(lVar1 + 0x84) != 0) {
                  uVar14 = uVar14 - 2;
                  uVar7 = uVar16 & 3;
                  uVar16 = uVar16 >> 2;
                  iVar12 = uVar7 + 3;
                  uVar19 = *(undefined2 *)
                            (lVar1 + 0x90 + (ulonglong)(*(int *)(lVar1 + 0x84) - 1) * 2);
                  goto LAB_18005bb13;
                }
              }
              else {
                if (uVar9 == 0x11) {
                  for (; uVar14 < uVar7 + 3; uVar14 = uVar14 + 8) {
                    uVar15 = 0;
                    if (uVar17 == 0) goto LAB_18005b615;
                    uVar17 = uVar17 - 1;
                    uVar16 = uVar16 + ((uint)(byte)*_Src << ((byte)uVar14 & 0x1f));
                    _Src = (uint *)((longlong)_Src + 1);
                  }
                  iVar5 = -3;
                  uVar16 = uVar16 >> (local_50._1_1_ & 0x1f);
                  iVar12 = (uVar16 & 7) + 3;
                  uVar16 = uVar16 >> 3;
                }
                else {
                  for (; uVar14 < uVar7 + 7; uVar14 = uVar14 + 8) {
                    uVar15 = 0;
                    if (uVar17 == 0) goto LAB_18005b615;
                    uVar17 = uVar17 - 1;
                    uVar16 = uVar16 + ((uint)(byte)*_Src << ((byte)uVar14 & 0x1f));
                    _Src = (uint *)((longlong)_Src + 1);
                  }
                  iVar5 = -7;
                  uVar16 = uVar16 >> (local_50._1_1_ & 0x1f);
                  iVar12 = (uVar16 & 0x7f) + 0xb;
                  uVar16 = uVar16 >> 7;
                }
                uVar19 = 0;
                uVar14 = uVar14 + (iVar5 - (uint)local_50._1_1_);
LAB_18005bb13:
                if ((uint)(*(int *)(lVar1 + 0x84) + iVar12) <=
                    (uint)(*(int *)(lVar1 + 0x80) + *(int *)(lVar1 + 0x7c))) {
                  do {
                    *(undefined2 *)(lVar1 + 0x90 + (ulonglong)*(uint *)(lVar1 + 0x84) * 2) = uVar19;
                    uVar6 = *(int *)(lVar1 + 0x84) + 1;
                    *(uint *)(lVar1 + 0x84) = uVar6;
                    iVar12 = iVar12 + -1;
                  } while (iVar12 != 0);
                  goto LAB_18005bb57;
                }
              }
              param_1[4] = (longlong)"invalid bit length repeat";
              *(undefined4 *)(lVar1 + 8) = 0x3f51;
              goto LAB_18005b484;
            }
            uVar16 = uVar16 >> ((byte)uVar7 & 0x1f);
            uVar14 = uVar14 - (uVar7 & 0xff);
            *(short *)(lVar1 + 0x90 + (ulonglong)*(uint *)(lVar1 + 0x84) * 2) =
                 (short)(uVar6 >> 0x10);
            *(int *)(lVar1 + 0x84) = *(int *)(lVar1 + 0x84) + 1;
            uVar6 = *(uint *)(lVar1 + 0x84);
LAB_18005bb57:
            uVar7 = *(uint *)(lVar1 + 0x7c);
          } while (uVar6 < *(int *)(lVar1 + 0x80) + uVar7);
          iVar5 = *(int *)(lVar1 + 8);
        }
        if (iVar5 != 0x3f51) {
          if (*(short *)(lVar1 + 0x290) == 0) {
            param_1[4] = (longlong)"invalid code -- missing end-of-block";
            *(undefined4 *)(lVar1 + 8) = 0x3f51;
            goto LAB_18005b484;
          }
          *(undefined4 *)(lVar1 + 0x70) = 9;
          *(longlong *)(lVar1 + 0x88) = lVar1 + 0x550;
          *(longlong *)(lVar1 + 0x60) = lVar1 + 0x550;
          uVar8 = FUN_18005d050(1,(ushort *)(lVar1 + 0x90),uVar7,(longlong *)(lVar1 + 0x88),
                                (uint *)(lVar1 + 0x70),(undefined *)(lVar1 + 0x310));
          local_res20 = (uint)uVar8;
          if (local_res20 != 0) {
            param_1[4] = (longlong)"invalid literal/lengths set";
            *(undefined4 *)(lVar1 + 8) = 0x3f51;
            goto LAB_18005b484;
          }
          *(undefined8 *)(lVar1 + 0x68) = *(undefined8 *)(lVar1 + 0x88);
          *(uint *)(lVar1 + 0x74) = 6;
          uVar23 = FUN_18005d050(2,(ushort *)((ulonglong)*(uint *)(lVar1 + 0x7c) * 2 + 0x90 + lVar1)
                                 ,*(uint *)(lVar1 + 0x80),(longlong *)(lVar1 + 0x88),
                                 (uint *)(lVar1 + 0x74),(undefined *)(lVar1 + 0x310));
          local_res20 = (uint)uVar23;
          uVar23 = uVar23 & 0xffffffff;
          if (local_res20 != 0) {
            param_1[4] = (longlong)"invalid distances set";
            *(undefined4 *)(lVar1 + 8) = 0x3f51;
            goto LAB_18005b484;
          }
          *(undefined4 *)(lVar1 + 8) = 0x3f47;
          uVar15 = uVar17;
          uVar22 = local_58;
          uVar18 = local_res18;
          if (param_2 == 6) break;
switchD_18005adf8_caseD_8005bcbe:
          *(undefined4 *)(lVar1 + 8) = 0x3f48;
switchD_18005adf8_caseD_8005bcc6:
          if ((5 < uVar17) && (0x101 < uVar22)) {
            param_1[2] = (longlong)local_48;
            *(uint *)(param_1 + 3) = uVar22;
            *param_1 = (longlong)_Src;
            *(uint *)(param_1 + 1) = uVar17;
            *(uint *)(lVar1 + 0x48) = uVar16;
            *(uint *)(lVar1 + 0x4c) = uVar14;
            FUN_18005d600(param_1,uVar18);
            local_48 = (undefined1 *)param_1[2];
            local_58 = *(uint *)(param_1 + 3);
            uVar23 = (ulonglong)local_58;
            _Src = (uint *)*param_1;
            uVar17 = *(uint *)(param_1 + 1);
            puVar21 = local_48;
            uVar16 = *(uint *)(lVar1 + 0x48);
            uVar14 = *(uint *)(lVar1 + 0x4c);
            if (*(int *)(lVar1 + 8) == 0x3f3f) {
              *(undefined4 *)(lVar1 + 0x1be4) = 0xffffffff;
            }
            goto LAB_18005b48e;
          }
          lVar13 = *(longlong *)(lVar1 + 0x60);
          uVar7 = (1 << ((byte)*(undefined4 *)(lVar1 + 0x70) & 0x1f)) - 1;
          *(undefined4 *)(lVar1 + 0x1be4) = 0;
          uVar6 = *(uint *)(lVar13 + (ulonglong)(uVar7 & uVar16) * 4);
          if (uVar14 < (uVar6 >> 8 & 0xff)) {
            do {
              uVar15 = 0;
              uVar6 = local_50;
              if (uVar17 == 0) goto LAB_18005b615;
              uVar17 = uVar17 - 1;
              uVar16 = uVar16 + ((uint)(byte)*_Src << ((byte)uVar14 & 0x1f));
              _Src = (uint *)((longlong)_Src + 1);
              uVar14 = uVar14 + 8;
              uVar6 = *(uint *)(lVar13 + (ulonglong)(uVar7 & uVar16) * 4);
            } while (uVar14 < (uVar6 >> 8 & 0xff));
          }
          cVar3 = (char)uVar6;
          uVar7 = uVar6;
          if ((cVar3 != '\0') && ((uVar6 & 0xf0) == 0)) {
            local_50._1_1_ = (byte)(uVar6 >> 8);
            uVar20 = (uint)local_50._1_1_;
            uVar7 = *(uint *)(lVar13 + (ulonglong)
                                       ((((1 << (cVar3 + local_50._1_1_ & 0x1f)) - 1U & uVar16) >>
                                        (local_50._1_1_ & 0x1f)) + (uVar6 >> 0x10)) * 4);
            if (uVar14 < (uVar7 >> 8 & 0xff) + (uVar6 >> 8 & 0xff)) {
              do {
                uVar15 = 0;
                if (uVar17 == 0) goto LAB_18005b615;
                uVar16 = uVar16 + ((uint)(byte)*_Src << ((byte)uVar14 & 0x1f));
                uVar17 = uVar17 - 1;
                _Src = (uint *)((longlong)_Src + 1);
                uVar14 = uVar14 + 8;
                uVar7 = *(uint *)(lVar13 + (ulonglong)
                                           ((((1 << (cVar3 + local_50._1_1_ & 0x1f)) - 1U & uVar16)
                                            >> (local_50._1_1_ & 0x1f)) + (uVar6 >> 0x10)) * 4);
              } while (uVar14 < (uVar7 >> 8 & 0xff) + uVar20);
            }
            uVar16 = uVar16 >> (local_50._1_1_ & 0x1f);
            uVar14 = uVar14 - uVar20;
            *(uint *)(lVar1 + 0x1be4) = uVar20;
            local_50 = uVar6;
          }
          uVar6 = uVar7 >> 8 & 0xff;
          *(int *)(lVar1 + 0x1be4) = *(int *)(lVar1 + 0x1be4) + uVar6;
          uVar14 = uVar14 - uVar6;
          uVar16 = uVar16 >> ((byte)(uVar7 >> 8) & 0x1f);
          *(uint *)(lVar1 + 0x50) = uVar7 >> 0x10;
          if ((char)uVar7 == '\0') {
            *(undefined4 *)(lVar1 + 8) = 0x3f4d;
            goto LAB_18005b484;
          }
          if ((uVar7 & 0x20) != 0) {
            *(undefined4 *)(lVar1 + 0x1be4) = 0xffffffff;
            goto LAB_18005b47c;
          }
          if ((uVar7 & 0x40) != 0) {
            param_1[4] = (longlong)"invalid literal/length code";
            *(undefined4 *)(lVar1 + 8) = 0x3f51;
            goto LAB_18005b484;
          }
          *(undefined4 *)(lVar1 + 8) = 0x3f49;
          *(uint *)(lVar1 + 0x58) = uVar7 & 0xf;
switchD_18005adf8_caseD_8005becd:
          uVar7 = *(uint *)(lVar1 + 0x58);
          if (uVar7 != 0) {
            for (; uVar14 < uVar7; uVar14 = uVar14 + 8) {
              uVar15 = 0;
              uVar6 = local_50;
              if (uVar17 == 0) goto LAB_18005b615;
              uVar17 = uVar17 - 1;
              uVar16 = uVar16 + ((uint)(byte)*_Src << ((byte)uVar14 & 0x1f));
              _Src = (uint *)((longlong)_Src + 1);
            }
            uVar14 = uVar14 - uVar7;
            uVar6 = (1 << ((byte)uVar7 & 0x1f)) - 1U & uVar16;
            uVar16 = uVar16 >> ((byte)uVar7 & 0x1f);
            *(int *)(lVar1 + 0x50) = *(int *)(lVar1 + 0x50) + uVar6;
            *(int *)(lVar1 + 0x1be4) = *(int *)(lVar1 + 0x1be4) + uVar7;
          }
          *(undefined4 *)(lVar1 + 0x1be8) = *(undefined4 *)(lVar1 + 0x50);
          *(undefined4 *)(lVar1 + 8) = 0x3f4a;
switchD_18005adf8_caseD_8005bf2c:
          lVar13 = *(longlong *)(lVar1 + 0x68);
          uVar7 = (1 << ((byte)*(undefined4 *)(lVar1 + 0x74) & 0x1f)) - 1;
          uVar6 = *(uint *)(lVar13 + (ulonglong)(uVar7 & uVar16) * 4);
          if (uVar14 < (uVar6 >> 8 & 0xff)) {
            do {
              uVar15 = 0;
              uVar6 = local_50;
              if (uVar17 == 0) goto LAB_18005b615;
              uVar17 = uVar17 - 1;
              uVar16 = uVar16 + ((uint)(byte)*_Src << ((byte)uVar14 & 0x1f));
              _Src = (uint *)((longlong)_Src + 1);
              uVar14 = uVar14 + 8;
              uVar6 = *(uint *)(lVar13 + (ulonglong)(uVar7 & uVar16) * 4);
            } while (uVar14 < (uVar6 >> 8 & 0xff));
          }
          uVar7 = uVar6;
          if ((uVar6 & 0xf0) == 0) {
            local_50._1_1_ = (byte)(uVar6 >> 8);
            uVar20 = (uint)local_50._1_1_;
            uVar7 = *(uint *)(lVar13 + (ulonglong)
                                       ((((1 << ((char)uVar6 + local_50._1_1_ & 0x1f)) - 1U & uVar16
                                         ) >> (local_50._1_1_ & 0x1f)) + (uVar6 >> 0x10)) * 4);
            if (uVar14 < (uVar7 >> 8 & 0xff) + (uVar6 >> 8 & 0xff)) {
              do {
                uVar15 = 0;
                if (uVar17 == 0) goto LAB_18005b615;
                uVar16 = uVar16 + ((uint)(byte)*_Src << ((byte)uVar14 & 0x1f));
                uVar17 = uVar17 - 1;
                _Src = (uint *)((longlong)_Src + 1);
                uVar14 = uVar14 + 8;
                uVar7 = *(uint *)(lVar13 + (ulonglong)
                                           ((((1 << ((char)uVar6 + local_50._1_1_ & 0x1f)) - 1U &
                                             uVar16) >> (local_50._1_1_ & 0x1f)) + (uVar6 >> 0x10))
                                           * 4);
              } while (uVar14 < (uVar7 >> 8 & 0xff) + uVar20);
            }
            uVar14 = uVar14 - uVar20;
            uVar16 = uVar16 >> (local_50._1_1_ & 0x1f);
            *(int *)(lVar1 + 0x1be4) = *(int *)(lVar1 + 0x1be4) + uVar20;
            local_50 = uVar6;
          }
          uVar23 = (ulonglong)local_58;
          uVar6 = uVar7 >> 8 & 0xff;
          *(int *)(lVar1 + 0x1be4) = *(int *)(lVar1 + 0x1be4) + uVar6;
          uVar14 = uVar14 - uVar6;
          uVar16 = uVar16 >> ((byte)(uVar7 >> 8) & 0x1f);
          if ((uVar7 & 0x40) != 0) {
            param_1[4] = (longlong)"invalid distance code";
            *(undefined4 *)(lVar1 + 8) = 0x3f51;
            puVar21 = local_48;
            goto LAB_18005b48e;
          }
          *(uint *)(lVar1 + 0x54) = uVar7 >> 0x10;
          *(undefined4 *)(lVar1 + 8) = 0x3f4b;
          *(uint *)(lVar1 + 0x58) = uVar7 & 0xf;
          uVar18 = local_res18;
switchD_18005adf8_caseD_8005c093:
          uVar7 = *(uint *)(lVar1 + 0x58);
          if (uVar7 != 0) {
            for (; uVar14 < uVar7; uVar14 = uVar14 + 8) {
              uVar15 = 0;
              uVar6 = local_50;
              if (uVar17 == 0) goto LAB_18005b615;
              uVar17 = uVar17 - 1;
              uVar16 = uVar16 + ((uint)(byte)*_Src << ((byte)uVar14 & 0x1f));
              _Src = (uint *)((longlong)_Src + 1);
            }
            uVar14 = uVar14 - uVar7;
            uVar6 = (1 << ((byte)uVar7 & 0x1f)) - 1U & uVar16;
            uVar16 = uVar16 >> ((byte)uVar7 & 0x1f);
            *(int *)(lVar1 + 0x54) = *(int *)(lVar1 + 0x54) + uVar6;
            *(int *)(lVar1 + 0x1be4) = *(int *)(lVar1 + 0x1be4) + uVar7;
          }
          *(undefined4 *)(lVar1 + 8) = 0x3f4c;
switchD_18005adf8_caseD_8005c0e1:
          uVar7 = (uint)uVar23;
          uVar15 = uVar17;
          uVar6 = local_50;
          if (uVar7 != 0) {
            uVar6 = *(uint *)(lVar1 + 0x54);
            if (uVar18 - uVar7 < uVar6) {
              uVar6 = uVar6 - (uVar18 - uVar7);
              if ((*(uint *)(lVar1 + 0x38) < uVar6) && (*(int *)(lVar1 + 0x1be0) != 0)) {
                param_1[4] = (longlong)"invalid distance too far back";
                *(undefined4 *)(lVar1 + 8) = 0x3f51;
                puVar21 = local_48;
                goto LAB_18005b48e;
              }
              uVar20 = *(uint *)(lVar1 + 0x3c);
              if (uVar20 < uVar6) {
                uVar6 = uVar6 - uVar20;
                uVar20 = *(uint *)(lVar1 + 0x34);
              }
              uVar15 = *(uint *)(lVar1 + 0x50);
              lVar13 = (ulonglong)(uVar20 - uVar6) + *(longlong *)(lVar1 + 0x40);
              uVar20 = uVar15;
              if (uVar6 <= uVar15) {
                uVar20 = uVar6;
              }
            }
            else {
              uVar15 = *(uint *)(lVar1 + 0x50);
              lVar13 = (longlong)local_48 - (ulonglong)uVar6;
              uVar20 = uVar15;
            }
            uVar11 = uVar23 & 0xffffffff;
            if (uVar20 <= uVar7) {
              uVar11 = (ulonglong)uVar20;
            }
            local_58 = uVar7 - (int)uVar11;
            uVar23 = (ulonglong)local_58;
            lVar13 = lVar13 - (longlong)local_48;
            *(uint *)(lVar1 + 0x50) = uVar15 - (int)uVar11;
            do {
              *local_48 = local_48[lVar13];
              local_48 = local_48 + 1;
              uVar7 = (int)uVar11 - 1;
              uVar11 = (ulonglong)uVar7;
            } while (uVar7 != 0);
            puVar21 = local_48;
            if (*(int *)(lVar1 + 0x50) == 0) {
              *(undefined4 *)(lVar1 + 8) = 0x3f48;
            }
            goto LAB_18005b48e;
          }
          goto LAB_18005b615;
        }
        goto LAB_18005b484;
      case 0x18005bcbe:
        goto switchD_18005adf8_caseD_8005bcbe;
      case 0x18005bcc6:
        goto switchD_18005adf8_caseD_8005bcc6;
      case 0x18005becd:
        goto switchD_18005adf8_caseD_8005becd;
      case 0x18005bf2c:
        goto switchD_18005adf8_caseD_8005bf2c;
      case 0x18005c093:
        goto switchD_18005adf8_caseD_8005c093;
      case 0x18005c0e1:
        goto switchD_18005adf8_caseD_8005c0e1;
      case 0x18005c1ac:
        if (uVar22 != 0) {
          *puVar21 = *(undefined1 *)(lVar1 + 0x50);
          local_48 = puVar21 + 1;
          local_58 = uVar22 - 1;
          uVar23 = (ulonglong)local_58;
          *(undefined4 *)(lVar1 + 8) = 0x3f48;
          puVar21 = local_48;
          goto LAB_18005b48e;
        }
        goto LAB_18005b615;
      case 0x18005c1da:
        if (*(int *)(lVar1 + 0x10) == 0) {
          *(undefined4 *)(lVar1 + 8) = 0x3f4f;
        }
        else {
          for (; uVar14 < 0x20; uVar14 = uVar14 + 8) {
            uVar15 = 0;
            if (uVar17 == 0) goto LAB_18005b615;
            uVar17 = uVar17 - 1;
            uVar16 = uVar16 + ((uint)(byte)*_Src << ((byte)uVar14 & 0x1f));
            _Src = (uint *)((longlong)_Src + 1);
          }
          uVar18 = uVar18 - uVar22;
          *(int *)((longlong)param_1 + 0x1c) = *(int *)((longlong)param_1 + 0x1c) + uVar18;
          *(int *)(lVar1 + 0x24) = *(int *)(lVar1 + 0x24) + uVar18;
          uVar7 = *(uint *)(lVar1 + 0x10);
          if (((uVar7 & 4) != 0) && (uVar18 != 0)) {
            if (*(int *)(lVar1 + 0x18) == 0) {
              uVar7 = FUN_18005c930(*(uint *)(lVar1 + 0x20),puVar21 + -(ulonglong)uVar18,uVar18);
            }
            else {
              uVar7 = FUN_18005cc20(*(uint *)(lVar1 + 0x20),(uint *)(puVar21 + -(ulonglong)uVar18),
                                    uVar18);
            }
            uVar23 = (ulonglong)local_58;
            *(uint *)(lVar1 + 0x20) = uVar7;
            *(uint *)((longlong)param_1 + 0x4c) = uVar7;
            uVar7 = *(uint *)(lVar1 + 0x10);
          }
          local_res18 = (uint)uVar23;
          if ((uVar7 & 4) != 0) {
            uVar7 = uVar16;
            if (*(int *)(lVar1 + 0x18) == 0) {
              uVar7 = ((uVar16 & 0xff00) + uVar16 * 0x10000) * 0x100 + (uVar16 >> 8 & 0xff00) +
                      (uVar16 >> 0x18);
            }
            if (uVar7 != *(uint *)(lVar1 + 0x20)) {
              param_1[4] = (longlong)"incorrect data check";
              *(undefined4 *)(lVar1 + 8) = 0x3f51;
              puVar21 = local_48;
              goto LAB_18005b48e;
            }
          }
          *(undefined4 *)(lVar1 + 8) = 0x3f4f;
          uVar16 = uVar20;
          uVar14 = uVar20;
        }
        goto LAB_18005c2dd;
      case 0x18005c2d5:
LAB_18005c2dd:
        if ((*(uint *)(lVar1 + 0x10) != 0) &&
           (uVar7 = uVar16, uVar22 = uVar14, *(int *)(lVar1 + 0x18) != 0)) {
          for (; uVar22 < 0x20; uVar22 = uVar22 + 8) {
            uVar15 = 0;
            uVar16 = uVar7;
            uVar14 = uVar22;
            uVar6 = local_50;
            if (uVar17 == 0) goto LAB_18005b615;
            uVar16 = *_Src;
            uVar17 = uVar17 - 1;
            _Src = (uint *)((longlong)_Src + 1);
            uVar7 = uVar7 + ((uint)(byte)uVar16 << ((byte)uVar22 & 0x1f));
          }
          uVar16 = uVar20;
          uVar14 = uVar20;
          if (((*(uint *)(lVar1 + 0x10) & 4) != 0) && (uVar7 != *(uint *)(lVar1 + 0x24))) {
            param_1[4] = (longlong)"incorrect length check";
            *(undefined4 *)(lVar1 + 8) = 0x3f51;
            puVar21 = local_48;
            uVar16 = uVar7;
            uVar14 = uVar22;
            goto LAB_18005b48e;
          }
        }
        *(undefined4 *)(lVar1 + 8) = 0x3f50;
        uVar23 = 1;
        uVar15 = uVar17;
        break;
      case 0x18005c371:
        uVar23 = 1;
        break;
      case 0x18005c384:
        uVar23 = 0xfffffffd;
        break;
      case 0x18005c479:
        goto LAB_18005c47e;
      }
      param_1[2] = (longlong)local_48;
      *(uint *)(param_1 + 3) = local_58;
      *param_1 = (longlong)_Src;
      *(uint *)(param_1 + 1) = uVar15;
      *(uint *)(lVar1 + 0x48) = uVar16;
      *(uint *)(lVar1 + 0x4c) = uVar14;
      if (((*(int *)(lVar1 + 0x34) == 0) &&
          (((local_res18 == *(uint *)(param_1 + 3) || (0x3f50 < *(int *)(lVar1 + 8))) ||
           ((0x3f4d < *(int *)(lVar1 + 8) && (param_2 == 4)))))) ||
         (iVar5 = updatewindow((longlong)param_1,param_1[2],local_res18 - (int)param_1[3]),
         iVar5 == 0)) {
        local_res18 = local_res18 - (int)param_1[3];
        local_4c = local_4c - (int)param_1[1];
        *(int *)((longlong)param_1 + 0xc) = *(int *)((longlong)param_1 + 0xc) + local_4c;
        *(int *)((longlong)param_1 + 0x1c) = *(int *)((longlong)param_1 + 0x1c) + local_res18;
        *(int *)(lVar1 + 0x24) = *(int *)(lVar1 + 0x24) + local_res18;
        if (((*(byte *)(lVar1 + 0x10) & 4) != 0) && (local_res18 != 0)) {
          if (*(int *)(lVar1 + 0x18) == 0) {
            uVar7 = FUN_18005c930(*(uint *)(lVar1 + 0x20),
                                  (byte *)(param_1[2] - (ulonglong)local_res18),local_res18);
          }
          else {
            uVar7 = FUN_18005cc20(*(uint *)(lVar1 + 0x20),
                                  (uint *)(param_1[2] - (ulonglong)local_res18),local_res18);
          }
          *(uint *)(lVar1 + 0x20) = uVar7;
          *(uint *)((longlong)param_1 + 0x4c) = uVar7;
        }
        iVar5 = *(int *)(lVar1 + 8);
        if ((iVar5 == 0x3f47) || (iVar5 == 0x3f42)) {
          iVar12 = 0x100;
        }
        else {
          iVar12 = 0;
        }
        iVar2 = 0;
        if (iVar5 == 0x3f3f) {
          iVar2 = 0x80;
        }
        *(uint *)(param_1 + 9) =
             iVar2 + iVar12 + (-(uint)(*(int *)(lVar1 + 0xc) != 0) & 0x40) + *(int *)(lVar1 + 0x4c);
        if (((local_4c != 0) || (local_res18 != 0)) && (param_2 != 4)) {
          return uVar23;
        }
        if ((int)uVar23 == 0) {
          return 0xfffffffb;
        }
        return uVar23;
      }
      *(undefined4 *)(lVar1 + 8) = 0x3f52;
LAB_18005c47e:
      return 0xfffffffc;
    }
  }
LAB_18005c47e:
  return 0xfffffffe;
switchD_18005adf8_caseD_8005b051:
  goto joined_r0x00018005b054;
}


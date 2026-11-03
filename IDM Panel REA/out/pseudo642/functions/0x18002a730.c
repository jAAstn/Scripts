// rea decompile_all
// name: FUN_18002a730
// address: 0x18002a730
// body: available
// range: 0x18002a730-0x18002b1bb inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined1 FUN_18002a730(longlong *param_1,LPCWSTR param_2,uint param_3)

{
  int *piVar1;
  uint *puVar2;
  void *pvVar3;
  void *_Dst;
  undefined2 *puVar4;
  char cVar5;
  undefined1 uVar6;
  int iVar7;
  uint uVar8;
  uint uVar9;
  undefined8 uVar10;
  ulonglong uVar11;
  longlong lVar12;
  char cVar13;
  longlong lVar14;
  longlong *plVar15;
  undefined8 *puVar16;
  longlong lVar17;
  undefined8 *puVar18;
  uint local_res8 [2];
  undefined8 in_stack_fffffffffffffdc8;
  undefined2 *local_228;
  ulonglong local_220;
  undefined2 local_218;
  undefined2 *local_210;
  ulonglong local_208;
  undefined2 local_200;
  char *local_1f8;
  undefined8 local_1f0;
  undefined2 local_1e8;
  undefined2 *local_1e0;
  undefined8 local_1d8;
  undefined2 local_1d0;
  void *local_1c8;
  ulonglong local_1c0;
  undefined8 local_1b8;
  undefined2 local_1a8 [4];
  longlong local_1a0;
  undefined2 local_198;
  undefined2 **local_190;
  undefined2 local_188;
  longlong *local_180;
  undefined2 local_178;
  longlong *local_170;
  undefined2 local_168;
  longlong local_160;
  undefined2 local_158;
  longlong local_150;
  undefined2 local_148;
  longlong *local_140;
  undefined2 local_138;
  longlong *local_130;
  undefined2 local_128;
  longlong *local_120;
  undefined2 local_118;
  longlong local_110;
  undefined2 local_108;
  longlong *local_100;
  undefined2 local_f8;
  uint *local_f0;
  undefined2 local_e8;
  longlong local_e0;
  undefined2 local_d8;
  longlong local_d0;
  undefined2 local_c8;
  longlong local_c0;
  undefined2 local_b8;
  longlong local_b0;
  undefined2 local_a8;
  longlong *local_a0;
  undefined2 local_98;
  longlong local_90;
  undefined2 local_88;
  char **local_80;
  undefined2 local_78;
  undefined2 **local_70;
  undefined2 local_68;
  undefined2 **local_60;
  undefined2 local_58;
  void **local_50;
  undefined2 *local_48;
  undefined4 local_40;
  
  lVar14 = param_1[1];
  plVar15 = param_1 + 1;
  lVar17 = 0;
  local_1d8 = 0;
  local_1e0 = &DAT_1800847c4;
  local_1d0 = 0;
  local_1f8 = (char *)&DAT_1800847c4;
  local_1f0 = 0;
  local_1e8 = 0;
  local_210 = &DAT_1800847c4;
  local_208 = 0;
  local_200 = 0;
  local_228 = &DAT_1800847c4;
  local_220 = 0;
  local_218 = 0;
  local_1c8 = (void *)0x0;
  local_1b8 = 0;
  local_1c0 = 0;
  local_res8[0] = 0;
  local_1a8[0] = 0x506;
  local_1a0 = (longlong)param_1 + (longlong)*(int *)(lVar14 + 8) + 0x70;
  local_198 = 0x507;
  local_190 = &local_1e0;
  local_188 = 0x502;
  local_180 = param_1 + 0x1a;
  local_170 = param_1 + 0x20;
  local_178 = 0x503;
  local_168 = 0x57a;
  local_160 = (longlong)param_1 + (longlong)*(int *)(lVar14 + 8) + 0x88;
  local_158 = 0x579;
  local_150 = (longlong)param_1 + (longlong)*(int *)(lVar14 + 8) + 0x88;
  local_148 = 0x481;
  local_140 = param_1 + 0x10;
  local_138 = 0x504;
  local_130 = param_1 + 5;
  local_120 = param_1 + 2;
  local_128 = 0x564;
  local_118 = 0x57f;
  local_110 = (longlong)param_1 + (longlong)*(int *)(lVar14 + 0xc) + 0xd8;
  local_108 = 0x467;
  local_100 = param_1 + 0xe;
  local_f0 = local_res8;
  local_f8 = 0x408;
  local_e8 = 0x532;
  local_e0 = (longlong)param_1 + (longlong)*(int *)(lVar14 + 0xc) + 0x18;
  local_d8 = 0x533;
  local_d0 = (longlong)param_1 + (longlong)*(int *)(lVar14 + 0xc) + 0x48;
  local_c8 = 0x536;
  local_c0 = (longlong)param_1 + (longlong)*(int *)(lVar14 + 0xc) + 0x90;
  local_b8 = 0x50b;
  local_b0 = (longlong)param_1 + (longlong)*(int *)(lVar14 + 0xc) + 0x138;
  local_a8 = 0x50d;
  local_a0 = param_1 + 0x2e;
  local_98 = 0x70e;
  local_90 = (longlong)param_1 + (longlong)*(int *)(lVar14 + 0xc) + 0x150;
  local_88 = 0x511;
  local_80 = &local_1f8;
  local_70 = &local_210;
  local_78 = 0x512;
  local_60 = &local_228;
  local_50 = &local_1c8;
  local_48 = local_1a8;
  local_68 = 0x537;
  local_58 = 0x713;
  local_40 = 0x16;
  cVar5 = FUN_18003a200(&local_48,param_2,param_3,(undefined8 *)0x0);
  if (cVar5 != '\0') {
    if (((*(uint *)((longlong)*(int *)(*plVar15 + 8) + 0x78 + (longlong)param_1) < 7) ||
        (iVar7 = strncmp(*(char **)((longlong)*(int *)(*plVar15 + 8) + 0x70 + (longlong)param_1),
                         "idmdwnl",7), iVar7 != 0)) ||
       (iVar7 = FUN_180006bd0((longlong *)
                              ((longlong)*(int *)(*plVar15 + 8) + 0x70 + (longlong)param_1),
                              &DAT_1800740c8,0,0xffffffff,in_stack_fffffffffffffdc8,'\0'), iVar7 < 0
       )) {
      if (((4 < *(uint *)((longlong)*(int *)(*plVar15 + 8) + 0x78 + (longlong)param_1)) &&
          (iVar7 = strncmp(*(char **)((longlong)*(int *)(*plVar15 + 8) + 0x70 + (longlong)param_1),
                           "idm0x",5), iVar7 == 0)) ||
         ((lVar14 = (longlong)*(int *)(param_1[1] + 8),
          4 < *(uint *)(lVar14 + 0x78 + (longlong)param_1) &&
          (iVar7 = strncmp(*(char **)(lVar14 + 0x70 + (longlong)param_1),"idmfc",5), iVar7 == 0))))
      {
        *(undefined1 *)((longlong)param_1 + 0xc4) = 3;
        plVar15 = (longlong *)((longlong)*(int *)(param_1[1] + 8) + 0x70 + (longlong)param_1);
        uVar9 = 5;
        if (*(char *)(*plVar15 + 3) == '0') {
          uVar9 = 0xd;
        }
        FUN_180006ed0(plVar15,0,uVar9);
      }
    }
    else {
      cVar5 = *(char *)((ulonglong)(iVar7 - 1) +
                       *(longlong *)((longlong)*(int *)(*plVar15 + 8) + 0x70 + (longlong)param_1));
      cVar13 = '0';
      if ('`' < cVar5) {
        cVar13 = 'W';
      }
      *(char *)((longlong)param_1 + 0xc4) = cVar5 - cVar13;
      FUN_180006ed0((longlong *)((longlong)*(int *)(*plVar15 + 8) + 0x70 + (longlong)param_1),0,
                    iVar7 + 3);
    }
    plVar15 = param_1 + 1;
    puVar2 = (uint *)((longlong)*(int *)(*plVar15 + 8) + 0xd4 + (longlong)param_1);
    *puVar2 = *puVar2 | local_res8[0];
    if (((int)param_1[0x21] != 0) ||
       (uVar10 = FUN_18002f690(param_1 + 0x20,
                               (longlong *)
                               ((longlong)*(int *)(*plVar15 + 8) + 0x70 + (longlong)param_1)),
       (char)uVar10 != '\0')) {
      lVar14 = (longlong)*(int *)(*plVar15 + 0xc);
      if (*(char *)(lVar14 + 0x10 + (longlong)param_1) == '\0') {
        if (((*(uint *)((longlong)*(int *)(*plVar15 + 8) + 0xd4 + (longlong)param_1) & 0x200) != 0)
           || (uVar6 = 3, *(longlong *)(lVar14 + 0x158 + (longlong)param_1) != 0)) {
          uVar6 = 6;
        }
        *(undefined1 *)(lVar14 + 0x10 + (longlong)param_1) = uVar6;
      }
      plVar15 = param_1 + 1;
      FUN_18002dd20((longlong)param_1,
                    (longlong *)((longlong)*(int *)(*plVar15 + 0xc) + 0x138 + (longlong)param_1),
                    '\0');
      FUN_18002dd20((longlong)param_1,param_1 + 0x2e,'\x01');
      if (((*(char *)((longlong)*(int *)(*plVar15 + 0xc) + 0x11 + (longlong)param_1) != '\0') &&
          (*(byte *)(param_1 + 0x16) < 4)) &&
         ((*(uint *)((longlong)*(int *)(*plVar15 + 8) + 0xd4 + (longlong)param_1) & 0x1001800) == 0)
         ) {
        uVar6 = 1;
        goto LAB_18002b140;
      }
      if ((int)local_1d8 != 0) {
        FUN_180025cb0((longlong)param_1,&local_1e0,0);
      }
      lVar14 = *(longlong *)((longlong)*(int *)(*plVar15 + 8) + 0x58 + (longlong)param_1);
      if ((lVar14 != 0) && (*(char *)(lVar14 + 0x3f1) == '\x02')) {
        if (((*(short *)(lVar14 + 0x22) == 0x36) &&
            ((*(uint *)((longlong)param_1 + 0xb4) & 0x11) != 0)) &&
           ((((char)param_1[0x16] == '\x05' || ((*(uint *)((longlong)param_1 + 0xb4) & 0x20) != 0))
            && (iVar7 = FUN_180006bd0((longlong *)
                                      ((longlong)*(int *)(*plVar15 + 0xc) + 0x138 +
                                      (longlong)param_1),(byte *)"X-IDM-Host:",0,0xffffffff,
                                      in_stack_fffffffffffffdc8,'\0'), -1 < iVar7))))
        goto LAB_18002b13e;
        lVar14 = (longlong)*(int *)(param_1[1] + 0xc);
        if ((*(int *)(lVar14 + 200 + (longlong)param_1) != 0) &&
           (*(char *)(lVar14 + 0xd0 + (longlong)param_1) == '\x02')) {
          plVar15 = FUN_180007230((longlong *)(lVar14 + 0xc0 + (longlong)param_1),1);
          *(undefined1 *)(plVar15 + 2) = 2;
        }
        if (((int)param_1[0x29] != 0) && ((char)param_1[0x2a] == '\x02')) {
          plVar15 = FUN_180007230(param_1 + 0x28,1);
          *(undefined1 *)(plVar15 + 2) = 2;
        }
      }
      lVar14 = (longlong)*(int *)(param_1[1] + 8);
      uVar9 = *(uint *)(lVar14 + 0xd4 + (longlong)param_1);
      if ((uVar9 >> 0x18 & 1) == 0) {
        if ((uVar9 & 0x900) != 0) {
          *(uint *)(lVar14 + 0xd4 + (longlong)param_1) = uVar9 | 4;
        }
      }
      else {
        *(uint *)(lVar14 + 0xd4 + (longlong)param_1) = uVar9 & 0xfffff7ff;
      }
      if (((((*(uint *)((longlong)*(int *)(param_1[1] + 8) + 0xd4 + (longlong)param_1) & 0x400000)
             != 0) &&
           (lVar14 = *(longlong *)((longlong)*(int *)(param_1[1] + 8) + 0x58 + (longlong)param_1),
           lVar14 != 0)) && (4 < *(uint *)(lVar14 + 0x430))) &&
         ((iVar7 = strncmp(*(char **)(lVar14 + 0x428),"Edge/",5), iVar7 == 0 &&
          (*(ushort *)
            (*(longlong *)((longlong)*(int *)(param_1[1] + 8) + 0x58 + (longlong)param_1) + 0x22) <
           0x1b)))) {
        puVar2 = (uint *)((longlong)*(int *)(param_1[1] + 8) + 0xd4 + (longlong)param_1);
        *puVar2 = *puVar2 & 0xffbfffff;
      }
      lVar14 = (longlong)*(int *)(param_1[1] + 8);
      if ((((*(uint *)(lVar14 + 0xd4 + (longlong)param_1) & 0x800000) != 0) &&
          (lVar14 = *(longlong *)(lVar14 + 0x58 + (longlong)param_1), lVar14 != 0)) &&
         ((*(ushort *)(lVar14 + 0x22) < 0x24 &&
          ((lVar14 = (longlong)*(int *)(param_1[1] + 0xc),
           *(int *)(lVar14 + 0xe0 + (longlong)param_1) != 0 &&
           (uVar11 = FUN_18000f0d0((ulonglong *)((longlong)param_1 + lVar14 + 0xd8),
                                   (longlong *)(DAT_180084840 + 0x1218)), (char)uVar11 == '\0'))))))
      {
        puVar2 = (uint *)((longlong)*(int *)(param_1[1] + 8) + 0xd4 + (longlong)param_1);
        *puVar2 = *puVar2 & 0xff7fffff;
      }
      if (((*(byte *)(DAT_180084840 + 0x119c) & 1) != 0) ||
         (50000 < *(uint *)((longlong)*(int *)(param_1[1] + 8) + 0x90 + (longlong)param_1))) {
        FUN_180006f50((undefined8 *)((longlong)*(int *)(param_1[1] + 8) + 0x88 + (longlong)param_1))
        ;
      }
      if (((*(byte *)(DAT_180084840 + 0x119c) & 1) != 0) || (50000 < (uint)local_220)) {
        FUN_180006f50(&local_228);
      }
      lVar14 = (longlong)*(int *)(param_1[1] + 8);
      lVar12 = FUN_180049780(DAT_180084840 + 0x1138,*(int *)(lVar14 + 0x34 + (longlong)param_1),
                             (undefined8 *)((longlong)param_1 + lVar14 + 0x70),
                             *(int *)(lVar14 + 0x60 + (longlong)param_1));
      iVar7 = *(int *)(param_1[1] + 0xc);
      lVar14 = *(longlong *)((longlong)iVar7 + 0x168 + (longlong)param_1);
      if (lVar12 != lVar14) {
        if (lVar14 != 0) {
          piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar14 + 0x18) + 4) + 0x18 + lVar14);
          *piVar1 = *piVar1 + -1;
          if (*piVar1 == 0) {
            puVar16 = (undefined8 *)
                      ((longlong)*(int *)(*(longlong *)(lVar14 + 0x18) + 8) + 0x18 + lVar14);
            (**(code **)*puVar16)(puVar16,1);
          }
        }
        *(longlong *)((longlong)iVar7 + 0x168 + (longlong)param_1) = lVar12;
        if (lVar12 != 0) {
          piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar12 + 0x18) + 4) + 0x18 + lVar12);
          *piVar1 = *piVar1 + 1;
        }
      }
      if ((uint)local_1f0 != 0) {
        lVar14 = *(longlong *)((longlong)*(int *)(param_1[1] + 0xc) + 0x168 + (longlong)param_1);
        if (lVar14 != 0) {
          lVar14 = *(int *)(*(longlong *)(lVar14 + 0x18) + 8) + lVar14;
          uVar9 = *(uint *)(lVar14 + 0x88);
          if ((uVar9 == (uint)local_1f0) &&
             (iVar7 = strncmp(*(char **)(lVar14 + 0x80),local_1f8,(ulonglong)uVar9), iVar7 == 0))
          goto LAB_18002b131;
        }
        puVar16 = malloc(0x2c8);
        if ((puVar16 != (undefined8 *)0x0) &&
           (puVar16 = FUN_180023a60(puVar16,&local_1f8,(longlong)param_1,
                                    *(undefined1 *)
                                     ((longlong)*(int *)(param_1[1] + 0xc) + 0x10 +
                                     (longlong)param_1)), puVar16 != (undefined8 *)0x0)) {
          *(undefined1 *)((longlong)puVar16 + 0x2f) = 1;
          lVar14 = (longlong)*(int *)(param_1[1] + 8);
          uVar9 = *(uint *)(lVar14 + 0x78 + (longlong)param_1);
          iVar7 = *(int *)(puVar16[3] + 0xc);
          pvVar3 = *(void **)(lVar14 + 0x70 + (longlong)param_1);
          *(undefined1 *)((longlong)puVar16 + (longlong)iVar7 + 0x50) =
               *(undefined1 *)(lVar14 + 0x80 + (longlong)param_1);
          if (((int)uVar9 < 1) ||
             ((*(uint *)((longlong)puVar16 + (longlong)iVar7 + 0x4c) < uVar9 + 1 &&
              (uVar8 = FUN_180005e30((undefined8 *)((longlong)puVar16 + (longlong)iVar7 + 0x40),
                                     uVar9 + 1), uVar8 == 0)))) {
            *(undefined4 *)((longlong)puVar16 + (longlong)iVar7 + 0x48) = 0;
            **(undefined1 **)((longlong)puVar16 + (longlong)iVar7 + 0x40) = 0;
          }
          else {
            _Dst = *(void **)((longlong)puVar16 + (longlong)iVar7 + 0x40);
            *(uint *)((longlong)puVar16 + (longlong)iVar7 + 0x48) = uVar9;
            *(undefined1 *)((ulonglong)uVar9 + (longlong)_Dst) = 0;
            memcpy(_Dst,pvVar3,(ulonglong)uVar9);
          }
          puVar4 = local_210;
          iVar7 = (int)local_208;
          uVar11 = local_208 & 0xffffffff;
          puVar18 = (undefined8 *)((longlong)*(int *)(puVar16[3] + 0xc) + 0x148 + (longlong)puVar16)
          ;
          *(undefined1 *)(puVar18 + 2) = (undefined1)local_200;
          if (((int)local_208 < 1) ||
             ((*(uint *)((longlong)puVar18 + 0xc) < (int)local_208 + 1U &&
              (uVar9 = FUN_180005e30(puVar18,(int)local_208 + 1U), uVar9 == 0)))) {
            *(undefined4 *)(puVar18 + 1) = 0;
            *(undefined1 *)*puVar18 = 0;
          }
          else {
            pvVar3 = (void *)*puVar18;
            *(int *)(puVar18 + 1) = iVar7;
            *(undefined1 *)(uVar11 + (longlong)pvVar3) = 0;
            memcpy(pvVar3,puVar4,uVar11);
          }
          uVar11 = local_1c0;
          pvVar3 = local_1c8;
          plVar15 = (longlong *)((longlong)*(int *)(puVar16[3] + 0xc) + 0x160 + (longlong)puVar16);
          plVar15[1] = 0;
          if ((local_1c0 != 0) &&
             ((local_1c0 <= (ulonglong)plVar15[2] ||
              ((lVar14 = FUN_180003280(plVar15,local_1c0), lVar14 != 0 &&
               (lVar17 = plVar15[1], *plVar15 + lVar17 != 0)))))) {
            memcpy((void *)(*plVar15 + lVar17),pvVar3,uVar11);
            plVar15[1] = uVar11;
          }
          puVar4 = local_228;
          iVar7 = (uint)local_220;
          uVar11 = local_220 & 0xffffffff;
          puVar18 = (undefined8 *)((longlong)*(int *)(puVar16[3] + 8) + 0x98 + (longlong)puVar16);
          *(undefined1 *)(puVar18 + 2) = (undefined1)local_218;
          if (((int)(uint)local_220 < 1) ||
             ((*(uint *)((longlong)puVar18 + 0xc) < (uint)local_220 + 1 &&
              (uVar9 = FUN_180005e30(puVar18,(uint)local_220 + 1), uVar9 == 0)))) {
            *(undefined4 *)(puVar18 + 1) = 0;
            *(undefined1 *)*puVar18 = 0;
          }
          else {
            pvVar3 = (void *)*puVar18;
            *(int *)(puVar18 + 1) = iVar7;
            *(undefined1 *)(uVar11 + (longlong)pvVar3) = 0;
            memcpy(pvVar3,puVar4,uVar11);
          }
          iVar7 = *(int *)(param_1[1] + 0xc);
          puVar18 = *(undefined8 **)((longlong)iVar7 + 0x168 + (longlong)param_1);
          if (puVar16 != puVar18) {
            if (puVar18 != (undefined8 *)0x0) {
              piVar1 = (int *)((longlong)*(int *)(puVar18[3] + 4) + 0x18 + (longlong)puVar18);
              *piVar1 = *piVar1 + -1;
              if (*piVar1 == 0) {
                puVar18 = (undefined8 *)
                          ((longlong)puVar18 + (longlong)*(int *)(puVar18[3] + 8) + 0x18);
                (**(code **)*puVar18)(puVar18,1);
              }
            }
            *(undefined8 **)((longlong)iVar7 + 0x168 + (longlong)param_1) = puVar16;
            piVar1 = (int *)((longlong)*(int *)(puVar16[3] + 4) + 0x18 + (longlong)puVar16);
            *piVar1 = *piVar1 + 1;
          }
        }
      }
LAB_18002b131:
      uVar11 = FUN_18002b1c0(param_1);
      uVar6 = (undefined1)uVar11;
      goto LAB_18002b140;
    }
  }
LAB_18002b13e:
  uVar6 = 0;
LAB_18002b140:
  if (local_1c8 != (void *)0x0) {
    free(local_1c8);
  }
  if (local_228 != &DAT_1800847c4) {
    free(local_228);
  }
  if (local_210 != &DAT_1800847c4) {
    free(local_210);
  }
  if (local_1f8 != (char *)&DAT_1800847c4) {
    free(local_1f8);
  }
  if (local_1e0 != &DAT_1800847c4) {
    free(local_1e0);
  }
  return uVar6;
}


// rea decompile_all
// name: FUN_18002b140
// address: 0x18002b140
// body: available
// range: 0x18002b140-0x18002bbdd inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined1 FUN_18002b140(longlong *param_1,LPCWSTR param_2,uint param_3)

{
  int *piVar1;
  uint *puVar2;
  void *pvVar3;
  void *_Dst;
  char cVar4;
  undefined1 uVar5;
  int iVar6;
  uint uVar7;
  uint uVar8;
  undefined8 uVar9;
  ulonglong uVar10;
  longlong lVar11;
  char cVar12;
  longlong lVar13;
  longlong *plVar14;
  undefined8 *puVar15;
  undefined8 *puVar16;
  longlong lVar17;
  undefined8 *puVar18;
  uint local_res8 [2];
  undefined8 in_stack_fffffffffffffdc8;
  undefined8 *local_228;
  ulonglong local_220;
  undefined2 local_218;
  undefined8 *local_210;
  ulonglong local_208;
  undefined2 local_200;
  char *local_1f8;
  undefined8 local_1f0;
  undefined2 local_1e8;
  undefined8 *local_1e0;
  undefined8 local_1d8;
  undefined2 local_1d0;
  void *local_1c8;
  ulonglong local_1c0;
  undefined8 local_1b8;
  undefined2 local_1a8 [4];
  longlong local_1a0;
  undefined2 local_198;
  undefined8 **local_190;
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
  undefined8 **local_70;
  undefined2 local_68;
  undefined8 **local_60;
  undefined2 local_58;
  void **local_50;
  undefined2 *local_48;
  undefined4 local_40;
  
  plVar14 = param_1 + 1;
  lVar13 = *plVar14;
  lVar17 = 0;
  local_1d8 = 0;
  local_1e0 = &DAT_180089844;
  local_1f8 = (char *)&DAT_180089844;
  local_210 = &DAT_180089844;
  local_228 = &DAT_180089844;
  local_1d0 = 0;
  local_1f0 = 0;
  local_1e8 = 0;
  local_208 = 0;
  local_200 = 0;
  local_220 = 0;
  local_218 = 0;
  local_1c8 = (void *)0x0;
  local_1b8 = 0;
  local_1c0 = 0;
  local_res8[0] = 0;
  local_1a8[0] = 0x506;
  local_1a0 = (longlong)param_1 + (longlong)*(int *)(lVar13 + 8) + 0x70;
  local_198 = 0x507;
  local_190 = &local_1e0;
  local_188 = 0x502;
  local_180 = param_1 + 0x1a;
  local_170 = param_1 + 0x20;
  local_178 = 0x503;
  local_168 = 0x57a;
  local_160 = (longlong)param_1 + (longlong)*(int *)(lVar13 + 8) + 0x88;
  local_158 = 0x579;
  local_150 = (longlong)param_1 + (longlong)*(int *)(lVar13 + 8) + 0x88;
  local_148 = 0x481;
  local_140 = param_1 + 0x10;
  local_138 = 0x504;
  local_130 = param_1 + 5;
  local_120 = param_1 + 2;
  local_128 = 0x564;
  local_118 = 0x57f;
  local_110 = (longlong)param_1 + (longlong)*(int *)(lVar13 + 0xc) + 0xf0;
  local_108 = 0x467;
  local_100 = param_1 + 0xe;
  local_f0 = local_res8;
  local_f8 = 0x408;
  local_e8 = 0x532;
  local_e0 = (longlong)param_1 + (longlong)*(int *)(lVar13 + 0xc) + 0x18;
  local_d8 = 0x533;
  local_d0 = (longlong)param_1 + (longlong)*(int *)(lVar13 + 0xc) + 0x48;
  local_c8 = 0x536;
  local_c0 = (longlong)param_1 + (longlong)*(int *)(lVar13 + 0xc) + 0x90;
  local_b8 = 0x50b;
  local_b0 = (longlong)param_1 + (longlong)*(int *)(lVar13 + 0xc) + 0x150;
  local_a8 = 0x50d;
  local_a0 = param_1 + 0x2e;
  local_98 = 0x80e;
  local_90 = (longlong)param_1 + (longlong)*(int *)(lVar13 + 0xc) + 0x168;
  local_88 = 0x511;
  local_80 = &local_1f8;
  local_70 = &local_210;
  local_78 = 0x512;
  local_60 = &local_228;
  local_50 = &local_1c8;
  local_48 = local_1a8;
  local_68 = 0x537;
  local_58 = 0x813;
  local_40 = 0x16;
  cVar4 = FUN_18003b4f0(&local_48,param_2,param_3,(undefined8 *)0x0);
  if (cVar4 != '\0') {
    if (((*(uint *)((longlong)*(int *)(*plVar14 + 8) + 0x78 + (longlong)param_1) < 7) ||
        (iVar6 = strncmp(*(char **)((longlong)*(int *)(*plVar14 + 8) + 0x70 + (longlong)param_1),
                         "idmdwnl",7), iVar6 != 0)) ||
       (iVar6 = FUN_180006e00((longlong *)
                              ((longlong)*(int *)(*plVar14 + 8) + 0x70 + (longlong)param_1),
                              &DAT_180078438,0,0xffffffff,in_stack_fffffffffffffdc8,'\0'), iVar6 < 0
       )) {
      if (((4 < *(uint *)((longlong)*(int *)(*plVar14 + 8) + 0x78 + (longlong)param_1)) &&
          (iVar6 = strncmp(*(char **)((longlong)*(int *)(*plVar14 + 8) + 0x70 + (longlong)param_1),
                           "idm0x",5), iVar6 == 0)) ||
         ((lVar13 = (longlong)*(int *)(param_1[1] + 8),
          4 < *(uint *)(lVar13 + 0x78 + (longlong)param_1) &&
          (iVar6 = strncmp(*(char **)(lVar13 + 0x70 + (longlong)param_1),"idmfc",5), iVar6 == 0))))
      {
        *(undefined1 *)((longlong)param_1 + 0xc4) = 3;
        plVar14 = (longlong *)((longlong)*(int *)(param_1[1] + 8) + 0x70 + (longlong)param_1);
        uVar8 = 5;
        if (*(char *)(*plVar14 + 3) == '0') {
          uVar8 = 0xd;
        }
        FUN_180007100(plVar14,0,uVar8);
      }
    }
    else {
      cVar4 = *(char *)((ulonglong)(iVar6 - 1) +
                       *(longlong *)((longlong)*(int *)(*plVar14 + 8) + 0x70 + (longlong)param_1));
      cVar12 = '0';
      if ('`' < cVar4) {
        cVar12 = 'W';
      }
      *(char *)((longlong)param_1 + 0xc4) = cVar4 - cVar12;
      FUN_180007100((longlong *)((longlong)*(int *)(*plVar14 + 8) + 0x70 + (longlong)param_1),0,
                    iVar6 + 3);
    }
    plVar14 = param_1 + 1;
    puVar2 = (uint *)((longlong)*(int *)(*plVar14 + 8) + 0xd4 + (longlong)param_1);
    *puVar2 = *puVar2 | local_res8[0];
    if (((int)param_1[0x21] != 0) ||
       (uVar9 = FUN_1800303a0(param_1 + 0x20,
                              (longlong *)
                              ((longlong)*(int *)(*plVar14 + 8) + 0x70 + (longlong)param_1)),
       (char)uVar9 != '\0')) {
      lVar13 = (longlong)*(int *)(*plVar14 + 0xc);
      if (*(char *)(lVar13 + 0x10 + (longlong)param_1) == '\0') {
        if (((*(uint *)((longlong)*(int *)(*plVar14 + 8) + 0xd4 + (longlong)param_1) & 0x200) != 0)
           || (uVar5 = 3, *(longlong *)(lVar13 + 0x170 + (longlong)param_1) != 0)) {
          uVar5 = 6;
        }
        *(undefined1 *)(lVar13 + 0x10 + (longlong)param_1) = uVar5;
      }
      plVar14 = param_1 + 1;
      FUN_18002e930((longlong)param_1,
                    (longlong *)((longlong)*(int *)(*plVar14 + 0xc) + 0x150 + (longlong)param_1),
                    '\0');
      FUN_18002e930((longlong)param_1,param_1 + 0x2e,'\x01');
      if (((*(char *)((longlong)*(int *)(*plVar14 + 0xc) + 0x11 + (longlong)param_1) != '\0') &&
          (*(byte *)(param_1 + 0x16) < 4)) &&
         ((*(uint *)((longlong)*(int *)(*plVar14 + 8) + 0xd4 + (longlong)param_1) & 0x1001800) == 0)
         ) {
        uVar5 = 1;
        goto LAB_18002bb62;
      }
      if ((int)local_1d8 != 0) {
        FUN_1800267f0((longlong)param_1,&local_1e0,0);
      }
      lVar13 = *(longlong *)((longlong)*(int *)(*plVar14 + 8) + 0x58 + (longlong)param_1);
      if ((*(char *)(lVar13 + 0x2b8) == '\x01') && (*(char *)(lVar13 + 0x2b9) == '\x02')) {
        if (((*(short *)(lVar13 + 0x2a) == 0x36) &&
            ((*(uint *)((longlong)param_1 + 0xb4) & 0x11) != 0)) &&
           ((((char)param_1[0x16] == '\x05' || ((*(uint *)((longlong)param_1 + 0xb4) & 0x20) != 0))
            && (iVar6 = FUN_180006e00((longlong *)
                                      ((longlong)*(int *)(*plVar14 + 0xc) + 0x150 +
                                      (longlong)param_1),(byte *)"X-IDM-Host:",0,0xffffffff,
                                      in_stack_fffffffffffffdc8,'\0'), -1 < iVar6))))
        goto LAB_18002bb60;
        lVar13 = (longlong)*(int *)(param_1[1] + 0xc);
        if ((*(int *)(lVar13 + 0xe0 + (longlong)param_1) != 0) &&
           (*(char *)(lVar13 + 0xe8 + (longlong)param_1) == '\x02')) {
          FUN_180007460((longlong *)((longlong)param_1 + lVar13 + 0xd8),1);
          *(undefined1 *)((longlong)param_1 + lVar13 + 0xe8) = 2;
        }
        if (((int)param_1[0x29] != 0) && ((char)param_1[0x2a] == '\x02')) {
          FUN_180007460(param_1 + 0x28,1);
          *(undefined1 *)(param_1 + 0x2a) = 2;
        }
      }
      lVar13 = (longlong)*(int *)(param_1[1] + 8);
      uVar8 = *(uint *)(lVar13 + 0xd4 + (longlong)param_1);
      if ((uVar8 >> 0x18 & 1) == 0) {
        if ((uVar8 & 0x900) != 0) {
          *(uint *)(lVar13 + 0xd4 + (longlong)param_1) = uVar8 | 4;
        }
      }
      else {
        *(uint *)(lVar13 + 0xd4 + (longlong)param_1) = uVar8 & 0xfffff7ff;
      }
      if (((((*(uint *)((longlong)*(int *)(param_1[1] + 8) + 0xd4 + (longlong)param_1) & 0x400000)
             != 0) &&
           (lVar13 = *(longlong *)((longlong)*(int *)(param_1[1] + 8) + 0x58 + (longlong)param_1),
           *(char *)(lVar13 + 0x2b8) == '\x01')) && (4 < *(uint *)(lVar13 + 0x2f8))) &&
         ((iVar6 = strncmp(*(char **)(lVar13 + 0x2f0),"Edge/",5), iVar6 == 0 &&
          (*(ushort *)
            (*(longlong *)((longlong)*(int *)(param_1[1] + 8) + 0x58 + (longlong)param_1) + 0x2a) <
           0x1b)))) {
        puVar2 = (uint *)((longlong)*(int *)(param_1[1] + 8) + 0xd4 + (longlong)param_1);
        *puVar2 = *puVar2 & 0xffbfffff;
      }
      lVar13 = (longlong)*(int *)(param_1[1] + 8);
      if ((((*(uint *)(lVar13 + 0xd4 + (longlong)param_1) & 0x800000) != 0) &&
          (lVar13 = *(longlong *)(lVar13 + 0x58 + (longlong)param_1),
          *(char *)(lVar13 + 0x2b8) == '\x01')) &&
         ((*(ushort *)(lVar13 + 0x2a) < 0x24 &&
          ((lVar13 = (longlong)*(int *)(param_1[1] + 0xc),
           *(int *)(lVar13 + 0xf8 + (longlong)param_1) != 0 &&
           (uVar10 = FUN_18000f460((ulonglong *)((longlong)param_1 + lVar13 + 0xf0),
                                   (longlong *)(DAT_1800898c0 + 0x1228)), (char)uVar10 == '\0'))))))
      {
        puVar2 = (uint *)((longlong)*(int *)(param_1[1] + 8) + 0xd4 + (longlong)param_1);
        *puVar2 = *puVar2 & 0xff7fffff;
      }
      if (((*(byte *)(DAT_1800898c0 + 0x1194) & 1) != 0) ||
         (50000 < *(uint *)((longlong)*(int *)(param_1[1] + 8) + 0x90 + (longlong)param_1))) {
        FUN_180007180((undefined8 *)((longlong)*(int *)(param_1[1] + 8) + 0x88 + (longlong)param_1))
        ;
      }
      if (((*(byte *)(DAT_1800898c0 + 0x1194) & 1) != 0) || (50000 < (uint)local_220)) {
        FUN_180007180(&local_228);
      }
      lVar13 = (longlong)*(int *)(param_1[1] + 8);
      lVar11 = FUN_18004b260(DAT_1800898c0 + 0x1130,*(int *)(lVar13 + 0x34 + (longlong)param_1),
                             (undefined8 *)((longlong)param_1 + lVar13 + 0x70),
                             *(int *)(lVar13 + 0x60 + (longlong)param_1));
      iVar6 = *(int *)(param_1[1] + 0xc);
      lVar13 = *(longlong *)((longlong)iVar6 + 0x188 + (longlong)param_1);
      if (lVar11 != lVar13) {
        if (lVar13 != 0) {
          piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar13 + 0x18) + 4) + 0x18 + lVar13);
          *piVar1 = *piVar1 + -1;
          if (*piVar1 == 0) {
            puVar15 = (undefined8 *)
                      ((longlong)*(int *)(*(longlong *)(lVar13 + 0x18) + 8) + 0x18 + lVar13);
            (**(code **)*puVar15)(puVar15,1);
          }
        }
        *(longlong *)((longlong)iVar6 + 0x188 + (longlong)param_1) = lVar11;
        if (lVar11 != 0) {
          piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar11 + 0x18) + 4) + 0x18 + lVar11);
          *piVar1 = *piVar1 + 1;
        }
      }
      if ((uint)local_1f0 != 0) {
        lVar13 = *(longlong *)((longlong)*(int *)(param_1[1] + 0xc) + 0x188 + (longlong)param_1);
        if (lVar13 != 0) {
          lVar13 = *(int *)(*(longlong *)(lVar13 + 0x18) + 8) + lVar13;
          uVar8 = *(uint *)(lVar13 + 0x88);
          if ((uVar8 == (uint)local_1f0) &&
             (iVar6 = strncmp(*(char **)(lVar13 + 0x80),local_1f8,(ulonglong)uVar8), iVar6 == 0))
          goto LAB_18002bb53;
        }
        puVar15 = malloc(0x2e8);
        if ((puVar15 != (undefined8 *)0x0) &&
           (puVar15 = FUN_180024650(puVar15,&local_1f8,(longlong)param_1,
                                    *(undefined1 *)
                                     ((longlong)*(int *)(param_1[1] + 0xc) + 0x10 +
                                     (longlong)param_1)), puVar15 != (undefined8 *)0x0)) {
          *(undefined1 *)((longlong)puVar15 + 0x2f) = 1;
          lVar13 = (longlong)*(int *)(param_1[1] + 8);
          uVar8 = *(uint *)(lVar13 + 0x78 + (longlong)param_1);
          iVar6 = *(int *)(puVar15[3] + 0xc);
          pvVar3 = *(void **)(lVar13 + 0x70 + (longlong)param_1);
          *(undefined1 *)((longlong)puVar15 + (longlong)iVar6 + 0x50) =
               *(undefined1 *)(lVar13 + 0x80 + (longlong)param_1);
          if (((int)uVar8 < 1) ||
             ((*(uint *)((longlong)puVar15 + (longlong)iVar6 + 0x4c) < uVar8 + 1 &&
              (uVar7 = FUN_180006060((undefined8 *)((longlong)puVar15 + (longlong)iVar6 + 0x40),
                                     uVar8 + 1), uVar7 == 0)))) {
            *(undefined4 *)((longlong)puVar15 + (longlong)iVar6 + 0x48) = 0;
            **(undefined1 **)((longlong)puVar15 + (longlong)iVar6 + 0x40) = 0;
          }
          else {
            _Dst = *(void **)((longlong)puVar15 + (longlong)iVar6 + 0x40);
            *(uint *)((longlong)puVar15 + (longlong)iVar6 + 0x48) = uVar8;
            *(undefined1 *)((ulonglong)uVar8 + (longlong)_Dst) = 0;
            memcpy(_Dst,pvVar3,(ulonglong)uVar8);
          }
          puVar16 = local_210;
          iVar6 = (int)local_208;
          uVar10 = local_208 & 0xffffffff;
          puVar18 = (undefined8 *)((longlong)*(int *)(puVar15[3] + 0xc) + 0x160 + (longlong)puVar15)
          ;
          *(undefined1 *)(puVar18 + 2) = (undefined1)local_200;
          if (((int)local_208 < 1) ||
             ((*(uint *)((longlong)puVar18 + 0xc) < (int)local_208 + 1U &&
              (uVar8 = FUN_180006060(puVar18,(int)local_208 + 1U), uVar8 == 0)))) {
            *(undefined4 *)(puVar18 + 1) = 0;
            *(undefined1 *)*puVar18 = 0;
          }
          else {
            pvVar3 = (void *)*puVar18;
            *(int *)(puVar18 + 1) = iVar6;
            *(undefined1 *)(uVar10 + (longlong)pvVar3) = 0;
            memcpy(pvVar3,puVar16,uVar10);
          }
          uVar10 = local_1c0;
          pvVar3 = local_1c8;
          plVar14 = (longlong *)((longlong)*(int *)(puVar15[3] + 0xc) + 0x178 + (longlong)puVar15);
          plVar14[1] = 0;
          if ((local_1c0 != 0) &&
             ((local_1c0 <= (ulonglong)plVar14[2] ||
              ((lVar13 = FUN_180003340(plVar14,local_1c0), lVar13 != 0 &&
               (lVar17 = plVar14[1], *plVar14 + lVar17 != 0)))))) {
            memcpy((void *)(*plVar14 + lVar17),pvVar3,uVar10);
            plVar14[1] = uVar10;
          }
          puVar16 = local_228;
          iVar6 = (uint)local_220;
          uVar10 = local_220 & 0xffffffff;
          puVar18 = (undefined8 *)((longlong)*(int *)(puVar15[3] + 8) + 0x98 + (longlong)puVar15);
          *(undefined1 *)(puVar18 + 2) = (undefined1)local_218;
          if (((int)(uint)local_220 < 1) ||
             ((*(uint *)((longlong)puVar18 + 0xc) < (uint)local_220 + 1 &&
              (uVar8 = FUN_180006060(puVar18,(uint)local_220 + 1), uVar8 == 0)))) {
            *(undefined4 *)(puVar18 + 1) = 0;
            *(undefined1 *)*puVar18 = 0;
          }
          else {
            pvVar3 = (void *)*puVar18;
            *(int *)(puVar18 + 1) = iVar6;
            *(undefined1 *)(uVar10 + (longlong)pvVar3) = 0;
            memcpy(pvVar3,puVar16,uVar10);
          }
          iVar6 = *(int *)(param_1[1] + 0xc);
          puVar16 = *(undefined8 **)((longlong)iVar6 + 0x188 + (longlong)param_1);
          if (puVar15 != puVar16) {
            if (puVar16 != (undefined8 *)0x0) {
              piVar1 = (int *)((longlong)*(int *)(puVar16[3] + 4) + 0x18 + (longlong)puVar16);
              *piVar1 = *piVar1 + -1;
              if (*piVar1 == 0) {
                puVar16 = (undefined8 *)
                          ((longlong)puVar16 + (longlong)*(int *)(puVar16[3] + 8) + 0x18);
                (**(code **)*puVar16)(puVar16,1);
              }
            }
            *(undefined8 **)((longlong)iVar6 + 0x188 + (longlong)param_1) = puVar15;
            piVar1 = (int *)((longlong)*(int *)(puVar15[3] + 4) + 0x18 + (longlong)puVar15);
            *piVar1 = *piVar1 + 1;
          }
        }
      }
LAB_18002bb53:
      uVar10 = FUN_18002bbe0(param_1);
      uVar5 = (undefined1)uVar10;
      goto LAB_18002bb62;
    }
  }
LAB_18002bb60:
  uVar5 = 0;
LAB_18002bb62:
  if (local_1c8 != (void *)0x0) {
    free(local_1c8);
  }
  if (local_228 != &DAT_180089844) {
    free(local_228);
  }
  if (local_210 != &DAT_180089844) {
    free(local_210);
  }
  if (local_1f8 != (char *)&DAT_180089844) {
    free(local_1f8);
  }
  if (local_1e0 != &DAT_180089844) {
    free(local_1e0);
  }
  return uVar5;
}


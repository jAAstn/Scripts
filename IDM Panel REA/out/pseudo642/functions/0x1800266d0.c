// rea decompile_all
// name: FUN_1800266d0
// address: 0x1800266d0
// body: available
// range: 0x1800266d0-0x180026c94 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined1 FUN_1800266d0(longlong *param_1,LPCWSTR param_2,uint param_3)

{
  uint *puVar1;
  longlong lVar2;
  void *pvVar3;
  char cVar4;
  undefined1 uVar5;
  int iVar6;
  int iVar7;
  int iVar8;
  ulonglong *puVar9;
  LPCWSTR _Dst;
  ulonglong uVar10;
  uint uVar11;
  uint uVar12;
  longlong lVar13;
  uint uVar14;
  ulonglong _Size;
  longlong *plVar15;
  int iVar16;
  longlong *plVar17;
  uint local_res8;
  uint uStackX_c;
  uint local_res20 [2];
  undefined2 *local_188;
  undefined8 local_180;
  undefined2 local_178;
  undefined2 *local_170;
  undefined8 local_168;
  undefined2 local_160;
  undefined2 *local_158;
  undefined8 local_150;
  undefined2 local_148;
  undefined2 *local_140;
  undefined8 local_138;
  undefined2 local_130;
  undefined2 *local_128;
  undefined4 local_120;
  void *local_118;
  undefined8 local_110;
  undefined8 local_108;
  undefined2 local_f8 [4];
  longlong local_f0;
  undefined2 local_e8;
  undefined2 **local_e0;
  undefined2 local_d8;
  longlong *local_d0;
  undefined2 local_c8;
  longlong local_c0;
  undefined2 local_b8;
  longlong *local_b0;
  undefined2 local_a8;
  longlong *local_a0;
  undefined2 local_98;
  longlong *local_90;
  undefined2 local_88;
  uint *local_80;
  undefined2 local_78;
  undefined2 **local_70;
  undefined2 local_68;
  undefined2 **local_60;
  undefined2 local_58;
  undefined2 **local_50;
  undefined2 local_48;
  void **local_40;
  
  local_170 = &DAT_1800847c4;
  local_168 = 0;
  local_160 = 0;
  plVar15 = param_1 + 5;
  local_138 = 0;
  local_90 = param_1 + 2;
  local_130 = 0;
  local_150 = 0;
  local_148 = 0;
  local_180 = 0;
  local_178 = 0;
  local_118 = (void *)0x0;
  local_108 = 0;
  local_110 = 0;
  local_res20[0] = 0;
  local_140 = &DAT_1800847c4;
  local_158 = &DAT_1800847c4;
  local_188 = &DAT_1800847c4;
  local_f8[0] = 0x506;
  local_f0 = (longlong)param_1 + (longlong)*(int *)(param_1[1] + 8) + 0x70;
  local_e8 = 0x507;
  local_e0 = &local_170;
  local_d0 = param_1 + 0x20;
  local_d8 = 0x503;
  local_c8 = 0x57a;
  local_c0 = (longlong)param_1 + (longlong)*(int *)(param_1[1] + 8) + 0x88;
  local_b8 = 0x481;
  local_b0 = param_1 + 0x10;
  local_80 = local_res20;
  local_a8 = 0x504;
  local_70 = &local_140;
  local_60 = &local_158;
  local_50 = &local_188;
  local_40 = &local_118;
  local_128 = local_f8;
  local_98 = 0x564;
  local_88 = 0x408;
  local_78 = 0x511;
  local_68 = 0x512;
  local_58 = 0x537;
  local_48 = 0x713;
  local_120 = 0xc;
  local_a0 = plVar15;
  cVar4 = FUN_18003a200(&local_128,param_2,param_3,(undefined8 *)0x0);
  if (cVar4 == '\0') {
    uVar5 = 0;
  }
  else {
    FUN_18000c540(&local_res8,
                  (longlong *)((longlong)*(int *)(param_1[1] + 8) + 0x70 + (longlong)param_1),'\x01'
                 );
    uVar12 = local_res8;
    if ((0 < (int)uStackX_c) &&
       (iVar6 = FUN_180006aa0((longlong *)
                              ((longlong)*(int *)(param_1[1] + 8) + 0x70 + (longlong)param_1),0x40,
                              local_res8,uStackX_c,'\0'), -1 < iVar6)) {
      iVar7 = FUN_180006aa0((longlong *)
                            ((longlong)*(int *)(param_1[1] + 8) + 0x70 + (longlong)param_1),0x3a,
                            uVar12,iVar6 - uVar12,'\0');
      iVar16 = iVar7;
      iVar8 = iVar6;
      if (-1 < iVar7) {
        iVar16 = iVar7 + 1;
        iVar8 = iVar7;
      }
      uVar14 = iVar8 - uVar12;
      if ((((uVar14 != 9) || ((int)uVar12 < 0)) ||
          (*(uint *)((longlong)*(int *)(param_1[1] + 8) + 0x78 + (longlong)param_1) < uVar12 + 9))
         || (iVar8 = _strnicmp((char *)((longlong)(int)uVar12 +
                                       *(longlong *)
                                        ((longlong)*(int *)(param_1[1] + 8) + 0x70 +
                                        (longlong)param_1)),"anonymous",9), iVar8 != 0)) {
        plVar17 = param_1 + 0x23;
        lVar13 = (longlong)*(int *)(param_1[1] + 8);
        uVar11 = *(int *)(lVar13 + 0x78 + (longlong)param_1) - uVar12;
        if (((int)uVar11 < 0) || (uVar11 <= uVar14)) {
          uVar14 = uVar11;
        }
        lVar2 = *(longlong *)(lVar13 + 0x70 + (longlong)param_1);
        *(undefined1 *)(param_1 + 0x25) = *(undefined1 *)(lVar13 + 0x80 + (longlong)param_1);
        if (((int)uVar14 < 1) ||
           ((*(uint *)((longlong)param_1 + 0x124) < uVar14 + 1 &&
            (uVar11 = FUN_180005e30(plVar17,uVar14 + 1), uVar11 == 0)))) {
          *(undefined4 *)(param_1 + 0x24) = 0;
          *(undefined1 *)*plVar17 = 0;
        }
        else {
          pvVar3 = (void *)*plVar17;
          *(uint *)(param_1 + 0x24) = uVar14;
          *(undefined1 *)((ulonglong)uVar14 + (longlong)pvVar3) = 0;
          memcpy(pvVar3,(void *)((int)uVar12 + lVar2),(ulonglong)uVar14);
        }
        if (-1 < iVar16) {
          plVar17 = param_1 + 0x26;
          lVar13 = (longlong)*(int *)(param_1[1] + 8);
          uVar12 = *(int *)(lVar13 + 0x78 + (longlong)param_1) - iVar16;
          if (((int)uVar12 < 0) || (uVar14 = iVar6 - iVar16, uVar12 <= (uint)(iVar6 - iVar16))) {
            uVar14 = uVar12;
          }
          lVar2 = *(longlong *)(lVar13 + 0x70 + (longlong)param_1);
          *(undefined1 *)(param_1 + 0x28) = *(undefined1 *)(lVar13 + 0x80 + (longlong)param_1);
          if (((int)uVar14 < 1) ||
             ((*(uint *)((longlong)param_1 + 0x13c) < uVar14 + 1 &&
              (uVar12 = FUN_180005e30(plVar17,uVar14 + 1), uVar12 == 0)))) {
            *(undefined4 *)(param_1 + 0x27) = 0;
            *(undefined1 *)*plVar17 = 0;
          }
          else {
            pvVar3 = (void *)*plVar17;
            *(uint *)(param_1 + 0x27) = uVar14;
            *(undefined1 *)((ulonglong)uVar14 + (longlong)pvVar3) = 0;
            memcpy(pvVar3,(void *)(iVar16 + lVar2),(ulonglong)uVar14);
          }
        }
      }
    }
    plVar17 = param_1 + 2;
    if ((int)local_168 != 0) {
      FUN_180025cb0((longlong)param_1,&local_170,0);
    }
    FUN_18000ef90(plVar17);
    puVar9 = (ulonglong *)FUN_18000edf0((uint *)&local_128,(int *)plVar17,'\0');
    lVar13 = *plVar17;
    uVar10 = *puVar9;
    _Size = uVar10 >> 0x20;
    local_res8 = CONCAT31(local_res8._1_3_,(char)param_1[4]);
    iVar6 = (int)(uVar10 >> 0x20);
    if ((iVar6 < 1) || (_Dst = malloc((ulonglong)(iVar6 + 0x10)), _Dst == (LPCWSTR)0x0)) {
      _Dst = &DAT_1800847c4;
      _Size = 0;
    }
    else {
      *(undefined1 *)(_Size + (longlong)_Dst) = 0;
      memcpy(_Dst,(void *)((uVar10 & 0xffffffff) + lVar13),_Size);
    }
    FUN_180007870((longlong *)((longlong)*(int *)(param_1[1] + 8) + 0xb8 + (longlong)param_1),_Dst,
                  (uint)_Size,(byte)local_res8,0);
    if (_Dst != &DAT_1800847c4) {
      free(_Dst);
    }
    if ((int)param_1[6] == 0) {
      puVar9 = (ulonglong *)FUN_18000c1c0((int *)&local_res8,plVar17,-1);
      lVar13 = *plVar17;
      uVar10 = *puVar9;
      *(char *)(param_1 + 7) = (char)param_1[4];
      iVar6 = (int)(uVar10 >> 0x20);
      if ((iVar6 < 1) ||
         ((*(uint *)((longlong)param_1 + 0x34) < iVar6 + 1U &&
          (uVar12 = FUN_180005e30(plVar15,iVar6 + 1U), uVar12 == 0)))) {
        *(undefined4 *)(param_1 + 6) = 0;
        *(undefined1 *)*plVar15 = 0;
      }
      else {
        pvVar3 = (void *)*plVar15;
        *(int *)(param_1 + 6) = iVar6;
        *(undefined1 *)((uVar10 >> 0x20) + (longlong)pvVar3) = 0;
        memcpy(pvVar3,(void *)((uVar10 & 0xffffffff) + lVar13),uVar10 >> 0x20);
      }
    }
    plVar15 = DAT_180084840;
    puVar1 = (uint *)((longlong)*(int *)(param_1[1] + 8) + 0xd4 + (longlong)param_1);
    *puVar1 = *puVar1 | local_res20[0];
    if (((*(byte *)((longlong)plVar15 + 0x119c) & 1) != 0) ||
       (50000 < *(uint *)((longlong)*(int *)(param_1[1] + 8) + 0x90 + (longlong)param_1))) {
      FUN_180006f50((undefined8 *)((longlong)*(int *)(param_1[1] + 8) + 0x88 + (longlong)param_1));
      plVar15 = DAT_180084840;
    }
    if (((*(byte *)((longlong)plVar15 + 0x119c) & 1) != 0) || (50000 < (uint)local_180)) {
      FUN_180006f50(&local_188);
      plVar15 = DAT_180084840;
    }
    uVar10 = FUN_18001bb10(plVar15,param_1);
    uVar5 = (undefined1)uVar10;
  }
  if (local_118 != (void *)0x0) {
    free(local_118);
  }
  if (local_188 != &DAT_1800847c4) {
    free(local_188);
  }
  if (local_158 != &DAT_1800847c4) {
    free(local_158);
  }
  if (local_140 != &DAT_1800847c4) {
    free(local_140);
  }
  if (local_170 != &DAT_1800847c4) {
    free(local_170);
  }
  return uVar5;
}


// rea decompile_all
// name: FUN_180027150
// address: 0x180027150
// body: available
// range: 0x180027150-0x180027714 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined1 FUN_180027150(longlong *param_1,LPCWSTR param_2,uint param_3)

{
  longlong *plVar1;
  uint *puVar2;
  longlong lVar3;
  void *pvVar4;
  char cVar5;
  undefined1 uVar6;
  int iVar7;
  int iVar8;
  int iVar9;
  ulonglong *puVar10;
  LPCWSTR _Dst;
  ulonglong uVar11;
  uint uVar12;
  uint uVar13;
  longlong lVar14;
  uint uVar15;
  ulonglong _Size;
  int iVar16;
  longlong *plVar17;
  uint local_res8;
  uint uStackX_c;
  uint local_res20 [2];
  undefined8 *local_188;
  undefined8 local_180;
  undefined2 local_178;
  undefined8 *local_170;
  undefined8 local_168;
  undefined2 local_160;
  undefined8 *local_158;
  undefined8 local_150;
  undefined2 local_148;
  undefined8 *local_140;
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
  undefined8 **local_e0;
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
  undefined8 **local_70;
  undefined2 local_68;
  undefined8 **local_60;
  undefined2 local_58;
  undefined8 **local_50;
  undefined2 local_48;
  void **local_40;
  
  local_170 = &DAT_180089844;
  local_168 = 0;
  local_160 = 0;
  plVar1 = param_1 + 5;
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
  local_140 = &DAT_180089844;
  local_158 = &DAT_180089844;
  local_188 = &DAT_180089844;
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
  local_48 = 0x813;
  local_120 = 0xc;
  local_a0 = plVar1;
  cVar5 = FUN_18003b4f0(&local_128,param_2,param_3,(undefined8 *)0x0);
  if (cVar5 == '\0') {
    uVar6 = 0;
  }
  else {
    FUN_18000c650(&local_res8,
                  (longlong *)((longlong)*(int *)(param_1[1] + 8) + 0x70 + (longlong)param_1),'\x01'
                 );
    uVar13 = local_res8;
    if ((0 < (int)uStackX_c) &&
       (iVar7 = FUN_180006cd0((longlong *)
                              ((longlong)*(int *)(param_1[1] + 8) + 0x70 + (longlong)param_1),0x40,
                              local_res8,uStackX_c,'\0'), -1 < iVar7)) {
      iVar8 = FUN_180006cd0((longlong *)
                            ((longlong)*(int *)(param_1[1] + 8) + 0x70 + (longlong)param_1),0x3a,
                            uVar13,iVar7 - uVar13,'\0');
      iVar16 = iVar8;
      iVar9 = iVar7;
      if (-1 < iVar8) {
        iVar16 = iVar8 + 1;
        iVar9 = iVar8;
      }
      uVar15 = iVar9 - uVar13;
      if ((((uVar15 != 9) || ((int)uVar13 < 0)) ||
          (*(uint *)((longlong)*(int *)(param_1[1] + 8) + 0x78 + (longlong)param_1) < uVar13 + 9))
         || (iVar9 = _strnicmp((char *)((longlong)(int)uVar13 +
                                       *(longlong *)
                                        ((longlong)*(int *)(param_1[1] + 8) + 0x70 +
                                        (longlong)param_1)),"anonymous",9), iVar9 != 0)) {
        plVar17 = param_1 + 0x23;
        lVar14 = (longlong)*(int *)(param_1[1] + 8);
        uVar12 = *(int *)(lVar14 + 0x78 + (longlong)param_1) - uVar13;
        if (((int)uVar12 < 0) || (uVar12 <= uVar15)) {
          uVar15 = uVar12;
        }
        lVar3 = *(longlong *)(lVar14 + 0x70 + (longlong)param_1);
        *(undefined1 *)(param_1 + 0x25) = *(undefined1 *)(lVar14 + 0x80 + (longlong)param_1);
        if (((int)uVar15 < 1) ||
           ((*(uint *)((longlong)param_1 + 0x124) < uVar15 + 1 &&
            (uVar12 = FUN_180006060(plVar17,uVar15 + 1), uVar12 == 0)))) {
          *(undefined4 *)(param_1 + 0x24) = 0;
          *(undefined1 *)*plVar17 = 0;
        }
        else {
          pvVar4 = (void *)*plVar17;
          *(uint *)(param_1 + 0x24) = uVar15;
          *(undefined1 *)((ulonglong)uVar15 + (longlong)pvVar4) = 0;
          memcpy(pvVar4,(void *)((int)uVar13 + lVar3),(ulonglong)uVar15);
        }
        if (-1 < iVar16) {
          plVar17 = param_1 + 0x26;
          lVar14 = (longlong)*(int *)(param_1[1] + 8);
          uVar13 = *(int *)(lVar14 + 0x78 + (longlong)param_1) - iVar16;
          if (((int)uVar13 < 0) || (uVar15 = iVar7 - iVar16, uVar13 <= (uint)(iVar7 - iVar16))) {
            uVar15 = uVar13;
          }
          lVar3 = *(longlong *)(lVar14 + 0x70 + (longlong)param_1);
          *(undefined1 *)(param_1 + 0x28) = *(undefined1 *)(lVar14 + 0x80 + (longlong)param_1);
          if (((int)uVar15 < 1) ||
             ((*(uint *)((longlong)param_1 + 0x13c) < uVar15 + 1 &&
              (uVar13 = FUN_180006060(plVar17,uVar15 + 1), uVar13 == 0)))) {
            *(undefined4 *)(param_1 + 0x27) = 0;
            *(undefined1 *)*plVar17 = 0;
          }
          else {
            pvVar4 = (void *)*plVar17;
            *(uint *)(param_1 + 0x27) = uVar15;
            *(undefined1 *)((ulonglong)uVar15 + (longlong)pvVar4) = 0;
            memcpy(pvVar4,(void *)(iVar16 + lVar3),(ulonglong)uVar15);
          }
        }
      }
    }
    plVar17 = param_1 + 2;
    if ((int)local_168 != 0) {
      FUN_1800267f0((longlong)param_1,&local_170,0);
    }
    FUN_18000f0b0(plVar17);
    puVar10 = (ulonglong *)FUN_18000ef10((uint *)&local_128,(int *)plVar17,'\0');
    lVar14 = *plVar17;
    uVar11 = *puVar10;
    _Size = uVar11 >> 0x20;
    local_res8 = CONCAT31(local_res8._1_3_,(char)param_1[4]);
    iVar7 = (int)(uVar11 >> 0x20);
    if ((iVar7 < 1) || (_Dst = malloc((ulonglong)(iVar7 + 0x10)), _Dst == (LPCWSTR)0x0)) {
      _Dst = (LPCWSTR)&DAT_180089844;
      _Size = 0;
    }
    else {
      *(undefined1 *)(_Size + (longlong)_Dst) = 0;
      memcpy(_Dst,(void *)((uVar11 & 0xffffffff) + lVar14),_Size);
    }
    FUN_180007aa0((longlong *)((longlong)*(int *)(param_1[1] + 8) + 0xb8 + (longlong)param_1),_Dst,
                  (uint)_Size,(byte)local_res8,0);
    if (_Dst != (LPCWSTR)&DAT_180089844) {
      free(_Dst);
    }
    if ((int)param_1[6] == 0) {
      puVar10 = (ulonglong *)FUN_18000c2d0((int *)&local_res8,plVar17,-1);
      lVar14 = *plVar17;
      uVar11 = *puVar10;
      *(char *)(param_1 + 7) = (char)param_1[4];
      iVar7 = (int)(uVar11 >> 0x20);
      if ((iVar7 < 1) ||
         ((*(uint *)((longlong)param_1 + 0x34) < iVar7 + 1U &&
          (uVar13 = FUN_180006060(plVar1,iVar7 + 1U), uVar13 == 0)))) {
        *(undefined4 *)(param_1 + 6) = 0;
        *(undefined1 *)*plVar1 = 0;
      }
      else {
        pvVar4 = (void *)*plVar1;
        *(int *)(param_1 + 6) = iVar7;
        *(undefined1 *)((uVar11 >> 0x20) + (longlong)pvVar4) = 0;
        memcpy(pvVar4,(void *)((uVar11 & 0xffffffff) + lVar14),uVar11 >> 0x20);
      }
    }
    lVar14 = DAT_1800898c0;
    puVar2 = (uint *)((longlong)*(int *)(param_1[1] + 8) + 0xd4 + (longlong)param_1);
    *puVar2 = *puVar2 | local_res20[0];
    if (((*(byte *)(lVar14 + 0x1194) & 1) != 0) ||
       (50000 < *(uint *)((longlong)*(int *)(param_1[1] + 8) + 0x90 + (longlong)param_1))) {
      FUN_180007180((undefined8 *)((longlong)*(int *)(param_1[1] + 8) + 0x88 + (longlong)param_1));
      lVar14 = DAT_1800898c0;
    }
    if (((*(byte *)(lVar14 + 0x1194) & 1) != 0) || (50000 < (uint)local_180)) {
      FUN_180007180(&local_188);
      lVar14 = DAT_1800898c0;
    }
    uVar11 = FUN_18001c200(lVar14,param_1);
    uVar6 = (undefined1)uVar11;
  }
  if (local_118 != (void *)0x0) {
    free(local_118);
  }
  if (local_188 != &DAT_180089844) {
    free(local_188);
  }
  if (local_158 != &DAT_180089844) {
    free(local_158);
  }
  if (local_140 != &DAT_180089844) {
    free(local_140);
  }
  if (local_170 != &DAT_180089844) {
    free(local_170);
  }
  return uVar6;
}


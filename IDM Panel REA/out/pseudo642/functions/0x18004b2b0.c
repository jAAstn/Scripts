// rea decompile_all
// name: FUN_18004b2b0
// address: 0x18004b2b0
// body: available
// range: 0x18004b2b0-0x18004b94a inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_18004b2b0(longlong param_1,longlong *param_2,undefined8 *param_3,undefined8 param_4,
                  byte param_5,longlong param_6)

{
  void *_Dst;
  undefined8 *puVar1;
  undefined1 *puVar2;
  bool bVar3;
  bool bVar4;
  uint uVar5;
  uint uVar6;
  int iVar7;
  ulonglong uVar8;
  char *pcVar9;
  longlong *plVar10;
  undefined8 uVar11;
  void *pvVar12;
  undefined1 uVar13;
  longlong lVar14;
  char *_Src;
  size_t _Size;
  size_t sVar15;
  undefined1 uVar16;
  longlong *plVar17;
  uint local_res8;
  char *local_a8;
  undefined8 local_a0;
  undefined2 local_98;
  LPCWSTR local_90;
  undefined8 local_88;
  undefined2 local_80;
  char *local_78;
  undefined8 local_70;
  undefined1 local_68;
  undefined1 local_67;
  char *local_60;
  longlong local_58;
  longlong *local_50;
  
  lVar14 = DAT_180084840;
  sVar15 = 0;
  if ((param_1 == 0) && (param_6 == 0)) {
    return;
  }
  local_58 = param_6;
  if (param_1 != 0) {
    local_58 = param_1;
  }
  local_a8 = (char *)&DAT_1800847c4;
  local_a0 = 0;
  local_98 = 0x100;
  uVar5 = FUN_180005e30(&local_a8,4);
  _Src = local_a8;
  if (uVar5 == 0) {
    local_a0._0_4_ = 0;
    *local_a8 = '\0';
    local_res8 = 0;
    _Size = sVar15;
  }
  else {
    builtin_strncpy(local_a8,"VTT",4);
    _Size = 3;
    local_a0._0_4_ = 3;
    local_res8 = 3;
  }
  uVar8 = FUN_18000f0d0((ulonglong *)&local_a8,(longlong *)(lVar14 + 0x11e8));
  if ((char)uVar8 == '\0') {
    local_98 = local_98 & 0xff00;
    uVar16 = 0;
    if (local_a0._4_4_ < 5) {
      uVar5 = FUN_180005e30(&local_a8,5);
      _Src = local_a8;
      uVar16 = (undefined1)local_98;
      if (uVar5 != 0) goto LAB_18004b3d0;
      local_a0._0_4_ = 0;
      *local_a8 = '\0';
      local_res8 = 0;
    }
    else {
LAB_18004b3d0:
      sVar15 = 4;
      builtin_strncpy(_Src,"TTML",5);
      local_a0._0_4_ = 4;
      local_res8 = 4;
    }
    uVar8 = FUN_18000f0d0((ulonglong *)&local_a8,(longlong *)(lVar14 + 0x11e8));
    _Size = sVar15;
    if ((char)uVar8 == '\0') goto LAB_18004b400;
  }
  else {
    uVar16 = (undefined1)local_98;
  }
  uVar5 = *(uint *)(param_2 + 1);
  local_68 = (undefined1)param_2[2];
  pvVar12 = (void *)*param_2;
  local_67 = 0;
  if ((int)uVar5 < 1) {
LAB_18004b487:
    local_78 = (char *)&DAT_1800847c4;
    local_70 = 0;
  }
  else {
    local_70._4_4_ = uVar5 + 0x10;
    local_78 = malloc((ulonglong)(uVar5 + 0x10));
    if (local_78 == (char *)0x0) goto LAB_18004b487;
    local_70 = CONCAT44(local_70._4_4_,uVar5);
    local_78[uVar5] = '\0';
    memcpy(local_78,pvVar12,(ulonglong)uVar5);
  }
  FUN_18000d3d0((longlong *)&local_78,&DAT_180086bb8);
  if (local_res8 == 0) {
LAB_18004b4ef:
    pcVar9 = (char *)&DAT_1800847c4;
    _strlwr((char *)&DAT_1800847c4);
    local_a0._0_4_ = 0;
    local_a0._4_4_ = 0;
  }
  else {
    pcVar9 = malloc((ulonglong)(local_res8 + 0x10));
    if (pcVar9 == (char *)0x0) goto LAB_18004b4ef;
    pcVar9[local_res8] = '\0';
    memcpy(pcVar9,_Src,(ulonglong)local_res8);
    _strlwr(pcVar9);
    local_a0._0_4_ = local_res8;
    local_a0._4_4_ = local_res8 + 0x10;
  }
  local_98 = CONCAT11(1,uVar16);
  local_a8 = pcVar9;
  FUN_18000cff0((longlong *)&local_78,L"浦t汴湡g",(longlong *)&local_a8);
  if (pcVar9 != (char *)&DAT_1800847c4) {
    free(pcVar9);
  }
  plVar10 = FUN_1800499a0(*(longlong *)(local_58 + 0x20),local_58,(undefined2 **)&local_78,0,
                          (ushort)(param_5 | 0x80),'\x01',(longlong *)0x0);
  local_50 = plVar10;
  if (plVar10 != (longlong *)0x0) {
    *(undefined4 *)((longlong)plVar10 + 0x4c) = 4;
    uVar5 = *(uint *)(param_3 + 1);
    if (uVar5 == 0) {
      local_a8 = (char *)&DAT_1800847c4;
      local_a0._0_4_ = 0;
      local_a0._4_4_ = 0;
      local_98 = 0;
      FUN_18000ce10(&local_a8,param_2,"v");
      bVar4 = false;
      bVar3 = true;
      local_60 = local_a8;
      pcVar9 = local_78;
      uVar13 = (undefined1)local_98;
      uVar5 = (uint)local_a0;
    }
    else {
      pvVar12 = (void *)*param_3;
      uVar13 = *(undefined1 *)(param_3 + 2);
      if (((int)uVar5 < 1) ||
         (local_60 = malloc((ulonglong)(uVar5 + 0x10)), local_60 == (char *)0x0)) {
        bVar4 = true;
        bVar3 = false;
        local_60 = (char *)&DAT_1800847c4;
        pcVar9 = (char *)&DAT_1800847c4;
        uVar5 = 0;
      }
      else {
        local_60[uVar5] = '\0';
        memcpy(local_60,pvVar12,(ulonglong)uVar5);
        bVar4 = true;
        bVar3 = false;
        pcVar9 = local_60;
      }
    }
    plVar17 = plVar10 + 0x11;
    *(undefined1 *)(plVar10 + 0x13) = uVar13;
    if (((int)uVar5 < 1) ||
       ((*(uint *)((longlong)plVar10 + 0x94) < uVar5 + 1 &&
        (uVar6 = FUN_180005e30(plVar17,uVar5 + 1), uVar6 == 0)))) {
      *(undefined4 *)(plVar10 + 0x12) = 0;
      *(undefined1 *)*plVar17 = 0;
    }
    else {
      pvVar12 = (void *)*plVar17;
      *(uint *)(plVar10 + 0x12) = uVar5;
      *(undefined1 *)((ulonglong)uVar5 + (longlong)pvVar12) = 0;
      memcpy(pvVar12,local_60,(ulonglong)uVar5);
    }
    if ((bVar3) && (local_a8 != (char *)&DAT_1800847c4)) {
      free(local_a8);
    }
    if ((bVar4) && (pcVar9 != (char *)&DAT_1800847c4)) {
      free(pcVar9);
    }
    plVar17 = local_50;
    plVar10 = local_50 + 0x14;
    *(undefined1 *)(local_50 + 0x16) = uVar16;
    if (local_res8 == 0) {
LAB_18004b6f2:
      puVar2 = (undefined1 *)*plVar10;
      *(undefined4 *)(plVar17 + 0x15) = 0;
      *puVar2 = 0;
    }
    else {
      uVar5 = (int)_Size + 1;
      if ((*(uint *)((longlong)local_50 + 0xac) < uVar5) &&
         (uVar5 = FUN_180005e30(plVar10,uVar5), uVar5 == 0)) goto LAB_18004b6f2;
      pvVar12 = (void *)*plVar10;
      *(int *)(plVar17 + 0x15) = (int)_Size;
      *(undefined1 *)(_Size + (longlong)pvVar12) = 0;
      memcpy(pvVar12,_Src,_Size);
    }
    local_90 = &DAT_1800847c4;
    local_88 = 0;
    local_80 = 0;
    plVar10 = plVar17 + 0x17;
    uVar11 = FUN_18000ce10(&local_90,param_2,"tlang");
    if ((((char)uVar11 != '\0') ||
        (uVar11 = FUN_18000ce10(&local_90,param_2,"lang"), (char)uVar11 != '\0')) ||
       (uVar11 = FUN_18000ce10(&local_90,param_2,"hl"), (char)uVar11 != '\0')) {
      _strupr((char *)local_90);
      FUN_180007870(plVar10,local_90,(uint)local_88,(byte)local_80,0);
      uVar5 = (int)plVar17[0x18] * 2 + 4;
      if ((uVar5 <= *(uint *)((longlong)plVar17 + 0xc4)) ||
         (uVar5 = FUN_1800077f0(plVar10,uVar5), uVar5 != 0)) {
        *(undefined2 *)(*plVar10 + (ulonglong)*(uint *)(plVar17 + 0x18) * 2) = 0x20;
        *(int *)(plVar17 + 0x18) = (int)plVar17[0x18] + 1;
        *(undefined2 *)(*plVar10 + (ulonglong)*(uint *)(plVar17 + 0x18) * 2) = 0;
      }
    }
    pvVar12 = (void *)FUN_1800084f0(0x520f);
    if (pvVar12 != (void *)0x0) {
      uVar8 = 0xffffffffffffffff;
      do {
        uVar8 = uVar8 + 1;
      } while (*(short *)((longlong)pvVar12 + uVar8 * 2) != 0);
      iVar7 = (int)uVar8;
      if (0 < iVar7) {
        uVar5 = iVar7 * 2 + ((int)plVar17[0x18] + 1) * 2;
        if ((uVar5 <= *(uint *)((longlong)plVar17 + 0xc4)) ||
           (uVar5 = FUN_1800077f0(plVar10,uVar5), uVar5 != 0)) {
          _Dst = (void *)(*plVar10 + (ulonglong)*(uint *)(plVar17 + 0x18) * 2);
          *(uint *)(plVar17 + 0x18) = iVar7 + *(uint *)(plVar17 + 0x18);
          *(undefined2 *)((longlong)_Dst + (uVar8 & 0xffffffff) * 2) = 0;
          memcpy(_Dst,pvVar12,(ulonglong)(uint)(iVar7 * 2));
        }
      }
    }
    local_a0._0_4_ = 0;
    local_a0._4_4_ = 0;
    local_a8 = (char *)&DAT_1800847c4;
    local_98 = 0;
    FUN_18000ce10(&local_a8,param_2,"kind");
    if (((uint)local_a0 == 3) && (iVar7 = strncmp(local_a8,"asr",3), iVar7 == 0)) {
      bVar3 = true;
    }
    else {
      bVar3 = false;
    }
    if (local_a8 != (char *)&DAT_1800847c4) {
      free(local_a8);
    }
    if ((bVar3) &&
       ((uVar5 = (int)plVar17[0x18] * 2 + 0xe, uVar5 <= *(uint *)((longlong)plVar17 + 0xc4) ||
        (uVar5 = FUN_1800077f0(plVar10,uVar5), uVar5 != 0)))) {
      puVar1 = (undefined8 *)(*plVar10 + (ulonglong)*(uint *)(plVar17 + 0x18) * 2);
      *(uint *)(plVar17 + 0x18) = *(uint *)(plVar17 + 0x18) + 6;
      *(undefined2 *)((longlong)puVar1 + 0xc) = 0;
      *puVar1 = 0x53004100280020;
      *(undefined4 *)(puVar1 + 1) = 0x290052;
    }
    if (param_6 != 0) {
      lVar14 = (longlong)*(int *)(*(longlong *)(param_6 + 0x18) + 8);
      FUN_1800230d0((longlong)plVar17,(undefined8 *)(param_6 + 200 + lVar14),
                    *(byte *)(lVar14 + 0xe0 + param_6));
    }
    if ((short)plVar17[8] == 0) {
      FUN_18001c500(*(longlong *)(*(longlong *)(local_58 + 0x20) + 0x18),plVar17);
    }
    if (local_90 != &DAT_1800847c4) {
      free(local_90);
    }
  }
  if (local_78 != (char *)&DAT_1800847c4) {
    free(local_78);
  }
LAB_18004b400:
  if (_Src != (char *)&DAT_1800847c4) {
    free(_Src);
  }
  return;
}


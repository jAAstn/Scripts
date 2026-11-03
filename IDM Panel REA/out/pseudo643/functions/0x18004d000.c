// rea decompile_all
// name: FUN_18004d000
// address: 0x18004d000
// body: available
// range: 0x18004d000-0x18004d70a inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_18004d000(longlong param_1,longlong *param_2,undefined8 *param_3,undefined8 param_4,
                  byte param_5,longlong param_6)

{
  longlong *plVar1;
  void *_Dst;
  undefined8 *puVar2;
  bool bVar3;
  bool bVar4;
  bool bVar5;
  uint uVar6;
  uint uVar7;
  int iVar8;
  ulonglong uVar9;
  size_t sVar10;
  char *pcVar11;
  longlong *plVar12;
  undefined8 uVar13;
  void *pvVar14;
  undefined1 uVar15;
  ushort uVar16;
  longlong lVar17;
  size_t _Size;
  undefined8 *_Src;
  char *pcVar18;
  longlong lVar19;
  char *local_b8;
  undefined8 local_b0;
  ushort local_a8;
  undefined8 *local_a0;
  undefined8 local_98;
  ushort local_90;
  LPCWSTR local_88;
  undefined8 local_80;
  undefined2 local_78;
  char *local_70;
  undefined8 local_68;
  undefined1 local_60;
  undefined1 local_5f;
  longlong local_58;
  
  lVar17 = DAT_1800898c0;
  sVar10 = 0;
  if ((param_1 == 0) && (param_6 == 0)) {
    return;
  }
  lVar19 = param_6;
  if (param_1 != 0) {
    lVar19 = param_1;
  }
  local_98 = 0;
  local_a0 = &DAT_180089844;
  local_90 = 0x100;
  local_58 = lVar19;
  uVar6 = FUN_180006060(&local_a0,4);
  _Src = local_a0;
  if (uVar6 == 0) {
    *(undefined1 *)local_a0 = 0;
    _Size = sVar10;
  }
  else {
    *(undefined1 *)((longlong)local_a0 + 3) = 0;
    _Size = 3;
    *(undefined2 *)local_a0 = 0x5456;
    *(undefined1 *)((longlong)local_a0 + 2) = 0x54;
  }
  local_98._0_4_ = (int)_Size;
  uVar9 = FUN_18000f460((ulonglong *)&local_a0,(longlong *)(lVar17 + 0x11f8));
  if ((char)uVar9 == '\0') {
    local_90 = local_90 & 0xff00;
    if ((local_98._4_4_ < 5) && (uVar6 = FUN_180006060(&local_a0,5), _Src = local_a0, uVar6 == 0)) {
      *(undefined1 *)local_a0 = 0;
      _Size = sVar10;
    }
    else {
      *(undefined1 *)((longlong)_Src + 4) = 0;
      _Size = 4;
      *(undefined4 *)_Src = 0x4c4d5454;
    }
    local_98._0_4_ = (undefined4)_Size;
    uVar9 = FUN_18000f460((ulonglong *)&local_a0,(longlong *)(lVar17 + 0x11f8));
    if ((char)uVar9 == '\0') goto LAB_18004d6d0;
  }
  if (lVar19 != 0) {
    sVar10 = FUN_1800015f8(*(longlong **)(lVar19 + 0x60),0,0x180088100,0x1800882b8,0);
  }
  uVar6 = *(uint *)(param_2 + 1);
  local_60 = (undefined1)param_2[2];
  pvVar14 = (void *)*param_2;
  local_5f = 0;
  if ((int)uVar6 < 1) {
LAB_18004d1a2:
    local_70 = (char *)&DAT_180089844;
    local_68 = 0;
  }
  else {
    local_68._4_4_ = uVar6 + 0x10;
    local_70 = malloc((ulonglong)local_68._4_4_);
    if (local_70 == (char *)0x0) goto LAB_18004d1a2;
    local_68 = CONCAT44(local_68._4_4_,uVar6);
    local_70[uVar6] = '\0';
    memcpy(local_70,pvVar14,(ulonglong)uVar6);
  }
  FUN_18000d4f0((longlong *)&local_70,&DAT_18008acf8);
  iVar8 = (int)_Size;
  if (iVar8 == 0) {
LAB_18004d326:
    _strlwr((char *)&DAT_180089844);
    local_b0 = 0;
    local_a8 = local_90 & 0xff;
    local_b8 = (char *)&DAT_180089844;
    pcVar18 = (char *)&DAT_180089844;
  }
  else {
    uVar6 = iVar8 + 0x10;
    pcVar11 = malloc((ulonglong)uVar6);
    if (pcVar11 == (char *)0x0) goto LAB_18004d326;
    pcVar11[_Size] = '\0';
    memcpy(pcVar11,_Src,_Size);
    _strlwr(pcVar11);
    local_a8 = local_90 & 0xff;
    if (uVar6 == 0) {
      local_b0 = 0;
      local_b8 = (char *)&DAT_180089844;
      pcVar18 = (char *)&DAT_180089844;
      if (pcVar11 != (char *)&DAT_180089844) {
        free(pcVar11);
      }
    }
    else {
      local_b0 = CONCAT44(uVar6,iVar8);
      pcVar18 = pcVar11;
      local_b8 = pcVar11;
    }
  }
  FUN_18000d110((longlong *)&local_70,L"浦t汴湡g",(longlong *)&local_b8);
  if (pcVar18 != (char *)&DAT_180089844) {
    free(pcVar18);
  }
  bVar5 = true;
  bVar4 = false;
  if ((sVar10 == 0) || (bVar3 = true, *(int *)(sVar10 + 0x24) != 0)) {
    bVar3 = false;
  }
  uVar16 = 0x80;
  if (bVar3) {
    uVar16 = 0;
  }
  plVar12 = FUN_18004b480(*(longlong *)(lVar19 + 0x20),lVar19,(undefined8 **)&local_70,0,
                          uVar16 | param_5,'\x01',(longlong *)0x0);
  if (plVar12 != (longlong *)0x0) {
    *(undefined4 *)((longlong)plVar12 + 0x4c) = 4;
    uVar6 = *(uint *)(param_3 + 1);
    if (uVar6 == 0) {
      local_b8 = (char *)&DAT_180089844;
      local_b0 = 0;
      local_a8 = 0;
      FUN_18000cf30(&local_b8,param_2,"v");
      bVar5 = false;
      bVar4 = true;
      pcVar11 = local_b8;
      pcVar18 = local_70;
      uVar15 = (undefined1)local_a8;
      uVar6 = (uint)local_b0;
    }
    else {
      pvVar14 = (void *)*param_3;
      uVar15 = *(undefined1 *)(param_3 + 2);
      if (((int)uVar6 < 1) || (pcVar11 = malloc((ulonglong)(uVar6 + 0x10)), pcVar11 == (char *)0x0))
      {
        pcVar11 = (char *)&DAT_180089844;
        pcVar18 = (char *)&DAT_180089844;
        uVar6 = 0;
      }
      else {
        pcVar11[uVar6] = '\0';
        memcpy(pcVar11,pvVar14,(ulonglong)uVar6);
        pcVar18 = pcVar11;
      }
    }
    plVar1 = plVar12 + 0x11;
    *(undefined1 *)(plVar12 + 0x13) = uVar15;
    if (((int)uVar6 < 1) ||
       ((*(uint *)((longlong)plVar12 + 0x94) < uVar6 + 1 &&
        (uVar7 = FUN_180006060(plVar1,uVar6 + 1), uVar7 == 0)))) {
      *(undefined4 *)(plVar12 + 0x12) = 0;
      *(undefined1 *)*plVar1 = 0;
    }
    else {
      pvVar14 = (void *)*plVar1;
      *(uint *)(plVar12 + 0x12) = uVar6;
      *(undefined1 *)((ulonglong)uVar6 + (longlong)pvVar14) = 0;
      memcpy(pvVar14,pcVar11,(ulonglong)uVar6);
    }
    if ((bVar4) && (local_b8 != (char *)&DAT_180089844)) {
      free(local_b8);
    }
    if ((bVar5) && (pcVar18 != (char *)&DAT_180089844)) {
      free(pcVar18);
    }
    plVar1 = plVar12 + 0x14;
    *(undefined1 *)(plVar12 + 0x16) = (undefined1)local_90;
    if ((iVar8 == 0) ||
       ((*(uint *)((longlong)plVar12 + 0xac) < iVar8 + 1U &&
        (uVar6 = FUN_180006060(plVar1,iVar8 + 1U), uVar6 == 0)))) {
      *(undefined4 *)(plVar12 + 0x15) = 0;
      *(undefined1 *)*plVar1 = 0;
    }
    else {
      pvVar14 = (void *)*plVar1;
      *(int *)(plVar12 + 0x15) = iVar8;
      *(undefined1 *)(_Size + (longlong)pvVar14) = 0;
      memcpy(pvVar14,_Src,_Size);
    }
    local_88 = (LPCWSTR)&DAT_180089844;
    local_80 = 0;
    local_78 = 0;
    plVar1 = plVar12 + 0x17;
    uVar13 = FUN_18000cf30(&local_88,param_2,"tlang");
    if ((((char)uVar13 != '\0') ||
        (uVar13 = FUN_18000cf30(&local_88,param_2,"lang"), (char)uVar13 != '\0')) ||
       (uVar13 = FUN_18000cf30(&local_88,param_2,"hl"), (char)uVar13 != '\0')) {
      _strupr((char *)local_88);
      FUN_180007aa0(plVar1,local_88,(uint)local_80,(byte)local_78,0);
      uVar6 = (int)plVar12[0x18] * 2 + 4;
      if ((uVar6 <= *(uint *)((longlong)plVar12 + 0xc4)) ||
         (uVar6 = FUN_180007a20(plVar1,uVar6), uVar6 != 0)) {
        *(undefined2 *)(*plVar1 + (ulonglong)*(uint *)(plVar12 + 0x18) * 2) = 0x20;
        *(int *)(plVar12 + 0x18) = (int)plVar12[0x18] + 1;
        *(undefined2 *)(*plVar1 + (ulonglong)*(uint *)(plVar12 + 0x18) * 2) = 0;
      }
    }
    pvVar14 = (void *)FUN_180008730(0x520f);
    if (pvVar14 != (void *)0x0) {
      uVar9 = 0xffffffffffffffff;
      do {
        uVar9 = uVar9 + 1;
      } while (*(short *)((longlong)pvVar14 + uVar9 * 2) != 0);
      iVar8 = (int)uVar9;
      if (0 < iVar8) {
        uVar6 = iVar8 * 2 + ((int)plVar12[0x18] + 1) * 2;
        if ((uVar6 <= *(uint *)((longlong)plVar12 + 0xc4)) ||
           (uVar6 = FUN_180007a20(plVar1,uVar6), uVar6 != 0)) {
          _Dst = (void *)(*plVar1 + (ulonglong)*(uint *)(plVar12 + 0x18) * 2);
          *(uint *)(plVar12 + 0x18) = iVar8 + *(uint *)(plVar12 + 0x18);
          *(undefined2 *)((longlong)_Dst + (uVar9 & 0xffffffff) * 2) = 0;
          memcpy(_Dst,pvVar14,(ulonglong)(uint)(iVar8 * 2));
        }
      }
    }
    local_b0 = 0;
    local_b8 = (char *)&DAT_180089844;
    local_a8 = 0;
    FUN_18000cf30(&local_b8,param_2,"kind");
    if (((uint)local_b0 == 3) && (iVar8 = strncmp(local_b8,"asr",3), iVar8 == 0)) {
      bVar4 = true;
    }
    else {
      bVar4 = false;
    }
    if (local_b8 != (char *)&DAT_180089844) {
      free(local_b8);
    }
    if ((bVar4) &&
       ((uVar6 = (int)plVar12[0x18] * 2 + 0xe, uVar6 <= *(uint *)((longlong)plVar12 + 0xc4) ||
        (uVar6 = FUN_180007a20(plVar1,uVar6), uVar6 != 0)))) {
      puVar2 = (undefined8 *)(*plVar1 + (ulonglong)*(uint *)(plVar12 + 0x18) * 2);
      *(uint *)(plVar12 + 0x18) = *(uint *)(plVar12 + 0x18) + 6;
      *(undefined2 *)((longlong)puVar2 + 0xc) = 0;
      *puVar2 = 0x53004100280020;
      *(undefined4 *)(puVar2 + 1) = 0x290052;
    }
    if (param_6 != 0) {
      lVar17 = (longlong)*(int *)(*(longlong *)(param_6 + 0x18) + 8);
      FUN_180023bf0((longlong)plVar12,(undefined8 *)(param_6 + 200 + lVar17),
                    *(byte *)(lVar17 + 0xe0 + param_6));
    }
    if ((short)plVar12[8] == 0) {
      FUN_18001cc70(*(longlong *)(*(longlong *)(local_58 + 0x20) + 0x18),plVar12);
    }
    if (local_88 != (LPCWSTR)&DAT_180089844) {
      free(local_88);
    }
  }
  if (local_70 != (char *)&DAT_180089844) {
    free(local_70);
  }
LAB_18004d6d0:
  if (_Src != &DAT_180089844) {
    free(_Src);
  }
  return;
}


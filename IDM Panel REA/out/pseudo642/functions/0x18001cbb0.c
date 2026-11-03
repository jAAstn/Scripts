// rea decompile_all
// name: FUN_18001cbb0
// address: 0x18001cbb0
// body: available
// range: 0x18001cbb0-0x18001d004 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


longlong *
FUN_18001cbb0(longlong param_1,longlong *param_2,longlong param_3,longlong param_4,uint param_5,
             char param_6)

{
  uint uVar1;
  undefined8 *puVar2;
  bool bVar3;
  bool bVar4;
  bool bVar5;
  bool bVar6;
  uint uVar7;
  void *pvVar8;
  void *pvVar9;
  int iVar10;
  ulonglong uVar11;
  wchar_t *pwVar12;
  wchar_t *_Dst;
  wchar_t *_Dst_00;
  wchar_t *pwVar13;
  wchar_t *pwVar14;
  wchar_t *local_res10;
  wchar_t *local_68;
  
  uVar7 = *(uint *)(param_1 + 0x1194);
  pwVar13 = local_68;
  pwVar14 = local_68;
  if (param_3 == 0) {
    if (param_4 == 0) {
      pvVar9 = malloc(0x42);
      _Dst = (wchar_t *)((longlong)pvVar9 + 4);
      if (pvVar9 == (void *)0x0) {
        _Dst = (wchar_t *)0x0;
      }
      if (_Dst == (wchar_t *)0x0) {
        _Dst = &DAT_1800847c4;
        uVar11 = 0;
      }
      else {
        builtin_wcsncpy(_Dst,L"IDMNetMon64.dll",0x10);
        uVar11 = 0xf;
      }
      bVar5 = false;
      bVar4 = true;
      pwVar13 = _Dst;
    }
    else {
      uVar1 = *(uint *)(param_4 + 0x38);
      uVar11 = (ulonglong)uVar1;
      pvVar9 = *(void **)(param_4 + 0x30);
      if (0 < (int)uVar1) {
        pvVar8 = malloc((ulonglong)(uVar1 * 2 + 0x24));
        _Dst = (wchar_t *)((longlong)pvVar8 + 4);
        if (pvVar8 == (void *)0x0) {
          _Dst = (wchar_t *)0x0;
        }
        if (_Dst != (wchar_t *)0x0) {
          _Dst[uVar11] = L'\0';
          memcpy(_Dst,pvVar9,(ulonglong)(uVar1 * 2));
          bVar5 = true;
          bVar4 = false;
          pwVar14 = _Dst;
          goto LAB_18001cd4f;
        }
      }
      uVar11 = 0;
      _Dst = &DAT_1800847c4;
      bVar5 = true;
      bVar4 = false;
      pwVar14 = &DAT_1800847c4;
    }
LAB_18001cd4f:
    bVar6 = false;
    bVar3 = true;
    iVar10 = (int)uVar11;
    pwVar12 = local_68;
    if (iVar10 < 1) {
LAB_18001cd8b:
      uVar11 = 0;
      _Dst_00 = &DAT_1800847c4;
      local_res10 = _Dst_00;
    }
    else {
      pvVar9 = malloc((ulonglong)(iVar10 * 2 + 0x24));
      _Dst_00 = (wchar_t *)((longlong)pvVar9 + 4);
      if (pvVar9 == (void *)0x0) {
        _Dst_00 = (wchar_t *)0x0;
      }
      if (_Dst_00 == (wchar_t *)0x0) goto LAB_18001cd8b;
      _Dst_00[uVar11] = L'\0';
      memcpy(_Dst_00,_Dst,(ulonglong)(uint)(iVar10 * 2));
      local_res10 = _Dst_00;
    }
  }
  else {
    uVar1 = *(uint *)(param_3 + 0x400);
    uVar11 = (ulonglong)uVar1;
    pvVar9 = *(void **)(param_3 + 0x3f8);
    if ((int)uVar1 < 1) {
LAB_18001cc45:
      pwVar12 = &DAT_1800847c4;
      uVar11 = 0;
    }
    else {
      pvVar8 = malloc((ulonglong)(uVar1 * 2 + 0x24));
      pwVar12 = (wchar_t *)((longlong)pvVar8 + 4);
      if (pvVar8 == (void *)0x0) {
        pwVar12 = (wchar_t *)0x0;
      }
      if (pwVar12 == (wchar_t *)0x0) goto LAB_18001cc45;
      pwVar12[uVar11] = L'\0';
      memcpy(pwVar12,pvVar9,(ulonglong)(uVar1 * 2));
    }
    bVar6 = true;
    bVar5 = false;
    bVar4 = false;
    bVar3 = false;
    _Dst_00 = local_68;
    local_res10 = pwVar12;
  }
  *(undefined2 *)(param_2 + 2) = 0x1ff;
  iVar10 = (int)uVar11;
  if (iVar10 < 1) {
LAB_18001cded:
    *param_2 = (longlong)&DAT_1800847c4;
    param_2[1] = 0;
  }
  else {
    *(int *)((longlong)param_2 + 0xc) = iVar10 * 2 + 0x20;
    pvVar8 = malloc((ulonglong)(iVar10 * 2 + 0x24));
    pvVar9 = (void *)((longlong)pvVar8 + 4);
    if (pvVar8 == (void *)0x0) {
      pvVar9 = (void *)0x0;
    }
    *param_2 = (longlong)pvVar9;
    if (pvVar9 == (void *)0x0) goto LAB_18001cded;
    *(int *)(param_2 + 1) = iVar10;
    *(undefined2 *)((longlong)pvVar9 + uVar11 * 2) = 0;
    memcpy(pvVar9,local_res10,(ulonglong)(uint)(iVar10 * 2));
  }
  if ((bVar3) && (_Dst_00 != &DAT_1800847c4)) {
    free(_Dst_00 + -2);
  }
  if ((bVar4) && (pwVar13 != &DAT_1800847c4)) {
    free(pwVar13 + -2);
  }
  if ((bVar5) && (pwVar14 != &DAT_1800847c4)) {
    free(pwVar14 + -2);
  }
  if ((bVar6) && (pwVar12 != &DAT_1800847c4)) {
    free(pwVar12 + -2);
  }
  if ((param_5 == 0) && (param_4 != 0)) {
    param_5 = *(uint *)(param_4 + 0xcc);
  }
  if ((((param_3 != 0) || ((param_5 >> 0x14 & 1) != 0)) &&
      (iVar10 = (int)param_2[1] + -10, -1 < iVar10)) &&
     ((iVar10 = _wcsnicmp((wchar_t *)(*param_2 + (longlong)iVar10 * 2),L"chrome.exe",10),
      iVar10 == 0 && (uVar1 = *(uint *)(param_2 + 1) - 4, uVar1 < *(uint *)(param_2 + 1))))) {
    *(undefined2 *)(*param_2 + (ulonglong)uVar1 * 2) = 0x2a;
  }
  if (0x6290fff < uVar7) goto LAB_18001cf90;
  if ((param_6 != '\0') || ((param_5 >> 8 & 1) != 0)) {
    if ((*(uint *)((longlong)param_2 + 0xc) < 0x1a) &&
       (uVar7 = FUN_1800077f0(param_2,0x1a), uVar7 == 0)) {
      *(undefined4 *)(param_2 + 1) = 0;
      *(undefined2 *)*param_2 = 0;
    }
    else {
      puVar2 = (undefined8 *)*param_2;
      *(undefined4 *)(param_2 + 1) = 0xc;
      *(undefined2 *)(puVar2 + 3) = 0;
      *puVar2 = 0x62006d00640069;
      puVar2[1] = 0x6e007400620072;
      puVar2[2] = 0x6c006c0064002e;
    }
  }
  iVar10 = (int)param_2[1] + -0xb;
  if (iVar10 < 0) {
LAB_18001cf87:
    bVar4 = true;
  }
  else {
    iVar10 = _wcsnicmp((wchar_t *)(*param_2 + (longlong)iVar10 * 2),L"firefox.exe",0xb);
    bVar4 = false;
    if (iVar10 != 0) goto LAB_18001cf87;
  }
  if (!bVar4) {
    return param_2;
  }
LAB_18001cf90:
  FUN_180012450(param_2,L"|%hu:%hu:%hu:%hu:%u:%u",0x2d,
                (ulonglong)*(ushort *)(DAT_180084840 + 0x215c));
  return param_2;
}


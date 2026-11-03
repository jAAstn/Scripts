// rea decompile_all
// name: FUN_180048760
// address: 0x180048760
// body: available
// range: 0x180048760-0x180048a53 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8
FUN_180048760(undefined8 *param_1,DWORD param_2,undefined4 param_3,undefined4 param_4,
             undefined4 param_5,undefined4 param_6,undefined4 param_7,undefined4 param_8,
             longlong param_9,undefined8 param_10,undefined4 param_11)

{
  longlong lVar1;
  undefined1 auVar2 [16];
  int iVar3;
  DWORD DVar4;
  uint uVar5;
  longlong *plVar6;
  ulonglong *puVar7;
  void *pvVar8;
  wchar_t *_Str1;
  ulonglong uVar9;
  size_t _Size;
  HWND pHVar10;
  HWND hWndChildAfter;
  undefined8 uVar11;
  wchar_t *lpszClass;
  HWND pHVar12;
  int local_f8 [2];
  ulonglong local_f0;
  undefined8 *local_e8;
  int local_e0;
  undefined8 local_c8;
  undefined8 local_c0;
  DWORD local_b8;
  int local_b4;
  undefined4 local_b0;
  longlong local_a8;
  undefined4 local_a0;
  HWND local_98;
  wchar_t *local_90;
  wchar_t *local_88;
  undefined4 local_80;
  undefined4 local_7c;
  undefined4 local_78;
  undefined4 local_74;
  undefined4 local_70;
  undefined8 local_68;
  undefined4 local_60;
  uint local_58 [6];
  
  hWndChildAfter = (HWND)0x0;
  DVar4 = 0;
  local_f8[0] = 0;
  plVar6 = FUN_180009820((longlong *)&local_e8,param_2);
  puVar7 = (ulonglong *)FUN_18000efe0(local_58,plVar6,'\0');
  lVar1 = *plVar6;
  local_f0 = *puVar7;
  pHVar12 = (HWND)(local_f0 >> 0x20);
  iVar3 = (int)(local_f0 >> 0x20);
  if (0 < iVar3) {
    pvVar8 = malloc((ulonglong)(iVar3 * 2 + 0x24));
    _Str1 = (wchar_t *)((longlong)pvVar8 + 4);
    if (pvVar8 == (void *)0x0) {
      _Str1 = (wchar_t *)0x0;
    }
    if (_Str1 != (wchar_t *)0x0) {
      _Str1[(longlong)pHVar12] = L'\0';
      memcpy(_Str1,(void *)(lVar1 + (local_f0 & 0xffffffff) * 2),(ulonglong)(uint)(iVar3 * 2));
      goto LAB_180048820;
    }
  }
  _Str1 = (wchar_t *)&DAT_180089844;
  pHVar12 = hWndChildAfter;
LAB_180048820:
  if (local_e8 != &DAT_180089844) {
    free((void *)((longlong)local_e8 + -4));
  }
  if (((int)pHVar12 == 0xf) && (iVar3 = _wcsnicmp(_Str1,L"MicrosoftEdgeCP",0xf), iVar3 == 0)) {
    uVar9 = (ulonglong)param_2;
    FUN_180048e30((longlong *)&local_e8,param_2);
    uVar9 = FUN_180007e40(&local_e8,uVar9);
    if ((char)(uVar9 >> 0x18) < '\0') {
      DVar4 = FUN_180009f40(uVar9 & 0xffffffff);
    }
    else {
      iVar3 = (int)uVar9 + 8;
      FUN_18000f9d0((byte *)((longlong)local_e8 + (longlong)iVar3 * 2),local_f8,local_e0 - iVar3);
      DVar4 = 0;
    }
    if (local_e8 != &DAT_180089844) {
      free((void *)((longlong)local_e8 + -4));
    }
  }
  pHVar12 = hWndChildAfter;
  pHVar10 = hWndChildAfter;
  if (param_9 != 0) {
    pHVar12 = (HWND)0xffffffffffffffff;
    do {
      pHVar10 = pHVar12;
      pHVar12 = (HWND)((longlong)&pHVar10->unused + 1);
    } while (*(short *)(param_9 + (longlong)pHVar12 * 2) != 0);
    auVar2._8_8_ = 0;
    auVar2._0_8_ = (longlong)((int)pHVar10 + 5);
    _Size = SUB168(ZEXT816(2) * auVar2,0);
    if (SUB168(ZEXT816(2) * auVar2,8) != 0) {
      _Size = 0xffffffffffffffff;
    }
    pHVar10 = malloc(_Size);
    if (pHVar10 == (HWND)0x0) {
      param_9 = 0;
    }
  }
  local_78 = param_5;
  local_74 = param_6;
  local_68 = param_10;
  local_60 = param_11;
  local_70 = param_7;
  local_c8 = 0;
  local_c0 = 0;
  local_b4 = 0;
  local_b0 = param_8;
  local_a0 = SUB84(pHVar12,0);
  local_90 = (wchar_t *)0x0;
  local_88 = (wchar_t *)0x0;
  local_b8 = param_2;
  local_a8 = param_9;
  local_98 = pHVar10;
  local_80 = param_3;
  local_7c = param_4;
  uVar5 = FUN_180009780();
  if (uVar5 < 0x6020000) {
    EnumWindows(FUN_180048400,(LPARAM)&local_c8);
  }
  else {
    iVar3 = 1000;
    if ((DVar4 != 0) || (lpszClass = (wchar_t *)hWndChildAfter, local_f8[0] != 0)) {
      local_b4 = local_f8[0];
      lpszClass = L"ApplicationFrameWindow";
      local_90 = L"Windows.UI.Core.CoreWindow";
      local_88 = L"Microsoft Edge";
      local_b8 = DVar4;
    }
    do {
      if ((iVar3 == 0) ||
         (hWndChildAfter = FindWindowExW((HWND)0x0,hWndChildAfter,lpszClass,(LPCWSTR)0x0),
         hWndChildAfter == (HWND)0x0)) break;
      uVar11 = FUN_180048400(hWndChildAfter,&local_c8);
      iVar3 = iVar3 + -1;
    } while ((int)uVar11 != 0);
  }
  if (pHVar10 != (HWND)0x0) {
    free(pHVar10);
  }
  *param_1 = local_c8;
  if ((local_c0._4_4_ == 1) && (3 < (uint)local_c0)) {
    uVar11 = 1;
  }
  else {
    uVar11 = 0;
  }
  if (_Str1 != (wchar_t *)&DAT_180089844) {
    free(_Str1 + -2);
  }
  return uVar11;
}


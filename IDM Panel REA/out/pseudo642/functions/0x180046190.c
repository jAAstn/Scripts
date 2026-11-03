// rea decompile_all
// name: FUN_180046190
// address: 0x180046190
// body: available
// range: 0x180046190-0x180046547 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


HWND FUN_180046190(DWORD param_1)

{
  WCHAR WVar1;
  undefined1 auVar2 [16];
  undefined1 auVar3 [16];
  ulonglong uVar4;
  HWND hWndParent;
  bool bVar5;
  DWORD DVar6;
  uint uVar7;
  int iVar8;
  BOOL BVar9;
  HWND pHVar10;
  undefined7 extraout_var;
  size_t sVar11;
  undefined7 extraout_var_00;
  LPWSTR pWVar12;
  HWND pHVar13;
  HWND local_98;
  DWORD local_90;
  ulonglong local_88;
  undefined2 local_80;
  HWND local_78;
  DWORD local_70;
  ulonglong local_68;
  ushort local_60;
  HWND local_58;
  LPWSTR pWStack_50;
  void *local_48;
  ulonglong local_40;
  undefined1 local_38;
  
  DVar6 = FUN_180047430(param_1);
  local_98 = (HWND)0x0;
  local_58 = (HWND)0x0;
  pWStack_50 = (LPWSTR)0x0;
  local_88 = 1;
  local_80 = 0;
  local_78 = (HWND)0x0;
  local_68 = 1;
  local_60 = 0;
  local_48 = (void *)0x0;
  local_40 = 0;
  local_38 = 0;
  local_90 = param_1;
  local_70 = DVar6;
  uVar7 = FUN_180009540();
  if (uVar7 < 0x6020000) {
    EnumWindows(FUN_180045f40,(LPARAM)&local_98);
  }
  else {
    pHVar10 = FindWindowExW((HWND)0x0,(HWND)0x0,(LPCWSTR)0x0,(LPCWSTR)0x0);
    iVar8 = 1000;
    while (((pHVar10 != (HWND)0x0 && (iVar8 != 0)) &&
           (bVar5 = FUN_180045f40(pHVar10,(longlong *)&local_98),
           (int)CONCAT71(extraout_var,bVar5) != 0))) {
      pHVar10 = FindWindowExW((HWND)0x0,pHVar10,(LPCWSTR)0x0,(LPCWSTR)0x0);
      iVar8 = iVar8 + -1;
    }
  }
  hWndParent = local_78;
  pHVar10 = local_98;
  pHVar13 = pHVar10;
  if (local_98 == (HWND)0x0) {
    if (local_78 == (HWND)0x0) {
      local_70 = 0;
      pHVar10 = FindWindowExW((HWND)0x0,(HWND)0x0,L"ApplicationFrameWindow",(LPCWSTR)0x0);
      iVar8 = 1000;
      while (((pHVar10 != (HWND)0x0 && (iVar8 != 0)) &&
             (BVar9 = EnumChildWindows(pHVar10,FUN_180045f40,(LPARAM)&local_98), BVar9 != 0))) {
        pHVar10 = FindWindowExW((HWND)0x0,pHVar10,L"ApplicationFrameWindow",(LPCWSTR)0x0);
        iVar8 = iVar8 + -1;
      }
      if (local_98 != (HWND)0x0) {
        pHVar13 = pHVar10;
      }
    }
    else {
      local_60 = CONCAT11(local_60._1_1_,1);
      local_78 = (HWND)0x0;
      local_70 = param_1;
      EnumChildWindows(hWndParent,FUN_180045f40,(LPARAM)&local_98);
      pHVar13 = local_98;
      if (local_98 == (HWND)0x0) {
        if (local_78 != (HWND)0x0) {
          local_70 = 0;
          pHVar10 = local_78;
          local_90 = DVar6;
          do {
            bVar5 = FUN_180045f40(pHVar10,(longlong *)&local_98);
            if ((int)CONCAT71(extraout_var_00,bVar5) == 0) break;
            pHVar10 = GetParent(pHVar10);
          } while (pHVar10 != (HWND)0x0);
          pHVar13 = local_98;
          if (local_98 != (HWND)0x0) goto LAB_1800464f5;
        }
        local_78 = (HWND)0x0;
        local_98 = (HWND)0x0;
        local_88 = 0;
        local_68 = 0;
        local_60 = local_60 & 0xff00;
        local_58 = hWndParent;
        local_90 = DVar6;
        local_70 = param_1;
        EnumWindows(FUN_180045f40,(LPARAM)&local_98);
        pHVar13 = local_98;
      }
    }
  }
  else {
    iVar8 = GetWindowTextLengthW(local_98);
    local_40 = (longlong)iVar8 + 0x14;
    auVar2._8_8_ = 0;
    auVar2._0_8_ = local_40;
    sVar11 = SUB168(ZEXT816(2) * auVar2,0);
    if (SUB168(ZEXT816(2) * auVar2,8) != 0) {
      sVar11 = 0xffffffffffffffff;
    }
    pWStack_50 = malloc(sVar11);
    auVar3._8_8_ = 0;
    auVar3._0_8_ = local_40;
    sVar11 = SUB168(ZEXT816(2) * auVar3,0);
    if (SUB168(ZEXT816(2) * auVar3,8) != 0) {
      sVar11 = 0xffffffffffffffff;
    }
    local_48 = malloc(sVar11);
    if (pWStack_50 == (LPWSTR)0x0) goto LAB_180046504;
    if (local_48 != (void *)0x0) {
      iVar8 = GetWindowTextW(pHVar10,pWStack_50,(int)local_40);
      local_88 = (ulonglong)iVar8;
      if (iVar8 != 0) {
        pWVar12 = pWStack_50;
        if (pWStack_50 != (LPWSTR)0xffffffffffffffff) {
          while (WVar1 = *pWVar12, WVar1 != L'\0') {
            DVar6 = 0;
            if ((WVar1 != L' ') && (DVar6 = 1, WVar1 != L'\t')) {
              DVar6 = 0xffffffff;
            }
            if (((int)DVar6 < 0) || (pWVar12 = pWVar12 + 1, pWVar12 == (LPWSTR)0xffffffffffffffff))
            break;
          }
        }
        uVar4 = local_88;
        if (((longlong)pWVar12 - (longlong)pWStack_50 >> 1 & 0xffffffffU) < local_88) {
          do {
            local_68 = uVar4 - 1;
            if (local_68 == 0) break;
            iVar8 = wcsncmp(pWStack_50 + local_68,L" - ",3);
            uVar4 = local_68;
          } while (iVar8 != 0);
          local_78 = (HWND)0x0;
          local_98 = (HWND)0x0;
          local_70 = 0;
          if (local_68 != 0) {
            local_70 = param_1;
          }
          EnumChildWindows(pHVar10,FUN_180045f40,(LPARAM)&local_98);
          pHVar13 = local_98;
          if ((local_98 == (HWND)0x0) && (pHVar13 = pHVar10, local_78 != (HWND)0x0)) {
            pHVar13 = local_78;
          }
        }
      }
    }
  }
LAB_1800464f5:
  if (pWStack_50 != (LPWSTR)0x0) {
    free(pWStack_50);
  }
LAB_180046504:
  if (local_48 != (void *)0x0) {
    free(local_48);
  }
  return pHVar13;
}


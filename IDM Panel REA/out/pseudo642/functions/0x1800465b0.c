// rea decompile_all
// name: FUN_1800465b0
// address: 0x1800465b0
// body: available
// range: 0x1800465b0-0x18004690f inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_1800465b0(HWND param_1,undefined8 *param_2)

{
  float fVar1;
  longlong lVar2;
  int iVar3;
  BOOL BVar4;
  int iVar5;
  HWND hWndChildAfter;
  longlong lVar6;
  longlong *plVar7;
  uint uVar8;
  DWORD local_res10 [2];
  tagWINDOWINFO local_58;
  
  if ((*(int *)(param_2 + 2) != 0) &&
     (GetWindowThreadProcessId(param_1,local_res10), local_res10[0] != *(DWORD *)(param_2 + 2))) {
    return 1;
  }
  if ((*(int *)(param_2 + 0xd) != 0) && (iVar3 = *(int *)(param_2 + 0xd) + -1, -1 < iVar3)) {
    lVar6 = (longlong)iVar3;
    plVar7 = (longlong *)(param_2[0xc] + lVar6 * 8);
    do {
      if (param_1 == (HWND)*plVar7) {
        return 1;
      }
      plVar7 = plVar7 + -1;
      lVar6 = lVar6 + -1;
    } while (-1 < lVar6);
  }
  local_58.cbSize = 0x3c;
  BVar4 = GetWindowInfo(param_1,&local_58);
  if (BVar4 == 0) {
    return 1;
  }
  if ((local_58.dwStyle & 0x10000000) == 0) {
    return 1;
  }
  if ((local_58.dwExStyle & 0x8000080) != 0) {
    return 1;
  }
  BVar4 = IsRectEmpty(&local_58.rcWindow);
  if (BVar4 != 0) {
    return 1;
  }
  iVar3 = GetWindowTextLengthW(param_1);
  if (iVar3 == 0) {
    return 1;
  }
  if ((param_2[7] != 0) || (param_2[8] != 0)) {
    iVar3 = 100;
    hWndChildAfter = (HWND)0x0;
    while( true ) {
      iVar3 = iVar3 + -1;
      hWndChildAfter = FindWindowExW(param_1,hWndChildAfter,(LPCWSTR)param_2[7],(LPCWSTR)param_2[8])
      ;
      if (hWndChildAfter == (HWND)0x0) {
        return 1;
      }
      if ((*(int *)((longlong)param_2 + 0x14) == 0) ||
         (GetWindowThreadProcessId(hWndChildAfter,local_res10),
         local_res10[0] == *(DWORD *)((longlong)param_2 + 0x14))) break;
      if (iVar3 == 0) {
        return 1;
      }
    }
    if (iVar3 < 0) {
      return 1;
    }
  }
  iVar3 = *(int *)(param_2 + 3);
  local_58.dwWindowStatus._0_1_ = (byte)local_58.dwWindowStatus & 1;
  if ((local_58.dwStyle & 0x20000000) == 0) {
    if (iVar3 == -2) {
      return 1;
    }
    uVar8 = (byte)local_58.dwWindowStatus ^ 1;
    if (-1 < iVar3) {
      uVar8 = (uint)(byte)local_58.dwWindowStatus;
    }
    uVar8 = uVar8 * 2 + 1;
    if ((iVar3 == 1) && ((byte)local_58.dwWindowStatus != 0)) {
      uVar8 = uVar8 | 8;
    }
    fVar1 = *(float *)(param_2 + 0xb);
    if ((fVar1 == 0.0) || (fVar1 == 1.0)) {
      if (((*(int *)(param_2 + 9) != 0) &&
          ((*(int *)(param_2 + 10) != local_58.rcWindow.left ||
           (*(int *)(param_2 + 9) != local_58.rcWindow.right - local_58.rcWindow.left)))) ||
         ((*(int *)((longlong)param_2 + 0x4c) != 0 &&
          ((*(int *)((longlong)param_2 + 0x54) != local_58.rcWindow.top ||
           (*(int *)((longlong)param_2 + 0x4c) != local_58.rcWindow.bottom - local_58.rcWindow.top))
          )))) goto LAB_180046874;
    }
    else if (((*(int *)(param_2 + 9) != 0) &&
             ((1.0 < ABS((float)local_58.rcWindow.left * (1.0 / fVar1) -
                         (float)*(int *)(param_2 + 10)) ||
              (2.0 < ABS((float)(local_58.rcWindow.right - local_58.rcWindow.left) * (1.0 / fVar1) -
                         (float)*(int *)(param_2 + 9)))))) ||
            ((*(int *)((longlong)param_2 + 0x4c) != 0 &&
             ((1.0 < ABS((float)local_58.rcWindow.top * (1.0 / fVar1) -
                         (float)*(int *)((longlong)param_2 + 0x54)) ||
              (2.0 < ABS((float)(local_58.rcWindow.bottom - local_58.rcWindow.top) * (1.0 / fVar1) -
                         (float)*(int *)((longlong)param_2 + 0x4c)))))))) goto LAB_180046874;
    uVar8 = uVar8 | 4;
  }
  else {
    if (iVar3 == 1) {
      return 1;
    }
    uVar8 = 9;
    if (iVar3 != -2) {
      uVar8 = 1;
    }
  }
LAB_180046874:
  if (param_2[4] != 0) {
    iVar3 = GetWindowTextW(param_1,(LPWSTR)param_2[6],*(int *)(param_2 + 5) + 4);
    if (((int)*(uint *)(param_2 + 5) <= iVar3) &&
       (iVar5 = wcsncmp((wchar_t *)param_2[4],(wchar_t *)param_2[6],
                        (ulonglong)*(uint *)(param_2 + 5)), iVar5 == 0)) {
      iVar5 = *(int *)(param_2 + 5);
      lVar6 = (longlong)iVar5;
      if ((iVar3 <= iVar5) ||
         ((((iVar5 + 3 <= iVar3 && (lVar2 = param_2[6], *(short *)(lVar2 + lVar6 * 2) == 0x20)) &&
           (*(short *)(lVar2 + 2 + lVar6 * 2) == 0x2d)) &&
          (*(short *)(lVar2 + 4 + lVar6 * 2) == 0x20)))) {
        uVar8 = uVar8 | 0x10;
      }
    }
  }
  if (*(uint *)(param_2 + 1) <= uVar8) {
    if (*(uint *)(param_2 + 1) < uVar8) {
      *(uint *)(param_2 + 1) = uVar8;
      *param_2 = param_1;
      *(undefined4 *)((longlong)param_2 + 0xc) = 1;
    }
    else {
      *(int *)((longlong)param_2 + 0xc) = *(int *)((longlong)param_2 + 0xc) + 1;
    }
  }
  return 1;
}


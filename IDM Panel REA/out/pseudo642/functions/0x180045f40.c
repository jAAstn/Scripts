// rea decompile_all
// name: FUN_180045f40
// address: 0x180045f40
// body: available
// range: 0x180045f40-0x180046184 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


bool FUN_180045f40(HWND param_1,longlong *param_2)

{
  char cVar1;
  DWORD DVar2;
  HWND pHVar3;
  longlong *plVar4;
  BOOL BVar5;
  int iVar6;
  uint uVar7;
  HWND pHVar8;
  int iVar9;
  bool bVar10;
  char cVar11;
  char *pcVar12;
  char local_res10 [8];
  char local_res18 [8];
  DWORD local_res20 [2];
  tagWINDOWINFO local_78;
  
  GetWindowThreadProcessId(param_1,local_res20);
  if ((((char)param_2[0xc] == '\0') && (*param_2 != 0)) ||
     (local_res20[0] != *(DWORD *)(param_2 + 1))) {
    local_res10[0] = '\0';
  }
  else {
    local_res10[0] = '\x01';
  }
  if ((((char)param_2[0xc] == '\0') && (param_2[4] != 0)) ||
     (local_res20[0] != *(DWORD *)(param_2 + 5))) {
    bVar10 = false;
  }
  else {
    bVar10 = true;
  }
  if (((local_res10[0] == '\0') && (!bVar10)) ||
     ((pHVar3 = (HWND)param_2[8], pHVar3 != (HWND)0x0 &&
      (pHVar8 = GetAncestor(param_1,3), pHVar8 != pHVar3)))) {
    bVar10 = true;
  }
  else {
    iVar9 = 1;
    local_78.cbSize = 0x3c;
    local_78.atomWindowType = 0;
    cVar11 = local_res10[0];
    do {
      pcVar12 = local_res10;
      plVar4 = param_2;
      if (iVar9 == 0) {
        pcVar12 = local_res18;
        plVar4 = param_2 + 4;
      }
      DVar2 = *(DWORD *)(plVar4 + 1);
      *pcVar12 = '\0';
      if ((local_res20[0] == DVar2) && ((*plVar4 == 0 || ((char)param_2[0xc] != '\0')))) {
        if (local_78.atomWindowType == 0) {
          BVar5 = GetWindowInfo(param_1,&local_78);
          if (BVar5 == 0) goto LAB_180046132;
          if (((((local_78.dwStyle >> 0x1c & 1) == 0) || ((int)local_78.dwStyle < 0)) ||
              ((local_78.dwExStyle & 0x8000080) != 0)) ||
             (BVar5 = IsRectEmpty(&local_78.rcWindow), BVar5 != 0)) {
            cVar11 = '\0';
          }
          else {
            cVar11 = '\x01';
          }
        }
        if ((char)plVar4[3] == '\0') {
          if (cVar11 == '\0') goto LAB_180046132;
          if (plVar4[2] != 0) {
            iVar6 = GetWindowTextLengthW(param_1);
            if ((ulonglong)(longlong)iVar6 < (ulonglong)plVar4[2]) goto LAB_180046132;
            if (param_2[9] != 0) {
              uVar7 = GetWindowTextW(param_1,(LPWSTR)param_2[10],(int)param_2[0xb]);
              iVar6 = wcsncmp((wchar_t *)param_2[9],(wchar_t *)param_2[10],(ulonglong)uVar7);
              if (((longlong)(int)uVar7 != plVar4[2]) || (iVar6 != 0)) goto LAB_180046132;
            }
          }
        }
        cVar1 = *(char *)((longlong)plVar4 + 0x19);
        *plVar4 = (longlong)param_1;
        *pcVar12 = '\x01';
        if ((cVar1 != '\0') &&
           (((local_78.dwStyle & 0x40000000) == 0 &&
            (BVar5 = EnumChildWindows(param_1,FUN_180045f40,(LPARAM)param_2), BVar5 == 0)))) {
          return false;
        }
      }
LAB_180046132:
      iVar9 = iVar9 + -1;
    } while (-1 < iVar9);
    bVar10 = (char)param_2[0xc] != '\0' || local_res10[0] == '\0';
  }
  return bVar10;
}


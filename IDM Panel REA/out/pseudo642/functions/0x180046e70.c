// rea decompile_all
// name: FUN_180046e70
// address: 0x180046e70
// body: available
// range: 0x180046e70-0x180047189 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


/* WARNING: Function: __chkstk replaced with injection: alloca_probe */

undefined8 * FUN_180046e70(undefined8 *param_1,DWORD param_2,undefined8 param_3)

{
  wchar_t *_Str1;
  void *_Dst;
  BOOL BVar1;
  int iVar2;
  uint uVar3;
  uint uVar4;
  HANDLE hProcess;
  ulonglong uVar5;
  SIZE_T nSize;
  bool bVar6;
  ulonglong local_res8;
  undefined8 local_res18;
  LPCVOID local_res20;
  undefined1 local_2728 [8];
  LPCVOID local_2720;
  undefined1 local_26f8 [72];
  uint local_26b0;
  LPCVOID local_2678;
  uint local_2468;
  uint local_2308;
  undefined1 local_22f8 [16];
  uint local_22e8;
  LPCVOID local_22d8;
  wchar_t local_2028 [4096];
  
  *(undefined2 *)(param_1 + 2) = 0xff;
  bVar6 = DAT_180084828 == (code *)0x0;
  *param_1 = &DAT_1800847c4;
  param_1[1] = 0;
  if (bVar6) {
    return param_1;
  }
  local_res18 = param_3;
  hProcess = OpenProcess(0x410,0,param_2);
  if (hProcess == (HANDLE)0x0) {
    return param_1;
  }
  BVar1 = IsWow64Process(hProcess,(PBOOL)&local_res18);
  if (BVar1 != 0) {
    if ((int)local_res18 == 0) {
      iVar2 = (*DAT_180084828)(hProcess,0,local_2728,0x30,0);
      if ((((iVar2 != 0) || (local_2720 == (LPCVOID)0x0)) ||
          (BVar1 = ReadProcessMemory(hProcess,local_2720,local_22f8,0x2c8,(SIZE_T *)0x0), BVar1 == 0
          )) || (BVar1 = ReadProcessMemory(hProcess,local_22d8,local_26f8,0x3f8,(SIZE_T *)0x0),
                BVar1 == 0)) goto LAB_18004717f;
      local_res20 = local_2678;
      local_2468 = local_2308;
    }
    else {
      iVar2 = (*DAT_180084828)(hProcess,0x1a,&local_res20,8);
      if (((iVar2 != 0) ||
          (BVar1 = ReadProcessMemory(hProcess,local_res20,local_22f8,0x2ac,&local_res8), BVar1 == 0)
          ) || (BVar1 = ReadProcessMemory(hProcess,(LPCVOID)(ulonglong)local_22e8,local_26f8,0x298,
                                          &local_res8), BVar1 == 0)) goto LAB_18004717f;
      local_res20 = (LPCVOID)(ulonglong)local_26b0;
    }
    local_res8 = (ulonglong)local_2468;
    uVar3 = FUN_180009540();
    if (uVar3 < 0x6000000) {
      nSize = 0x1000;
    }
    else {
      nSize = 0x2000;
      if (local_res8 < 0x2000) {
        nSize = local_res8;
      }
    }
    local_res8 = nSize;
    BVar1 = ReadProcessMemory(hProcess,local_res20,local_2028,nSize,&local_res8);
    if (BVar1 != 0) {
      CloseHandle(hProcess);
      uVar5 = local_res8 >> 1;
      _Str1 = local_2028;
      while( true ) {
        if (local_2028 + (uVar5 & 0xffffffff) <= _Str1) {
          return param_1;
        }
        if (*_Str1 == L'\0') break;
        uVar3 = FUN_18000111c(_Str1,(longlong)(local_2028 + (uVar5 & 0xffffffff)) - (longlong)_Str1
                                    >> 1 & 0xffffffff);
        if (((0x17 < uVar3) &&
            (iVar2 = _wcsnicmp(_Str1,L"IDM_BROWSER_INTEGRATION",0x17), iVar2 == 0)) &&
           (_Str1[0x17] == L'=')) {
          uVar3 = uVar3 - 0x18;
          if (0 < (int)uVar3) {
            uVar4 = uVar3 * 2 + 2;
            if ((uVar4 <= *(uint *)((longlong)param_1 + 0xc)) ||
               (uVar4 = FUN_1800077f0(param_1,uVar4), uVar4 != 0)) {
              _Dst = (void *)*param_1;
              *(uint *)(param_1 + 1) = uVar3;
              *(undefined2 *)((longlong)_Dst + (ulonglong)uVar3 * 2) = 0;
              memcpy(_Dst,_Str1 + 0x18,(ulonglong)(uVar3 * 2));
              return param_1;
            }
          }
          *(undefined4 *)(param_1 + 1) = 0;
          *(undefined2 *)*param_1 = 0;
          return param_1;
        }
        _Str1 = _Str1 + (uVar3 + 1);
      }
      return param_1;
    }
  }
LAB_18004717f:
  CloseHandle(hProcess);
  return param_1;
}


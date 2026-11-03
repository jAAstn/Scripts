// rea decompile_all
// name: FUN_180014840
// address: 0x180014840
// body: available
// range: 0x180014840-0x180014baa inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


LSTATUS FUN_180014840(byte param_1,undefined8 param_2,undefined8 *param_3)

{
  short *psVar1;
  LSTATUS LVar2;
  LSTATUS LVar3;
  uint uVar4;
  __time64_t _Var5;
  void *pvVar6;
  BSTR pOVar7;
  uint uVar8;
  wchar_t *pwVar9;
  uint local_res10 [2];
  DWORD local_res20 [2];
  undefined4 local_78 [2];
  HKEY local_70;
  HKEY local_68;
  short *local_60;
  undefined8 local_58;
  undefined2 local_50;
  wchar_t *local_48;
  undefined8 local_40;
  undefined2 local_38;
  
  LVar3 = 0;
  local_70 = (HKEY)0x0;
  local_68 = (HKEY)0x0;
  local_res10[0] = 0;
  LVar2 = RegOpenKeyExW((HKEY)0xffffffff80000001,L"SOFTWARE\\DownloadManager",0,0x2001b,&local_70);
  if ((LVar2 == 0) &&
     (LVar2 = RegCreateKeyExW(local_70,L"ConfigTime",0,(LPWSTR)0x0,0,0x2001b,
                              (LPSECURITY_ATTRIBUTES)0x0,&local_68,(LPDWORD)0x0), LVar2 == 0)) {
    local_res20[0] = 4;
    RegQueryValueExW(local_70,L"RecordTraffic",(LPDWORD)0x0,(LPDWORD)0x0,(LPBYTE)local_res10,
                     local_res20);
    uVar4 = local_res10[0];
    if (param_1 == 0) {
      uVar4 = (uint)(local_res10[0] == 0);
    }
    if (uVar4 == 0) {
      local_res10[0] = (uint)param_1;
      LVar2 = RegSetValueExW(local_70,L"RecordTraffic",0,4,(BYTE *)local_res10,4);
      if (LVar2 == 0) {
        _Var5 = _time64((__time64_t *)0x0);
        local_78[0] = (int)_Var5;
        LVar2 = RegSetValueExW(local_68,(LPCWSTR)0x0,0,4,(BYTE *)local_78,4);
        if (LVar2 == 0) {
          if ((param_1 == 0) && (param_3 != (undefined8 *)0x0)) {
            local_58 = 0;
            local_60 = (short *)&DAT_180089844;
            local_50 = 0x1ff;
            FUN_180007a20(&local_60,0x20a);
            psVar1 = local_60;
            uVar4 = local_58._4_4_;
            local_res20[0] = local_58._4_4_;
            LVar3 = RegQueryValueExW(local_70,L"AppDataIDMFolder",(LPDWORD)0x0,(LPDWORD)0x0,
                                     (LPBYTE)local_60,local_res20);
            if (LVar3 != 0) {
              if (psVar1 != (short *)&DAT_180089844) {
                free(psVar1 + -2);
              }
              goto LAB_180014b59;
            }
            if (((uVar4 == 0) ||
                (uVar8 = local_res20[0] >> 1, uVar4 - 1 >> 1 <= local_res20[0] >> 1)) &&
               (uVar8 = uVar4 - 1 >> 1, uVar4 == 0)) {
              uVar8 = 0;
            }
            uVar4 = FUN_18000111c(psVar1,(ulonglong)uVar8);
            local_58 = CONCAT44(local_58._4_4_,uVar4);
            local_38 = 0xff;
            local_40._4_4_ = 0x36;
            psVar1[uVar4] = 0;
            pvVar6 = malloc(0x3a);
            pwVar9 = (wchar_t *)((longlong)pvVar6 + 4);
            if (pvVar6 == (void *)0x0) {
              pwVar9 = (wchar_t *)0x0;
            }
            if (pwVar9 == (wchar_t *)0x0) {
              local_48 = (wchar_t *)&DAT_180089844;
              local_40 = 0;
              FUN_18000ec00((longlong *)&local_60,&local_48);
            }
            else {
              builtin_wcsncpy(pwVar9,L"Traffic.log",0xc);
              local_40 = CONCAT44(local_40._4_4_,0xb);
              local_48 = pwVar9;
              FUN_18000ec00((longlong *)&local_60,&local_48);
              if (pwVar9 != (wchar_t *)&DAT_180089844) {
                free(pwVar9 + -2);
              }
            }
            pOVar7 = FUN_180008230(&local_60,(BSTR)0x0);
            *param_3 = pOVar7;
            if (local_60 != (short *)&DAT_180089844) {
              free(local_60 + -2);
            }
          }
          LVar3 = 0;
          goto LAB_180014b59;
        }
      }
    }
    else {
      LVar2 = 0x426;
      if (param_1 != 0) goto LAB_180014b59;
    }
  }
  LVar3 = LVar2;
  if (((param_1 != 0) && (local_res10[0] != 0)) && (local_70 != (HKEY)0x0)) {
    local_res10[0] = 0;
    RegSetValueExW(local_70,L"RecordTraffic",0,4,(BYTE *)local_res10,4);
  }
LAB_180014b59:
  if (local_68 != (HKEY)0x0) {
    RegCloseKey(local_68);
  }
  if (local_70 != (HKEY)0x0) {
    RegCloseKey(local_70);
  }
  return LVar3;
}


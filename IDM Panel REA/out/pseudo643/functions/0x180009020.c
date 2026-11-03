// rea decompile_all
// name: FUN_180009020
// address: 0x180009020
// body: available
// range: 0x180009020-0x18000913d inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_180009020(undefined2 param_1,HKEY param_2,undefined1 param_3)

{
  LSTATUS LVar1;
  undefined4 extraout_var;
  wchar_t *pwVar2;
  longlong lVar3;
  undefined4 extraout_var_00;
  ulonglong uVar4;
  ushort uVar5;
  wchar_t *pwVar6;
  DWORD local_res8 [2];
  ushort local_res10 [4];
  DWORD local_res18 [4];
  wchar_t local_228 [259];
  undefined2 local_22;
  
  local_res18[0] = CONCAT31(local_res18[0]._1_3_,param_3);
  local_res8[0] = CONCAT22(local_res8[0]._2_2_,param_1);
  pwVar6 = (wchar_t *)0x0;
  uVar5 = 0;
  if (param_2 != (HKEY)0x0) {
    local_res18[0] = 0x208;
    pwVar6 = L"Languages\\IDM_*.LNG";
    LVar1 = RegQueryValueExW(param_2,L"ExePath",(LPDWORD)0x0,(LPDWORD)0x0,(LPBYTE)local_228,
                             local_res18);
    uVar4 = CONCAT44(extraout_var,LVar1);
    if (LVar1 == 0) {
      pwVar2 = wcsrchr(local_228,L'\\');
      if (pwVar2 != (wchar_t *)0x0) {
        pwVar2[1] = L'\0';
        pwVar6 = local_228;
        lVar3 = FUN_18000111c(local_228,0x104);
        wcsncat(local_228,L"Languages\\IDM_*.LNG",0x103 - lVar3);
        local_22 = 0;
      }
      local_res8[0] = 4;
      LVar1 = RegQueryValueExW(param_2,L"LanguageID",(LPDWORD)0x0,(LPDWORD)0x0,(LPBYTE)local_res10,
                               local_res8);
      uVar4 = CONCAT44(extraout_var_00,LVar1);
      uVar5 = local_res10[0];
      if (LVar1 == 0) goto LAB_18000911b;
    }
    return uVar4 & 0xffffffffffffff00;
  }
LAB_18000911b:
  uVar4 = FUN_180008f40(uVar5,pwVar6);
  return uVar4;
}


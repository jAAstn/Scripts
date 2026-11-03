// rea decompile_all
// name: FUN_18001b640
// address: 0x18001b640
// body: available
// range: 0x18001b640-0x18001b77f inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_18001b640(longlong param_1,undefined1 param_2)

{
  PHKEY phkResult;
  LSTATUS LVar1;
  ulonglong uVar2;
  undefined4 extraout_var;
  undefined4 extraout_var_00;
  ulonglong uVar3;
  DWORD local_res8 [2];
  uint local_res10 [2];
  
  local_res10[0] = CONCAT31(local_res10[0]._1_3_,param_2);
  if (*(short *)(param_1 + 0x1192) == 0) {
    *(undefined2 *)(param_1 + 0x1192) = 100;
  }
  uVar2 = FUN_180009780();
  if (0x9ffffff < (uint)uVar2) {
    phkResult = (PHKEY)(param_1 + 0x2228);
    if (*phkResult != (HKEY)0x0) {
      RegCloseKey(*phkResult);
      *phkResult = (HKEY)0x0;
    }
    LVar1 = RegOpenKeyExW((HKEY)0xffffffff80000001,L"SOFTWARE\\Microsoft\\Accessibility",0,0x20019,
                          phkResult);
    uVar2 = CONCAT44(extraout_var,LVar1);
    if (LVar1 == 0) {
      if (*(HANDLE *)(param_1 + 0x2218) != (HANDLE)0x0) {
        RegNotifyChangeKeyValue(*phkResult,0,4,*(HANDLE *)(param_1 + 0x2218),1);
      }
      local_res8[0] = 4;
      LVar1 = RegQueryValueExW(*phkResult,L"TextScaleFactor",(LPDWORD)0x0,(LPDWORD)0x0,
                               (LPBYTE)local_res10,local_res8);
      uVar2 = CONCAT44(extraout_var_00,LVar1);
      if (((LVar1 == 0) && (uVar2 = (ulonglong)(local_res10[0] - 100), local_res10[0] - 100 < 0x97))
         && (uVar2 = (ulonglong)*(ushort *)(param_1 + 0x1192),
            local_res10[0] != *(ushort *)(param_1 + 0x1192))) {
        uVar2 = *(ulonglong *)(param_1 + 0x2230);
        *(short *)(param_1 + 0x1192) = (short)local_res10[0];
        uVar3 = (longlong)*(int *)(param_1 + 0x2238) * 0x20 + uVar2;
        for (; uVar2 < uVar3; uVar2 = uVar2 + 0x20) {
          *(uint *)(uVar2 + 0x14) = local_res10[0] * *(int *)(uVar2 + 0x10);
        }
        return CONCAT71((int7)(uVar2 >> 8),1);
      }
    }
  }
  return uVar2 & 0xffffffffffffff00;
}


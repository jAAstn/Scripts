// rea decompile_all
// name: FUN_18001c4e0
// address: 0x18001c4e0
// body: available
// range: 0x18001c4e0-0x18001c6c3 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_18001c4e0(undefined8 param_1,LPVOID param_2)

{
  longlong lVar1;
  LONG LVar2;
  UINT UVar3;
  HANDLE pvVar4;
  ulonglong uVar5;
  int iVar6;
  undefined8 local_res8;
  int local_res10 [2];
  LONG local_res18 [2];
  LONG local_res20 [2];
  
  iVar6 = 0;
  local_res8 = param_1;
  SafeArrayGetLBound(*(SAFEARRAY **)((longlong)param_2 + 0x48),1,local_res10);
  SafeArrayGetUBound(*(SAFEARRAY **)((longlong)param_2 + 0x48),1,(LONG *)&local_res8);
  if (0 < ((int)local_res8 - local_res10[0]) + 1) {
    do {
      local_res18[0] = 0;
      SafeArrayGetLBound(*(SAFEARRAY **)((longlong)param_2 + 0x48),1,local_res18);
      LVar2 = local_res18[0];
      if (local_res18[0] <= iVar6) {
        local_res20[0] = 0;
        SafeArrayGetUBound(*(SAFEARRAY **)((longlong)param_2 + 0x48),1,local_res20);
      }
      if (*(longlong *)
           ((longlong)(*(SAFEARRAY **)((longlong)param_2 + 0x48))->pvData +
           (longlong)(iVar6 - LVar2) * 8) != 0) {
        local_res18[0] = 0;
        SafeArrayGetLBound(*(SAFEARRAY **)((longlong)param_2 + 0x48),1,local_res18);
        LVar2 = local_res18[0];
        if (local_res18[0] <= iVar6) {
          local_res20[0] = 0;
          SafeArrayGetUBound(*(SAFEARRAY **)((longlong)param_2 + 0x48),1,local_res20);
        }
        UVar3 = SysStringLen(*(BSTR *)(*(longlong *)(*(longlong *)((longlong)param_2 + 0x48) + 0x10)
                                      + (longlong)(iVar6 - LVar2) * 8));
        if (UVar3 == 0) {
          local_res18[0] = 0;
          SafeArrayGetLBound(*(SAFEARRAY **)((longlong)param_2 + 0x48),1,local_res18);
          LVar2 = local_res18[0];
          if (local_res18[0] <= iVar6) {
            local_res20[0] = 0;
            SafeArrayGetUBound(*(SAFEARRAY **)((longlong)param_2 + 0x48),1,local_res20);
          }
          lVar1 = *(longlong *)(*(longlong *)((longlong)param_2 + 0x48) + 0x10);
          SysFreeString(*(BSTR *)(lVar1 + (longlong)(iVar6 - LVar2) * 8));
          *(undefined8 *)(lVar1 + (longlong)(iVar6 - LVar2) * 8) = 0;
        }
      }
      iVar6 = iVar6 + 1;
      SafeArrayGetLBound(*(SAFEARRAY **)((longlong)param_2 + 0x48),1,local_res10);
      SafeArrayGetUBound(*(SAFEARRAY **)((longlong)param_2 + 0x48),1,(LONG *)&local_res8);
    } while (iVar6 < ((int)local_res8 - local_res10[0]) + 1);
  }
  pvVar4 = CreateThread((LPSECURITY_ATTRIBUTES)0x0,0,FUN_18001cab0,param_2,0,(LPDWORD)0x0);
  if (pvVar4 == (HANDLE)0x0) {
    uVar5 = FUN_180049330(0x9b);
    return uVar5 & 0xffffffffffffff00;
  }
  return CONCAT71((int7)((ulonglong)pvVar4 >> 8),0xff);
}


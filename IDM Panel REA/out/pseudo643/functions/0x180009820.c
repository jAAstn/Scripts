// rea decompile_all
// name: FUN_180009820
// address: 0x180009820
// body: available
// range: 0x180009820-0x1800099ec inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


longlong * FUN_180009820(longlong *param_1,DWORD param_2)

{
  LPWSTR lpFilename;
  DWORD DVar1;
  int iVar2;
  HANDLE hObject;
  uint uVar3;
  uint uVar4;
  int iVar5;
  DWORD local_res10 [2];
  
  *(undefined2 *)(param_1 + 2) = 0x1ff;
  param_1[1] = 0;
  *param_1 = (longlong)&DAT_180089844;
  if ((param_2 == 0) || (DVar1 = GetCurrentProcessId(), param_2 == DVar1)) {
    hObject = (HANDLE)0xffffffffffffffff;
    iVar5 = 1;
  }
  else {
    if (DAT_1800898a0 == (code *)0x0) {
      if (DAT_180089898 == (code *)0x0) {
        if (DAT_180089890 == (code *)0x0) {
          return param_1;
        }
        hObject = OpenProcess(0x410,0,param_2);
        iVar5 = 4;
      }
      else {
        hObject = OpenProcess(0x400,0,param_2);
        iVar5 = 3;
      }
    }
    else {
      hObject = OpenProcess(0x1000,0,param_2);
      iVar5 = 2;
    }
    if (hObject == (HANDLE)0x0) {
      return param_1;
    }
  }
  iVar2 = 0x104;
  do {
    uVar4 = iVar2 * 2 + 2;
    if ((*(uint *)((longlong)param_1 + 0xc) < uVar4) &&
       (uVar4 = FUN_180007a20(param_1,uVar4), uVar4 == 0)) goto LAB_1800099c8;
    lpFilename = (LPWSTR)*param_1;
    uVar3 = 0;
    local_res10[0] = 0;
    uVar4 = uVar3;
    if (*(int *)((longlong)param_1 + 0xc) != 0) {
      uVar4 = *(int *)((longlong)param_1 + 0xc) - 1U >> 1;
    }
    if (iVar5 == 1) {
      local_res10[0] = GetModuleFileNameW((HMODULE)0x0,lpFilename,uVar4);
      if (local_res10[0] < uVar4) goto LAB_18000993f;
      local_res10[0] = 0;
    }
    else {
      if (iVar5 == 2) {
        local_res10[0] = uVar4;
        iVar2 = (*DAT_1800898a0)(hObject,0,lpFilename,local_res10);
        if (iVar2 == 0) {
          local_res10[0] = 0;
          goto LAB_180009943;
        }
      }
      else if (iVar5 == 3) {
        local_res10[0] = (*DAT_180089898)(hObject,lpFilename,uVar4);
      }
      else {
        if (iVar5 != 4) goto LAB_180009943;
        local_res10[0] = (*DAT_180089890)(hObject,0,lpFilename,uVar4);
      }
LAB_18000993f:
      if (local_res10[0] != 0) {
LAB_1800099a7:
        if (*(int *)((longlong)param_1 + 0xc) != 0) {
          uVar3 = *(int *)((longlong)param_1 + 0xc) - 1U >> 1;
        }
        if (local_res10[0] <= uVar3) {
          *(DWORD *)(param_1 + 1) = local_res10[0];
          *(undefined2 *)(*param_1 + (ulonglong)local_res10[0] * 2) = 0;
        }
LAB_1800099c8:
        if (hObject != (HANDLE)0xffffffffffffffff) {
          CloseHandle(hObject);
        }
        return param_1;
      }
    }
LAB_180009943:
    DVar1 = GetLastError();
    if (DVar1 != 0x7a) goto LAB_1800099a7;
    iVar2 = uVar4 * 2;
  } while( true );
}


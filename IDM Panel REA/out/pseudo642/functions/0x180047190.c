// rea decompile_all
// name: FUN_180047190
// address: 0x180047190
// body: available
// range: 0x180047190-0x1800472ff inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_180047190(longlong *param_1,DWORD param_2)

{
  BOOL BVar1;
  ulonglong in_RAX;
  HANDLE hProcess;
  undefined4 extraout_var;
  undefined4 extraout_var_00;
  undefined4 extraout_var_01;
  undefined4 extraout_var_02;
  SIZE_T nSize;
  int local_res18 [2];
  LPCVOID local_res20;
  SIZE_T *lpNumberOfBytesRead;
  SIZE_T local_318;
  undefined1 local_310 [8];
  LPCVOID local_308;
  undefined1 local_2d8 [16];
  uint local_2c8;
  LPCVOID local_2b8;
  
  if (DAT_180084828 != (code *)0x0) {
    hProcess = (HANDLE)*param_1;
    if (hProcess == (HANDLE)0x0) {
      hProcess = OpenProcess(0x410,0,param_2);
      *param_1 = (longlong)hProcess;
      in_RAX = 0;
      if (hProcess == (HANDLE)0x0) goto LAB_1800472ed;
    }
    BVar1 = IsWow64Process(hProcess,local_res18);
    in_RAX = CONCAT44(extraout_var,BVar1);
    if (BVar1 != 0) {
      if (local_res18[0] == 0) {
        in_RAX = (*DAT_180084828)(hProcess,0,local_310,0x30,0);
        if (((int)in_RAX != 0) || (local_308 == (LPCVOID)0x0)) goto LAB_1800472ed;
        BVar1 = ReadProcessMemory(hProcess,local_308,local_2d8,0x2c8,(SIZE_T *)0x0);
        in_RAX = CONCAT44(extraout_var_01,BVar1);
        if (BVar1 == 0) goto LAB_1800472ed;
        nSize = 0x3f8;
        lpNumberOfBytesRead = (SIZE_T *)0x0;
      }
      else {
        *(undefined1 *)(param_1 + 1) = 1;
        in_RAX = (*DAT_180084828)(hProcess,0x1a,&local_res20,8);
        if ((int)in_RAX != 0) goto LAB_1800472ed;
        BVar1 = ReadProcessMemory(hProcess,local_res20,local_2d8,0x2ac,&local_318);
        in_RAX = CONCAT44(extraout_var_00,BVar1);
        if (BVar1 == 0) goto LAB_1800472ed;
        local_2b8 = (LPCVOID)(ulonglong)local_2c8;
        lpNumberOfBytesRead = &local_318;
        nSize = 0x298;
      }
      BVar1 = ReadProcessMemory(hProcess,local_2b8,param_1 + 2,nSize,lpNumberOfBytesRead);
      in_RAX = CONCAT44(extraout_var_02,BVar1);
      if (BVar1 != 0) {
        return CONCAT71((int7)(in_RAX >> 8),1);
      }
    }
  }
LAB_1800472ed:
  return in_RAX & 0xffffffffffffff00;
}


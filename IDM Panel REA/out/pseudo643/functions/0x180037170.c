// rea decompile_all
// name: FUN_180037170
// address: 0x180037170
// body: available
// range: 0x180037170-0x1800372ab inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_180037170(longlong *param_1,uint param_2)

{
  BOOL BVar1;
  DWORD DVar2;
  ulonglong in_RAX;
  DWORD DVar3;
  DWORD local_res10 [2];
  undefined8 local_38;
  undefined4 uStack_30;
  undefined4 uStack_2c;
  undefined8 local_28;
  undefined8 uStack_20;
  ulonglong local_18;
  undefined8 uStack_10;
  
  if (param_2 != 0) {
    in_RAX = FUN_180036240(param_1);
    if (((char)in_RAX != '\0') && (*(char *)((longlong)param_1 + 0x31) != '\0')) {
      local_38 = 0x10000000217;
      uStack_10 = 0;
      local_18 = (ulonglong)param_2;
      local_28 = *(undefined8 *)((longlong)param_1 + 0x36);
      uStack_20 = *(undefined8 *)((longlong)param_1 + 0x3e);
      _uStack_30 = CONCAT44(*(undefined4 *)((longlong)param_1 + 0x32),
                            *(undefined4 *)((longlong)param_1 + 0x2c));
      if ((HANDLE)param_1[2] != (HANDLE)0xffffffffffffffff) {
        BVar1 = DeviceIoControl((HANDLE)param_1[2],0x12c030,&local_38,0x30,(LPVOID)0x0,0,local_res10
                                ,(LPOVERLAPPED)0x0);
        if (BVar1 != 0) {
          *(undefined4 *)(param_1 + 3) = 0;
          return 1;
        }
      }
      if (param_1[2] != -1) {
        DVar2 = GetLastError();
        DVar3 = 0x1f;
        if (DVar2 != 0) {
          DVar3 = DVar2;
        }
        *(DWORD *)(param_1 + 3) = DVar3;
        return 0;
      }
      *(undefined4 *)(param_1 + 3) = 6;
      return 0;
    }
  }
  return in_RAX & 0xffffffffffffff00;
}


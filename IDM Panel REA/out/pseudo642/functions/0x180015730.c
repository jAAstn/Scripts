// rea decompile_all
// name: FUN_180015730
// address: 0x180015730
// body: available
// range: 0x180015730-0x18001584b inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_180015730(DWORD *param_1)

{
  DWORD DVar1;
  BOOL BVar2;
  HANDLE pvVar3;
  undefined4 extraout_var;
  undefined8 uVar4;
  undefined4 extraout_var_00;
  ulonglong uVar5;
  
  pvVar3 = CreateMutexW((LPSECURITY_ATTRIBUTES)0x0,1,L"Local\\IDMEventMonitor");
  *(HANDLE *)(param_1 + 0x872) = pvVar3;
  uVar5 = 0;
  if (pvVar3 != (HANDLE)0x0) {
    DVar1 = GetLastError();
    if (DVar1 == 0xb7) {
      BVar2 = CloseHandle(*(HANDLE *)(param_1 + 0x872));
      param_1[0x872] = 0;
      param_1[0x873] = 0;
      return CONCAT44(extraout_var,BVar2) & 0xffffffffffffff00;
    }
    uVar4 = FUN_180016390(param_1);
    if ((char)uVar4 != '\0') {
      uVar4 = FUN_180018230(param_1);
      if ((char)uVar4 != '\0') {
        DAT_180084840 = param_1;
        pvVar3 = CreateThread((LPSECURITY_ATTRIBUTES)0x0,0,FUN_180015980,param_1,4,param_1 + 0x86c);
        *(HANDLE *)(param_1 + 0x86e) = pvVar3;
        if (pvVar3 != (HANDLE)0x0) {
          pvVar3 = CreateThread((LPSECURITY_ATTRIBUTES)0x0,0,FUN_1800170a0,param_1,4,param_1 + 0x86d
                               );
          *(HANDLE *)(param_1 + 0x870) = pvVar3;
          DVar1 = ResumeThread(*(HANDLE *)(param_1 + 0x86e));
          return CONCAT71((int7)(CONCAT44(extraout_var_00,DVar1) >> 8),DVar1 < 2);
        }
        DAT_180084840 = (DWORD *)0x0;
      }
    }
    uVar5 = FUN_180016500((longlong)param_1,(HANDLE)0x0);
  }
  return uVar5 & 0xffffffffffffff00;
}


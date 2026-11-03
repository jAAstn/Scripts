// rea decompile_all
// name: FUN_180015850
// address: 0x180015850
// body: available
// range: 0x180015850-0x180015904 inclusive
// range: 0x180015906-0x180015977 inclusive
// non_contiguous: true
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Ghidra Listing reports a terminal call at 0x1800158ff to EXTERNAL:0x9a KERNEL32.DLL::ExitThread (external=true, thunk=false, hasNoReturn=true); fallthrough is excluded by Ghidra's flow model. This records Ghidra's FunctionManager flag, not an independent verification that the callee cannot return.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180015850(void *param_1)

{
  HANDLE hThread;
  HANDLE hThread_00;
  BOOL BVar1;
  DWORD DVar2;
  DWORD local_res8 [2];
  
  LOCK();
  hThread = *(HANDLE *)((longlong)param_1 + 0x21b8);
  *(undefined8 *)((longlong)param_1 + 0x21b8) = 0;
  UNLOCK();
  if (hThread == (HANDLE)0x0) {
    return;
  }
  LOCK();
  hThread_00 = *(HANDLE *)((longlong)param_1 + 0x21c0);
  *(undefined8 *)((longlong)param_1 + 0x21c0) = 0;
  UNLOCK();
  if ((((hThread_00 != (HANDLE)0x0) &&
       (BVar1 = GetExitCodeThread(hThread_00,local_res8), BVar1 != 0)) && (local_res8[0] == 0x103))
     && ((BVar1 = PostThreadMessageW(*(DWORD *)((longlong)param_1 + 0x21b4),0x10,0,0), BVar1 == 0 ||
         (DVar2 = WaitForSingleObject(hThread_00,5000), DVar2 != 0)))) {
    TerminateThread(hThread_00,0x42b);
  }
  DVar2 = GetCurrentThreadId();
  if (*(DWORD *)((longlong)param_1 + 0x21b0) != DVar2) {
    BVar1 = GetExitCodeThread(hThread,local_res8);
    if ((BVar1 != 0) && (local_res8[0] == 0x103)) {
      BVar1 = PostThreadMessageW(*(DWORD *)((longlong)param_1 + 0x21b0),0x10,0,0);
      if ((BVar1 != 0) && (DVar2 = WaitForSingleObject(hThread,10000), DVar2 == 0)) {
        return;
      }
      TerminateThread(hThread,0x42b);
    }
    FUN_180016500((longlong)param_1,hThread);
    return;
  }
  FUN_180016500((longlong)param_1,hThread);
  FUN_180013ed0(param_1);
                    /* WARNING: Subroutine does not return */
  ExitThread(0x4c7);
}


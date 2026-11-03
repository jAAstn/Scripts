// rea decompile_all
// name: FUN_180016bf0
// address: 0x180016bf0
// body: available
// range: 0x180016bf0-0x180016d7f inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_180016bf0(longlong param_1)

{
  DWORD dwProcessId;
  BOOL BVar1;
  int iVar2;
  ulonglong uVar3;
  undefined4 extraout_var;
  HANDLE pvVar4;
  undefined4 extraout_var_00;
  longlong lVar5;
  undefined8 uVar6;
  undefined1 uVar7;
  WSADATA local_1a8;
  
  uVar3 = FUN_180009780();
  if ((int)uVar3 != 0) {
    dwProcessId = GetCurrentProcessId();
    BVar1 = ProcessIdToSessionId(dwProcessId,(DWORD *)(param_1 + 0x20f8));
    uVar3 = CONCAT44(extraout_var,BVar1);
    if (BVar1 != 0) {
      FUN_180015600((wchar_t *)(param_1 + 2),0x40,L"\\\\.\\pipe\\IDMNetworkMonitor.%u",
                    (ulonglong)*(uint *)(param_1 + 0x20f8));
      pvVar4 = CreateEventW((LPSECURITY_ATTRIBUTES)0x0,1,0,(LPCWSTR)0x0);
      *(HANDLE *)(param_1 + 0x2210) = pvVar4;
      uVar3 = 0;
      if (pvVar4 != (HANDLE)0x0) {
        pvVar4 = CreateEventW((LPSECURITY_ATTRIBUTES)0x0,1,0,(LPCWSTR)0x0);
        *(HANDLE *)(param_1 + 0x2218) = pvVar4;
        uVar3 = 0;
        if (pvVar4 != (HANDLE)0x0) {
          pvVar4 = CreateEventW((LPSECURITY_ATTRIBUTES)0x0,1,0,(LPCWSTR)0x0);
          *(HANDLE *)(param_1 + 0x2390) = pvVar4;
          uVar3 = 0;
          if (pvVar4 != (HANDLE)0x0) {
            pvVar4 = CreateEventW((LPSECURITY_ATTRIBUTES)0x0,1,0,(LPCWSTR)0x0);
            *(HANDLE *)(param_1 + 0x23e0) = pvVar4;
            uVar3 = 0;
            if (pvVar4 != (HANDLE)0x0) {
              iVar2 = WSAStartup(0x202,&local_1a8);
              uVar3 = CONCAT44(extraout_var_00,iVar2);
              if (iVar2 == 0) {
                *(undefined1 *)(param_1 + 0x23a0) = 1;
                lVar5 = WSACreateEvent();
                *(longlong *)(param_1 + 0x23b0) = lVar5;
                uVar3 = 0;
                if (lVar5 != 0) {
                  uVar7 = 1;
                  uVar3 = socket(2,1,6);
                  *(ulonglong *)(param_1 + 0x23a8) = uVar3;
                  if (uVar3 != 0xffffffffffffffff) {
                    uVar3 = FUN_1800361b0((longlong *)(param_1 + 0x2100));
                    if ((char)uVar3 != '\0') {
                      FUN_18001b640(param_1,uVar7);
                      uVar6 = 0;
                      if (DAT_180089938 != (code *)0x0) {
                        uVar6 = (*DAT_180089938)(*(undefined8 *)(param_1 + 0x2390),param_1 + 0x2398)
                        ;
                      }
                      return CONCAT71((int7)((ulonglong)uVar6 >> 8),1);
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
  return uVar3 & 0xffffffffffffff00;
}


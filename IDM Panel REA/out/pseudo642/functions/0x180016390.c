// rea decompile_all
// name: FUN_180016390
// address: 0x180016390
// body: available
// range: 0x180016390-0x1800164ff inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_180016390(DWORD *param_1)

{
  bool bVar1;
  DWORD dwProcessId;
  BOOL BVar2;
  int iVar3;
  ulonglong uVar4;
  undefined4 extraout_var_00;
  HANDLE pvVar5;
  undefined4 extraout_var_01;
  longlong lVar6;
  undefined7 extraout_var;
  undefined8 uVar7;
  undefined1 uVar8;
  WSADATA local_1a8;
  
  uVar4 = FUN_180009540();
  if ((int)uVar4 != 0) {
    dwProcessId = GetCurrentProcessId();
    BVar2 = ProcessIdToSessionId(dwProcessId,param_1);
    uVar4 = CONCAT44(extraout_var_00,BVar2);
    if (BVar2 != 0) {
      FUN_180014ca0((wchar_t *)((longlong)param_1 + 6),0x40,L"\\\\.\\pipe\\IDMNetworkMonitor.%u",
                    (ulonglong)*param_1);
      pvVar5 = CreateEventW((LPSECURITY_ATTRIBUTES)0x0,1,0,(LPCWSTR)0x0);
      *(HANDLE *)(param_1 + 0x898) = pvVar5;
      uVar4 = 0;
      if (pvVar5 != (HANDLE)0x0) {
        pvVar5 = CreateEventW((LPSECURITY_ATTRIBUTES)0x0,1,0,(LPCWSTR)0x0);
        *(HANDLE *)(param_1 + 0x89a) = pvVar5;
        uVar4 = 0;
        if (pvVar5 != (HANDLE)0x0) {
          pvVar5 = CreateEventW((LPSECURITY_ATTRIBUTES)0x0,1,0,(LPCWSTR)0x0);
          *(HANDLE *)(param_1 + 0x8f8) = pvVar5;
          uVar4 = 0;
          if (pvVar5 != (HANDLE)0x0) {
            pvVar5 = CreateEventW((LPSECURITY_ATTRIBUTES)0x0,1,0,(LPCWSTR)0x0);
            *(HANDLE *)(param_1 + 0x90c) = pvVar5;
            uVar4 = 0;
            if (pvVar5 != (HANDLE)0x0) {
              iVar3 = WSAStartup(0x202,&local_1a8);
              uVar4 = CONCAT44(extraout_var_01,iVar3);
              if (iVar3 == 0) {
                *(undefined1 *)(param_1 + 0x8fc) = 1;
                lVar6 = WSACreateEvent();
                *(longlong *)(param_1 + 0x900) = lVar6;
                uVar4 = 0;
                if (lVar6 != 0) {
                  uVar8 = 1;
                  uVar4 = socket(2,1,6);
                  *(ulonglong *)(param_1 + 0x8fe) = uVar4;
                  if (uVar4 != 0xffffffffffffffff) {
                    bVar1 = FUN_180035350((longlong)(param_1 + 0x85a));
                    uVar4 = CONCAT71(extraout_var,bVar1);
                    if (bVar1) {
                      FUN_18001af40((longlong)param_1,uVar8);
                      uVar7 = 0;
                      if (DAT_1800858b8 != (code *)0x0) {
                        uVar7 = (*DAT_1800858b8)(*(undefined8 *)(param_1 + 0x8f8),param_1 + 0x8fa);
                      }
                      return CONCAT71((int7)((ulonglong)uVar7 >> 8),1);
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
  return uVar4 & 0xffffffffffffff00;
}


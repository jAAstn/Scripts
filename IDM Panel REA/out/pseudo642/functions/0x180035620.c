// rea decompile_all
// name: FUN_180035620
// address: 0x180035620
// body: available
// range: 0x180035620-0x18003576e inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


DWORD FUN_180035620(longlong *param_1)

{
  BOOL BVar1;
  DWORD DVar2;
  longlong lVar3;
  undefined8 uVar4;
  DWORD DVar5;
  ulonglong uVar6;
  DWORD local_res8 [2];
  
  uVar6 = 0x1000;
  ResetEvent((HANDLE)param_1[1]);
  param_1[7] = 0;
  while( true ) {
    lVar3 = FUN_180003280(param_1 + 6,param_1[7] + uVar6);
    if ((lVar3 == 0) || (param_1[7] + param_1[6] == 0)) {
      return 0xe;
    }
    uVar4 = FUN_1800353d0(param_1);
    if ((char)uVar4 == '\0') {
      return *(DWORD *)(param_1 + 3);
    }
    local_res8[0] = 0;
    if (((HANDLE)param_1[2] != (HANDLE)0xffffffffffffffff) &&
       (BVar1 = DeviceIoControl((HANDLE)param_1[2],0x12c010,(LPVOID)*param_1,4,(LPVOID)param_1[6],
                                *(DWORD *)(param_1 + 8),local_res8,(LPOVERLAPPED)0x0), BVar1 != 0))
    break;
    if (param_1[2] == -1) {
      *(undefined4 *)(param_1 + 3) = 6;
      return 6;
    }
    DVar2 = GetLastError();
    DVar5 = 0x1f;
    if (DVar2 != 0) {
      DVar5 = DVar2;
    }
    *(DWORD *)(param_1 + 3) = DVar5;
    if (DVar5 != 0xea) {
      return DVar5;
    }
    if (*(char *)param_1[6] != -1) {
      return 0xd;
    }
    lVar3 = 8;
    if (*(ushort *)((longlong)param_1 + 0x22) < 0x27) {
      lVar3 = 4;
    }
    uVar6 = (ulonglong)*(uint *)((char *)param_1[6] + lVar3);
  }
  uVar6 = (ulonglong)local_res8[0];
  *(undefined4 *)(param_1 + 3) = 0;
  lVar3 = FUN_180003280(param_1 + 6,param_1[7] + uVar6);
  if ((lVar3 != 0) && (param_1[6] + param_1[7] != 0)) {
    param_1[7] = param_1[7] + uVar6;
  }
  return 0;
}


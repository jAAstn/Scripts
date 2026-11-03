// rea decompile_all
// name: FUN_1800353d0
// address: 0x1800353d0
// body: available
// range: 0x1800353d0-0x1800355ef inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_1800353d0(longlong *param_1)

{
  char cVar1;
  DWORD DVar2;
  BOOL BVar3;
  undefined4 uVar4;
  undefined8 in_RAX;
  HANDLE hDevice;
  ulonglong uVar5;
  longlong lVar6;
  undefined8 uVar7;
  wchar_t *lpFileName;
  DWORD DVar8;
  int iVar9;
  bool bVar10;
  undefined4 local_res8 [2];
  DWORD local_res10 [2];
  longlong local_48;
  undefined4 local_40;
  undefined4 local_3c;
  undefined2 local_38;
  undefined4 local_36;
  undefined2 local_32;
  undefined8 local_30;
  longlong lStack_28;
  undefined8 local_20;
  
  lVar6 = 0;
  *(undefined4 *)(param_1 + 3) = 0;
  if (param_1[2] != -1) {
    return CONCAT71((int7)((ulonglong)in_RAX >> 8),1);
  }
  iVar9 = 2;
  while( true ) {
    lpFileName = L"\\\\.\\IDMWFP";
    if (*(char *)((longlong)param_1 + 0x21) != '\0') {
      lpFileName = L"\\\\.\\IDMTDI";
    }
    hDevice = CreateFileW(lpFileName,0xc0000000,3,(LPSECURITY_ATTRIBUTES)0x0,3,0,(HANDLE)0x0);
    param_1[2] = (longlong)hDevice;
    if (hDevice != (HANDLE)0xffffffffffffffff) break;
    *(bool *)((longlong)param_1 + 0x21) = *(char *)((longlong)param_1 + 0x21) == '\0';
    iVar9 = iVar9 + -1;
    if (iVar9 == 0) {
LAB_180035460:
      DVar2 = GetLastError();
      *(undefined4 *)(param_1 + 5) = 0xffffffff;
      *(undefined4 *)((longlong)param_1 + 0x22) = 0;
      DVar8 = 0x6e;
      if (DVar2 != 0) {
        DVar8 = DVar2;
      }
      *(DWORD *)(param_1 + 3) = DVar8;
      if ((HANDLE)param_1[2] != (HANDLE)0xffffffffffffffff) {
        CloseHandle((HANDLE)param_1[2]);
        param_1[2] = -1;
      }
      uVar5 = FUN_1800166f0(*param_1,0,0);
      return uVar5 & 0xffffffffffffff00;
    }
  }
  cVar1 = *(char *)((undefined4 *)*param_1 + 0x469);
  local_res8[0] = *(undefined4 *)*param_1;
  local_20 = 0;
  DVar8 = 0x18;
  local_30 = 0;
  lStack_28 = 0;
  BVar3 = DeviceIoControl(hDevice,0x12c004,local_res8,4,&local_30,0x18,local_res10,(LPOVERLAPPED)0x0
                         );
  if ((BVar3 == 0) || ((ushort)local_30 < 0x23)) goto LAB_180035460;
  bVar10 = cVar1 != '\0';
  *(undefined2 *)((longlong)param_1 + 0x24) = local_30._2_2_;
  uVar4 = 0xffffffff;
  if (bVar10) {
    uVar4 = local_30._4_4_;
  }
  *(undefined4 *)(param_1 + 5) = uVar4;
  *(ushort *)((longlong)param_1 + 0x22) = (ushort)local_30;
  if (bVar10) {
    lVar6 = param_1[1];
  }
  if (lVar6 != lStack_28) {
    local_40 = local_res8[0];
    local_36 = 0;
    local_32 = 0;
    local_3c = 0x1660071;
    local_38 = *(undefined2 *)(*param_1 + 4);
    if ((ushort)local_30 < 0x28) {
      DVar8 = 0x10;
    }
    local_res10[0] = DVar8;
    local_48 = lVar6;
    BVar3 = DeviceIoControl((HANDLE)param_1[2],0x12c00c,&local_48,DVar8,(LPVOID)0x0,0,local_res10,
                            (LPOVERLAPPED)0x0);
    if (BVar3 == 0) goto LAB_180035460;
  }
  uVar7 = FUN_1800166f0(*param_1,*(short *)((longlong)param_1 + 0x22),
                        *(short *)((longlong)param_1 + 0x24));
  return CONCAT71((int7)((ulonglong)uVar7 >> 8),1);
}


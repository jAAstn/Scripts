// rea decompile_all
// name: FUN_180036240
// address: 0x180036240
// body: available
// range: 0x180036240-0x180036498 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_180036240(longlong *param_1)

{
  char cVar1;
  BOOL BVar2;
  undefined4 uVar3;
  DWORD DVar4;
  undefined8 in_RAX;
  HANDLE hDevice;
  longlong lVar5;
  ulonglong uVar6;
  DWORD DVar7;
  uint local_res8 [2];
  undefined8 local_58;
  longlong lStack_50;
  undefined8 local_48;
  longlong local_40;
  undefined4 local_38;
  undefined4 local_34;
  ulonglong local_30;
  undefined1 local_28 [4];
  undefined8 local_24;
  undefined8 uStack_1c;
  undefined4 local_14;
  
  lVar5 = 0;
  *(undefined4 *)(param_1 + 3) = 0;
  if (param_1[2] == -1) {
    hDevice = CreateFileW(L"\\\\.\\IDMWFP",0xc0000000,3,(LPSECURITY_ATTRIBUTES)0x0,3,0,(HANDLE)0x0);
    param_1[2] = (longlong)hDevice;
    if (hDevice != (HANDLE)0xffffffffffffffff) {
      cVar1 = *(char *)(*param_1 + 0x11b8);
      local_48 = 0;
      local_58 = 0;
      lStack_50 = 0;
      BVar2 = DeviceIoControl(hDevice,0x12c004,(LPVOID)((longlong)param_1 + 0x2c),4,&local_58,0x18,
                              local_res8,(LPOVERLAPPED)0x0);
      if ((BVar2 != 0) && (0x48 < (ushort)local_58)) {
        *(ushort *)((longlong)param_1 + 0x22) = (ushort)local_58;
        *(undefined2 *)((longlong)param_1 + 0x24) = local_58._2_2_;
        uVar3 = 0xffffffff;
        if (cVar1 != '\0') {
          uVar3 = local_58._4_4_;
        }
        *(undefined4 *)(param_1 + 5) = uVar3;
        if (cVar1 != '\0') {
          lVar5 = param_1[1];
        }
        if (lVar5 != lStack_50) {
          local_38 = *(undefined4 *)((longlong)param_1 + 0x2c);
          *(undefined1 *)(param_1 + 6) = 0;
          local_34 = 0x1750071;
          local_30 = (ulonglong)*(ushort *)*param_1;
          local_40 = lVar5;
          BVar2 = DeviceIoControl((HANDLE)param_1[2],0x12c00c,&local_40,0x18,local_28,0x18,
                                  local_res8,(LPOVERLAPPED)0x0);
          if (BVar2 == 0) goto LAB_18003644f;
          if (((cVar1 != '\0') && (0x17 < local_res8[0])) &&
             (0x70 < *(ushort *)((longlong)param_1 + 0x22))) {
            uVar6 = (ulonglong)*(ushort *)((longlong)param_1 + 0x22);
            *(undefined8 *)((longlong)param_1 + 0x32) = local_24;
            *(undefined8 *)((longlong)param_1 + 0x3a) = uStack_1c;
            *(undefined4 *)((longlong)param_1 + 0x42) = local_14;
            *(undefined1 *)((longlong)param_1 + 0x31) = 1;
            in_RAX = FUN_180016f70(*param_1,*(ushort *)((longlong)param_1 + 0x22),
                                   *(short *)((longlong)param_1 + 0x24));
            lVar5 = *param_1;
            if (((*(longlong *)(lVar5 + 0x2e48) != 0) && (*(char *)(lVar5 + 0x2131) != '\0')) &&
               (in_RAX = FUN_180036f60(lVar5 + 0x2100,uVar6), (char)in_RAX != '\0')) {
              in_RAX = FUN_1800427e0(*(longlong *)(lVar5 + 0x2e48));
            }
            goto LAB_180036421;
          }
        }
        in_RAX = FUN_180016f70(*param_1,*(short *)((longlong)param_1 + 0x22),
                               *(short *)((longlong)param_1 + 0x24));
        goto LAB_180036421;
      }
    }
LAB_18003644f:
    DVar4 = GetLastError();
    *(undefined4 *)(param_1 + 5) = 0xffffffff;
    *(undefined4 *)((longlong)param_1 + 0x22) = 0;
    *(undefined2 *)(param_1 + 6) = 0;
    DVar7 = 0x6e;
    if (DVar4 != 0) {
      DVar7 = DVar4;
    }
    *(DWORD *)(param_1 + 3) = DVar7;
    if ((HANDLE)param_1[2] != (HANDLE)0xffffffffffffffff) {
      CloseHandle((HANDLE)param_1[2]);
      param_1[2] = -1;
    }
    uVar6 = FUN_180016f70(*param_1,0,0);
    uVar6 = uVar6 & 0xffffffffffffff00;
  }
  else {
LAB_180036421:
    uVar6 = CONCAT71((int7)((ulonglong)in_RAX >> 8),1);
  }
  return uVar6;
}


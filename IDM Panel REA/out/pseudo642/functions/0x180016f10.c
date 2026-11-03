// rea decompile_all
// name: FUN_180016f10
// address: 0x180016f10
// body: available
// range: 0x180016f10-0x18001701f inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_180016f10(longlong param_1,undefined8 param_2,undefined4 param_3,char param_4)

{
  HANDLE hDevice;
  BOOL BVar1;
  DWORD DVar2;
  undefined8 uVar3;
  DWORD DVar4;
  char *lpInBuffer;
  DWORD local_res8 [2];
  undefined8 local_res10;
  char local_28 [4];
  undefined4 local_24;
  undefined4 local_20;
  undefined8 local_18;
  
  local_res10 = param_2;
  uVar3 = FUN_1800353d0((longlong *)(param_1 + 0x2168));
  if ((char)uVar3 == '\0') {
    return uVar3;
  }
  hDevice = *(HANDLE *)(param_1 + 0x2178);
  if (*(ushort *)(param_1 + 0x218a) < 0x28) {
    if (hDevice != (HANDLE)0xffffffffffffffff) {
      lpInBuffer = (char *)&local_res10;
      DVar4 = 0x12c014;
      if (param_4 == -0x7f) {
        DVar4 = 0x12c018;
      }
      DVar2 = 8;
      goto LAB_180016fb9;
    }
  }
  else {
    local_18 = local_res10;
    local_24 = 0;
    local_28[1] = 1;
    local_28[0] = param_4;
    local_20 = param_3;
    if (hDevice != (HANDLE)0xffffffffffffffff) {
      DVar2 = 0x18;
      lpInBuffer = local_28;
      DVar4 = 0x12c020;
LAB_180016fb9:
      BVar1 = DeviceIoControl(hDevice,DVar4,lpInBuffer,DVar2,(LPVOID)0x0,0,local_res8,
                              (LPOVERLAPPED)0x0);
      if (BVar1 != 0) {
        uVar3 = 1;
        DVar4 = 0;
        goto LAB_180017004;
      }
    }
  }
  uVar3 = 0;
  if (*(longlong *)(param_1 + 0x2178) == -1) {
    DVar4 = 6;
  }
  else {
    DVar2 = GetLastError();
    DVar4 = 0x1f;
    if (DVar2 != 0) {
      DVar4 = DVar2;
    }
  }
LAB_180017004:
  *(DWORD *)(param_1 + 0x2180) = DVar4;
  return uVar3;
}


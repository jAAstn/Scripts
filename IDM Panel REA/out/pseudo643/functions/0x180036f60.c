// rea decompile_all
// name: FUN_180036f60
// address: 0x180036f60
// body: available
// range: 0x180036f60-0x18003707d inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_180036f60(longlong param_1,undefined8 param_2)

{
  BOOL BVar1;
  DWORD DVar2;
  undefined8 uVar3;
  DWORD DVar4;
  DWORD local_res10 [2];
  undefined4 local_38;
  undefined8 local_34;
  undefined8 uStack_2c;
  undefined4 local_24;
  uint local_20 [6];
  
  uVar3 = FUN_180036240((longlong *)param_1);
  if ((char)uVar3 == '\0') {
    return uVar3;
  }
  if (*(char *)(param_1 + 0x30) != '\0') {
    return uVar3;
  }
  local_34 = *(undefined8 *)(param_1 + 0x32);
  uStack_2c = *(undefined8 *)(param_1 + 0x3a);
  local_38 = *(undefined4 *)(param_1 + 0x2c);
  local_24 = *(undefined4 *)(param_1 + 0x42);
  local_20[0] = 0xeecd638d;
  local_20[1] = 0xf7070846;
  local_20[2] = 0x3a1bb84d;
  local_20[3] = 0x88a192f3;
  local_20[4] = 0xdeb0545b;
  FUN_180003ae0(local_20,param_2,'\x01',0xda);
  FUN_180003ae0(local_20,param_2,'\0',*(byte *)(param_1 + 0x3c));
  if (*(HANDLE *)(param_1 + 0x10) != (HANDLE)0xffffffffffffffff) {
    BVar1 = DeviceIoControl(*(HANDLE *)(param_1 + 0x10),0x12c02c,&local_38,0x2c,(LPVOID)0x0,0,
                            local_res10,(LPOVERLAPPED)0x0);
    if (BVar1 != 0) {
      uVar3 = 1;
      DVar4 = 0;
      goto LAB_180037056;
    }
  }
  uVar3 = 0;
  if (*(longlong *)(param_1 + 0x10) == -1) {
    DVar4 = 6;
  }
  else {
    DVar2 = GetLastError();
    DVar4 = 0x1f;
    if (DVar2 != 0) {
      DVar4 = DVar2;
    }
  }
LAB_180037056:
  *(DWORD *)(param_1 + 0x18) = DVar4;
  *(char *)(param_1 + 0x30) = (char)uVar3;
  return uVar3;
}


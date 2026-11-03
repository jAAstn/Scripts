// rea decompile_all
// name: FUN_180015a40
// address: 0x180015a40
// body: available
// range: 0x180015a40-0x180015b24 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


uint FUN_180015a40(longlong param_1)

{
  u_short uVar1;
  uint in_EAX;
  int iVar2;
  undefined2 extraout_var;
  uint uVar3;
  int local_res8 [2];
  sockaddr local_18;
  
  if (*(SOCKET *)(param_1 + 0x23f8) == 0xffffffffffffffff) {
    return in_EAX & 0xffffff00;
  }
  local_res8[0] = 0x10;
  local_18.sa_family = 2;
  local_18.sa_data[0] = '\0';
  local_18.sa_data[1] = '\0';
  local_18.sa_data[2] = '\x7f';
  local_18.sa_data[3] = '\0';
  local_18.sa_data[4] = '\0';
  local_18.sa_data[5] = '\x01';
  iVar2 = bind(*(SOCKET *)(param_1 + 0x23f8),&local_18,0x10);
  if (iVar2 != -1) {
    iVar2 = getsockname(*(SOCKET *)(param_1 + 0x23f8),&local_18,local_res8);
    if (iVar2 != -1) {
      WSAEventSelect(*(undefined8 *)(param_1 + 0x23f8),*(undefined8 *)(param_1 + 0x2400),0x28);
      iVar2 = listen(*(SOCKET *)(param_1 + 0x23f8),0x7fffffff);
      if (iVar2 != -1) {
        uVar1 = ntohs(local_18.sa_data._0_2_);
        *(u_short *)(param_1 + 4) = uVar1;
        return CONCAT31((int3)(CONCAT22(extraout_var,uVar1) >> 8),1);
      }
    }
  }
  uVar3 = closesocket(*(SOCKET *)(param_1 + 0x23f8));
  *(undefined2 *)(param_1 + 4) = 0;
  *(undefined8 *)(param_1 + 0x23f8) = 0xffffffffffffffff;
  return uVar3 & 0xffffff00;
}


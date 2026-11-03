// rea decompile_all
// name: FUN_180039230
// address: 0x180039230
// body: available
// range: 0x180039230-0x180039333 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_180039230(longlong param_1,SOCKET param_2)

{
  longlong lVar1;
  u_short uVar2;
  int iVar3;
  undefined4 extraout_var_00;
  longlong lVar4;
  undefined6 extraout_var;
  ulonglong uVar5;
  int local_res8 [2];
  sockaddr local_18;
  
  *(SOCKET *)(param_1 + 0x470) = param_2;
  local_res8[0] = 0x10;
  iVar3 = getpeername(param_2,&local_18,local_res8);
  uVar5 = CONCAT44(extraout_var_00,iVar3);
  if (iVar3 == -1) {
LAB_180039327:
    return uVar5 & 0xffffffffffffff00;
  }
  lVar4 = WSACreateEvent();
  *(longlong *)(param_1 + 0x480) = lVar4;
  uVar5 = 0;
  if (lVar4 == 0) goto LAB_180039327;
  lVar1 = *(longlong *)(param_1 + 0x20);
  if (*(uint *)(lVar1 + 0x2190) <= *(uint *)(lVar1 + 0x2188)) {
    iVar3 = FUN_180003260((longlong *)(lVar1 + 0x2180),*(uint *)(lVar1 + 0x2190) + 0xf,8,
                          (void *)(lVar1 + 0x2198));
    if (iVar3 == 0) goto LAB_1800392c5;
    *(int *)(lVar1 + 0x2190) = iVar3;
  }
  *(longlong *)(*(longlong *)(lVar1 + 0x2180) + (ulonglong)*(uint *)(lVar1 + 0x2188) * 8) = lVar4;
  *(int *)(lVar1 + 0x2188) = *(int *)(lVar1 + 0x2188) + 1;
LAB_1800392c5:
  WSAEventSelect(*(undefined8 *)(param_1 + 0x470),*(undefined8 *)(param_1 + 0x480),0x23);
  *(undefined1 *)(param_1 + 0x410) = 1;
  uVar2 = ntohs(local_18.sa_data._0_2_);
  *(u_short *)(param_1 + 0x478) = uVar2;
  *(undefined2 *)(param_1 + 0x488) = 0;
  *(undefined4 *)(param_1 + 0x48c) = 0xffffffff;
  *(undefined4 *)(param_1 + 0x4a8) = 0;
  return CONCAT71((int7)(CONCAT62(extraout_var,uVar2) >> 8),1);
}


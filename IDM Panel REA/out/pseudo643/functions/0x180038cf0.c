// rea decompile_all
// name: FUN_180038cf0
// address: 0x180038cf0
// body: available
// range: 0x180038cf0-0x180038dd7 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


bool FUN_180038cf0(longlong *param_1,longlong param_2)

{
  longlong lVar1;
  int iVar2;
  HANDLE pvVar3;
  
  param_1[0x9f] = param_2;
  pvVar3 = CreateEventW((LPSECURITY_ATTRIBUTES)0x0,1,0,(LPCWSTR)0x0);
  param_1[0x90] = (longlong)pvVar3;
  if (pvVar3 == (HANDLE)0x0) {
    return false;
  }
  param_1[0xa0] = 0;
  param_1[0xa1] = 0;
  param_1[0xa2] = 0;
  param_1[0xa3] = 0;
  param_1[0xa4] = 0;
  param_1[0xa5] = 0;
  param_1[0xa6] = 0;
  param_1[0xa7] = 0;
  lVar1 = param_1[4];
  if (*(uint *)(lVar1 + 0x2190) <= *(uint *)(lVar1 + 0x2188)) {
    iVar2 = FUN_180003260((longlong *)(lVar1 + 0x2180),*(uint *)(lVar1 + 0x2190) + 0xf,8,
                          (void *)(lVar1 + 0x2198));
    if (iVar2 == 0) goto LAB_180038d90;
    *(int *)(lVar1 + 0x2190) = iVar2;
  }
  *(HANDLE *)(*(longlong *)(lVar1 + 0x2180) + (ulonglong)*(uint *)(lVar1 + 0x2188) * 8) = pvVar3;
  *(int *)(lVar1 + 0x2188) = *(int *)(lVar1 + 0x2188) + 1;
LAB_180038d90:
  param_1[0xa7] = param_1[0x90];
  param_1[0xa3] = param_1[0x90];
  *(undefined2 *)(param_1 + 0xa8) = 0;
  *(undefined1 *)(param_1 + 0x82) = 7;
  FUN_180038de0(param_1);
  return param_1[0x9f] != -1;
}


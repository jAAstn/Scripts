// rea decompile_all
// name: FUN_1800379c0
// address: 0x1800379c0
// body: available
// range: 0x1800379c0-0x180037aa4 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


bool FUN_1800379c0(longlong param_1,undefined8 param_2)

{
  longlong lVar1;
  int iVar2;
  HANDLE pvVar3;
  
  *(undefined8 *)(param_1 + 0x128) = param_2;
  pvVar3 = CreateEventW((LPSECURITY_ATTRIBUTES)0x0,1,0,(LPCWSTR)0x0);
  *(HANDLE *)(param_1 + 0xb0) = pvVar3;
  if (pvVar3 == (HANDLE)0x0) {
    return false;
  }
  *(undefined8 *)(param_1 + 0x130) = 0;
  *(undefined8 *)(param_1 + 0x138) = 0;
  *(undefined8 *)(param_1 + 0x140) = 0;
  *(undefined8 *)(param_1 + 0x148) = 0;
  *(undefined8 *)(param_1 + 0x150) = 0;
  *(undefined8 *)(param_1 + 0x158) = 0;
  *(undefined8 *)(param_1 + 0x160) = 0;
  *(undefined8 *)(param_1 + 0x168) = 0;
  lVar1 = *(longlong *)(param_1 + 0x18);
  if (*(uint *)(lVar1 + 0x21e0) <= *(uint *)(lVar1 + 0x21d8)) {
    iVar2 = FUN_1800031a0((longlong *)(lVar1 + 0x21d0),*(uint *)(lVar1 + 0x21e0) + 0xf,8,
                          (void *)(lVar1 + 0x21e8));
    if (iVar2 == 0) goto LAB_180037a60;
    *(int *)(lVar1 + 0x21e0) = iVar2;
  }
  *(HANDLE *)(*(longlong *)(lVar1 + 0x21d0) + (ulonglong)*(uint *)(lVar1 + 0x21d8) * 8) = pvVar3;
  *(int *)(lVar1 + 0x21d8) = *(int *)(lVar1 + 0x21d8) + 1;
LAB_180037a60:
  *(undefined8 *)(param_1 + 0x168) = *(undefined8 *)(param_1 + 0xb0);
  *(undefined8 *)(param_1 + 0x148) = *(undefined8 *)(param_1 + 0xb0);
  *(undefined2 *)(param_1 + 0x170) = 0;
  *(undefined1 *)(param_1 + 0x38) = 7;
  FUN_180037ab0(param_1);
  return *(longlong *)(param_1 + 0x128) != -1;
}


// rea decompile_all
// name: FUN_180037900
// address: 0x180037900
// body: available
// range: 0x180037900-0x1800379bb inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_180037900(longlong *param_1)

{
  longlong lVar1;
  undefined8 uVar2;
  ulonglong extraout_RAX;
  uint local_38 [12];
  
  if (param_1[0x25] == -1) {
    if (param_1[0x14] == -1) goto LAB_18003793a;
    WSAEnumNetworkEvents(param_1[0x14],param_1[0x16],local_38);
    if ((local_38[0] & 1) != 0) {
      FUN_180037fe0((longlong)param_1);
    }
    if ((local_38[0] & 2) != 0) {
      *(undefined1 *)(param_1 + 0x17) = 1;
    }
    uVar2 = FUN_180038170((longlong)param_1);
    if ((local_38[0] & 0x20) != 0) {
      uVar2 = FUN_180038260((longlong)param_1,'\x01');
    }
    lVar1 = param_1[0x14];
  }
  else {
    ResetEvent((HANDLE)param_1[0x16]);
    FUN_180037ab0((longlong)param_1);
    uVar2 = FUN_180037cc0((longlong)param_1);
    lVar1 = param_1[0x25];
  }
  if (lVar1 != -1) {
    return CONCAT71((int7)((ulonglong)uVar2 >> 8),1);
  }
LAB_18003793a:
  FUN_180037750(param_1);
  free(param_1);
  return extraout_RAX & 0xffffffffffffff00;
}


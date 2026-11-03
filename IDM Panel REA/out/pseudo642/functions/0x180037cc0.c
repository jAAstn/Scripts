// rea decompile_all
// name: FUN_180037cc0
// address: 0x180037cc0
// body: available
// range: 0x180037cc0-0x180037dbf inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180037cc0(longlong param_1)

{
  BOOL BVar1;
  DWORD DVar2;
  DWORD local_res8 [2];
  
  if (*(longlong *)(param_1 + 0x128) == -1) {
    return;
  }
  do {
    local_res8[0] = 0;
    if (*(char *)(param_1 + 0x171) == '\0') {
      local_res8[0] = *(int *)(param_1 + 0x80) - *(int *)(param_1 + 0x98);
      if (local_res8[0] == 0) {
        *(undefined8 *)(param_1 + 0x80) = 0;
        *(undefined8 *)(param_1 + 0x98) = 0;
        return;
      }
      BVar1 = WriteFile(*(HANDLE *)(param_1 + 0x128),
                        (LPCVOID)(*(longlong *)(param_1 + 0x98) + *(longlong *)(param_1 + 0x78)),
                        local_res8[0],local_res8,(LPOVERLAPPED)(param_1 + 0x150));
      if (BVar1 == 0) {
        DVar2 = GetLastError();
        if (DVar2 == 0x3e5) {
          *(undefined1 *)(param_1 + 0x171) = 1;
          return;
        }
        goto LAB_180037d8a;
      }
    }
    else {
      BVar1 = GetOverlappedResult(*(HANDLE *)(param_1 + 0x128),(LPOVERLAPPED)(param_1 + 0x150),
                                  local_res8,0);
      if (BVar1 == 0) {
        DVar2 = GetLastError();
        if (DVar2 == 0x3e4) {
          return;
        }
LAB_180037d8a:
        FUN_180037dc0(param_1);
        return;
      }
      *(undefined1 *)(param_1 + 0x171) = 0;
    }
    if (local_res8[0] == 0) goto LAB_180037d8a;
    *(longlong *)(param_1 + 0x98) = *(longlong *)(param_1 + 0x98) + (ulonglong)local_res8[0];
  } while( true );
}


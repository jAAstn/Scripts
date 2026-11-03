// rea decompile_all
// name: FUN_1800431f0
// address: 0x1800431f0
// body: available
// range: 0x1800431f0-0x1800432f6 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_1800431f0(longlong param_1,longlong param_2,char param_3)

{
  undefined1 local_38 [8];
  longlong local_30;
  undefined1 local_28 [8];
  undefined8 local_20;
  undefined1 local_18 [8];
  longlong local_10;
  
  if ((*(longlong *)(param_1 + 0x418) != 0) &&
     (*(char *)((longlong)*(int *)(*(longlong *)(param_2 + 8) + 8) + 0x50 + param_2) == '\f')) {
    local_10 = (longlong)param_3;
    local_18[0] = 0;
    local_38[0] = 0;
    local_28[0] = 0;
    local_30 = 0;
    local_20 = 0;
    FUN_180041820(*(longlong *)(param_1 + 0x418),*(uint *)(param_2 + 0xb8),2,1,
                  (undefined8 *)local_18,(ulonglong *)local_28,(ulonglong *)local_38);
    *(undefined8 *)(param_1 + 0x418) = 0;
    return;
  }
  if (('\0' < *(char *)(param_1 + 0x410)) && (*(uint *)(param_2 + 0xb8) != 0)) {
    local_30 = (longlong)param_3;
    local_18[0] = 0;
    local_10 = 0;
    local_28[0] = 0;
    local_20 = 0;
    local_38[0] = 0;
    FUN_180041820(param_1,*(uint *)(param_2 + 0xb8),2,1,(undefined8 *)local_38,(ulonglong *)local_28
                  ,(ulonglong *)local_18);
  }
  return;
}


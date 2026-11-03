// rea decompile_all
// name: FUN_180043670
// address: 0x180043670
// body: available
// range: 0x180043670-0x180043766 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180043670(longlong *param_1)

{
  uint *puVar1;
  undefined8 uVar2;
  longlong lVar3;
  uint *puVar4;
  longlong lVar5;
  char local_res8 [8];
  
  lVar5 = 0;
  if ((char)param_1[0x57] == '\x01') {
    if ((int)param_1[0x65] != 0) {
      lVar5 = param_1[100];
    }
    puVar4 = (uint *)param_1[0x1f];
    puVar1 = puVar4 + (longlong)(int)param_1[0x20] * 10;
    for (; puVar4 < puVar1; puVar4 = puVar4 + 10) {
      if ((((char)puVar4[4] != '\0') &&
          (uVar2 = FUN_180048b20(local_res8,*(HWND *)(puVar4 + 2),lVar5), (char)uVar2 != '\0')) &&
         (local_res8[0] != *(char *)((longlong)puVar4 + 0x11))) {
        *(char *)((longlong)puVar4 + 0x11) = local_res8[0];
        lVar3 = FUN_1800015f8(param_1,0,0x1800881f0,0x180088218,0);
        if (lVar3 != 0) {
          lVar3 = FUN_1800015f8(param_1,0,0x1800881f0,0x180088218,0);
          FUN_180041c30(lVar3,*puVar4,0,0);
        }
      }
    }
  }
  return;
}


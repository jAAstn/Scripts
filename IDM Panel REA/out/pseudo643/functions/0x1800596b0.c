// rea decompile_all
// name: FUN_1800596b0
// address: 0x1800596b0
// body: available
// range: 0x1800596b0-0x180059759 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_1800596b0(undefined8 param_1,longlong param_2,longlong *param_3,char param_4)

{
  longlong lVar1;
  ulonglong uVar2;
  
  lVar1 = FUN_1800015f8(*(longlong **)(param_2 + 0xe8),0,0x180088128,0x180088290,0);
  uVar2 = 0;
  if (lVar1 != 0) {
    uVar2 = 0;
    if ((*(char *)(lVar1 + 0x39) < '\0') || ((int)param_3[1] == 0)) {
      if ('\0' < *(char *)(lVar1 + 0x39)) goto LAB_18005973f;
    }
    else {
      uVar2 = FUN_18000d110((longlong *)(param_2 + 0x58),(LPCWSTR)&DAT_18008ad60,param_3);
      *(undefined1 *)(lVar1 + 0x39) = 0xff;
    }
    if ((param_4 == '\0') ||
       ((*(short *)(param_2 + 0x40) != 0 &&
        (*(uint *)(param_2 + 0x40) = *(uint *)(param_2 + 0x40) & 0xffffff7f,
        *(short *)(param_2 + 0x40) == 0)))) {
      return CONCAT71((int7)(uVar2 >> 8),1);
    }
  }
LAB_18005973f:
  return uVar2 & 0xffffffffffffff00;
}


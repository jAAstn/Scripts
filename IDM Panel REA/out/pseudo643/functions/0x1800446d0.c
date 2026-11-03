// rea decompile_all
// name: FUN_1800446d0
// address: 0x1800446d0
// body: available
// range: 0x1800446d0-0x180044977 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined4 FUN_1800446d0(undefined8 *param_1)

{
  uint in_EAX;
  
  if (((*(uint *)(param_1 + 1) < 5) || (in_EAX = _strnicmp((char *)*param_1,"http:",5), in_EAX != 0)
      ) && ((*(uint *)(param_1 + 1) < 6 ||
            (in_EAX = _strnicmp((char *)*param_1,"https:",6), in_EAX != 0)))) {
    if (((3 < *(uint *)(param_1 + 1)) &&
        (in_EAX = _strnicmp((char *)*param_1,"ftp:",4), in_EAX == 0)) ||
       ((4 < *(uint *)(param_1 + 1) && (in_EAX = _strnicmp((char *)*param_1,"ftps:",5), in_EAX == 0)
        ))) {
      return 2;
    }
    if ((((4 < *(uint *)(param_1 + 1)) &&
         (in_EAX = _strnicmp((char *)*param_1,"rtmp:",5), in_EAX == 0)) ||
        ((5 < *(uint *)(param_1 + 1) &&
         (in_EAX = _strnicmp((char *)*param_1,"rtmpt:",6), in_EAX == 0)))) ||
       ((5 < *(uint *)(param_1 + 1) &&
        (in_EAX = _strnicmp((char *)*param_1,"rtmpe:",6), in_EAX == 0)))) {
      return 3;
    }
    if ((6 < *(uint *)(param_1 + 1)) &&
       (in_EAX = _strnicmp((char *)*param_1,"idmreg:",7), in_EAX == 0)) {
      return 4;
    }
    if ((((((*(uint *)(param_1 + 1) < 9) ||
           (in_EAX = _strnicmp((char *)*param_1,"dhstoidm:",9), in_EAX != 0)) &&
          ((*(uint *)(param_1 + 1) < 10 ||
           (in_EAX = _strnicmp((char *)*param_1,"dhs2toidm:",10), in_EAX != 0)))) &&
         (((*(uint *)(param_1 + 1) < 9 ||
           (in_EAX = _strnicmp((char *)*param_1,"hlstoidm:",9), in_EAX != 0)) &&
          ((*(uint *)(param_1 + 1) < 10 ||
           (in_EAX = _strnicmp((char *)*param_1,"hls2toidm:",10), in_EAX != 0)))))) &&
        (((*(uint *)(param_1 + 1) < 9 ||
          (in_EAX = _strnicmp((char *)*param_1,"ytatoidm:",9), in_EAX != 0)) &&
         ((*(uint *)(param_1 + 1) < 10 ||
          (in_EAX = _strnicmp((char *)*param_1,"yta2toidm:",10), in_EAX != 0)))))) &&
       ((*(uint *)(param_1 + 1) < 10 ||
        (in_EAX = _strnicmp((char *)*param_1,"yta3toidm:",10), in_EAX != 0)))) {
      return in_EAX & 0xffffff00;
    }
  }
  return 1;
}


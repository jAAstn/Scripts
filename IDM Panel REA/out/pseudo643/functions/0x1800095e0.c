// rea decompile_all
// name: FUN_1800095e0
// address: 0x1800095e0
// body: available
// range: 0x1800095e0-0x1800096ae inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


short * FUN_1800095e0(short *param_1,undefined8 param_2,short *param_3)

{
  wchar_t wVar1;
  int iVar2;
  wchar_t *pwVar3;
  wchar_t wVar4;
  wchar_t wVar5;
  wchar_t *pwVar6;
  
  if (param_1 == (short *)0x0) {
    return (short *)0x0;
  }
joined_r0x0001800095f3:
  do {
    while( true ) {
      if (param_3 <= param_1) {
        return (short *)0x0;
      }
      if (*param_1 == L' ') break;
      param_1 = param_1 + 1;
    }
    if (param_1 == (wchar_t *)0x0) {
      return (short *)0x0;
    }
    pwVar6 = L" SCODEF:";
    pwVar3 = param_1;
    do {
      if (param_3 <= pwVar3) {
LAB_180009683:
        if (*pwVar6 != L'\0') {
          if (param_3 <= pwVar3) {
            return (short *)0x0;
          }
          if (*pwVar3 == L'\0') {
            return (short *)0x0;
          }
          param_1 = param_1 + 1;
          goto joined_r0x0001800095f3;
        }
        break;
      }
      wVar4 = *pwVar6;
      wVar1 = *pwVar3;
      wVar5 = wVar4 + L' ';
      if (0x19 < (ushort)(wVar4 + L'﾿')) {
        wVar5 = wVar4;
      }
      wVar4 = wVar1 + L' ';
      if (0x19 < (ushort)(wVar1 + L'﾿')) {
        wVar4 = wVar1;
      }
      if (wVar4 != wVar5) goto LAB_180009683;
      pwVar6 = pwVar6 + 1;
      pwVar3 = pwVar3 + 1;
    } while (*pwVar6 != L'\0');
    iVar2 = (int)((longlong)pwVar3 - (longlong)param_1 >> 1);
    if (0 < iVar2) {
      return param_1;
    }
    param_1 = param_1 + 1;
    if (iVar2 == 0) {
      return (short *)0x0;
    }
  } while( true );
}


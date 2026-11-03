// rea decompile_all
// name: FUN_180046c20
// address: 0x180046c20
// body: available
// range: 0x180046c20-0x180046cf4 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180046c20(undefined8 *param_1,char param_2)

{
  longlong lVar1;
  int iVar2;
  char *pcVar3;
  char cVar4;
  undefined1 in_stack_ffffffffffffffc8;
  undefined7 in_stack_ffffffffffffffc9;
  
  if (param_2 == '\0') {
    iVar2 = FUN_180006e00((longlong *)
                          (param_1[2] + 0x80 +
                          (longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 8)),
                          (byte *)".fbcdn.net/",0,0xffffffff,
                          CONCAT71(in_stack_ffffffffffffffc9,in_stack_ffffffffffffffc8),'\0');
    if ((iVar2 < 0) ||
       (iVar2 = FUN_180006e00((longlong *)
                              ((longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 8) +
                              param_1[2] + 0x80),(byte *)"/live-dash/",0,0xffffffff,
                              CONCAT71(in_stack_ffffffffffffffc9,in_stack_ffffffffffffffc8),'\0'),
       iVar2 < 0)) {
      cVar4 = '\0';
    }
    else {
      cVar4 = '\x01';
    }
    lVar1 = param_1[2];
    pcVar3 = &DAT_180089830;
    if (*(char **)(lVar1 + 0x38) != (char *)0x0) {
      pcVar3 = *(char **)(lVar1 + 0x38);
    }
    FUN_180046d00(param_1,(undefined8 *)
                          (lVar1 + 0x80 + (longlong)*(int *)(*(longlong *)(lVar1 + 0x18) + 8)),
                  pcVar3,(LPCWSTR *)&PTR_DAT_180088028,0,0,0,cVar4,'\0');
    return;
  }
  return;
}


// rea decompile_all
// name: FUN_180007650
// address: 0x180007650
// body: available
// range: 0x180007650-0x180007701 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


BSTR FUN_180007650(undefined8 *param_1,BSTR param_2)

{
  UINT UVar1;
  uint uVar2;
  uint uVar3;
  
  if (param_2 == (BSTR)0x0) {
    if (*(UINT *)(param_1 + 1) != 0) {
      param_2 = SysAllocStringLen((OLECHAR *)0x0,*(UINT *)(param_1 + 1));
      if (param_2 != (BSTR)0x0) goto LAB_180007695;
    }
    return (BSTR)0x0;
  }
LAB_180007695:
  uVar2 = *(uint *)(param_1 + 1);
  UVar1 = SysStringLen(param_2);
  if (UVar1 <= uVar2) {
    uVar2 = SysStringLen(param_2);
  }
  uVar3 = FUN_180005e50(*(byte *)(param_1 + 2),(LPCWSTR)*param_1,*(uint *)(param_1 + 1),0xff,param_2
                        ,uVar2);
  uVar2 = 0;
  if (-1 < (int)uVar3) {
    uVar2 = uVar3;
  }
  *(uint *)(param_2 + -2) = uVar2 * 2;
  param_2[(int)uVar2] = L'\0';
  return param_2;
}


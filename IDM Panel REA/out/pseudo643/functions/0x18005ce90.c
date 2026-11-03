// rea decompile_all
// name: FUN_18005ce90
// address: 0x18005ce90
// body: available
// range: 0x18005ce90-0x18005cf9a inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_18005ce90(longlong param_1,LPCWSTR param_2,uint param_3)

{
  undefined4 extraout_var;
  undefined8 uVar1;
  uint uVar2;
  
  uVar2 = param_3 * 2 + 0x11a;
  *(undefined4 *)(param_1 + 0x54) = 0;
  **(undefined2 **)(param_1 + 0x4c) = 0;
  *(undefined4 *)(param_1 + 0x24) = 0;
  **(undefined1 **)(param_1 + 0x1c) = 0;
  *(undefined4 *)(param_1 + 0x3c) = 0;
  **(undefined1 **)(param_1 + 0x34) = 0;
  if (*(uint *)(param_1 + 0x58) < uVar2) {
    uVar2 = FUN_180007a20((undefined8 *)(param_1 + 0x4c),uVar2);
    if (uVar2 == 0) {
      return CONCAT44(extraout_var,uVar2);
    }
  }
  FUN_180024100((longlong *)(param_1 + 0x4c),L"var LgVav_%u=(function(){\n",0,
                (ulonglong)*(ushort *)(param_1 + 0x66));
  FUN_180007aa0((longlong *)(param_1 + 0x4c),param_2,param_3,2,*(uint *)(param_1 + 0x54));
  FUN_1800125d0((longlong *)(param_1 + 0x4c),
                L"\nreturn $$$;\n})();\nvar LgFvt_%u=LgVav_%u[0];\nvar LgAsa_%u=LgVav_%u[1];",0,
                (ulonglong)*(ushort *)(param_1 + 0x66));
  FUN_180004c30((longlong *)(param_1 + 0x1c),"LgFvt_%u",0x10,(ulonglong)*(ushort *)(param_1 + 0x66))
  ;
  uVar1 = FUN_180004c30((longlong *)(param_1 + 0x34),"LgAsa_%u",0x10,
                        (ulonglong)*(ushort *)(param_1 + 0x66));
  return CONCAT71((int7)((ulonglong)uVar1 >> 8),1);
}


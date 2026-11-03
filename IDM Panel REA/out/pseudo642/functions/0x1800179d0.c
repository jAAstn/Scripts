// rea decompile_all
// name: FUN_1800179d0
// address: 0x1800179d0
// body: available
// range: 0x1800179d0-0x180017a66 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_1800179d0(longlong *param_1)

{
  void *_Memory;
  undefined2 *_Memory_00;
  longlong *_Memory_01;
  int iVar1;
  undefined8 *puVar2;
  
  iVar1 = (int)param_1[1];
  while (iVar1 != 0) {
    puVar2 = (undefined8 *)((ulonglong)(iVar1 - 1U) * 0x100 + *param_1);
    *(uint *)(param_1 + 1) = iVar1 - 1U;
    _Memory = (void *)puVar2[3];
    if (_Memory != (void *)0x0) {
      free(_Memory);
    }
    _Memory_00 = (undefined2 *)*puVar2;
    if (_Memory_00 != &DAT_1800847c4) {
      free(_Memory_00);
    }
    iVar1 = (int)param_1[1];
  }
  _Memory_01 = (longlong *)*param_1;
  *(undefined4 *)(param_1 + 1) = 0xffffffff;
  if ((_Memory_01 != param_1 + 3) && (_Memory_01 != (longlong *)0x0)) {
                    /* WARNING: Could not recover jumptable at 0x000180017a5b. Too many branches */
                    /* WARNING: Treating indirect jump as call */
    free(_Memory_01);
    return;
  }
  return;
}


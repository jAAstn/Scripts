// rea decompile_all
// name: FUN_180007460
// address: 0x180007460
// body: available
// range: 0x180007460-0x1800075a4 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


longlong * FUN_180007460(longlong *param_1,byte param_2)

{
  LPWSTR _Memory;
  uint uVar1;
  LPWSTR _Memory_00;
  uint uVar2;
  byte bVar3;
  
  bVar3 = *(byte *)(param_1 + 2);
  if (bVar3 == param_2) {
    return param_1;
  }
  if ((int)param_1[1] == 0) {
    *(byte *)(param_1 + 2) = param_2;
    return param_1;
  }
  if (((char)bVar3 < '\x01') || (param_2 != 1)) {
    if ((bVar3 != 1) || (param_2 != 2)) goto LAB_1800074af;
    FUN_180007460(param_1,0xff);
    bVar3 = *(byte *)(param_1 + 2);
    uVar2 = (((int)(char)bVar3 >> 0x1f & 1U) + 1) * ((int)param_1[1] + 1);
LAB_1800074cb:
    if (bVar3 != param_2) {
      if ((char)param_2 < '\0') {
        uVar2 = uVar2 * 2;
      }
      else {
        if ((char)bVar3 < '\0') {
          uVar2 = uVar2 >> 1;
        }
        if (param_2 == 2) {
          uVar2 = uVar2 * 3;
        }
      }
    }
  }
  else {
    _Memory_00 = (LPWSTR)*param_1;
    uVar2 = *(uint *)((longlong)param_1 + 0xc);
    if (_Memory_00 != (LPWSTR)0x0) goto LAB_180007524;
LAB_1800074af:
    bVar3 = *(byte *)(param_1 + 2);
    uVar2 = (((int)(char)bVar3 >> 0x1f & 1U) + 1) * ((int)param_1[1] + 1);
    if (param_2 != 0x80) goto LAB_1800074cb;
  }
  uVar2 = uVar2 + 0x10;
  _Memory_00 = malloc((ulonglong)uVar2);
  if (_Memory_00 == (LPWSTR)0x0) {
    return param_1;
  }
LAB_180007524:
  uVar1 = FUN_180005e50(*(byte *)(param_1 + 2),(LPCWSTR)*param_1,(int)param_1[1] + 1,param_2,
                        _Memory_00,uVar2);
  _Memory = (LPWSTR)*param_1;
  if ((int)uVar1 < 1) {
    if (_Memory_00 != _Memory) {
      free(_Memory_00);
    }
  }
  else {
    if (_Memory_00 != _Memory) {
      if (_Memory != (LPWSTR)&DAT_180089844) {
        free(_Memory);
      }
      *param_1 = (longlong)_Memory_00;
      *(uint *)((longlong)param_1 + 0xc) = uVar2;
    }
    *(uint *)(param_1 + 1) = uVar1 - 1;
    *(byte *)(param_1 + 2) = param_2;
  }
  return param_1;
}


// rea decompile_all
// name: FUN_1800032e0
// address: 0x1800032e0
// body: available
// range: 0x1800032e0-0x1800033be inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_1800032e0(longlong *param_1,longlong param_2,ulonglong param_3,longlong param_4)

{
  uint *_Src;
  longlong lVar1;
  ulonglong _Size;
  ulonglong uVar2;
  
  if (param_4 + 4U <= param_3) {
    _Size = (ulonglong)*(uint *)(param_2 + param_4);
    uVar2 = param_4 + 4U + _Size;
    if (uVar2 <= param_3) {
      if (_Size == 0) {
        if ((void *)*param_1 != (void *)0x0) {
          free((void *)*param_1);
        }
        *param_1 = 0;
        param_1[2] = 0;
        param_1[1] = 0;
      }
      else {
        lVar1 = 0;
        _Src = (uint *)(param_2 + param_4) + 1;
        param_1[1] = 0;
        if (_Src != (uint *)0x0) {
          if ((ulonglong)param_1[2] < _Size) {
            lVar1 = FUN_180003280(param_1,_Size);
            if (lVar1 == 0) {
              return uVar2;
            }
            lVar1 = param_1[1];
            if (*param_1 + lVar1 == 0) {
              return uVar2;
            }
          }
          memcpy((void *)(*param_1 + lVar1),_Src,_Size);
          param_1[1] = _Size;
          return uVar2;
        }
      }
      return uVar2;
    }
  }
  return 0xffffffffffffffff;
}


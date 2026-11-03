// rea decompile_all
// name: FUN_1800323c0
// address: 0x1800323c0
// body: available
// range: 0x1800323c0-0x18003252a inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


int FUN_1800323c0(longlong param_1,char *param_2)

{
  byte bVar1;
  int iVar2;
  size_t sVar3;
  byte *pbVar4;
  byte *_Str1;
  byte *pbVar5;
  byte *pbVar6;
  
  pbVar4 = *(byte **)(*(longlong *)(param_1 + 0x10) + 0xc0);
  pbVar6 = &DAT_1800847b0;
  if (pbVar4 != (byte *)0x0) {
    pbVar6 = pbVar4;
  }
  pbVar5 = pbVar6 + *(longlong *)(*(longlong *)(param_1 + 0x10) + 200);
  sVar3 = strlen(param_2);
  pbVar4 = pbVar6;
  if (pbVar6 < pbVar5) {
    while (*pbVar4 != 0) {
      while( true ) {
        if (pbVar5 <= pbVar4) {
          return -1;
        }
        if (*pbVar4 == 0x7b) {
          iVar2 = 0;
        }
        else {
          iVar2 = 1;
          if (*pbVar4 != 0x2c) {
            iVar2 = -1;
          }
        }
        if (-1 < iVar2) break;
        pbVar4 = pbVar4 + 1;
      }
      _Str1 = pbVar4 + 1;
      if (pbVar4 == (byte *)0x0) {
        return -1;
      }
      bVar1 = (&DAT_18006a4d0)[(ulonglong)*_Str1 * 4];
      while ((bVar1 & 1) != 0) {
        pbVar4 = _Str1 + 1;
        _Str1 = _Str1 + 1;
        bVar1 = (&DAT_18006a4d0)[(ulonglong)*pbVar4 * 4];
      }
      if (*_Str1 == 0x22) {
        _Str1 = _Str1 + 1;
        iVar2 = strncmp((char *)_Str1,param_2,sVar3 & 0xffffffff);
        if ((iVar2 == 0) && (_Str1 = _Str1 + (sVar3 & 0xffffffff), *_Str1 == 0x22)) {
          bVar1 = (&DAT_18006a4d0)[(ulonglong)_Str1[1] * 4];
          pbVar4 = _Str1;
          while (_Str1 = pbVar4 + 1, (bVar1 & 1) != 0) {
            bVar1 = (&DAT_18006a4d0)[(ulonglong)pbVar4[2] * 4];
            pbVar4 = _Str1;
          }
          if (*_Str1 == 0x3a) {
            _Str1 = pbVar4 + 2;
            bVar1 = (&DAT_18006a4d0)[(ulonglong)pbVar4[2] * 4];
            while ((bVar1 & 1) != 0) {
              pbVar4 = _Str1 + 1;
              _Str1 = _Str1 + 1;
              bVar1 = (&DAT_18006a4d0)[(ulonglong)*pbVar4 * 4];
            }
            if (*_Str1 != 0) {
              return (int)_Str1 - (int)pbVar6;
            }
          }
        }
      }
      pbVar4 = _Str1;
      if (pbVar5 <= _Str1) {
        return -1;
      }
    }
  }
  return -1;
}


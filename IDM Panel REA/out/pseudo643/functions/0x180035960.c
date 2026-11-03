// rea decompile_all
// name: FUN_180035960
// address: 0x180035960
// body: available
// range: 0x180035960-0x180035b9c inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_180035960(longlong param_1,void *param_2,int param_3)

{
  longlong lVar1;
  undefined8 *_Memory;
  longlong *_Dst;
  char *pcVar2;
  ulonglong uVar3;
  uint uVar4;
  size_t _Size;
  ulonglong uVar5;
  longlong *_Str;
  undefined **local_88;
  int local_80;
  undefined1 local_7c;
  undefined2 local_7a;
  undefined1 local_78;
  undefined2 local_77;
  undefined8 local_60;
  undefined8 *local_58;
  undefined8 local_50;
  undefined2 local_48;
  undefined8 *local_40;
  undefined8 *local_38;
  
  if ((param_2 != (void *)0x0) && (param_3 != 0)) {
    _Size = (size_t)param_3;
    _Dst = malloc(_Size + 1);
    if (_Dst != (longlong *)0x0) {
      memcpy(_Dst,param_2,_Size);
      *(undefined1 *)(_Size + (longlong)_Dst) = 0;
      uVar3 = 0;
      local_88 = CM3UParser::decodingState::vftable;
      local_60 = 0;
      local_58 = &DAT_180089844;
      local_50 = 0;
      local_48 = 0;
      local_40 = (undefined8 *)0x0;
      local_38 = (undefined8 *)0x0;
      local_7c = 0;
      local_7a = 0;
      local_77 = 0;
      local_78 = 0;
      local_80 = 0;
      _Str = _Dst;
      while( true ) {
        pcVar2 = strchr((char *)_Str,10);
        if (pcVar2 == (char *)0x0) break;
        *pcVar2 = '\0';
        FUN_180035180(param_1,_Str,(longlong)&local_88);
        FUN_1800355e0(param_1,_Str,(longlong)&local_88);
        if ((char *)(_Size + (longlong)_Dst) <= pcVar2) goto LAB_180035a76;
        _Str = (longlong *)(pcVar2 + 1);
      }
      FUN_180035180(param_1,_Str,(longlong)&local_88);
      FUN_1800355e0(param_1,_Str,(longlong)&local_88);
LAB_180035a76:
      free(_Dst);
      *(int *)(param_1 + 0xd0) = local_80;
      if (local_80 != 0) {
        if (local_80 != 2) {
          if ((*(longlong *)(param_1 + 0x18) == 0) && (uVar5 = uVar3, 0 < *(int *)(param_1 + 0x20)))
          {
            do {
              lVar1 = *(longlong *)(uVar3 + *(longlong *)(param_1 + 0x10));
              if ((*(int *)(lVar1 + 0x50) == 0) ||
                 (pcVar2 = strchr(*(char **)(lVar1 + 0x48),0x2c), pcVar2 != (char *)0x0))
              goto LAB_180035ae7;
              uVar4 = (int)uVar5 + 1;
              uVar3 = uVar3 + 8;
              uVar5 = (ulonglong)uVar4;
            } while ((int)uVar4 < *(int *)(param_1 + 0x20));
          }
          *(undefined4 *)(param_1 + 0xd4) = 1;
        }
LAB_180035ae7:
        uVar3 = 1;
      }
      local_88 = CM3UParser::decodingState::vftable;
      if (local_40 != (undefined8 *)0x0) {
        (**(code **)*local_40)(local_40,1);
      }
      _Memory = local_38;
      if (local_38 != (undefined8 *)0x0) {
        if ((undefined8 *)local_38[0xc] != &DAT_180089844) {
          free((undefined8 *)local_38[0xc]);
        }
        if ((undefined8 *)_Memory[9] != &DAT_180089844) {
          free((undefined8 *)_Memory[9]);
        }
        if ((undefined8 *)_Memory[6] != &DAT_180089844) {
          free((undefined8 *)_Memory[6]);
        }
        if ((undefined8 *)_Memory[3] != &DAT_180089844) {
          free((undefined8 *)_Memory[3]);
        }
        if ((undefined8 *)*_Memory != &DAT_180089844) {
          free((undefined8 *)*_Memory);
        }
        free(_Memory);
      }
      if (local_58 != &DAT_180089844) {
        free(local_58);
      }
      return uVar3;
    }
  }
  return 0;
}


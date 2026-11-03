// rea decompile_all
// name: FUN_18002a4f0
// address: 0x18002a4f0
// body: available
// range: 0x18002a4f0-0x18002a656 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_18002a4f0(longlong param_1,longlong param_2)

{
  void *_Src;
  void *_Dst;
  uint uVar1;
  uint uVar2;
  longlong lVar3;
  
  FUN_180023bf0(param_1,(undefined8 *)(param_2 + 0x10),*(byte *)(param_2 + 10));
  if (-1 < *(short *)(param_2 + 8)) {
    *(short *)(param_1 + 0x3e) = *(short *)(param_2 + 8);
    uVar2 = *(uint *)(param_2 + 0x48);
    _Src = *(void **)(param_2 + 0x40);
    *(undefined1 *)(param_1 + 0x80) = *(undefined1 *)(param_2 + 0x50);
    if (((int)uVar2 < 1) ||
       ((*(uint *)(param_1 + 0x7c) < uVar2 + 1 &&
        (uVar1 = FUN_180006060((undefined8 *)(param_1 + 0x70),uVar2 + 1), uVar1 == 0)))) {
      *(undefined4 *)(param_1 + 0x78) = 0;
      **(undefined1 **)(param_1 + 0x70) = 0;
    }
    else {
      _Dst = *(void **)(param_1 + 0x70);
      *(uint *)(param_1 + 0x78) = uVar2;
      *(undefined1 *)((ulonglong)uVar2 + (longlong)_Dst) = 0;
      memcpy(_Dst,_Src,(ulonglong)uVar2);
    }
  }
  lVar3 = FUN_1800015f8(*(longlong **)(param_1 + 0xe8),0,0x180088128,0x180088290,0);
  if (((lVar3 != 0) && (*(int *)(param_1 + 0x4c) != 0)) && ('\0' < *(char *)(lVar3 + 0x39))) {
    if (*(int *)(param_2 + 0x60) == 0) {
      lVar3 = DAT_1800898c0;
      if ((uint)*(byte *)(param_1 + 0x42) < *(uint *)(DAT_1800898c0 + 0x119c)) {
        uVar2 = FUN_18000c980((longlong *)(param_1 + 0x58),&DAT_18008ad60);
        lVar3 = 0;
        if ((int)uVar2 < 0) {
          *(uint *)(param_1 + 0x40) = *(uint *)(param_1 + 0x40) | 0x80;
          *(char *)(param_1 + 0x42) = *(char *)(param_1 + 0x42) + '\x01';
          return 0xff;
        }
      }
    }
    else if (((*(longlong *)(param_1 + 0x28) != 0) &&
             (lVar3 = FUN_1800015f8(*(longlong **)(*(longlong *)(param_1 + 0x28) + 0x60),0,
                                    0x180088100,0x1800882b8,0), lVar3 != 0)) &&
            (*(int *)(param_1 + 0x4c) < 4)) {
      lVar3 = FUN_180059760(lVar3,param_1,(undefined8 *)(param_2 + 0x58));
    }
  }
  return CONCAT71((int7)((ulonglong)lVar3 >> 8),6);
}


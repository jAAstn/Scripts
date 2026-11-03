// rea decompile_all
// name: FUN_1800087a0
// address: 0x1800087a0
// body: available
// range: 0x1800087a0-0x180008883 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void * FUN_1800087a0(longlong param_1)

{
  size_t _Size;
  void *_Dst;
  
  _Size = ((longlong)*(int *)(param_1 + 0x18) + (longlong)*(int *)(param_1 + 0x10) * 2) * 8 + 0x48;
  _Dst = malloc(_Size);
  if (_Dst == (void *)0x0) {
    return (void *)0x0;
  }
  memset(_Dst,0,_Size);
  *(undefined8 *)((longlong)_Dst + 0x30) = 0;
  *(undefined8 *)((longlong)_Dst + 0x40) = 0;
  *(undefined8 *)((longlong)_Dst + 0x38) = 0;
  *(undefined1 *)((longlong)_Dst + 2) = 1;
  *(undefined4 *)((longlong)_Dst + 0x10) = *(undefined4 *)(param_1 + 0x10);
  *(undefined4 *)((longlong)_Dst + 0x14) = *(undefined4 *)(param_1 + 0x14);
  *(undefined4 *)((longlong)_Dst + 0x18) = *(undefined4 *)(param_1 + 0x18);
  *(longlong *)((longlong)_Dst + 8) = param_1;
  *(void **)((longlong)_Dst + 0x20) = (void *)((longlong)_Dst + 0x48);
  *(longlong *)((longlong)_Dst + 0x28) =
       (longlong)*(int *)(param_1 + 0x10) * 0x10 + 0x48 + (longlong)_Dst;
  memcpy((void *)((longlong)_Dst + 0x48),*(void **)(param_1 + 0x20),
         (longlong)*(int *)(param_1 + 0x10) << 4);
  memcpy(*(void **)((longlong)_Dst + 0x28),*(void **)(param_1 + 0x28),
         (longlong)*(int *)(param_1 + 0x18) << 3);
  FUN_180003340((undefined8 *)((longlong)_Dst + 0x30),
                (longlong)(*(int *)((longlong)_Dst + 0x14) * 0x3c) +
                *(longlong *)((longlong)_Dst + 0x38));
  return _Dst;
}


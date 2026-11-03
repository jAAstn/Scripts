// rea decompile_all
// name: updatewindow
// address: 0x180060160
// body: available
// range: 0x180060160-0x18006026f inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


/* Library Function - Single Match
    updatewindow
   
   Library: Visual Studio 2019 Release */

undefined4 updatewindow(longlong param_1,longlong param_2,uint param_3)

{
  longlong lVar1;
  int iVar2;
  void *_Dst;
  uint uVar3;
  uint uVar4;
  
  lVar1 = *(longlong *)(param_1 + 0x28);
  _Dst = *(void **)(lVar1 + 0x40);
  if (_Dst == (void *)0x0) {
    _Dst = (void *)(**(code **)(param_1 + 0x30))
                             (*(undefined8 *)(param_1 + 0x40),
                              1 << ((byte)*(undefined4 *)(lVar1 + 0x30) & 0x1f),1);
    *(void **)(lVar1 + 0x40) = _Dst;
    if (_Dst == (void *)0x0) {
      return 1;
    }
  }
  uVar4 = *(uint *)(lVar1 + 0x34);
  if (uVar4 == 0) {
    uVar4 = 1 << ((byte)*(undefined4 *)(lVar1 + 0x30) & 0x1f);
    *(uint *)(lVar1 + 0x34) = uVar4;
    *(undefined8 *)(lVar1 + 0x38) = 0;
  }
  if (param_3 < uVar4) {
    uVar4 = uVar4 - *(uint *)(lVar1 + 0x3c);
    if (param_3 < uVar4) {
      uVar4 = param_3;
    }
    memcpy((void *)((ulonglong)*(uint *)(lVar1 + 0x3c) + (longlong)_Dst),
           (void *)(param_2 - (ulonglong)param_3),(ulonglong)uVar4);
    uVar3 = param_3 - uVar4;
    if (uVar3 == 0) {
      *(int *)(lVar1 + 0x3c) = *(int *)(lVar1 + 0x3c) + uVar4;
      iVar2 = *(int *)(lVar1 + 0x3c);
      if (*(int *)(lVar1 + 0x3c) == *(int *)(lVar1 + 0x34)) {
        iVar2 = 0;
      }
      *(int *)(lVar1 + 0x3c) = iVar2;
      if (*(uint *)(lVar1 + 0x34) <= *(uint *)(lVar1 + 0x38)) {
        return 0;
      }
      iVar2 = *(uint *)(lVar1 + 0x38) + uVar4;
    }
    else {
      memcpy(*(void **)(lVar1 + 0x40),(void *)(param_2 - (ulonglong)uVar3),(ulonglong)uVar3);
      iVar2 = *(int *)(lVar1 + 0x34);
      *(uint *)(lVar1 + 0x3c) = uVar3;
    }
  }
  else {
    memcpy(_Dst,(void *)(param_2 - (ulonglong)uVar4),(ulonglong)uVar4);
    iVar2 = *(int *)(lVar1 + 0x34);
    *(undefined4 *)(lVar1 + 0x3c) = 0;
  }
  *(int *)(lVar1 + 0x38) = iVar2;
  return 0;
}


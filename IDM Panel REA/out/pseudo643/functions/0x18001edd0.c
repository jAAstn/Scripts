// rea decompile_all
// name: FUN_18001edd0
// address: 0x18001edd0
// body: available
// range: 0x18001edd0-0x18001ee90 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Ghidra Listing reports a terminal call at 0x18001ee6b to 0x18006901b MSVCRT.DLL::memcpy (external=false, thunk=true, hasNoReturn=false); fallthrough is excluded by Ghidra's flow model. The reason for the terminal flow is not established by this observation.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_18001edd0(longlong param_1,longlong param_2)

{
  void *_Dst;
  int iVar1;
  uint uVar2;
  size_t sVar3;
  undefined8 *puVar4;
  char *_Str;
  
  puVar4 = *(undefined8 **)(param_1 + 0x48);
  if (puVar4 != (undefined8 *)0x0) {
    do {
      iVar1 = _stricmp(*(char **)(param_2 + 0x48),(char *)*puVar4);
      if (iVar1 == 0) {
        _Str = (char *)puVar4[3];
        goto LAB_18001ee1a;
      }
      puVar4 = (undefined8 *)puVar4[6];
    } while (puVar4 != (undefined8 *)0x0);
    _Str = *(char **)(*(longlong *)(param_1 + 0x48) + 0x18);
LAB_18001ee1a:
    puVar4 = (undefined8 *)(param_2 + 0x30);
    if (_Str == (char *)0x0) {
      *(undefined1 *)(param_2 + 0x40) = 0;
    }
    else {
      sVar3 = strlen(_Str);
      *(undefined1 *)(param_2 + 0x40) = 0;
      iVar1 = (int)sVar3;
      if (0 < iVar1) {
        if (iVar1 + 1U <= *(uint *)(param_2 + 0x3c)) {
LAB_18001ee4b:
          *(int *)(param_2 + 0x38) = iVar1;
          _Dst = (void *)*puVar4;
          *(undefined1 *)((sVar3 & 0xffffffff) + (longlong)_Dst) = 0;
          memcpy(_Dst,_Str,sVar3 & 0xffffffff);
          return;
        }
        uVar2 = FUN_180006060(puVar4,iVar1 + 1U);
        if (uVar2 != 0) goto LAB_18001ee4b;
      }
    }
    *(undefined4 *)(param_2 + 0x38) = 0;
    *(undefined1 *)*puVar4 = 0;
  }
  return;
}


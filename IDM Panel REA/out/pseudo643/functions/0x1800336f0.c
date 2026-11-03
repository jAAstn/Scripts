// rea decompile_all
// name: FUN_1800336f0
// address: 0x1800336f0
// body: available
// range: 0x1800336f0-0x180033863 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_1800336f0(undefined8 *param_1)

{
  undefined8 *puVar1;
  void *_Memory;
  uint uVar2;
  ulonglong uVar3;
  ulonglong uVar4;
  ulonglong uVar5;
  
  uVar4 = 0;
  *param_1 = CM3UParser::MasterPlaylist::vftable;
  if (param_1[1] != 0) {
    uVar3 = uVar4;
    uVar5 = uVar4;
    if (0 < *(int *)(param_1 + 3)) {
      do {
        puVar1 = *(undefined8 **)(uVar5 + param_1[1]);
        if (puVar1 != (undefined8 *)0x0) {
          (**(code **)*puVar1)(puVar1,1);
        }
        uVar2 = (int)uVar3 + 1;
        uVar3 = (ulonglong)uVar2;
        uVar5 = uVar5 + 8;
      } while ((int)uVar2 < *(int *)(param_1 + 3));
    }
    if ((void *)param_1[1] != (void *)0x0) {
      free((void *)param_1[1]);
    }
  }
  if (param_1[2] != 0) {
    uVar3 = uVar4;
    if (0 < *(int *)((longlong)param_1 + 0x1c)) {
      do {
        _Memory = *(void **)(uVar3 + param_1[2]);
        if (_Memory != (void *)0x0) {
          if (*(undefined8 **)((longlong)_Memory + 0x98) != &DAT_180089844) {
            free(*(undefined8 **)((longlong)_Memory + 0x98));
          }
          if (*(undefined8 **)((longlong)_Memory + 0x80) != &DAT_180089844) {
            free(*(undefined8 **)((longlong)_Memory + 0x80));
          }
          if (*(undefined8 **)((longlong)_Memory + 0x68) != &DAT_180089844) {
            free(*(undefined8 **)((longlong)_Memory + 0x68));
          }
          if (*(undefined8 **)((longlong)_Memory + 0x50) != &DAT_180089844) {
            free(*(undefined8 **)((longlong)_Memory + 0x50));
          }
          if (*(undefined8 **)((longlong)_Memory + 0x38) != &DAT_180089844) {
            free(*(undefined8 **)((longlong)_Memory + 0x38));
          }
          if (*(undefined8 **)((longlong)_Memory + 0x20) != &DAT_180089844) {
            free(*(undefined8 **)((longlong)_Memory + 0x20));
          }
          if (*(undefined8 **)((longlong)_Memory + 8) != &DAT_180089844) {
            free(*(undefined8 **)((longlong)_Memory + 8));
          }
          free(_Memory);
        }
        uVar2 = (int)uVar4 + 1;
        uVar4 = (ulonglong)uVar2;
        uVar3 = uVar3 + 8;
      } while ((int)uVar2 < *(int *)((longlong)param_1 + 0x1c));
    }
    if ((void *)param_1[2] != (void *)0x0) {
      free((void *)param_1[2]);
    }
  }
  if ((undefined8 *)param_1[7] != &DAT_180089844) {
    free((undefined8 *)param_1[7]);
  }
  if ((undefined8 *)param_1[4] == &DAT_180089844) {
    return;
  }
                    /* WARNING: Could not recover jumptable at 0x000180033858. Too many branches */
                    /* WARNING: Treating indirect jump as call */
  free((undefined8 *)param_1[4]);
  return;
}


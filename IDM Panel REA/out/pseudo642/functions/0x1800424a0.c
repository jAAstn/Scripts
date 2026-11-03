// rea decompile_all
// name: FUN_1800424a0
// address: 0x1800424a0
// body: available
// range: 0x1800424a0-0x1800425e7 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_1800424a0(undefined8 *param_1,undefined8 *param_2,undefined4 param_3)

{
  int *piVar1;
  longlong lVar2;
  longlong *plVar3;
  undefined8 *puVar4;
  undefined1 local_48 [8];
  undefined8 local_40;
  undefined1 local_38 [8];
  undefined8 local_30;
  undefined1 local_28 [8];
  undefined8 local_20;
  
  lVar2 = DAT_180084840;
  if ((*(int *)((longlong)param_2 + 0x24) == 0xc) && ((longlong *)param_2[6] != (longlong *)0x0)) {
    plVar3 = (longlong *)(**(code **)(*(longlong *)param_2[6] + 0x28))();
    if (plVar3 != (longlong *)0x0) {
      FUN_180043210((longlong *)(lVar2 + 0x2ec8),plVar3,1);
    }
    puVar4 = (undefined8 *)param_2[6];
    piVar1 = (int *)((longlong)*(int *)(puVar4[1] + 4) + (longlong)(puVar4 + 1));
    *piVar1 = *piVar1 + -1;
    if (*piVar1 == 0) {
      if (puVar4 + 1 == (undefined8 *)0x0) {
        puVar4 = (undefined8 *)0x0;
      }
      if (puVar4 != (undefined8 *)0x0) {
        (**(code **)*puVar4)(puVar4,1);
      }
    }
  }
  if ((*(int *)((longlong)param_2 + 0x24) == 0x9a) && (lVar2 = param_2[6], lVar2 != 0)) {
    piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar2 + 0x18) + 4) + 0x18 + lVar2);
    *piVar1 = *piVar1 + -1;
    if (*piVar1 == 0) {
      puVar4 = (undefined8 *)((longlong)*(int *)(*(longlong *)(lVar2 + 0x18) + 8) + 0x18 + lVar2);
      (**(code **)*puVar4)(puVar4,1);
    }
  }
  if (*(int *)(param_2 + 7) != 0) {
    puVar4 = FUN_180041de0(param_1,*(int *)(param_2 + 7));
    param_2[7] = puVar4;
    if (puVar4 != (undefined8 *)0x0) {
      local_48[0] = 0;
      local_40 = 0;
      local_38[0] = 0;
      local_30 = 0;
      local_28[0] = 0;
      local_20 = 0;
      FUN_1800401a0((longlong)puVar4,*(uint *)((longlong)param_2 + 0x2c),param_3,0,
                    (ulonglong *)local_28,(ulonglong *)local_38,(ulonglong *)local_48);
    }
  }
                    /* WARNING: Could not recover jumptable at 0x0001800425e5. Too many branches */
                    /* WARNING: Treating indirect jump as call */
  (**(code **)*param_2)(param_2,1);
  return;
}


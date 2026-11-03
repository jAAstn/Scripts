// rea decompile_all
// name: FUN_180027590
// address: 0x180027590
// body: available
// range: 0x180027590-0x1800276b1 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


longlong * FUN_180027590(longlong *param_1,longlong param_2,longlong *param_3)

{
  int *piVar1;
  longlong lVar2;
  undefined8 *puVar3;
  longlong *plVar4;
  
  lVar2 = FUN_1800495d0(*(longlong *)(*(longlong *)(param_2 + 0x28) + 0x20),*(int *)(param_2 + 0x44)
                       );
  if (lVar2 == 0) {
    plVar4 = (longlong *)0x0;
  }
  else {
    plVar4 = (longlong *)((longlong)*(int *)(*(longlong *)(lVar2 + 0x18) + 8) + 0x18 + lVar2);
  }
  lVar2 = FUN_1800015f8(plVar4,(int)plVar4 - (int)lVar2,0x180083178,0x1800831a0,0);
  if (lVar2 == 0) {
    puVar3 = malloc(0x28);
    if (puVar3 != (undefined8 *)0x0) {
      *(undefined4 *)(puVar3 + 4) = 1;
      puVar3[1] = &DAT_1800740b8;
      *puVar3 = RequestedLink::vftable;
      puVar3[2] = param_2;
      puVar3[3] = param_3;
      if (param_3 != (longlong *)0x0) {
        piVar1 = (int *)((longlong)param_3 +
                        (longlong)
                        *(int *)(*(longlong *)
                                  ((longlong)param_3 + (longlong)*(int *)(*param_3 + 8) + 8) + 4) +
                        8 + (longlong)*(int *)(*param_3 + 8));
        *piVar1 = *piVar1 + 1;
      }
      lVar2 = puVar3[2];
      *param_1 = (longlong)puVar3;
      piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar2 + 8) + 4) + 8 + lVar2);
      *piVar1 = *piVar1 + 1;
      return param_1;
    }
    *param_1 = 0;
  }
  else {
    *param_1 = param_2;
    if (param_2 != 0) {
      piVar1 = (int *)((longlong)*(int *)(*(longlong *)(param_2 + 8) + 4) + 8 + param_2);
      *piVar1 = *piVar1 + 1;
      return param_1;
    }
  }
  return param_1;
}


// rea decompile_all
// name: FUN_1800267f0
// address: 0x1800267f0
// body: available
// range: 0x1800267f0-0x1800269af inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_1800267f0(longlong param_1,undefined8 *param_2,undefined1 param_3)

{
  int *piVar1;
  longlong lVar2;
  undefined8 *puVar3;
  undefined8 *puVar4;
  longlong lVar5;
  longlong lVar6;
  
  if (*(int *)(param_2 + 1) == 0) {
    lVar2 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8);
    lVar5 = *(longlong *)(lVar2 + 0xd8 + param_1);
    if (lVar5 != 0) {
      piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar5 + 0x18) + 4) + 0x18 + lVar5);
      *piVar1 = *piVar1 + -1;
      if (*piVar1 == 0) {
        puVar3 = (undefined8 *)((longlong)*(int *)(*(longlong *)(lVar5 + 0x18) + 8) + 0x18 + lVar5);
        (**(code **)*puVar3)(puVar3,1);
      }
      *(undefined8 *)(lVar2 + 0xd8 + param_1) = 0;
    }
  }
  else {
    lVar5 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8);
    lVar2 = FUN_18004b350(DAT_1800898c0 + 0x1130,*(int *)(lVar5 + 0x34 + param_1),param_2,
                          *(int *)(lVar5 + 0x60 + param_1));
    lVar6 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8);
    lVar5 = *(longlong *)(lVar6 + 0xd8 + param_1);
    if (lVar2 != lVar5) {
      if (lVar5 != 0) {
        piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar5 + 0x18) + 4) + 0x18 + lVar5);
        *piVar1 = *piVar1 + -1;
        if (*piVar1 == 0) {
          puVar3 = (undefined8 *)
                   ((longlong)*(int *)(*(longlong *)(lVar5 + 0x18) + 8) + 0x18 + lVar5);
          (**(code **)*puVar3)(puVar3,1);
        }
      }
      *(longlong *)(lVar6 + 0xd8 + param_1) = lVar2;
      if (lVar2 != 0) {
        piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar2 + 0x18) + 4) + 0x18 + lVar2);
        *piVar1 = *piVar1 + 1;
      }
    }
    if (*(longlong *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xd8 + param_1) == 0) {
      puVar3 = malloc(0x2e8);
      if (puVar3 != (undefined8 *)0x0) {
        puVar3 = FUN_180024650(puVar3,param_2,param_1,0);
        if (puVar3 != (undefined8 *)0x0) {
          *(undefined1 *)((longlong)puVar3 + 0x31) = param_3;
          *(undefined2 *)((longlong)puVar3 + 0x2d) = 0x101;
          lVar5 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8);
          puVar4 = *(undefined8 **)(lVar5 + 0xd8 + param_1);
          if (puVar3 != puVar4) {
            if (puVar4 != (undefined8 *)0x0) {
              piVar1 = (int *)((longlong)*(int *)(puVar4[3] + 4) + 0x18 + (longlong)puVar4);
              *piVar1 = *piVar1 + -1;
              if (*piVar1 == 0) {
                puVar4 = (undefined8 *)((longlong)puVar4 + (longlong)*(int *)(puVar4[3] + 8) + 0x18)
                ;
                (**(code **)*puVar4)(puVar4,1);
              }
            }
            *(undefined8 **)(lVar5 + 0xd8 + param_1) = puVar3;
            piVar1 = (int *)((longlong)*(int *)(puVar3[3] + 4) + 0x18 + (longlong)puVar3);
            *piVar1 = *piVar1 + 1;
          }
        }
      }
    }
  }
  return *(undefined8 *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xd8 + param_1);
}


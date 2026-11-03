// rea decompile_all
// name: FUN_18001c260
// address: 0x18001c260
// body: available
// range: 0x18001c260-0x18001c28c inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Ghidra Listing reports a terminal call at 0x18001c288 to 0x1800423f0 FUN_1800423f0 (external=false, thunk=false, hasNoReturn=false); fallthrough is excluded by Ghidra's flow model. The reason for the terminal flow is not established by this observation.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_18001c260(longlong param_1,longlong param_2,ushort param_3)

{
  undefined8 *puVar1;
  undefined8 *puVar2;
  longlong *plVar3;
  longlong *plVar4;
  longlong *plVar5;
  
  *(longlong *)(param_1 + 0x2eb8) = param_2;
  *(undefined4 *)(param_1 + 0x2ec0) = 0;
  if (0x69 < param_3) {
    plVar4 = *(longlong **)(param_1 + 0x2460);
    plVar5 = plVar4 + (longlong)*(int *)(param_1 + 0x2468) * 0x20;
    if (plVar4 < plVar5) {
      do {
        FUN_180039620(param_2,plVar4);
        puVar1 = (undefined8 *)plVar4[0x1f];
        if (puVar1 != (undefined8 *)0x0) {
          *(undefined4 *)(puVar1 + 4) = *(undefined4 *)((longlong)plVar4 + 0x34);
          if (*(char *)(param_2 + 0x38) < '\x01') {
            FUN_1800424a0(*(undefined8 **)(param_2 + 0x10),puVar1,8);
          }
          else {
            plVar3 = puVar1 + 1;
            puVar2 = *(undefined8 **)(param_2 + 0x3e0);
            *plVar3 = param_2 + 0x3d8;
            puVar1[2] = puVar2;
            *puVar2 = plVar3;
            *(longlong **)(param_2 + 0x3e0) = plVar3;
            puVar1[3] = param_2 + 0x3d8;
            *(int *)(param_2 + 1000) = *(int *)(param_2 + 1000) + 1;
          }
        }
        if ((void *)plVar4[3] != (void *)0x0) {
          free((void *)plVar4[3]);
        }
        if ((undefined2 *)*plVar4 != &DAT_1800847c4) {
          free((undefined2 *)*plVar4);
        }
        plVar4 = plVar4 + 0x20;
      } while (plVar4 < plVar5);
      *(undefined4 *)(param_1 + 0x2468) = 0;
    }
    else {
      *(undefined4 *)(param_1 + 0x2468) = 0;
    }
    return;
  }
  FUN_1800423f0((undefined8 *)(param_1 + 0x2438),4);
  return;
}


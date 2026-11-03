// rea decompile_all
// name: FUN_18004b350
// address: 0x18004b350
// body: available
// range: 0x18004b350-0x18004b478 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


longlong FUN_18004b350(longlong param_1,int param_2,undefined8 *param_3,int param_4)

{
  uint uVar1;
  int iVar2;
  longlong lVar3;
  longlong lVar4;
  undefined8 *puVar5;
  
  if ((((*(int *)(param_3 + 1) == 0) && (param_4 == 0)) ||
      (lVar4 = *(longlong *)(param_1 + 8), lVar4 == param_1)) || (puVar5 = param_3, lVar4 == 0)) {
    return 0;
  }
  do {
    lVar3 = (longlong)*(int *)(*(longlong *)(lVar4 + 0x18) + 8);
    if (*(int *)(lVar3 + 0x44 + lVar4) == param_2) {
      if (param_4 != 0) {
        if (*(int *)(lVar3 + 0x70 + lVar4) != param_4) goto LAB_18004b444;
        if ((*(longlong *)(lVar3 + 0x78 + lVar4) == 0) && (*(char *)(lVar4 + 0x2d) != '\0')) {
          return lVar4;
        }
      }
      if (((*(int *)(param_3 + 1) != 0) &&
          (uVar1 = *(uint *)(lVar3 + 0x88 + lVar4), uVar1 == *(uint *)(puVar5 + 1))) &&
         (iVar2 = strncmp(*(char **)(lVar3 + 0x80 + lVar4),(char *)*puVar5,(ulonglong)uVar1),
         iVar2 == 0)) {
        if (*(char *)(lVar4 + 0x2d) != '\0') {
          return lVar4;
        }
        lVar3 = *(longlong *)((longlong)*(int *)(*(longlong *)(lVar4 + 0x18) + 8) + 0xe8 + lVar4);
        if (lVar3 != 0) {
          return lVar3;
        }
        puVar5 = (undefined8 *)
                 ((longlong)*(int *)(*(longlong *)(lVar4 + 0x18) + 0xc) + 0x28 + lVar4);
        uVar1 = *(uint *)(puVar5 + 1);
        if (uVar1 == 0) {
          return 0;
        }
        if ((uVar1 == *(uint *)(param_3 + 1)) &&
           (iVar2 = strncmp((char *)*puVar5,(char *)*param_3,(ulonglong)uVar1), iVar2 == 0)) {
          return 0;
        }
      }
    }
LAB_18004b444:
    lVar4 = *(longlong *)(lVar4 + 8);
    if (lVar4 == param_1) {
      return 0;
    }
    if (lVar4 == 0) {
      return 0;
    }
  } while( true );
}


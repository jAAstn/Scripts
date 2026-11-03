// rea decompile_all
// name: FUN_18001ef90
// address: 0x18001ef90
// body: available
// range: 0x18001ef90-0x18001f0c4 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_18001ef90(longlong param_1,longlong param_2,int param_3)

{
  int *piVar1;
  uint uVar2;
  int iVar3;
  int iVar4;
  uint *puVar5;
  int iVar6;
  
  iVar4 = 0;
  if (0 < param_3) {
    piVar1 = (int *)(param_1 + 0x48);
    do {
      puVar5 = (uint *)(param_1 + 0x40);
      if (*(int *)(param_1 + 0x4c) == 3) {
        iVar6 = 4 - *puVar5;
        if (param_3 - iVar4 <= iVar6) {
          iVar6 = param_3 - iVar4;
        }
        memcpy((void *)((longlong)(int)*puVar5 + 0x39 + param_1),(void *)(iVar4 + param_2),
               (longlong)iVar6);
        uVar2 = *puVar5;
        iVar4 = iVar4 + iVar6;
        if (iVar6 < (int)(4 - uVar2)) {
          *puVar5 = iVar6 + uVar2;
          return 0;
        }
        *puVar5 = 0;
        *(undefined4 *)(param_1 + 0x4c) = 0;
        *piVar1 = 0;
        if ((byte)(*(char *)(param_1 + 0x39) - 10U) < 2) {
          return 1;
        }
        iVar6 = FUN_18001ef10((ulonglong)uVar2,(uint3 *)(param_1 + 0x3a));
        *(int *)(param_1 + 0x44) = iVar6 + 0xb;
      }
      iVar3 = *(int *)(param_1 + 0x44) - *piVar1;
      iVar6 = iVar3;
      if (param_3 - iVar4 <= iVar3) {
        iVar6 = param_3 - iVar4;
      }
      iVar4 = iVar4 + iVar6;
      if (iVar3 == iVar6) {
        *(undefined4 *)(param_1 + 0x40) = 0;
        iVar6 = 0;
        *(int *)(param_1 + 0x44) = 0;
        *(undefined4 *)(param_1 + 0x4c) = 3;
      }
      else {
        iVar6 = iVar6 + *piVar1;
      }
      *piVar1 = iVar6;
    } while (iVar4 < param_3);
  }
  return 0;
}


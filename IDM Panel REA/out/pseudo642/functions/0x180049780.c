// rea decompile_all
// name: FUN_180049780
// address: 0x180049780
// body: available
// range: 0x180049780-0x180049866 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


longlong FUN_180049780(longlong param_1,int param_2,undefined8 *param_3,int param_4)

{
  uint uVar1;
  longlong lVar2;
  longlong lVar3;
  longlong *plVar4;
  char cVar5;
  int iVar6;
  
  if (*(int *)(param_3 + 1) != 0) {
    for (lVar2 = *(longlong *)(param_1 + 8); (lVar2 != param_1 && (lVar2 != 0));
        lVar2 = *(longlong *)(lVar2 + 8)) {
      if (*(char *)(lVar2 + 0x2f) != '\0') {
        lVar3 = *(longlong *)(lVar2 + 0x18);
        if ((*(int *)((longlong)*(int *)(lVar3 + 8) + 0x44 + lVar2) == param_2) &&
           ((param_4 == 0 || (*(int *)((longlong)*(int *)(lVar3 + 8) + 0x70 + lVar2) == param_4))))
        {
          plVar4 = *(longlong **)(lVar2 + 0x60);
          if (plVar4 == (longlong *)0x0) {
            uVar1 = *(uint *)((longlong)*(int *)(lVar3 + 0xc) + 0x48 + lVar2);
            if ((uVar1 == *(uint *)(param_3 + 1)) &&
               (iVar6 = strncmp(*(char **)((longlong)*(int *)(lVar3 + 0xc) + 0x40 + lVar2),
                                (char *)*param_3,(ulonglong)uVar1), iVar6 == 0)) {
              cVar5 = '\x01';
            }
            else {
              cVar5 = '\0';
            }
          }
          else {
            cVar5 = (**(code **)(*plVar4 + 0x28))
                              (plVar4,param_3,(longlong)*(int *)(lVar3 + 0xc) + 0x40 + lVar2,0);
          }
          if (cVar5 != '\0') {
            return lVar2;
          }
        }
      }
    }
  }
  return 0;
}


// rea decompile_all
// name: FUN_180006970
// address: 0x180006970
// body: available
// range: 0x180006970-0x180006a95 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_180006970(longlong *param_1,uint param_2,ulonglong param_3,LPCWSTR param_4,
                       uint param_5,byte param_6)

{
  uint uVar1;
  void *in_RAX;
  ulonglong uVar2;
  undefined4 extraout_var;
  undefined4 extraout_var_00;
  uint uVar3;
  LPWSTR pWVar4;
  
  uVar3 = (uint)param_3;
  if (param_4 != (LPCWSTR)0x0) {
    in_RAX = (void *)0x0;
    if ((int)param_5 < 0) {
      in_RAX = (void *)strlen((char *)param_4);
      param_5 = (uint)in_RAX;
    }
    if (param_5 == 0) {
      uVar2 = FUN_180006ed0(param_1,param_2,uVar3);
      return uVar2;
    }
    uVar1 = *(uint *)(param_1 + 1);
    if (param_2 <= uVar1) {
      if (((param_3 & 0xffffffff) >> 0x1f != 0) || (uVar1 < param_2 + uVar3)) {
        uVar3 = uVar1 - param_2;
      }
      uVar1 = FUN_180005e30(param_1,(uVar1 - uVar3) + 1 + param_5);
      in_RAX = (void *)CONCAT44(extraout_var,uVar1);
      if (uVar1 != 0) {
        pWVar4 = (LPWSTR)((longlong)(int)param_2 + *param_1);
        uVar2 = (ulonglong)((((int)param_1[1] - param_2) - uVar3) + 1);
        if (param_5 != uVar3) {
          memmove((void *)((ulonglong)param_5 + (longlong)pWVar4),
                  (void *)((ulonglong)uVar3 + (longlong)pWVar4),uVar2);
        }
        uVar1 = FUN_180005c20(param_6,param_4,param_5,*(byte *)(param_1 + 2),pWVar4,param_5);
        in_RAX = (void *)CONCAT44(extraout_var_00,uVar1);
        if (-1 < (int)uVar1) {
          if (uVar1 < param_5) {
            in_RAX = memmove((void *)((longlong)pWVar4 + (longlong)(int)uVar1),
                             (void *)((ulonglong)param_5 + (longlong)pWVar4),uVar2);
          }
          *(uint *)(param_1 + 1) = (int)param_1[1] + (uVar1 - uVar3);
          return CONCAT71((int7)((ulonglong)in_RAX >> 8),1);
        }
      }
    }
  }
  return (ulonglong)in_RAX & 0xffffffffffffff00;
}


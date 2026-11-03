// rea decompile_all
// name: FUN_1800064a0
// address: 0x1800064a0
// body: available
// range: 0x1800064a0-0x1800065ef inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_1800064a0(longlong *param_1,uint param_2,ulonglong param_3,char *param_4,
                       va_list param_5)

{
  int iVar1;
  int iVar2;
  ulonglong uVar3;
  uint uVar4;
  
  iVar1 = (int)param_3;
  if (param_4 == (char *)0x0) {
    return 0xffffffff;
  }
  if (*(uint *)(param_1 + 1) < param_2) {
    return 0xffffffff;
  }
  if ((param_3 >> 0x1f & 1) == 0) {
    if (iVar1 == 0) {
      if (*(int *)((longlong)param_1 + 0xc) != 0) goto LAB_18000654a;
      goto LAB_1800064ff;
    }
  }
  else {
LAB_1800064ff:
    if (DAT_180089880 == (code *)0x0) {
      iVar1 = _vscprintf(param_4,param_5);
    }
    else {
      iVar1 = (*DAT_180089880)(param_4,&PTR_DAT_1800872e8,param_5);
    }
    if (iVar1 == 0) goto LAB_18000654a;
  }
  uVar4 = param_2 + 1 + iVar1;
  if ((*(uint *)((longlong)param_1 + 0xc) < uVar4) &&
     (uVar4 = FUN_180006060(param_1,uVar4), uVar4 == 0)) {
    return 0xffffffff;
  }
LAB_18000654a:
  if (DAT_180089878 == (code *)0x0) {
    iVar2 = _vsnprintf((char *)((ulonglong)param_2 + *param_1),
                       (ulonglong)((*(int *)((longlong)param_1 + 0xc) - param_2) - 1),param_4,
                       param_5);
  }
  else {
    iVar2 = (*DAT_180089878)();
  }
  if (iVar2 < 0) {
    if ((iVar1 < 0) &&
       (uVar3 = FUN_1800064a0(param_1,param_2,0xffffffff,param_4,param_5), (uVar3 >> 0x1f & 1) == 0)
       ) {
      return uVar3;
    }
    uVar4 = *(uint *)(param_1 + 1);
    if (param_2 < *(uint *)(param_1 + 1)) {
      uVar4 = param_2;
    }
    *(uint *)(param_1 + 1) = uVar4;
    *(undefined1 *)((ulonglong)uVar4 + *param_1) = 0;
    return 0xffffffff;
  }
  *(uint *)(param_1 + 1) = iVar2 + param_2;
  *(undefined1 *)((ulonglong)(iVar2 + param_2) + *param_1) = 0;
  return (ulonglong)*(uint *)(param_1 + 1);
}


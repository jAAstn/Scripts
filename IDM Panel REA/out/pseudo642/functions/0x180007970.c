// rea decompile_all
// name: FUN_180007970
// address: 0x180007970
// body: available
// range: 0x180007970-0x180007ad7 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_180007970(longlong *param_1,uint param_2,ulonglong param_3,wchar_t *param_4,
                       va_list param_5)

{
  int iVar1;
  uint uVar2;
  int iVar3;
  ulonglong uVar4;
  
  iVar1 = (int)param_3;
  if (param_4 == (wchar_t *)0x0) {
    return 0xffffffff;
  }
  if (*(uint *)(param_1 + 1) < param_2) {
    return 0xffffffff;
  }
  if ((param_3 >> 0x1f & 1) == 0) {
    if (iVar1 == 0) {
      if (*(int *)((longlong)param_1 + 0xc) != 0) goto LAB_180007a22;
      goto LAB_1800079d1;
    }
  }
  else {
LAB_1800079d1:
    if (DAT_1800847f0 == (code *)0x0) {
      iVar1 = _vscwprintf(param_4,param_5);
    }
    else {
      iVar1 = (*DAT_1800847f0)(param_4,&PTR_DAT_1800822e8,param_5);
    }
    if (iVar1 == 0) goto LAB_180007a22;
  }
  uVar2 = (param_2 + iVar1) * 2 + 2;
  if ((*(uint *)((longlong)param_1 + 0xc) < uVar2) &&
     (uVar2 = FUN_1800077f0(param_1,uVar2), uVar2 == 0)) {
    return 0xffffffff;
  }
LAB_180007a22:
  if (DAT_1800847e8 == (code *)0x0) {
    iVar3 = _vsnwprintf((wchar_t *)(*param_1 + (ulonglong)param_2 * 2),
                        (ulonglong)(((*(uint *)((longlong)param_1 + 0xc) >> 1) - param_2) - 1),
                        param_4,param_5);
  }
  else {
    iVar3 = (*DAT_1800847e8)();
  }
  if (iVar3 < 0) {
    if ((iVar1 < 0) &&
       (uVar4 = FUN_180007970(param_1,param_2,0xffffffff,param_4,param_5), (uVar4 >> 0x1f & 1) == 0)
       ) {
      return uVar4;
    }
    uVar2 = *(uint *)(param_1 + 1);
    if (param_2 < *(uint *)(param_1 + 1)) {
      uVar2 = param_2;
    }
    *(uint *)(param_1 + 1) = uVar2;
    *(undefined2 *)(*param_1 + (ulonglong)uVar2 * 2) = 0;
    return 0xffffffff;
  }
  *(uint *)(param_1 + 1) = iVar3 + param_2;
  *(undefined2 *)(*param_1 + (ulonglong)(iVar3 + param_2) * 2) = 0;
  return (ulonglong)*(uint *)(param_1 + 1);
}


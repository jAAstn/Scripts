// rea decompile_all
// name: FUN_180029030
// address: 0x180029030
// body: available
// range: 0x180029030-0x1800291a4 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8
FUN_180029030(longlong param_1,undefined8 *param_2,undefined4 *param_3,longlong *param_4,
             VARIANTARG *param_5)

{
  LONG LVar1;
  UINT UVar2;
  ulonglong uVar3;
  BSTR pOVar4;
  undefined8 *puVar5;
  undefined8 *extraout_RAX;
  BSTR pOVar6;
  LONG local_38 [2];
  LONG local_30 [2];
  undefined8 *local_28;
  uint local_20;
  
  uVar3 = FUN_180025420(param_1,param_2,param_3,param_4,param_5);
  if (((char)uVar3 == '\0') ||
     (uVar3 = FUN_18002d020((longlong *)(param_1 + 0xf0),(longlong)param_2,(ulonglong)param_3,
                            param_4), (char)uVar3 == '\0')) {
    return uVar3 & 0xffffffffffffff00;
  }
  pOVar4 = (BSTR)0x0;
  pOVar6 = pOVar4;
  if (param_1 != 0) {
    pOVar6 = (BSTR)((longlong)*(int *)(*(longlong *)(param_1 + 0xa0) + 8) + 0xa0 + param_1);
  }
  FUN_18001d1c0(*(longlong *)(*(longlong *)(param_1 + 0xa8) + 0x18),(longlong *)&local_28,
                *(longlong **)(pOVar6 + 0x28),(longlong)pOVar6,*(uint *)(pOVar6 + 0x66),'\0');
  local_38[0] = 0;
  SafeArrayGetLBound((SAFEARRAY *)*param_4,1,local_38);
  LVar1 = local_38[0];
  if (local_38[0] < 9) {
    local_30[0] = 0;
    SafeArrayGetUBound((SAFEARRAY *)*param_4,1,local_30);
  }
  puVar5 = (undefined8 *)(*(longlong *)(*param_4 + 0x10) + (longlong)(8 - LVar1) * 8);
  if (local_20 != 0) {
    UVar2 = SysStringLen((BSTR)*puVar5);
    if (local_20 <= UVar2) {
      FUN_180008230(&local_28,(BSTR)*puVar5);
      goto LAB_180029169;
    }
    pOVar4 = FUN_180008230(&local_28,(BSTR)0x0);
  }
  if ((BSTR)*puVar5 != pOVar4) {
    SysFreeString((BSTR)*puVar5);
    *puVar5 = pOVar4;
  }
LAB_180029169:
  puVar5 = &DAT_180089844;
  if (local_28 != &DAT_180089844) {
    free((void *)((longlong)local_28 + -4));
    puVar5 = extraout_RAX;
  }
  return CONCAT71((int7)((ulonglong)puVar5 >> 8),1);
}


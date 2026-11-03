// rea decompile_all
// name: FUN_1800286d0
// address: 0x1800286d0
// body: available
// range: 0x1800286d0-0x180028844 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8
FUN_1800286d0(longlong param_1,undefined8 *param_2,undefined4 *param_3,longlong *param_4,
             VARIANTARG *param_5)

{
  undefined8 *puVar1;
  LONG LVar2;
  UINT UVar3;
  ulonglong uVar4;
  BSTR pOVar5;
  undefined2 *puVar6;
  undefined2 *extraout_RAX;
  BSTR pOVar7;
  LONG local_38 [2];
  LONG local_30 [2];
  undefined2 *local_28;
  uint local_20;
  
  uVar4 = FUN_180024850(param_1,param_2,param_3,param_4,param_5);
  if (((char)uVar4 == '\0') ||
     (uVar4 = FUN_18002c420((longlong *)(param_1 + 0xf0),(longlong)param_2,(ulonglong)param_3,
                            param_4), (char)uVar4 == '\0')) {
    return uVar4 & 0xffffffffffffff00;
  }
  pOVar5 = (BSTR)0x0;
  pOVar7 = pOVar5;
  if (param_1 != 0) {
    pOVar7 = (BSTR)((longlong)*(int *)(*(longlong *)(param_1 + 0xa0) + 8) + 0xa0 + param_1);
  }
  FUN_18001cbb0(*(longlong *)(*(longlong *)(param_1 + 0xa8) + 0x18),(longlong *)&local_28,
                *(longlong *)(pOVar7 + 0x28),(longlong)pOVar7,*(uint *)(pOVar7 + 0x66),'\0');
  local_38[0] = 0;
  SafeArrayGetLBound((SAFEARRAY *)*param_4,1,local_38);
  LVar2 = local_38[0];
  if (local_38[0] < 9) {
    local_30[0] = 0;
    SafeArrayGetUBound((SAFEARRAY *)*param_4,1,local_30);
  }
  puVar1 = (undefined8 *)(*(longlong *)(*param_4 + 0x10) + (longlong)(8 - LVar2) * 8);
  if (local_20 != 0) {
    UVar3 = SysStringLen((BSTR)*puVar1);
    if (local_20 <= UVar3) {
      FUN_180007ff0(&local_28,(BSTR)*puVar1);
      goto LAB_180028809;
    }
    pOVar5 = FUN_180007ff0(&local_28,(BSTR)0x0);
  }
  if ((BSTR)*puVar1 != pOVar5) {
    SysFreeString((BSTR)*puVar1);
    *puVar1 = pOVar5;
  }
LAB_180028809:
  puVar6 = &DAT_1800847c4;
  if (local_28 != &DAT_1800847c4) {
    free(local_28 + -2);
    puVar6 = extraout_RAX;
  }
  return CONCAT71((int7)((ulonglong)puVar6 >> 8),1);
}


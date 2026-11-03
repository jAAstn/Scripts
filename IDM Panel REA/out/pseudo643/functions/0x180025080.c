// rea decompile_all
// name: FUN_180025080
// address: 0x180025080
// body: available
// range: 0x180025080-0x18002522b inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8
FUN_180025080(longlong param_1,undefined8 *param_2,undefined4 *param_3,longlong *param_4,
             VARIANTARG *param_5)

{
  byte bVar1;
  LONG LVar2;
  uint uVar3;
  UINT UVar4;
  ulonglong uVar5;
  BSTR pOVar6;
  undefined8 *puVar7;
  undefined8 *extraout_RAX;
  short sVar8;
  longlong lVar9;
  LONG local_38 [2];
  LONG local_30 [2];
  undefined8 *local_28;
  undefined8 uStack_20;
  undefined4 local_18;
  short sStack_14;
  undefined2 uStack_12;
  undefined4 local_10;
  undefined2 local_c;
  
  uVar5 = FUN_180025420(param_1,param_2,param_3,param_4,param_5);
  if ((char)uVar5 == '\0') {
    return uVar5 & 0xffffffffffffff00;
  }
  bVar1 = *(byte *)(param_1 + 0xc4);
  if (bVar1 != 0) {
    local_10 = 0x2f002f;
    lVar9 = -1;
    local_c = 0;
    sVar8 = 0x30;
    if (9 < bVar1) {
      sVar8 = 0x57;
    }
    local_28 = (undefined8 *)0x64006d00640069;
    uStack_20 = 0x6d006c006e0077;
    _local_18 = CONCAT26(0x3a,CONCAT24(sVar8 + (ushort)bVar1,0x760066));
    do {
      lVar9 = lVar9 + 1;
    } while (*(short *)((longlong)&local_28 + lVar9 * 2) != 0);
    FUN_180024360(param_2,(ulonglong)bVar1,&local_28,(uint)lVar9);
  }
  lVar9 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8);
  FUN_18001d1c0(DAT_1800898c0,(longlong *)&local_28,*(longlong **)(lVar9 + 0x58 + param_1),
                param_1 + 8 + lVar9,*(uint *)(lVar9 + 0xd4 + param_1),'\0');
  pOVar6 = (BSTR)0x0;
  local_38[0] = 0;
  SafeArrayGetLBound((SAFEARRAY *)*param_4,1,local_38);
  LVar2 = local_38[0];
  if (local_38[0] < 9) {
    local_30[0] = 0;
    SafeArrayGetUBound((SAFEARRAY *)*param_4,1,local_30);
  }
  uVar3 = (uint)uStack_20;
  puVar7 = (undefined8 *)(*(longlong *)(*param_4 + 0x10) + (longlong)(8 - LVar2) * 8);
  if ((uint)uStack_20 != 0) {
    UVar4 = SysStringLen((BSTR)*puVar7);
    if (uVar3 <= UVar4) {
      FUN_180008230(&local_28,(BSTR)*puVar7);
      goto LAB_1800251ed;
    }
    pOVar6 = FUN_180008230(&local_28,(BSTR)0x0);
  }
  if ((BSTR)*puVar7 != pOVar6) {
    SysFreeString((BSTR)*puVar7);
    *puVar7 = pOVar6;
  }
LAB_1800251ed:
  puVar7 = &DAT_180089844;
  if (local_28 != &DAT_180089844) {
    free((void *)((longlong)local_28 + -4));
    puVar7 = extraout_RAX;
  }
  return CONCAT71((int7)((ulonglong)puVar7 >> 8),1);
}


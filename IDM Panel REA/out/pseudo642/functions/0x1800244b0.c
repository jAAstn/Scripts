// rea decompile_all
// name: FUN_1800244b0
// address: 0x1800244b0
// body: available
// range: 0x1800244b0-0x18002465b inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8
FUN_1800244b0(longlong param_1,undefined8 *param_2,undefined4 *param_3,longlong *param_4,
             VARIANTARG *param_5)

{
  undefined8 *puVar1;
  byte bVar2;
  LONG LVar3;
  uint uVar4;
  UINT UVar5;
  ulonglong uVar6;
  BSTR pOVar7;
  undefined2 *puVar8;
  undefined2 *extraout_RAX;
  short sVar9;
  longlong lVar10;
  LONG local_38 [2];
  LONG local_30 [2];
  undefined2 *local_28;
  undefined8 uStack_20;
  undefined4 local_18;
  short sStack_14;
  undefined2 uStack_12;
  undefined4 local_10;
  undefined2 local_c;
  
  uVar6 = FUN_180024850(param_1,param_2,param_3,param_4,param_5);
  if ((char)uVar6 == '\0') {
    return uVar6 & 0xffffffffffffff00;
  }
  bVar2 = *(byte *)(param_1 + 0xc4);
  if (bVar2 != 0) {
    local_10 = 0x2f002f;
    lVar10 = -1;
    local_c = 0;
    sVar9 = 0x30;
    if (9 < bVar2) {
      sVar9 = 0x57;
    }
    local_28 = (undefined2 *)0x64006d00640069;
    uStack_20 = 0x6d006c006e0077;
    _local_18 = CONCAT26(0x3a,CONCAT24(sVar9 + (ushort)bVar2,0x760066));
    do {
      lVar10 = lVar10 + 1;
    } while (*(short *)((longlong)&local_28 + lVar10 * 2) != 0);
    FUN_180023770(param_2,(ulonglong)bVar2,&local_28,(uint)lVar10);
  }
  lVar10 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8);
  FUN_18001cbb0(DAT_180084840,(longlong *)&local_28,*(longlong *)(lVar10 + 0x58 + param_1),
                param_1 + 8 + lVar10,*(uint *)(lVar10 + 0xd4 + param_1),'\0');
  pOVar7 = (BSTR)0x0;
  local_38[0] = 0;
  SafeArrayGetLBound((SAFEARRAY *)*param_4,1,local_38);
  LVar3 = local_38[0];
  if (local_38[0] < 9) {
    local_30[0] = 0;
    SafeArrayGetUBound((SAFEARRAY *)*param_4,1,local_30);
  }
  uVar4 = (uint)uStack_20;
  puVar1 = (undefined8 *)(*(longlong *)(*param_4 + 0x10) + (longlong)(8 - LVar3) * 8);
  if ((uint)uStack_20 != 0) {
    UVar5 = SysStringLen((BSTR)*puVar1);
    if (uVar4 <= UVar5) {
      FUN_180007ff0(&local_28,(BSTR)*puVar1);
      goto LAB_18002461d;
    }
    pOVar7 = FUN_180007ff0(&local_28,(BSTR)0x0);
  }
  if ((BSTR)*puVar1 != pOVar7) {
    SysFreeString((BSTR)*puVar1);
    *puVar1 = pOVar7;
  }
LAB_18002461d:
  puVar8 = &DAT_1800847c4;
  if (local_28 != &DAT_1800847c4) {
    free(local_28 + -2);
    puVar8 = extraout_RAX;
  }
  return CONCAT71((int7)((ulonglong)puVar8 >> 8),1);
}


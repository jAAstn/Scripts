// rea decompile_all
// name: FUN_18000ec00
// address: 0x18000ec00
// body: available
// range: 0x18000ec00-0x18000ede3 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_18000ec00(longlong *param_1,undefined8 *param_2)

{
  uint *puVar1;
  void *pvVar2;
  void *pvVar3;
  int iVar4;
  uint uVar5;
  uint uVar6;
  short sVar7;
  
  puVar1 = (uint *)(param_2 + 1);
  if ((int)param_1[1] == 0) goto LAB_18000ed83;
  if (*puVar1 == 0) {
    sVar7 = 0;
LAB_18000ec61:
    iVar4 = 1;
    if (sVar7 != 0x2f) {
      iVar4 = -1;
    }
  }
  else {
    sVar7 = *(short *)*param_2;
    if (sVar7 != 0x5c) goto LAB_18000ec61;
    iVar4 = 0;
  }
  if (-1 < iVar4) {
LAB_18000ed83:
    uVar5 = *puVar1;
    pvVar3 = (void *)*param_2;
    if (0 < (int)uVar5) {
      uVar6 = uVar5 * 2 + 2;
      if ((uVar6 <= *(uint *)((longlong)param_1 + 0xc)) ||
         (uVar6 = FUN_180007a20(param_1,uVar6), uVar6 != 0)) {
        pvVar2 = (void *)*param_1;
        *(uint *)(param_1 + 1) = uVar5;
        *(undefined2 *)((longlong)pvVar2 + (ulonglong)uVar5 * 2) = 0;
        memcpy(pvVar2,pvVar3,(ulonglong)(uVar5 * 2));
        return;
      }
    }
    *(uint *)(param_1 + 1) = 0;
    *(undefined2 *)*param_1 = 0;
    return;
  }
  if ((*puVar1 == 2) && (iVar4 = wcsncmp((wchar_t *)*param_2,L"..",2), iVar4 == 0)) {
    FUN_18000edf0(param_1);
    return;
  }
  if (*puVar1 == 0) {
    return;
  }
  if ((*puVar1 == 1) && (iVar4 = wcsncmp((wchar_t *)*param_2,L".",1), iVar4 == 0)) {
    return;
  }
  uVar5 = *(uint *)(param_1 + 1);
  if (uVar5 - 1 < uVar5) {
    sVar7 = *(short *)(*param_1 + (ulonglong)(uVar5 - 1) * 2);
    if (sVar7 == 0x5c) {
      iVar4 = 0;
      goto LAB_18000ecf6;
    }
  }
  else {
    sVar7 = 0;
  }
  iVar4 = 1;
  if (sVar7 != 0x2f) {
    iVar4 = -1;
  }
LAB_18000ecf6:
  if ((iVar4 < 0) &&
     ((uVar5 = uVar5 * 2 + 4, uVar5 <= *(uint *)((longlong)param_1 + 0xc) ||
      (uVar5 = FUN_180007a20(param_1,uVar5), uVar5 != 0)))) {
    *(undefined2 *)(*param_1 + (ulonglong)*(uint *)(param_1 + 1) * 2) = 0x2f;
    uVar5 = (int)param_1[1] + 1;
    *(uint *)(param_1 + 1) = uVar5;
    *(undefined2 *)(*param_1 + (ulonglong)uVar5 * 2) = 0;
  }
  uVar5 = *(uint *)(param_2 + 1);
  pvVar3 = (void *)*param_2;
  if (0 < (int)uVar5) {
    uVar6 = uVar5 * 2 + ((int)param_1[1] + 1) * 2;
    if ((*(uint *)((longlong)param_1 + 0xc) < uVar6) &&
       (uVar6 = FUN_180007a20(param_1,uVar6), uVar6 == 0)) {
      return;
    }
    pvVar2 = (void *)(*param_1 + (ulonglong)*(uint *)(param_1 + 1) * 2);
    *(uint *)(param_1 + 1) = *(uint *)(param_1 + 1) + uVar5;
    *(undefined2 *)((longlong)pvVar2 + (ulonglong)uVar5 * 2) = 0;
    memcpy(pvVar2,pvVar3,(ulonglong)(uVar5 * 2));
    return;
  }
  return;
}


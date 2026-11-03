// rea decompile_all
// name: FUN_180016720
// address: 0x180016720
// body: available
// range: 0x180016720-0x180016b7f inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_180016720(DWORD *param_1,char *param_2,longlong param_3,ulonglong param_4)

{
  int *piVar1;
  uint uVar2;
  DWORD DVar3;
  DWORD DVar4;
  char cVar5;
  BOOL BVar6;
  DWORD DVar7;
  int iVar8;
  undefined4 extraout_var;
  undefined4 extraout_var_00;
  undefined8 *puVar9;
  HWND pHVar10;
  undefined4 extraout_var_01;
  HWND extraout_RAX;
  HWND extraout_RAX_00;
  undefined8 uVar11;
  undefined8 *puVar12;
  longlong *plVar13;
  ulonglong uVar14;
  ulonglong *puVar15;
  bool bVar16;
  bool bVar17;
  longlong lVar18;
  ulonglong *puVar19;
  DWORD local_res10 [2];
  longlong local_res18;
  DWORD local_58 [2];
  undefined2 *local_50 [3];
  
  bVar17 = false;
  uVar2 = *(uint *)(param_2 + 0x20);
  local_res10[0] = 0xffffffff;
  lVar18 = param_3;
  local_res18 = param_3;
  BVar6 = ProcessIdToSessionId(uVar2,local_res10);
  pHVar10 = (HWND)CONCAT44(extraout_var,BVar6);
  if ((BVar6 == 0) || (local_res10[0] != *param_1)) {
    if (local_res10[0] == 0xffffffff) {
      DVar7 = GetLastError();
      pHVar10 = (HWND)CONCAT44(extraout_var_00,DVar7);
      if (DVar7 == 5) {
        local_res10[0] = 0;
      }
    }
    if ((*(char *)((longlong)param_1 + 0x11a7) == '\0') || (local_res10[0] != 0))
    goto LAB_180016b66;
  }
  puVar9 = FUN_180041e40((undefined8 *)(param_1 + 0x90e),uVar2);
  if (puVar9 == (undefined8 *)0x0) {
    local_58[0] = 0;
    param_1[0xba2] = 0;
    param_1[0xba3] = 0;
    param_1[0xba4] = 0;
    param_1[0xba5] = 0;
    param_1[0xba6] = 0;
    pHVar10 = FUN_180046550(local_58,uVar2);
    *(HWND *)(param_1 + 0xba0) = pHVar10;
    if (pHVar10 == (HWND)0x0) {
      pHVar10 = (HWND)FUN_180046e70(local_50,uVar2,lVar18);
      if (pHVar10[2].unused == 2) {
        iVar8 = wcsncmp(*(wchar_t **)pHVar10,L"on",2);
        pHVar10 = (HWND)CONCAT44(extraout_var_01,iVar8);
        if (iVar8 == 0) {
          bVar17 = true;
          goto LAB_180016856;
        }
      }
      bVar16 = false;
      bVar17 = true;
    }
    else {
LAB_180016856:
      bVar16 = true;
    }
    if ((bVar17) && (pHVar10 = (HWND)&DAT_1800847c4, local_50[0] != &DAT_1800847c4)) {
      free(local_50[0] + -2);
      pHVar10 = extraout_RAX;
    }
    if (bVar16) {
      param_1[0xba3] = 4;
    }
    param_3 = local_res18;
    if ((*(longlong *)(param_1 + 0xba0) != 0) && (local_58[0] != uVar2)) {
      plVar13 = FUN_1800095e0((longlong *)local_50,local_58[0]);
      if (*(undefined2 **)(param_1 + 0xba8) != &DAT_1800847c4) {
        free(*(undefined2 **)(param_1 + 0xba8) + -2);
      }
      *(char *)(param_1 + 0xbac) = (char)plVar13[2];
      DVar7 = *(DWORD *)((longlong)plVar13 + 0xc);
      param_1[0xbab] = DVar7;
      if (DVar7 == 0) {
        *(undefined2 **)(param_1 + 0xba8) = &DAT_1800847c4;
        param_1[0xbaa] = 0;
        param_1[0xbab] = 0;
        uVar2 = 0;
      }
      else {
        *(longlong *)(param_1 + 0xba8) = *plVar13;
        uVar2 = *(uint *)(plVar13 + 1);
        param_1[0xbaa] = uVar2;
        *plVar13 = (longlong)&DAT_1800847c4;
        plVar13[1] = 0;
      }
      pHVar10 = (HWND)(ulonglong)uVar2;
      param_3 = local_res18;
      if (local_50[0] != &DAT_1800847c4) {
        free(local_50[0] + -2);
        pHVar10 = extraout_RAX_00;
        param_3 = local_res18;
      }
    }
  }
  else {
    DVar7 = *(DWORD *)((longlong)puVar9 + 0x24);
    DVar3 = *(DWORD *)(puVar9 + 5);
    DVar4 = *(DWORD *)((longlong)puVar9 + 0x2c);
    bVar16 = true;
    param_1[0xba2] = *(DWORD *)(puVar9 + 4);
    param_1[0xba3] = DVar7;
    param_1[0xba4] = DVar3;
    param_1[0xba5] = DVar4;
    pHVar10 = (HWND)(ulonglong)*(uint *)(puVar9 + 6);
    param_1[0xba6] = *(uint *)(puVar9 + 6);
    param_1[0xba0] = 0;
    param_1[0xba1] = 0;
  }
  cVar5 = *param_2;
  if (cVar5 == '\x01') {
    if ((bVar16 != false) && ((param_1[0xba3] & 1) == 0)) goto LAB_180016b66;
    puVar12 = malloc(1000);
    pHVar10 = (HWND)0x0;
    if (puVar12 == (undefined8 *)0x0) goto LAB_180016b66;
    plVar13 = FUN_180014580(puVar12,param_2,(longlong)puVar9,bVar16);
  }
  else {
    if (cVar5 == '\x02') {
      if ((bVar16 != false) && ((param_1[0xba3] & 2) == 0)) goto LAB_180016b66;
      plVar13 = malloc(0x240);
      pHVar10 = (HWND)0x0;
      if (plVar13 == (longlong *)0x0) goto LAB_180016b66;
      *(undefined4 *)(plVar13 + 0x29) = 1;
      plVar13[1] = (longlong)&DAT_180072d80;
      plVar13[0x2b] = (longlong)&DAT_1800723b4;
      FUN_180014270(plVar13 + 0x2a);
      FUN_180023b50(plVar13,param_2,(longlong)puVar9,bVar16);
      *plVar13 = (longlong)FTPRequest::vftable;
      *(undefined ***)((longlong)*(int *)(plVar13[1] + 8) + 8 + (longlong)plVar13) =
           FTPRequest::vftable;
      plVar13[0x23] = (longlong)&DAT_1800847c4;
      plVar13[0x24] = 0;
      *(undefined2 *)(plVar13 + 0x25) = 0;
      plVar13[0x26] = (longlong)&DAT_1800847c4;
      plVar13[0x27] = 0;
      *(undefined2 *)(plVar13 + 0x28) = 0;
      goto LAB_180016adf;
    }
    if (cVar5 != '\x03') {
      if ((cVar5 == '\x04') && ((bVar16 == false || ((param_1[0xba3] & 1) != 0)))) {
        uVar11 = FUN_180016c50((longlong)param_1,(longlong)param_2,(longlong)puVar9,param_3,param_4)
        ;
        return uVar11;
      }
      goto LAB_180016b66;
    }
    if ((bVar16 != false) && ((param_1[0xba3] & 4) == 0)) goto LAB_180016b66;
    puVar12 = malloc(0x2f0);
    pHVar10 = (HWND)0x0;
    if (puVar12 == (undefined8 *)0x0) goto LAB_180016b66;
    plVar13 = FUN_180014940(puVar12,param_2,(longlong)puVar9,bVar16);
  }
  pHVar10 = (HWND)0x0;
  if (plVar13 != (longlong *)0x0) {
LAB_180016adf:
    cVar5 = (**(code **)(*plVar13 + 0x88))(plVar13,param_3,param_4);
    if (cVar5 == -1) {
      FUN_180043150((longlong)(param_1 + 0xbb2),(longlong)plVar13);
    }
    else {
      *(char *)(param_1 + 0x461) = cVar5;
      param_1[0x460] = *(DWORD *)((longlong)plVar13 + 0xa4);
      (**(code **)(*plVar13 + 0x90))(plVar13,cVar5);
    }
    puVar19 = (ulonglong *)((longlong)*(int *)(plVar13[1] + 8) + 0x10 + (longlong)plVar13);
    uVar14 = *puVar19;
    piVar1 = (int *)((longlong)*(int *)(uVar14 + 4) + (longlong)puVar19);
    *piVar1 = *piVar1 + -1;
    if (*piVar1 == 0) {
      puVar15 = puVar19 + -1;
      if (puVar19 == (ulonglong *)0x0) {
        puVar15 = (ulonglong *)0x0;
      }
      if (puVar15 != (ulonglong *)0x0) {
        uVar14 = (**(code **)*puVar15)(puVar15,1);
      }
    }
    return uVar14 & 0xffffffffffffff00;
  }
LAB_180016b66:
  return CONCAT71((int7)((ulonglong)pHVar10 >> 8),0x80);
}


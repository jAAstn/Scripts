// rea decompile_all
// name: FUN_180016fa0
// address: 0x180016fa0
// body: available
// range: 0x180016fa0-0x1800172d6 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_180016fa0(longlong param_1,char *param_2,longlong param_3,ulonglong param_4)

{
  int *piVar1;
  char cVar2;
  longlong lVar3;
  char cVar4;
  BOOL BVar5;
  DWORD DVar6;
  longlong *in_RAX;
  undefined4 extraout_var;
  undefined4 extraout_var_00;
  longlong *plVar7;
  undefined8 uVar8;
  undefined8 *puVar9;
  longlong *plVar10;
  ulonglong uVar11;
  ulonglong *puVar12;
  uint dwProcessId;
  ulonglong *puVar13;
  DWORD local_res10 [2];
  
  dwProcessId = *(uint *)(param_2 + 0x20);
  cVar4 = '\0';
  local_res10[0] = 0xffffffff;
  if (dwProcessId == 0) goto LAB_1800172b7;
  BVar5 = ProcessIdToSessionId(dwProcessId,local_res10);
  in_RAX = (longlong *)CONCAT44(extraout_var,BVar5);
  if ((BVar5 == 0) || (local_res10[0] != *(DWORD *)(param_1 + 0x20f8))) {
    if (local_res10[0] == 0xffffffff) {
      DVar6 = GetLastError();
      in_RAX = (longlong *)CONCAT44(extraout_var_00,DVar6);
      if (DVar6 == 5) {
        local_res10[0] = 0;
      }
    }
    if ((*(char *)(param_1 + 0x11bb) == '\0') || (local_res10[0] != 0)) goto LAB_1800172b7;
  }
  plVar7 = FUN_1800438b0((longlong *)(param_1 + 0x23e8),dwProcessId,'\0');
  if (plVar7 == (longlong *)0x0) {
    uVar11 = FUN_1800490c0(dwProcessId);
    puVar9 = malloc(0x410);
    in_RAX = (longlong *)0x0;
    if (puVar9 == (undefined8 *)0x0) goto LAB_1800172b7;
    if ((uint)uVar11 != 0) {
      dwProcessId = (uint)uVar11;
    }
    in_RAX = FUN_1800384b0(puVar9,param_1,param_1 + 0x23e8,dwProcessId);
    plVar7 = in_RAX;
    if (in_RAX == (longlong *)0x0) goto LAB_1800172b7;
  }
  else {
    lVar3 = plVar7[6];
    cVar4 = '\x01';
    *(longlong *)(param_1 + 0x2e30) = plVar7[5];
    *(longlong *)(param_1 + 0x2e38) = lVar3;
    *(int *)(param_1 + 0x2e40) = (int)plVar7[7];
  }
  cVar2 = *param_2;
  in_RAX = plVar7;
  if (cVar2 == '\x01') {
    if ((cVar4 != '\0') && ((*(byte *)(param_1 + 0x2e34) & 1) == 0)) goto LAB_1800172b7;
    puVar9 = malloc(0x408);
    in_RAX = (longlong *)0x0;
    if (puVar9 == (undefined8 *)0x0) goto LAB_1800172b7;
    plVar10 = FUN_180014ee0(puVar9,param_2,(longlong)plVar7,cVar4);
  }
  else {
    if (cVar2 == '\x02') {
      if ((cVar4 != '\0') && ((*(byte *)(param_1 + 0x2e34) & 2) == 0)) goto LAB_1800172b7;
      plVar10 = malloc(0x240);
      in_RAX = (longlong *)0x0;
      if (plVar10 == (longlong *)0x0) goto LAB_1800172b7;
      *(undefined4 *)(plVar10 + 0x29) = 1;
      plVar10[1] = (longlong)&DAT_180077000;
      plVar10[0x2b] = (longlong)&DAT_180076654;
      FUN_180014bb0(plVar10 + 0x2a,plVar7);
      FUN_180024740(plVar10,param_2,(longlong)plVar7,cVar4);
      *plVar10 = (longlong)FTPRequest::vftable;
      *(undefined ***)((longlong)*(int *)(plVar10[1] + 8) + 8 + (longlong)plVar10) =
           FTPRequest::vftable;
      plVar10[0x23] = (longlong)&DAT_180089844;
      plVar10[0x24] = 0;
      *(undefined2 *)(plVar10 + 0x25) = 0;
      plVar10[0x26] = (longlong)&DAT_180089844;
      plVar10[0x27] = 0;
      *(undefined2 *)(plVar10 + 0x28) = 0;
      goto LAB_180017230;
    }
    if (cVar2 != '\x03') {
      if ((cVar2 == '\x04') && ((cVar4 == '\0' || ((*(byte *)(param_1 + 0x2e34) & 1) != 0)))) {
        uVar8 = FUN_180017310(param_1,(longlong)param_2,(longlong)plVar7,param_3,param_4);
        return uVar8;
      }
      goto LAB_1800172b7;
    }
    if ((cVar4 != '\0') && ((*(byte *)(param_1 + 0x2e34) & 4) == 0)) goto LAB_1800172b7;
    puVar9 = malloc(0x2f0);
    in_RAX = (longlong *)0x0;
    if (puVar9 == (undefined8 *)0x0) goto LAB_1800172b7;
    plVar10 = FUN_1800152a0(puVar9,param_2,(longlong)plVar7,cVar4);
  }
  in_RAX = (longlong *)0x0;
  if (plVar10 != (longlong *)0x0) {
LAB_180017230:
    cVar4 = (**(code **)(*plVar10 + 0x88))(plVar10,param_3,param_4);
    if (cVar4 == -1) {
      FUN_180044e20(param_1 + 0x2e58,(longlong)plVar10);
    }
    else {
      *(char *)(param_1 + 0x117c) = cVar4;
      *(undefined4 *)(param_1 + 0x1178) = *(undefined4 *)((longlong)plVar10 + 0xa4);
      (**(code **)(*plVar10 + 0x90))(plVar10,cVar4);
    }
    puVar13 = (ulonglong *)((longlong)*(int *)(plVar10[1] + 8) + 0x10 + (longlong)plVar10);
    uVar11 = *puVar13;
    piVar1 = (int *)((longlong)*(int *)(uVar11 + 4) + (longlong)puVar13);
    *piVar1 = *piVar1 + -1;
    if (*piVar1 == 0) {
      puVar12 = puVar13 + -1;
      if (puVar13 == (ulonglong *)0x0) {
        puVar12 = (ulonglong *)0x0;
      }
      if (puVar12 != (ulonglong *)0x0) {
        uVar11 = (**(code **)*puVar12)(puVar12,1);
      }
    }
    return uVar11 & 0xffffffffffffff00;
  }
LAB_1800172b7:
  return CONCAT71((int7)((ulonglong)in_RAX >> 8),0x80);
}


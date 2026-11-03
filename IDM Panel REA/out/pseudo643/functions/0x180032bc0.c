// rea decompile_all
// name: FUN_180032bc0
// address: 0x180032bc0
// body: available
// range: 0x180032bc0-0x180032fdd inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180032bc0(longlong param_1,char param_2)

{
  int *piVar1;
  undefined2 *puVar2;
  undefined8 *puVar3;
  int iVar4;
  uint uVar5;
  int iVar6;
  ulonglong uVar7;
  undefined8 *puVar8;
  longlong *plVar9;
  undefined8 *puVar10;
  undefined *puVar11;
  longlong lVar12;
  int local_res10 [2];
  undefined8 in_stack_ffffffffffffff98;
  undefined8 *local_48;
  int local_40;
  undefined8 *local_30 [3];
  
  if (param_2 != '\0') {
    return;
  }
  iVar4 = FUN_180033220(param_1,"fragments");
  if (iVar4 < 0) {
    return;
  }
  FUN_180033390(param_1,(longlong *)&local_48,"template");
  if ((local_40 == 0) ||
     (iVar4 = FUN_180006e00((longlong *)&local_48,(byte *)"$fragment$",0,0xffffffff,
                            in_stack_ffffffffffffff98,'\0'), iVar4 < 0)) goto LAB_180032fc0;
  uVar7 = FUN_18000c3c0((longlong *)&local_48,
                        (longlong *)
                        (*(longlong *)(param_1 + 0x10) + 0x108 +
                        (longlong)*(int *)(*(longlong *)(*(longlong *)(param_1 + 0x10) + 0xa0) + 8))
                       );
  if ((char)uVar7 != '\0') {
    FUN_18004b480(*(longlong *)(*(longlong *)(param_1 + 0x10) + 0xa8),
                  *(longlong *)(param_1 + 0x10) + 0x88,&local_48,0,0x200,'\x02',(longlong *)0x0);
  }
  lVar12 = *(longlong *)(param_1 + 0x10);
  *(undefined1 *)(lVar12 + 0x38) = 0;
  if ((*(uint *)(lVar12 + 0x34) < 4) &&
     (uVar5 = FUN_180006060((undefined8 *)(lVar12 + 0x28),4), uVar5 == 0)) {
    *(undefined4 *)(lVar12 + 0x30) = 0;
    **(undefined1 **)(lVar12 + 0x28) = 0;
  }
  else {
    puVar2 = *(undefined2 **)(lVar12 + 0x28);
    *(undefined4 *)(lVar12 + 0x30) = 3;
    *(undefined1 *)((longlong)puVar2 + 3) = 0;
    *puVar2 = 0x4c46;
    *(undefined1 *)(puVar2 + 1) = 0x56;
  }
  lVar12 = *(longlong *)(param_1 + 0x10);
  plVar9 = (longlong *)(DAT_1800898c0 + 0x11f8);
  *(undefined4 *)(lVar12 + 0x18) = 0;
  **(undefined1 **)(lVar12 + 0x10) = 0;
  *(undefined8 *)(*(longlong *)(param_1 + 0x10) + 0x70) = 0;
  uVar7 = FUN_18000f460((ulonglong *)(*(longlong *)(param_1 + 0x10) + 0x28),plVar9);
  if (((char)uVar7 == '\0') || (puVar8 = malloc(0x40), puVar8 == (undefined8 *)0x0))
  goto LAB_180032fc0;
  *(undefined4 *)(puVar8 + 7) = 1;
  puVar8[1] = &DAT_180079108;
  puVar8[3] = &DAT_180089844;
  puVar8[4] = 0;
  *(undefined2 *)(puVar8 + 2) = 0xfffd;
  *(undefined2 *)(puVar8 + 5) = 0;
  *puVar8 = LumberjackRecord::vftable;
  puVar8[6] = 0;
  puVar10 = puVar8;
  if (puVar8 == (undefined8 *)0xfffffffffffffff8) {
    puVar10 = (undefined8 *)0x0;
  }
  lVar12 = (longlong)*(int *)(*(longlong *)(*(longlong *)(param_1 + 0x10) + 0xa0) + 8) +
           *(longlong *)(param_1 + 0x10);
  puVar3 = *(undefined8 **)(lVar12 + 0x188);
  if (puVar10 == puVar3) {
    if (puVar10 != (undefined8 *)0x0) goto LAB_180032df5;
  }
  else {
    if (puVar3 != (undefined8 *)0x0) {
      piVar1 = (int *)((longlong)*(int *)(puVar3[1] + 4) + 8 + (longlong)puVar3);
      *piVar1 = *piVar1 + -1;
      if (*piVar1 == 0) {
        (**(code **)*puVar3)(puVar3,1);
      }
    }
    *(undefined8 **)(lVar12 + 0x188) = puVar10;
    if (puVar10 != (undefined8 *)0x0) {
      piVar1 = (int *)((longlong)puVar10 + (longlong)*(int *)(puVar10[1] + 4) + 8);
      *piVar1 = *piVar1 + 1;
LAB_180032df5:
      piVar1 = (int *)((longlong)*(int *)(puVar10[1] + 4) + (longlong)(puVar10 + 1));
      *piVar1 = *piVar1 + -1;
      if (*piVar1 == 0) {
        (**(code **)*puVar10)(puVar10,1);
      }
    }
  }
  plVar9 = FUN_180033390(param_1,(longlong *)local_30,"duration");
  local_res10[0] = 0;
  if ((*(uint *)(plVar9 + 1) == 0) ||
     (iVar6 = FUN_18000f360((byte *)*plVar9,local_res10,*(uint *)(plVar9 + 1),10),
     iVar4 = local_res10[0], iVar6 == 0)) {
    iVar4 = 0;
  }
  *(int *)(puVar8 + 6) = iVar4;
  if (local_30[0] != &DAT_180089844) {
    free(local_30[0]);
  }
  plVar9 = FUN_180033390(param_1,(longlong *)local_30,"height");
  local_res10[0] = 0;
  if ((*(uint *)(plVar9 + 1) == 0) ||
     (iVar6 = FUN_18000f360((byte *)*plVar9,local_res10,*(uint *)(plVar9 + 1),10),
     iVar4 = local_res10[0], iVar6 == 0)) {
    iVar4 = 0;
  }
  *(int *)((longlong)puVar8 + 0x34) = iVar4;
  if (local_30[0] != &DAT_180089844) {
    free(local_30[0]);
  }
  plVar9 = FUN_18004bd90((longlong *)local_30,*(uint *)(puVar8 + 6),0x14);
  lVar12 = *(longlong *)(param_1 + 0x10);
  if (*(undefined8 **)(lVar12 + 0x40) != &DAT_180089844) {
    free((void *)((longlong)*(undefined8 **)(lVar12 + 0x40) + -4));
  }
  *(char *)(lVar12 + 0x50) = (char)plVar9[2];
  iVar4 = *(int *)((longlong)plVar9 + 0xc);
  *(int *)(lVar12 + 0x4c) = iVar4;
  if (iVar4 == 0) {
    *(undefined8 **)(lVar12 + 0x40) = &DAT_180089844;
    *(undefined8 *)(lVar12 + 0x48) = 0;
  }
  else {
    *(longlong *)(lVar12 + 0x40) = *plVar9;
    *(int *)(lVar12 + 0x48) = (int)plVar9[1];
    *plVar9 = (longlong)&DAT_180089844;
    plVar9[1] = 0;
  }
  if (local_30[0] != &DAT_180089844) {
    free((void *)((longlong)local_30[0] + -4));
  }
  if (*(int *)((longlong)puVar8 + 0x34) != 0) {
    FUN_180008730(0x51ce);
    puVar11 = &DAT_18006de68;
    if (*(int *)(lVar12 + 0x48) != 0) {
      puVar11 = &DAT_1800764e8;
    }
    FUN_1800125d0((longlong *)(lVar12 + 0x40),L"%s%s %up%s",0x14,puVar11);
  }
  FUN_18001cc70(DAT_1800898c0,*(longlong **)(param_1 + 0x10));
LAB_180032fc0:
  if (local_48 != &DAT_180089844) {
    free(local_48);
  }
  return;
}


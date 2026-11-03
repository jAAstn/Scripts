// rea decompile_all
// name: FUN_180056e90
// address: 0x180056e90
// body: available
// range: 0x180056e90-0x1800570af inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8
FUN_180056e90(longlong param_1,int param_2,int param_3,undefined8 param_4,undefined8 *param_5,
             undefined8 *param_6,char param_7,uint param_8)

{
  undefined8 *puVar1;
  int *piVar2;
  uint uVar3;
  void *pvVar4;
  void *pvVar5;
  uint uVar6;
  longlong lVar7;
  longlong lVar8;
  undefined8 *puVar9;
  undefined8 uVar10;
  
  lVar7 = FUN_180049680(DAT_180084840 + 0x1138,param_1,param_2);
  if (lVar7 != 0) {
    piVar2 = (int *)((longlong)*(int *)(*(longlong *)(lVar7 + 0x18) + 4) + 0x18 + lVar7);
    *piVar2 = *piVar2 + 1;
    lVar8 = FUN_1800015f8(*(longlong **)(lVar7 + 0x60),0,0x180083100,0x180083268,0);
    if (lVar8 != 0) {
      if (param_3 != 0) {
        *(int *)(lVar8 + 0x78) = param_3;
      }
      puVar9 = param_6;
      if (param_7 != '\0') {
        puVar9 = param_5;
      }
      uVar3 = *(uint *)(puVar9 + 1);
      if (uVar3 != 0) {
        pvVar4 = (void *)*puVar9;
        puVar1 = (undefined8 *)(lVar8 + 0xe0);
        *(undefined1 *)(lVar8 + 0xf0) = *(undefined1 *)(puVar9 + 2);
        if (((int)uVar3 < 1) ||
           ((*(uint *)(lVar8 + 0xec) < uVar3 + 1 &&
            (uVar6 = FUN_180005e30(puVar1,uVar3 + 1), uVar6 == 0)))) {
          *(undefined4 *)(lVar8 + 0xe8) = 0;
          *(undefined1 *)*puVar1 = 0;
        }
        else {
          pvVar5 = (void *)*puVar1;
          *(uint *)(lVar8 + 0xe8) = uVar3;
          *(undefined1 *)((ulonglong)uVar3 + (longlong)pvVar5) = 0;
          memcpy(pvVar5,pvVar4,(ulonglong)uVar3);
        }
      }
      uVar3 = *(uint *)(param_5 + 1);
      if (uVar3 != 0) {
        puVar9 = (undefined8 *)(lVar8 + 0xb0);
        pvVar4 = (void *)*param_5;
        *(undefined1 *)(lVar8 + 0xc0) = *(undefined1 *)(param_5 + 2);
        if (((int)uVar3 < 1) ||
           ((*(uint *)(lVar8 + 0xbc) < uVar3 + 1 &&
            (uVar6 = FUN_180005e30(puVar9,uVar3 + 1), uVar6 == 0)))) {
          *(undefined4 *)(lVar8 + 0xb8) = 0;
          *(undefined1 *)*puVar9 = 0;
        }
        else {
          pvVar5 = (void *)*puVar9;
          *(uint *)(lVar8 + 0xb8) = uVar3;
          *(undefined1 *)((ulonglong)uVar3 + (longlong)pvVar5) = 0;
          memcpy(pvVar5,pvVar4,(ulonglong)uVar3);
        }
      }
      uVar3 = *(uint *)(param_6 + 1);
      if (uVar3 != 0) {
        puVar9 = (undefined8 *)(lVar8 + 200);
        pvVar4 = (void *)*param_6;
        *(undefined1 *)(lVar8 + 0xd8) = *(undefined1 *)(param_6 + 2);
        if (((int)uVar3 < 1) ||
           ((*(uint *)(lVar8 + 0xd4) < uVar3 + 1 &&
            (uVar6 = FUN_180005e30(puVar9,uVar3 + 1), uVar6 == 0)))) {
          *(undefined4 *)(lVar8 + 0xd0) = 0;
          *(undefined1 *)*puVar9 = 0;
        }
        else {
          pvVar5 = (void *)*puVar9;
          *(uint *)(lVar8 + 0xd0) = uVar3;
          *(undefined1 *)((ulonglong)uVar3 + (longlong)pvVar5) = 0;
          memcpy(pvVar5,pvVar4,(ulonglong)uVar3);
        }
      }
      if (-1 < (int)param_8) {
        FUN_180007750((undefined8 *)(lVar8 + 0x80),param_8);
      }
      uVar10 = 1;
      *(char *)(lVar8 + 0x7c) = param_7;
      goto LAB_180057075;
    }
  }
  uVar10 = 0;
  if (lVar7 == 0) {
    return 0;
  }
LAB_180057075:
  piVar2 = (int *)((longlong)*(int *)(*(longlong *)(lVar7 + 0x18) + 4) + 0x18 + lVar7);
  *piVar2 = *piVar2 + -1;
  if (*piVar2 == 0) {
    puVar9 = (undefined8 *)((longlong)*(int *)(*(longlong *)(lVar7 + 0x18) + 8) + 0x18 + lVar7);
    (**(code **)*puVar9)(puVar9,1);
  }
  return uVar10;
}


// rea decompile_all
// name: FUN_180027930
// address: 0x180027930
// body: available
// range: 0x180027930-0x180027c7e inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_180027930(longlong param_1,longlong *param_2,longlong *param_3)

{
  undefined4 *puVar1;
  uint uVar2;
  ulonglong in_RAX;
  undefined4 extraout_var;
  int iVar3;
  void *pvVar4;
  void *pvVar5;
  uint uVar6;
  longlong lVar7;
  longlong lVar8;
  
  if (((int)param_2[1] == 0) ||
     ((*(int *)(param_1 + 0x108) == 0 && (*(int *)(param_1 + 0xd8) == 0)))) {
    return in_RAX & 0xffffffffffffff00;
  }
  lVar7 = *(int *)(*(longlong *)(param_1 + 8) + 8) + param_1;
  *(undefined1 *)(lVar7 + 0x80) = 0;
  if (*(uint *)(lVar7 + 0x7c) < 7) {
    uVar2 = FUN_180006060((undefined8 *)(lVar7 + 0x70),7);
    if (uVar2 != 0) goto LAB_1800279a8;
    *(undefined4 *)(lVar7 + 0x78) = 0;
    **(undefined1 **)(lVar7 + 0x70) = 0;
  }
  else {
LAB_1800279a8:
    puVar1 = *(undefined4 **)(lVar7 + 0x70);
    *(undefined4 *)(lVar7 + 0x78) = 6;
    *(undefined1 *)((longlong)puVar1 + 6) = 0;
    *puVar1 = 0x3a707466;
    *(undefined2 *)(puVar1 + 1) = 0x2f2f;
  }
  lVar7 = 0x100;
  if (*(int *)(param_1 + 0x108) == 0) {
    lVar7 = 0xd0;
  }
  uVar2 = *(uint *)(lVar7 + 8 + param_1);
  lVar8 = *(int *)(*(longlong *)(param_1 + 8) + 8) + param_1;
  pvVar5 = *(void **)(lVar7 + param_1);
  if (0 < (int)uVar2) {
    uVar6 = uVar2 * 3;
    if (((int)*(char *)(lVar7 + 0x10 + param_1) << 8 | (int)*(char *)(lVar8 + 0x80)) != 0x102) {
      uVar6 = uVar2;
    }
    uVar6 = *(int *)(lVar8 + 0x78) + 1 + uVar6;
    if (*(uint *)(lVar8 + 0x7c) < uVar6) {
      uVar6 = FUN_180006060((undefined8 *)(lVar8 + 0x70),uVar6);
      if (uVar6 == 0) goto LAB_180027a50;
    }
    pvVar4 = (void *)(*(longlong *)(lVar8 + 0x70) + (ulonglong)*(uint *)(lVar8 + 0x78));
    *(uint *)(lVar8 + 0x78) = *(uint *)(lVar8 + 0x78) + uVar2;
    *(undefined1 *)((longlong)pvVar4 + (ulonglong)uVar2) = 0;
    memcpy(pvVar4,pvVar5,(ulonglong)uVar2);
  }
LAB_180027a50:
  lVar7 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8);
  iVar3 = *(int *)(lVar7 + 0x78 + param_1) + -3;
  if (-1 < iVar3) {
    iVar3 = strncmp((char *)((longlong)iVar3 + *(longlong *)(lVar7 + 0x70 + param_1)),":21",3);
    if (iVar3 == 0) {
      lVar7 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8);
      uVar6 = *(uint *)(lVar7 + 0x78 + param_1);
      uVar2 = uVar6 - 3;
      if (uVar2 < uVar6) {
        *(uint *)(lVar7 + 0x78 + param_1) = uVar2;
        *(undefined1 *)((ulonglong)uVar2 + *(longlong *)(lVar7 + 0x70 + param_1)) = 0;
      }
    }
  }
  FUN_180006730(param_2,0x5c,0x2f);
  FUN_180006730(param_3,0x5c,0x2f);
  if (((int)param_2[1] == 0) || (*(char *)*param_2 != '/')) {
    if ((int)param_3[1] != 0) {
      if (*(char *)*param_3 != '/') {
        lVar7 = *(int *)(*(longlong *)(param_1 + 8) + 8) + param_1;
        uVar2 = *(int *)(lVar7 + 0x78) + 2;
        if (*(uint *)(lVar7 + 0x7c) < uVar2) {
          uVar2 = FUN_180006060((undefined8 *)(lVar7 + 0x70),uVar2);
          if (uVar2 == 0) goto LAB_180027b2f;
        }
        *(undefined1 *)((ulonglong)*(uint *)(lVar7 + 0x78) + *(longlong *)(lVar7 + 0x70)) = 0x2f;
        *(int *)(lVar7 + 0x78) = *(int *)(lVar7 + 0x78) + 1;
        *(undefined1 *)((ulonglong)*(uint *)(lVar7 + 0x78) + *(longlong *)(lVar7 + 0x70)) = 0;
      }
LAB_180027b2f:
      uVar2 = *(uint *)(param_3 + 1);
      pvVar5 = (void *)*param_3;
      lVar7 = *(int *)(*(longlong *)(param_1 + 8) + 8) + param_1;
      if (0 < (int)uVar2) {
        uVar6 = uVar2 * 3;
        if (((int)(char)param_3[2] << 8 | (int)*(char *)(lVar7 + 0x80)) != 0x102) {
          uVar6 = uVar2;
        }
        uVar6 = *(int *)(lVar7 + 0x78) + 1 + uVar6;
        if (*(uint *)(lVar7 + 0x7c) < uVar6) {
          uVar6 = FUN_180006060((undefined8 *)(lVar7 + 0x70),uVar6);
          if (uVar6 == 0) goto LAB_180027b9d;
        }
        pvVar4 = (void *)(*(longlong *)(lVar7 + 0x70) + (ulonglong)*(uint *)(lVar7 + 0x78));
        *(uint *)(lVar7 + 0x78) = uVar2 + *(uint *)(lVar7 + 0x78);
        *(undefined1 *)((longlong)pvVar4 + (ulonglong)uVar2) = 0;
        memcpy(pvVar4,pvVar5,(ulonglong)uVar2);
      }
    }
LAB_180027b9d:
    lVar7 = *(int *)(*(longlong *)(param_1 + 8) + 8) + param_1;
    iVar3 = *(int *)(lVar7 + 0x78);
    if ((iVar3 == 0) || (*(char *)((ulonglong)(iVar3 - 1) + *(longlong *)(lVar7 + 0x70)) != '/')) {
      if (*(uint *)(lVar7 + 0x7c) < iVar3 + 2U) {
        uVar2 = FUN_180006060((undefined8 *)(lVar7 + 0x70),iVar3 + 2U);
        if (uVar2 == 0) goto LAB_180027bea;
      }
      *(undefined1 *)((ulonglong)*(uint *)(lVar7 + 0x78) + *(longlong *)(lVar7 + 0x70)) = 0x2f;
      *(int *)(lVar7 + 0x78) = *(int *)(lVar7 + 0x78) + 1;
      *(undefined1 *)((ulonglong)*(uint *)(lVar7 + 0x78) + *(longlong *)(lVar7 + 0x70)) = 0;
    }
  }
LAB_180027bea:
  pvVar5 = *(void **)(param_1 + 8);
  uVar2 = *(uint *)(param_2 + 1);
  pvVar4 = (void *)*param_2;
  lVar7 = param_1 + *(int *)((longlong)pvVar5 + 8);
  if (0 < (int)uVar2) {
    uVar6 = uVar2 * 3;
    if (((int)(char)param_2[2] << 8 | (int)*(char *)(lVar7 + 0x80)) != 0x102) {
      uVar6 = uVar2;
    }
    uVar6 = *(int *)(lVar7 + 0x78) + 1 + uVar6;
    if (*(uint *)(lVar7 + 0x7c) < uVar6) {
      uVar6 = FUN_180006060((undefined8 *)(lVar7 + 0x70),uVar6);
      pvVar5 = (void *)CONCAT44(extraout_var,uVar6);
      if (uVar6 == 0) goto LAB_180027c5d;
    }
    pvVar5 = (void *)(*(longlong *)(lVar7 + 0x70) + (ulonglong)*(uint *)(lVar7 + 0x78));
    *(uint *)(lVar7 + 0x78) = uVar2 + *(uint *)(lVar7 + 0x78);
    *(undefined1 *)((longlong)pvVar5 + (ulonglong)uVar2) = 0;
    pvVar5 = memcpy(pvVar5,pvVar4,(ulonglong)uVar2);
  }
LAB_180027c5d:
  return CONCAT71((int7)((ulonglong)pvVar5 >> 8),1);
}


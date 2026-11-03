// rea decompile_all
// name: FUN_1800298c0
// address: 0x1800298c0
// body: available
// range: 0x1800298c0-0x180029b40 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_1800298c0(longlong *param_1,longlong param_2,longlong *param_3)

{
  longlong lVar1;
  int iVar2;
  uint uVar3;
  uint *puVar4;
  undefined2 **ppuVar5;
  longlong lVar6;
  ulonglong uVar7;
  longlong lVar8;
  longlong lVar9;
  longlong *plVar10;
  uint local_res8 [2];
  
  plVar10 = param_3;
  if (param_3 == (longlong *)0x0) {
    plVar10 = (longlong *)
              (param_1[5] + 0x18 + (longlong)*(int *)(*(longlong *)(param_1[5] + 0x18) + 0xc));
  }
  puVar4 = FUN_18000c650(local_res8,param_1 + 0xb);
  iVar2 = strncmp((char *)param_1[0xb],
                  *(char **)((longlong)*(int *)(*plVar10 + 8) + 0x68 + (longlong)plVar10),
                  (ulonglong)(puVar4[1] + *puVar4));
  if (iVar2 != 0) {
    *(uint *)(param_2 + 0x40) = *(uint *)(param_2 + 0x40) | 0x20;
  }
  uVar3 = (**(code **)(*param_1 + 0x30))(param_1);
  *(undefined1 *)(param_2 + 0x58) = 1;
  *(ulonglong *)(param_2 + 0x60) = (ulonglong)uVar3;
  if (param_3 == (longlong *)0x0) {
    uVar7 = 0;
  }
  else {
    uVar7 = (ulonglong)*(uint *)((longlong)*(int *)(*param_3 + 8) + 0x10 + (longlong)param_3);
  }
  *(ulonglong *)(param_2 + 0x70) = uVar7;
  *(undefined1 *)(param_2 + 0x68) = 1;
  *(ulonglong *)(param_2 + 0x80) =
       (ulonglong)*(uint *)((longlong)*(int *)(*plVar10 + 8) + 0x20 + (longlong)plVar10);
  *(undefined1 *)(param_2 + 0x78) = 1;
  lVar1 = *(longlong *)
           ((longlong)*(int *)(*(longlong *)(param_1[5] + 0x18) + 8) + 0x3c + param_1[5]);
  *(undefined1 *)(param_2 + 0x88) = 3;
  *(ulonglong *)(param_2 + 0x90) = (lVar1 + 0xfe624e212ac18000U) / 10000;
  *(undefined1 *)(param_2 + 0x98) = 0;
  *(undefined8 *)(param_2 + 0xa0) = 1;
  *(undefined1 *)(param_2 + 0xa8) = 0;
  *(undefined8 *)(param_2 + 0xb0) = 4;
  *(ulonglong *)(param_2 + 0xc0) =
       (ulonglong)*(uint *)((longlong)*(int *)(*plVar10 + 8) + 0x58 + (longlong)plVar10);
  *(undefined1 *)(param_2 + 0xb8) = 1;
  *(undefined8 *)(param_2 + 0xd0) =
       *(undefined8 *)((longlong)*(int *)(*plVar10 + 8) + 0x60 + (longlong)plVar10);
  *(undefined1 *)(param_2 + 200) = 3;
  *(ulonglong *)(param_2 + 0xe0) = (ulonglong)*(uint *)(param_1 + 7);
  *(undefined1 *)(param_2 + 0xd8) = 1;
  FUN_180042920(param_2,6,(undefined2 **)(param_1 + 0xb));
  ppuVar5 = (undefined2 **)(**(code **)(*param_1 + 0x40))(param_1);
  FUN_180042920(param_2,7,ppuVar5);
  FUN_180042920(param_2,4,(undefined2 **)(param_1 + 0x14));
  FUN_1800427f0(param_2,0x6d);
  FUN_180042820(param_2,8);
  if (param_3 == (longlong *)0x0) {
    lVar1 = param_1[5];
    lVar9 = (longlong)*(int *)(*(longlong *)(lVar1 + 0x18) + 0xc);
    lVar8 = lVar1;
    if (*(int *)(lVar1 + 0x30 + lVar9) == 0) {
      if (*(char *)(lVar1 + 0x2e) == '\0') {
        lVar6 = (longlong)*(int *)(*(longlong *)(lVar1 + 0x18) + 8);
        lVar8 = *(longlong *)(lVar6 + 0xf0 + lVar1);
        if ((lVar8 == 0) || (*(char *)(lVar8 + 0x2e) == '\0')) {
          lVar8 = *(longlong *)(lVar6 + 0xe8 + lVar1);
        }
      }
    }
    else if (*(char *)(lVar1 + 0x2e) == '\0') {
      ppuVar5 = (undefined2 **)(lVar1 + lVar9 + 0x28);
      goto LAB_180029b05;
    }
    if (lVar8 == 0) {
      ppuVar5 = (undefined2 **)(lVar1 + 0x28 + lVar9);
    }
    else {
      ppuVar5 = (undefined2 **)((longlong)*(int *)(*(longlong *)(lVar8 + 0x18) + 8) + 0x80 + lVar8);
    }
  }
  else {
    ppuVar5 = (undefined2 **)(param_3 + 2);
  }
LAB_180029b05:
  FUN_180042920(param_2,0x32,ppuVar5);
  uVar7 = FUN_180042920(param_2,0x86,(undefined2 **)(param_1 + 0x11));
  return CONCAT71((int7)(uVar7 >> 8),1);
}


// rea decompile_all
// name: FUN_18004c250
// address: 0x18004c250
// body: available
// range: 0x18004c250-0x18004c457 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_18004c250(longlong param_1)

{
  int *piVar1;
  ulonglong uVar2;
  int iVar3;
  ulonglong *puVar4;
  char *_Str1;
  longlong lVar5;
  undefined8 *puVar6;
  undefined8 *puVar7;
  longlong lVar8;
  longlong lVar9;
  uint local_res8 [2];
  undefined2 *local_38;
  undefined8 local_30;
  undefined2 local_28;
  
  lVar8 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8);
  lVar5 = *(longlong *)(lVar8 + 0xe0 + param_1);
  if (((lVar5 == 0) || (*(longlong *)(lVar5 + 0x60) == 0)) &&
     ((lVar5 = *(longlong *)(lVar8 + 0xd8 + param_1), lVar5 == 0 ||
      (*(longlong *)(lVar5 + 0x60) == 0)))) {
    puVar4 = (ulonglong *)FUN_18000c650(local_res8,(longlong *)(lVar8 + param_1 + 0x70));
    lVar5 = *(longlong *)(lVar8 + param_1 + 0x70);
    uVar2 = *puVar4;
    iVar3 = (int)(uVar2 >> 0x20);
    if ((0 < iVar3) && (_Str1 = malloc((ulonglong)(iVar3 + 0x10)), _Str1 != (char *)0x0)) {
      _Str1[uVar2 >> 0x20] = '\0';
      memcpy(_Str1,(void *)((uVar2 & 0xffffffff) + lVar5),uVar2 >> 0x20);
      if ((iVar3 == 0xe) && (iVar3 = strncmp(_Str1,&DAT_180086db0,0xe), iVar3 == 0)) {
        puVar7 = (undefined8 *)0x0;
        local_38 = &DAT_1800847c4;
        local_30 = 0;
        local_28 = 0;
        FUN_18000ce10(&local_38,
                      (longlong *)
                      ((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0x70 + param_1),"id");
        FUN_180006970((longlong *)&local_38,0,0,(LPCWSTR)&DAT_180086d78,0xffffffff,0);
        lVar5 = FUN_180025cb0(param_1,&local_38,1);
        if ((lVar5 != 0) && (*(longlong *)(lVar5 + 0x60) == 0)) {
          puVar6 = malloc(0x128);
          if (puVar6 != (undefined8 *)0x0) {
            puVar7 = FUN_18004b950(puVar6,lVar5,2);
          }
          *(undefined8 **)(lVar5 + 0x60) = puVar7;
        }
        lVar9 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8);
        lVar8 = *(longlong *)(lVar9 + 0xe0 + param_1);
        if (lVar5 != lVar8) {
          if (lVar8 != 0) {
            piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar8 + 0x18) + 4) + 0x18 + lVar8);
            *piVar1 = *piVar1 + -1;
            if (*piVar1 == 0) {
              puVar7 = (undefined8 *)
                       ((longlong)*(int *)(*(longlong *)(lVar8 + 0x18) + 8) + 0x18 + lVar8);
              (**(code **)*puVar7)(puVar7,1);
            }
          }
          *(longlong *)(lVar9 + 0xe0 + param_1) = lVar5;
          if (lVar5 != 0) {
            piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar5 + 0x18) + 4) + 0x18 + lVar5);
            *piVar1 = *piVar1 + 1;
          }
        }
        if (local_38 != &DAT_1800847c4) {
          free(local_38);
        }
      }
      if (_Str1 != (char *)&DAT_1800847c4) {
        free(_Str1);
      }
    }
  }
  return;
}


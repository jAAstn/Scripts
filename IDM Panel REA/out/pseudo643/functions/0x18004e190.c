// rea decompile_all
// name: FUN_18004e190
// address: 0x18004e190
// body: available
// range: 0x18004e190-0x18004e3d2 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_18004e190(longlong param_1)

{
  int *piVar1;
  ulonglong uVar2;
  longlong lVar3;
  int iVar4;
  undefined4 extraout_var;
  ulonglong *puVar5;
  char *_Str1;
  undefined4 extraout_var_00;
  undefined8 *puVar6;
  undefined8 *puVar7;
  ulonglong *extraout_RAX;
  ulonglong *extraout_RAX_00;
  longlong lVar8;
  longlong lVar9;
  uint local_res8 [2];
  undefined8 *local_38;
  undefined8 local_30;
  undefined2 local_28;
  
  puVar5 = *(ulonglong **)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xe0 + param_1);
  if ((puVar5 == (ulonglong *)0x0) || (puVar5[0xc] == 0)) {
    if (*(int *)(param_1 + 0x108) == 0x18) {
      iVar4 = _strnicmp(*(char **)(param_1 + 0x100),"manifest.googlevideo.com",0x18);
      if (iVar4 == 0) {
        return CONCAT71((int7)(CONCAT44(extraout_var,iVar4) >> 8),1);
      }
    }
    lVar8 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8);
    puVar5 = *(ulonglong **)(lVar8 + 0xd8 + param_1);
    if ((puVar5 == (ulonglong *)0x0) || (puVar5[0xc] == 0)) {
      lVar8 = lVar8 + param_1;
      puVar5 = (ulonglong *)FUN_18000c760(local_res8,(longlong *)(lVar8 + 0x70));
      lVar8 = *(longlong *)(lVar8 + 0x70);
      uVar2 = *puVar5;
      iVar4 = (int)(uVar2 >> 0x20);
      if (0 < iVar4) {
        _Str1 = malloc((ulonglong)(iVar4 + 0x10));
        puVar5 = (ulonglong *)0x0;
        if (_Str1 != (char *)0x0) {
          _Str1[uVar2 >> 0x20] = '\0';
          puVar5 = memcpy(_Str1,(void *)((uVar2 & 0xffffffff) + lVar8),uVar2 >> 0x20);
          if (iVar4 == 0xe) {
            iVar4 = strncmp(_Str1,&DAT_18008af10,0xe);
            puVar5 = (ulonglong *)CONCAT44(extraout_var_00,iVar4);
            if (iVar4 == 0) {
              puVar7 = (undefined8 *)0x0;
              local_38 = &DAT_180089844;
              local_30 = 0;
              local_28 = 0;
              FUN_18000cf30(&local_38,
                            (longlong *)
                            ((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0x70 + param_1),
                            "id");
              FUN_180006ba0((longlong *)&local_38,0,0,(LPCWSTR)&DAT_18008aed8,0xffffffff,0);
              lVar8 = FUN_1800267f0(param_1,&local_38,1);
              if ((lVar8 != 0) && (*(longlong *)(lVar8 + 0x60) == 0)) {
                puVar6 = malloc(0x238);
                if (puVar6 != (undefined8 *)0x0) {
                  puVar7 = FUN_18004d710(puVar6,lVar8,2);
                }
                *(undefined8 **)(lVar8 + 0x60) = puVar7;
              }
              puVar5 = *(ulonglong **)(param_1 + 8);
              lVar9 = param_1 + (int)puVar5[1];
              lVar3 = *(longlong *)(lVar9 + 0xe0);
              if (lVar8 != lVar3) {
                if (lVar3 != 0) {
                  puVar5 = *(ulonglong **)(lVar3 + 0x18);
                  piVar1 = (int *)((longlong)*(int *)((longlong)puVar5 + 4) + 0x18 + lVar3);
                  *piVar1 = *piVar1 + -1;
                  if (*piVar1 == 0) {
                    puVar7 = (undefined8 *)
                             ((longlong)*(int *)(*(longlong *)(lVar3 + 0x18) + 8) + 0x18 + lVar3);
                    puVar5 = (ulonglong *)(**(code **)*puVar7)(puVar7,1);
                  }
                }
                *(longlong *)(lVar9 + 0xe0) = lVar8;
                if (lVar8 != 0) {
                  puVar5 = *(ulonglong **)(lVar8 + 0x18);
                  piVar1 = (int *)((longlong)*(int *)((longlong)puVar5 + 4) + 0x18 + lVar8);
                  *piVar1 = *piVar1 + 1;
                }
              }
              if (local_38 != &DAT_180089844) {
                free(local_38);
                puVar5 = extraout_RAX;
              }
            }
          }
          if (_Str1 != (char *)&DAT_180089844) {
            free(_Str1);
            puVar5 = extraout_RAX_00;
          }
        }
      }
    }
  }
  return CONCAT71((int7)((ulonglong)puVar5 >> 8),6);
}


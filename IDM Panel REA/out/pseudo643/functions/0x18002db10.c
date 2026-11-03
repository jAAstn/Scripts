// rea decompile_all
// name: FUN_18002db10
// address: 0x18002db10
// body: available
// range: 0x18002db10-0x18002e198 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_18002db10(longlong *param_1,longlong param_2,undefined8 param_3,undefined8 param_4)

{
  int iVar1;
  uint uVar2;
  UINT UVar3;
  BSTR pOVar4;
  BSTR pOVar5;
  BSTR extraout_RAX;
  undefined8 *puVar6;
  longlong *plVar7;
  longlong lVar8;
  undefined8 local_res20;
  
  pOVar5 = (BSTR)0x0;
  iVar1 = *(int *)(*param_1 + 0xc);
  uVar2 = *(uint *)((longlong)iVar1 + 0x18 + (longlong)param_1);
  local_res20 = param_4;
  if (uVar2 != 0) {
    UVar3 = SysStringLen(*(BSTR *)(param_2 + 8));
    puVar6 = (undefined8 *)((longlong)param_1 + (longlong)iVar1 + 0x10);
    if (UVar3 < uVar2) {
      pOVar4 = FUN_180007650(puVar6,(BSTR)0x0);
      if (*(BSTR *)(param_2 + 8) != pOVar4) {
        SysFreeString(*(BSTR *)(param_2 + 8));
        *(BSTR *)(param_2 + 8) = pOVar4;
      }
    }
    else {
      FUN_180007650(puVar6,*(BSTR *)(param_2 + 8));
    }
    if (*(longlong *)(param_2 + 0x68) == 0) {
      iVar1 = *(int *)(*param_1 + 0xc);
      uVar2 = *(uint *)((longlong)iVar1 + 0x18 + (longlong)param_1);
      pOVar4 = pOVar5;
      if (uVar2 != 0) {
        UVar3 = SysStringLen((BSTR)0x0);
        puVar6 = (undefined8 *)((longlong)param_1 + (longlong)iVar1 + 0x10);
        if (uVar2 <= UVar3) {
          FUN_180007650(puVar6,*(BSTR *)(param_2 + 0x68));
          goto LAB_18002dbde;
        }
        pOVar4 = FUN_180007650(puVar6,(BSTR)0x0);
      }
      if (*(BSTR *)(param_2 + 0x68) != pOVar4) {
        SysFreeString(*(BSTR *)(param_2 + 0x68));
        *(BSTR *)(param_2 + 0x68) = pOVar4;
      }
    }
  }
LAB_18002dbde:
  iVar1 = *(int *)(*param_1 + 0xc);
  uVar2 = *(uint *)((longlong)iVar1 + 0x48 + (longlong)param_1);
  if (uVar2 != 0) {
    UVar3 = SysStringLen(*(BSTR *)(param_2 + 0x10));
    puVar6 = (undefined8 *)((longlong)param_1 + (longlong)iVar1 + 0x40);
    if (UVar3 < uVar2) {
      pOVar4 = FUN_180007650(puVar6,(BSTR)0x0);
      if (*(BSTR *)(param_2 + 0x10) != pOVar4) {
        SysFreeString(*(BSTR *)(param_2 + 0x10));
        *(BSTR *)(param_2 + 0x10) = pOVar4;
      }
    }
    else {
      FUN_180007650(puVar6,*(BSTR *)(param_2 + 0x10));
    }
  }
  iVar1 = *(int *)(*param_1 + 0xc);
  uVar2 = *(uint *)((longlong)iVar1 + 0x60 + (longlong)param_1);
  if (uVar2 != 0) {
    UVar3 = SysStringLen(*(BSTR *)(param_2 + 0x20));
    puVar6 = (undefined8 *)((longlong)param_1 + (longlong)iVar1 + 0x58);
    if (UVar3 < uVar2) {
      pOVar4 = FUN_180007650(puVar6,(BSTR)0x0);
      if (*(BSTR *)(param_2 + 0x20) != pOVar4) {
        SysFreeString(*(BSTR *)(param_2 + 0x20));
        *(BSTR *)(param_2 + 0x20) = pOVar4;
      }
    }
    else {
      FUN_180007650(puVar6,*(BSTR *)(param_2 + 0x20));
    }
  }
  iVar1 = *(int *)(*param_1 + 0xc);
  uVar2 = *(uint *)((longlong)iVar1 + 0x78 + (longlong)param_1);
  if (uVar2 != 0) {
    UVar3 = SysStringLen(*(BSTR *)(param_2 + 0x28));
    puVar6 = (undefined8 *)((longlong)param_1 + (longlong)iVar1 + 0x70);
    if (UVar3 < uVar2) {
      pOVar4 = FUN_180007650(puVar6,(BSTR)0x0);
      if (*(BSTR *)(param_2 + 0x28) != pOVar4) {
        SysFreeString(*(BSTR *)(param_2 + 0x28));
        *(BSTR *)(param_2 + 0x28) = pOVar4;
      }
    }
    else {
      FUN_180007650(puVar6,*(BSTR *)(param_2 + 0x28));
    }
  }
  iVar1 = *(int *)(*param_1 + 0xc);
  uVar2 = *(uint *)((longlong)iVar1 + 0x90 + (longlong)param_1);
  if (uVar2 != 0) {
    UVar3 = SysStringLen(*(BSTR *)(param_2 + 0x38));
    puVar6 = (undefined8 *)((longlong)param_1 + (longlong)iVar1 + 0x88);
    if (UVar3 < uVar2) {
      pOVar4 = FUN_180007650(puVar6,(BSTR)0x0);
      if (*(BSTR *)(param_2 + 0x38) != pOVar4) {
        SysFreeString(*(BSTR *)(param_2 + 0x38));
        *(BSTR *)(param_2 + 0x38) = pOVar4;
      }
    }
    else {
      FUN_180007650(puVar6,*(BSTR *)(param_2 + 0x38));
    }
  }
  iVar1 = *(int *)(*param_1 + 0xc);
  uVar2 = *(uint *)((longlong)iVar1 + 0xd8 + (longlong)param_1);
  if (uVar2 != 0) {
    UVar3 = SysStringLen(*(BSTR *)(param_2 + 0x40));
    puVar6 = (undefined8 *)((longlong)param_1 + (longlong)iVar1 + 0xd0);
    if (UVar3 < uVar2) {
      pOVar4 = FUN_180007650(puVar6,(BSTR)0x0);
      if (*(BSTR *)(param_2 + 0x40) != pOVar4) {
        SysFreeString(*(BSTR *)(param_2 + 0x40));
        *(BSTR *)(param_2 + 0x40) = pOVar4;
      }
    }
    else {
      FUN_180007650(puVar6,*(BSTR *)(param_2 + 0x40));
    }
  }
  iVar1 = *(int *)(*param_1 + 0xc);
  uVar2 = *(uint *)((longlong)iVar1 + 0xa8 + (longlong)param_1);
  if (uVar2 != 0) {
    UVar3 = SysStringLen(*(BSTR *)(param_2 + 0x60));
    puVar6 = (undefined8 *)((longlong)param_1 + (longlong)iVar1 + 0xa0);
    if (UVar3 < uVar2) {
      pOVar4 = FUN_180007650(puVar6,(BSTR)0x0);
      if (*(BSTR *)(param_2 + 0x60) != pOVar4) {
        SysFreeString(*(BSTR *)(param_2 + 0x60));
        *(BSTR *)(param_2 + 0x60) = pOVar4;
      }
    }
    else {
      FUN_180007650(puVar6,*(BSTR *)(param_2 + 0x60));
    }
  }
  iVar1 = *(int *)(*param_1 + 0xc);
  uVar2 = *(uint *)((longlong)iVar1 + 0x150 + (longlong)param_1);
  if (uVar2 != 0) {
    UVar3 = SysStringLen(*(BSTR *)(param_2 + 0xa0));
    puVar6 = (undefined8 *)((longlong)param_1 + (longlong)iVar1 + 0x148);
    if (UVar3 < uVar2) {
      pOVar4 = FUN_180007650(puVar6,(BSTR)0x0);
      if (*(BSTR *)(param_2 + 0xa0) != pOVar4) {
        SysFreeString(*(BSTR *)(param_2 + 0xa0));
        *(BSTR *)(param_2 + 0xa0) = pOVar4;
      }
    }
    else {
      FUN_180007650(puVar6,*(BSTR *)(param_2 + 0xa0));
    }
  }
  uVar2 = *(uint *)(param_1 + 0xc);
  if (uVar2 != 0) {
    UVar3 = SysStringLen(*(BSTR *)(param_2 + 0xa8));
    if (UVar3 < uVar2) {
      pOVar4 = FUN_180007650(param_1 + 0xb,(BSTR)0x0);
      if (*(BSTR *)(param_2 + 0xa8) != pOVar4) {
        SysFreeString(*(BSTR *)(param_2 + 0xa8));
        *(BSTR *)(param_2 + 0xa8) = pOVar4;
      }
    }
    else {
      FUN_180007650(param_1 + 0xb,*(BSTR *)(param_2 + 0xa8));
    }
  }
  plVar7 = (longlong *)((longlong)*(int *)(*param_1 + 0xc) + 0x160 + (longlong)param_1);
  if (plVar7[1] != 0) {
    pOVar4 = FUN_180003480(plVar7);
    if (*(BSTR *)(param_2 + 0x18) != pOVar4) {
      SysFreeString(*(BSTR *)(param_2 + 0x18));
      *(BSTR *)(param_2 + 0x18) = pOVar4;
    }
  }
  pOVar4 = (BSTR)*param_1;
  lVar8 = *(longlong *)((longlong)*(int *)(pOVar4 + 6) + 0x180 + (longlong)param_1);
  if (lVar8 == 0) goto LAB_18002e17e;
  lVar8 = *(int *)(*(longlong *)(lVar8 + 0x18) + 8) + lVar8;
  uVar2 = *(uint *)(lVar8 + 0x88);
  pOVar4 = pOVar5;
  if (uVar2 == 0) {
LAB_18002def9:
    if (*(BSTR *)(param_2 + 0x70) != pOVar4) {
      SysFreeString(*(BSTR *)(param_2 + 0x70));
      *(BSTR *)(param_2 + 0x70) = pOVar4;
    }
  }
  else {
    UVar3 = SysStringLen(*(BSTR *)(param_2 + 0x70));
    puVar6 = (undefined8 *)(lVar8 + 0x80);
    if (UVar3 < uVar2) {
      pOVar4 = FUN_180007650(puVar6,(BSTR)0x0);
      goto LAB_18002def9;
    }
    FUN_180007650(puVar6,*(BSTR *)(param_2 + 0x70));
  }
  lVar8 = *(longlong *)((longlong)*(int *)(*param_1 + 0xc) + 0x180 + (longlong)param_1);
  lVar8 = *(int *)(*(longlong *)(lVar8 + 0x18) + 0xc) + lVar8;
  uVar2 = *(uint *)(lVar8 + 0x60);
  pOVar4 = pOVar5;
  if (uVar2 == 0) {
LAB_18002df60:
    if (*(BSTR *)(param_2 + 0x80) != pOVar4) {
      SysFreeString(*(BSTR *)(param_2 + 0x80));
      *(BSTR *)(param_2 + 0x80) = pOVar4;
    }
  }
  else {
    UVar3 = SysStringLen(*(BSTR *)(param_2 + 0x80));
    puVar6 = (undefined8 *)(lVar8 + 0x58);
    if (UVar3 < uVar2) {
      pOVar4 = FUN_180007650(puVar6,(BSTR)0x0);
      goto LAB_18002df60;
    }
    FUN_180007650(puVar6,*(BSTR *)(param_2 + 0x80));
  }
  lVar8 = *(longlong *)((longlong)*(int *)(*param_1 + 0xc) + 0x180 + (longlong)param_1);
  lVar8 = *(int *)(*(longlong *)(lVar8 + 0x18) + 0xc) + lVar8;
  uVar2 = *(uint *)(lVar8 + 0x78);
  pOVar4 = pOVar5;
  if (uVar2 == 0) {
LAB_18002dfcd:
    if (*(BSTR *)(param_2 + 0x88) != pOVar4) {
      SysFreeString(*(BSTR *)(param_2 + 0x88));
      *(BSTR *)(param_2 + 0x88) = pOVar4;
    }
  }
  else {
    UVar3 = SysStringLen(*(BSTR *)(param_2 + 0x88));
    puVar6 = (undefined8 *)(lVar8 + 0x70);
    if (UVar3 < uVar2) {
      pOVar4 = FUN_180007650(puVar6,(BSTR)0x0);
      goto LAB_18002dfcd;
    }
    FUN_180007650(puVar6,*(BSTR *)(param_2 + 0x88));
  }
  lVar8 = *(longlong *)((longlong)*(int *)(*param_1 + 0xc) + 0x180 + (longlong)param_1);
  lVar8 = *(int *)(*(longlong *)(lVar8 + 0x18) + 0xc) + lVar8;
  uVar2 = *(uint *)(lVar8 + 0x90);
  pOVar4 = pOVar5;
  if (uVar2 == 0) {
LAB_18002e040:
    if (*(BSTR *)(param_2 + 0x90) != pOVar4) {
      SysFreeString(*(BSTR *)(param_2 + 0x90));
      *(BSTR *)(param_2 + 0x90) = pOVar4;
    }
  }
  else {
    UVar3 = SysStringLen(*(BSTR *)(param_2 + 0x90));
    puVar6 = (undefined8 *)(lVar8 + 0x88);
    if (UVar3 < uVar2) {
      pOVar4 = FUN_180007650(puVar6,(BSTR)0x0);
      goto LAB_18002e040;
    }
    FUN_180007650(puVar6,*(BSTR *)(param_2 + 0x90));
  }
  lVar8 = *(longlong *)((longlong)*(int *)(*param_1 + 0xc) + 0x180 + (longlong)param_1);
  lVar8 = *(int *)(*(longlong *)(lVar8 + 0x18) + 0xc) + lVar8;
  uVar2 = *(uint *)(lVar8 + 0xc0);
  if (uVar2 == 0) {
LAB_18002e0ad:
    if (*(BSTR *)(param_2 + 0x98) != pOVar5) {
      SysFreeString(*(BSTR *)(param_2 + 0x98));
      *(BSTR *)(param_2 + 0x98) = pOVar5;
    }
  }
  else {
    UVar3 = SysStringLen(*(BSTR *)(param_2 + 0x98));
    puVar6 = (undefined8 *)(lVar8 + 0xb8);
    if (UVar3 < uVar2) {
      pOVar5 = FUN_180007650(puVar6,(BSTR)0x0);
      goto LAB_18002e0ad;
    }
    FUN_180007650(puVar6,*(BSTR *)(param_2 + 0x98));
  }
  lVar8 = *(longlong *)((longlong)*(int *)(*param_1 + 0xc) + 0x180 + (longlong)param_1);
  pOVar4 = *(BSTR *)(lVar8 + 0x18);
  if (*(longlong *)((longlong)*(int *)(pOVar4 + 6) + 0x180 + lVar8) != 0) {
    pOVar4 = FUN_180003480((longlong *)((longlong)*(int *)(pOVar4 + 6) + lVar8 + 0x178));
    if (*(BSTR *)(param_2 + 0x78) != pOVar4) {
      SysFreeString(*(BSTR *)(param_2 + 0x78));
      *(BSTR *)(param_2 + 0x78) = pOVar4;
      pOVar4 = extraout_RAX;
    }
  }
  if ((0x41 < DAT_180089908) &&
     (lVar8 = *(longlong *)((longlong)*(int *)(*param_1 + 0xc) + 0x180 + (longlong)param_1),
     pOVar4 = *(BSTR *)(lVar8 + 0x18), *(int *)((longlong)*(int *)(pOVar4 + 4) + 0xa0 + lVar8) != 0)
     ) {
    local_res20 = CONCAT62(local_res20._2_6_,2);
    FUN_1800241d0((undefined8 *)(param_2 + 0x30),&local_res20,1);
    lVar8 = *(longlong *)((longlong)*(int *)(*param_1 + 0xc) + 0x180 + (longlong)param_1);
    pOVar4 = FUN_18002a690((undefined8 *)(param_2 + 0x30),
                           *(LPCSTR *)
                            ((longlong)*(int *)(*(longlong *)(lVar8 + 0x18) + 8) + 0x98 + lVar8));
  }
LAB_18002e17e:
  return CONCAT71((int7)((ulonglong)pOVar4 >> 8),1);
}


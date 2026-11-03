// rea decompile_all
// name: FUN_18000cff0
// address: 0x18000cff0
// body: available
// range: 0x18000cff0-0x18000d3c6 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_18000cff0(longlong *param_1,LPCWSTR param_2,longlong *param_3)

{
  char *pcVar1;
  char cVar2;
  ulonglong uVar3;
  bool bVar4;
  int iVar5;
  ulonglong uVar6;
  size_t sVar7;
  void *pvVar8;
  uint uVar9;
  uint uVar10;
  char *pcVar11;
  uint uVar12;
  char *pcVar13;
  LPCWSTR local_48;
  uint local_40;
  byte local_38;
  
  uVar6 = FUN_18000c870(param_1,(char *)param_2);
  pcVar13 = (char *)*param_1;
  uVar9 = *(uint *)(param_1 + 1);
  bVar4 = false;
  uVar3 = uVar6 >> 0x1f;
  pcVar1 = pcVar13 + uVar9;
  pcVar11 = pcVar13;
  if ((uVar3 & 1) == 0) {
    for (pcVar11 = pcVar13 + (int)uVar6; pcVar11 < pcVar1; pcVar11 = pcVar11 + 1) {
      cVar2 = *pcVar11;
      if (cVar2 == '=') {
        iVar5 = 0;
      }
      else if (cVar2 == '&') {
        iVar5 = 1;
      }
      else if (cVar2 == ';') {
        iVar5 = 2;
      }
      else {
        iVar5 = 3;
        if (cVar2 != '#') {
          iVar5 = -1;
        }
      }
      if (-1 < iVar5) {
        uVar10 = (int)pcVar11 - (int)*param_1;
        goto LAB_18000d093;
      }
    }
    uVar10 = 0xffffffff;
LAB_18000d093:
    if ((-1 < (int)uVar10) && (pcVar13[uVar10] == '=')) {
      uVar10 = uVar10 + 1;
      for (pcVar13 = pcVar13 + (int)uVar10; pcVar13 < pcVar1; pcVar13 = pcVar13 + 1) {
        cVar2 = *pcVar13;
        if (cVar2 == '&') {
          iVar5 = 0;
        }
        else if (cVar2 == ';') {
          iVar5 = 1;
        }
        else {
          iVar5 = 2;
          if (cVar2 != '#') {
            iVar5 = -1;
          }
        }
        if (-1 < iVar5) {
          uVar12 = (int)pcVar13 - (int)*param_1;
          goto LAB_18000d0fb;
        }
      }
      uVar12 = 0xffffffff;
LAB_18000d0fb:
      if ((int)uVar12 < 0) {
        uVar12 = uVar9;
      }
      FUN_180006ed0(param_1,uVar10,uVar12 - uVar10);
      bVar4 = true;
    }
    goto LAB_18000d216;
  }
  for (; pcVar11 < pcVar1; pcVar11 = pcVar11 + 1) {
    if (*pcVar11 == '?') {
      iVar5 = 0;
    }
    else {
      iVar5 = 1;
      if (*pcVar11 != '#') {
        iVar5 = -1;
      }
    }
    if (-1 < iVar5) {
      uVar10 = (int)pcVar11 - (int)*param_1;
      goto LAB_18000d15a;
    }
  }
  uVar10 = 0xffffffff;
LAB_18000d15a:
  if ((int)uVar10 < 0) {
    if ((*(uint *)((longlong)param_1 + 0xc) < uVar9 + 2) &&
       (uVar9 = FUN_180005e30(param_1,uVar9 + 2), uVar9 == 0)) goto LAB_18000d216;
    *(undefined1 *)((ulonglong)*(uint *)(param_1 + 1) + *param_1) = 0x3f;
    *(int *)(param_1 + 1) = (int)param_1[1] + 1;
    uVar9 = *(uint *)(param_1 + 1);
  }
  else {
    if (pcVar13[uVar10] == '#') {
      FUN_1800063c0(param_1,uVar10,0x3f);
      uVar10 = uVar10 + 1;
      goto LAB_18000d216;
    }
    uVar10 = FUN_180006aa0(param_1,0x23,uVar10,0xffffffff,'\0');
    if (-1 < (int)uVar10) {
      FUN_1800063c0(param_1,uVar10,0x26);
      goto LAB_18000d216;
    }
    uVar9 = (int)param_1[1] + 2;
    if ((*(uint *)((longlong)param_1 + 0xc) < uVar9) &&
       (uVar9 = FUN_180005e30(param_1,uVar9), uVar9 == 0)) goto LAB_18000d216;
    *(undefined1 *)((ulonglong)*(uint *)(param_1 + 1) + *param_1) = 0x26;
    uVar9 = (int)param_1[1] + 1;
    *(uint *)(param_1 + 1) = uVar9;
  }
  *(undefined1 *)((ulonglong)uVar9 + *param_1) = 0;
LAB_18000d216:
  FUN_18000e960((longlong *)&local_48,param_3);
  if ((int)uVar10 < 0) {
    if (((uVar3 & 1) != 0) && (param_2 != (LPCWSTR)0x0)) {
      sVar7 = strlen((char *)param_2);
      iVar5 = (int)sVar7;
      if ((0 < iVar5) &&
         ((uVar9 = (int)param_1[1] + 1 + iVar5, uVar9 <= *(uint *)((longlong)param_1 + 0xc) ||
          (uVar9 = FUN_180005e30(param_1,uVar9), uVar9 != 0)))) {
        pvVar8 = (void *)(*param_1 + (ulonglong)*(uint *)(param_1 + 1));
        *(uint *)(param_1 + 1) = *(uint *)(param_1 + 1) + iVar5;
        *(undefined1 *)((longlong)pvVar8 + (sVar7 & 0xffffffff)) = 0;
        memcpy(pvVar8,param_2,sVar7 & 0xffffffff);
      }
    }
    if ((!bVar4) &&
       ((uVar9 = (int)param_1[1] + 2, uVar9 <= *(uint *)((longlong)param_1 + 0xc) ||
        (uVar9 = FUN_180005e30(param_1,uVar9), uVar9 != 0)))) {
      *(undefined1 *)((ulonglong)*(uint *)(param_1 + 1) + *param_1) = 0x3d;
      uVar9 = (int)param_1[1] + 1;
      *(uint *)(param_1 + 1) = uVar9;
      *(undefined1 *)((ulonglong)uVar9 + *param_1) = 0;
    }
    if (0 < (int)local_40) {
      uVar9 = local_40 * 3;
      if (((int)(char)local_38 << 8 | (int)(char)param_1[2]) != 0x102) {
        uVar9 = local_40;
      }
      uVar9 = (int)param_1[1] + 1 + uVar9;
      if ((uVar9 <= *(uint *)((longlong)param_1 + 0xc)) ||
         (uVar9 = FUN_180005e30(param_1,uVar9), uVar9 != 0)) {
        pvVar8 = (void *)(*param_1 + (ulonglong)*(uint *)(param_1 + 1));
        *(uint *)(param_1 + 1) = *(uint *)(param_1 + 1) + local_40;
        *(undefined1 *)((longlong)pvVar8 + (ulonglong)local_40) = 0;
        memcpy(pvVar8,local_48,(ulonglong)local_40);
      }
    }
  }
  else {
    if ((uVar3 & 1) != 0) {
      FUN_180006970(param_1,uVar10,0,param_2,0xffffffff,(byte)(uVar10 >> 0x1f));
      sVar7 = strlen((char *)param_2);
      uVar10 = uVar10 + (int)sVar7;
    }
    if (!bVar4) {
      FUN_1800063c0(param_1,uVar10,0x3d);
      uVar10 = uVar10 + 1;
    }
    FUN_180006970(param_1,uVar10,0,local_48,local_40,local_38);
  }
  if (local_48 != &DAT_1800847c4) {
                    /* WARNING: Could not recover jumptable at 0x00018000d3ba. Too many branches */
                    /* WARNING: Treating indirect jump as call */
    free(local_48);
    return;
  }
  return;
}


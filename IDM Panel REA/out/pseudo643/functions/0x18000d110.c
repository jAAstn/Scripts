// rea decompile_all
// name: FUN_18000d110
// address: 0x18000d110
// body: available
// range: 0x18000d110-0x18000d4e6 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_18000d110(longlong *param_1,LPCWSTR param_2,longlong *param_3)

{
  char *pcVar1;
  char cVar2;
  bool bVar3;
  uint uVar4;
  int iVar5;
  size_t sVar6;
  void *pvVar7;
  uint uVar8;
  uint uVar9;
  char *pcVar10;
  uint uVar11;
  char *pcVar12;
  LPCWSTR local_48;
  uint local_40;
  byte local_38;
  
  uVar4 = FUN_18000c980(param_1,(char *)param_2);
  pcVar12 = (char *)*param_1;
  uVar8 = *(uint *)(param_1 + 1);
  bVar3 = false;
  pcVar1 = pcVar12 + uVar8;
  pcVar10 = pcVar12;
  if (-1 < (int)uVar4) {
    for (pcVar10 = pcVar12 + (int)uVar4; pcVar10 < pcVar1; pcVar10 = pcVar10 + 1) {
      cVar2 = *pcVar10;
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
        uVar9 = (int)pcVar10 - (int)*param_1;
        goto LAB_18000d1b3;
      }
    }
    uVar9 = 0xffffffff;
LAB_18000d1b3:
    if ((-1 < (int)uVar9) && (pcVar12[uVar9] == '=')) {
      uVar9 = uVar9 + 1;
      for (pcVar12 = pcVar12 + (int)uVar9; pcVar12 < pcVar1; pcVar12 = pcVar12 + 1) {
        cVar2 = *pcVar12;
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
          uVar11 = (int)pcVar12 - (int)*param_1;
          goto LAB_18000d21b;
        }
      }
      uVar11 = 0xffffffff;
LAB_18000d21b:
      if ((int)uVar11 < 0) {
        uVar11 = uVar8;
      }
      FUN_180007100(param_1,uVar9,uVar11 - uVar9);
      bVar3 = true;
    }
    goto LAB_18000d336;
  }
  for (; pcVar10 < pcVar1; pcVar10 = pcVar10 + 1) {
    if (*pcVar10 == '?') {
      iVar5 = 0;
    }
    else {
      iVar5 = 1;
      if (*pcVar10 != '#') {
        iVar5 = -1;
      }
    }
    if (-1 < iVar5) {
      uVar9 = (int)pcVar10 - (int)*param_1;
      goto LAB_18000d27a;
    }
  }
  uVar9 = 0xffffffff;
LAB_18000d27a:
  if ((int)uVar9 < 0) {
    if ((*(uint *)((longlong)param_1 + 0xc) < uVar8 + 2) &&
       (uVar8 = FUN_180006060(param_1,uVar8 + 2), uVar8 == 0)) goto LAB_18000d336;
    *(undefined1 *)((ulonglong)*(uint *)(param_1 + 1) + *param_1) = 0x3f;
    *(int *)(param_1 + 1) = (int)param_1[1] + 1;
    uVar8 = *(uint *)(param_1 + 1);
  }
  else {
    if (pcVar12[uVar9] == '#') {
      FUN_1800065f0(param_1,uVar9,0x3f);
      uVar9 = uVar9 + 1;
      goto LAB_18000d336;
    }
    uVar9 = FUN_180006cd0(param_1,0x23,uVar9,0xffffffff,'\0');
    if (-1 < (int)uVar9) {
      FUN_1800065f0(param_1,uVar9,0x26);
      goto LAB_18000d336;
    }
    uVar8 = (int)param_1[1] + 2;
    if ((*(uint *)((longlong)param_1 + 0xc) < uVar8) &&
       (uVar8 = FUN_180006060(param_1,uVar8), uVar8 == 0)) goto LAB_18000d336;
    *(undefined1 *)((ulonglong)*(uint *)(param_1 + 1) + *param_1) = 0x26;
    uVar8 = (int)param_1[1] + 1;
    *(uint *)(param_1 + 1) = uVar8;
  }
  *(undefined1 *)((ulonglong)uVar8 + *param_1) = 0;
LAB_18000d336:
  FUN_18000ea80((longlong *)&local_48,param_3);
  if ((int)uVar9 < 0) {
    if (((int)uVar4 < 0) && (param_2 != (LPCWSTR)0x0)) {
      sVar6 = strlen((char *)param_2);
      iVar5 = (int)sVar6;
      if ((0 < iVar5) &&
         ((uVar8 = (int)param_1[1] + 1 + iVar5, uVar8 <= *(uint *)((longlong)param_1 + 0xc) ||
          (uVar8 = FUN_180006060(param_1,uVar8), uVar8 != 0)))) {
        pvVar7 = (void *)(*param_1 + (ulonglong)*(uint *)(param_1 + 1));
        *(uint *)(param_1 + 1) = *(uint *)(param_1 + 1) + iVar5;
        *(undefined1 *)((longlong)pvVar7 + (sVar6 & 0xffffffff)) = 0;
        memcpy(pvVar7,param_2,sVar6 & 0xffffffff);
      }
    }
    if ((!bVar3) &&
       ((uVar8 = (int)param_1[1] + 2, uVar8 <= *(uint *)((longlong)param_1 + 0xc) ||
        (uVar8 = FUN_180006060(param_1,uVar8), uVar8 != 0)))) {
      *(undefined1 *)((ulonglong)*(uint *)(param_1 + 1) + *param_1) = 0x3d;
      uVar8 = (int)param_1[1] + 1;
      *(uint *)(param_1 + 1) = uVar8;
      *(undefined1 *)((ulonglong)uVar8 + *param_1) = 0;
    }
    if (0 < (int)local_40) {
      uVar8 = local_40 * 3;
      if (((int)(char)local_38 << 8 | (int)(char)param_1[2]) != 0x102) {
        uVar8 = local_40;
      }
      uVar8 = (int)param_1[1] + 1 + uVar8;
      if ((uVar8 <= *(uint *)((longlong)param_1 + 0xc)) ||
         (uVar8 = FUN_180006060(param_1,uVar8), uVar8 != 0)) {
        pvVar7 = (void *)(*param_1 + (ulonglong)*(uint *)(param_1 + 1));
        *(uint *)(param_1 + 1) = *(uint *)(param_1 + 1) + local_40;
        *(undefined1 *)((longlong)pvVar7 + (ulonglong)local_40) = 0;
        memcpy(pvVar7,local_48,(ulonglong)local_40);
      }
    }
  }
  else {
    if ((int)uVar4 < 0) {
      FUN_180006ba0(param_1,uVar9,0,param_2,0xffffffff,(byte)(uVar9 >> 0x1f));
      sVar6 = strlen((char *)param_2);
      uVar9 = uVar9 + (int)sVar6;
    }
    if (!bVar3) {
      FUN_1800065f0(param_1,uVar9,0x3d);
      uVar9 = uVar9 + 1;
    }
    FUN_180006ba0(param_1,uVar9,0,local_48,local_40,local_38);
  }
  if (local_48 != (LPCWSTR)&DAT_180089844) {
                    /* WARNING: Could not recover jumptable at 0x00018000d4da. Too many branches */
                    /* WARNING: Treating indirect jump as call */
    free(local_48);
    return;
  }
  return;
}


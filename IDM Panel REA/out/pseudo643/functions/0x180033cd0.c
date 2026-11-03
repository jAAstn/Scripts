// rea decompile_all
// name: FUN_180033cd0
// address: 0x180033cd0
// body: available
// range: 0x180033cd0-0x180034497 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined1
FUN_180033cd0(longlong param_1,undefined8 *param_2,undefined8 *param_3,undefined8 *param_4,
             undefined8 *param_5,undefined8 *param_6,undefined8 *param_7,undefined8 *param_8,
             undefined1 *param_9)

{
  void *pvVar1;
  longlong lVar2;
  void *pvVar3;
  char *pcVar4;
  undefined1 uVar5;
  uint uVar6;
  uint uVar7;
  int iVar8;
  int iVar9;
  size_t sVar10;
  char *pcVar11;
  ulonglong *puVar12;
  ulonglong uVar13;
  undefined8 *puVar14;
  longlong lVar15;
  char local_48 [32];
  
  sVar10 = strlen("");
  *(undefined1 *)(param_2 + 2) = 0;
  iVar8 = (int)sVar10;
  if ((iVar8 < 1) ||
     ((*(uint *)((longlong)param_2 + 0xc) < iVar8 + 1U &&
      (uVar6 = FUN_180006060(param_2,iVar8 + 1U), uVar6 == 0)))) {
    *(undefined4 *)(param_2 + 1) = 0;
    *(undefined1 *)*param_2 = 0;
  }
  else {
    pvVar1 = (void *)*param_2;
    *(int *)(param_2 + 1) = iVar8;
    *(undefined1 *)((longlong)pvVar1 + (sVar10 & 0xffffffff)) = 0;
    memcpy(pvVar1,&DAT_180079110,sVar10 & 0xffffffff);
  }
  sVar10 = strlen("");
  *(undefined1 *)(param_3 + 2) = 0;
  iVar8 = (int)sVar10;
  if ((iVar8 < 1) ||
     ((*(uint *)((longlong)param_3 + 0xc) < iVar8 + 1U &&
      (uVar6 = FUN_180006060(param_3,iVar8 + 1U), uVar6 == 0)))) {
    *(undefined4 *)(param_3 + 1) = 0;
    *(undefined1 *)*param_3 = 0;
  }
  else {
    pvVar1 = (void *)*param_3;
    *(int *)(param_3 + 1) = iVar8;
    *(undefined1 *)((longlong)pvVar1 + (sVar10 & 0xffffffff)) = 0;
    memcpy(pvVar1,&DAT_180079110,sVar10 & 0xffffffff);
  }
  sVar10 = strlen("");
  *(undefined1 *)(param_4 + 2) = 0;
  iVar8 = (int)sVar10;
  if ((iVar8 < 1) ||
     ((*(uint *)((longlong)param_4 + 0xc) < iVar8 + 1U &&
      (uVar6 = FUN_180006060(param_4,iVar8 + 1U), uVar6 == 0)))) {
    *(undefined4 *)(param_4 + 1) = 0;
    *(undefined1 *)*param_4 = 0;
  }
  else {
    pvVar1 = (void *)*param_4;
    *(int *)(param_4 + 1) = iVar8;
    *(undefined1 *)((longlong)pvVar1 + (sVar10 & 0xffffffff)) = 0;
    memcpy(pvVar1,&DAT_180079110,sVar10 & 0xffffffff);
  }
  sVar10 = strlen("");
  *(undefined1 *)(param_5 + 2) = 0;
  iVar8 = (int)sVar10;
  if ((iVar8 < 1) ||
     ((*(uint *)((longlong)param_5 + 0xc) < iVar8 + 1U &&
      (uVar6 = FUN_180006060(param_5,iVar8 + 1U), uVar6 == 0)))) {
    *(undefined4 *)(param_5 + 1) = 0;
    *(undefined1 *)*param_5 = 0;
  }
  else {
    pvVar1 = (void *)*param_5;
    *(int *)(param_5 + 1) = iVar8;
    *(undefined1 *)((longlong)pvVar1 + (sVar10 & 0xffffffff)) = 0;
    memcpy(pvVar1,&DAT_180079110,sVar10 & 0xffffffff);
  }
  sVar10 = strlen("");
  *(undefined1 *)(param_6 + 2) = 0;
  iVar8 = (int)sVar10;
  if ((iVar8 < 1) ||
     ((*(uint *)((longlong)param_6 + 0xc) < iVar8 + 1U &&
      (uVar6 = FUN_180006060(param_6,iVar8 + 1U), uVar6 == 0)))) {
    *(undefined4 *)(param_6 + 1) = 0;
    *(undefined1 *)*param_6 = 0;
  }
  else {
    pvVar1 = (void *)*param_6;
    *(int *)(param_6 + 1) = iVar8;
    *(undefined1 *)((longlong)pvVar1 + (sVar10 & 0xffffffff)) = 0;
    memcpy(pvVar1,&DAT_180079110,sVar10 & 0xffffffff);
  }
  sVar10 = strlen("");
  *(undefined1 *)(param_7 + 2) = 0;
  iVar8 = (int)sVar10;
  if ((iVar8 < 1) ||
     ((*(uint *)((longlong)param_7 + 0xc) < iVar8 + 1U &&
      (uVar6 = FUN_180006060(param_7,iVar8 + 1U), uVar6 == 0)))) {
    *(undefined4 *)(param_7 + 1) = 0;
    *(undefined1 *)*param_7 = 0;
  }
  else {
    pvVar1 = (void *)*param_7;
    *(int *)(param_7 + 1) = iVar8;
    *(undefined1 *)((longlong)pvVar1 + (sVar10 & 0xffffffff)) = 0;
    memcpy(pvVar1,&DAT_180079110,sVar10 & 0xffffffff);
  }
  sVar10 = strlen("");
  *(undefined1 *)(param_8 + 2) = 0;
  iVar8 = (int)sVar10;
  if ((iVar8 < 1) ||
     ((*(uint *)((longlong)param_8 + 0xc) < iVar8 + 1U &&
      (uVar6 = FUN_180006060(param_8,iVar8 + 1U), uVar6 == 0)))) {
    *(undefined4 *)(param_8 + 1) = 0;
    *(undefined1 *)*param_8 = 0;
  }
  else {
    pvVar1 = (void *)*param_8;
    *(int *)(param_8 + 1) = iVar8;
    *(undefined1 *)((longlong)pvVar1 + (sVar10 & 0xffffffff)) = 0;
    memcpy(pvVar1,&DAT_180079110,sVar10 & 0xffffffff);
  }
  *param_9 = 0;
  if (*(int *)(param_1 + 0xd0) != 2) {
    if (*(int *)(param_1 + 0xd0) != 1) {
      return 0;
    }
    iVar8 = *(int *)(param_1 + 0xd8);
    uVar13 = (ulonglong)iVar8;
    if (*(int *)(param_1 + 0x20) <= iVar8) {
      iVar8 = iVar8 - *(int *)(param_1 + 0x20);
      if (*(int *)(param_1 + 0x24) <= iVar8) {
        return 0;
      }
      puVar14 = (undefined8 *)(*(longlong *)(param_1 + 0x18) + (longlong)iVar8 * 8);
      while( true ) {
        pcVar11 = (char *)*puVar14;
        uVar6 = (int)uVar13 + 1;
        uVar13 = (ulonglong)uVar6;
        *(uint *)(param_1 + 0xd8) = uVar6;
        if ((*pcVar11 == '\x01') && (*(int *)(pcVar11 + 0x28) != 0)) break;
        iVar8 = iVar8 + 1;
        puVar14 = puVar14 + 1;
        if (*(int *)(param_1 + 0x24) <= iVar8) {
          return 0;
        }
      }
      uVar6 = *(uint *)(pcVar11 + 0x28);
      pvVar1 = *(void **)(pcVar11 + 0x20);
      *(char *)(param_2 + 2) = pcVar11[0x30];
      if (((int)uVar6 < 1) ||
         ((*(uint *)((longlong)param_2 + 0xc) < uVar6 + 1 &&
          (uVar7 = FUN_180006060(param_2,uVar6 + 1), uVar7 == 0)))) {
        *(undefined4 *)(param_2 + 1) = 0;
        *(undefined1 *)*param_2 = 0;
      }
      else {
        pvVar3 = (void *)*param_2;
        *(uint *)(param_2 + 1) = uVar6;
        *(undefined1 *)((ulonglong)uVar6 + (longlong)pvVar3) = 0;
        memcpy(pvVar3,pvVar1,(ulonglong)uVar6);
      }
      uVar6 = *(uint *)(pcVar11 + 0x40);
      pvVar1 = *(void **)(pcVar11 + 0x38);
      *(char *)(param_5 + 2) = pcVar11[0x48];
      if ((0 < (int)uVar6) &&
         ((uVar6 + 1 <= *(uint *)((longlong)param_5 + 0xc) ||
          (uVar7 = FUN_180006060(param_5,uVar6 + 1), uVar7 != 0)))) {
        pvVar3 = (void *)*param_5;
        *(uint *)(param_5 + 1) = uVar6;
        *(undefined1 *)((ulonglong)uVar6 + (longlong)pvVar3) = 0;
        memcpy(pvVar3,pvVar1,(ulonglong)uVar6);
        return 1;
      }
      *(undefined4 *)(param_5 + 1) = 0;
      *(undefined1 *)*param_5 = 0;
      return 1;
    }
    lVar2 = *(longlong *)(*(longlong *)(param_1 + 0x10) + uVar13 * 8);
    *(int *)(param_1 + 0xd8) = iVar8 + 1;
    if (((*(int *)(param_1 + 0xd4) == 0) && (*(int *)(lVar2 + 0x50) != 0)) &&
       (iVar8 = FUN_180006cd0((longlong *)(lVar2 + 0x48),0x2c,0,0xffffffff,'\0'), iVar8 < 0)) {
      uVar5 = 1;
    }
    else {
      uVar5 = 0;
    }
    uVar6 = *(uint *)(lVar2 + 0x10);
    pvVar1 = *(void **)(lVar2 + 8);
    *param_9 = uVar5;
    *(undefined1 *)(param_2 + 2) = *(undefined1 *)(lVar2 + 0x18);
    if (((int)uVar6 < 1) ||
       ((*(uint *)((longlong)param_2 + 0xc) < uVar6 + 1 &&
        (uVar7 = FUN_180006060(param_2,uVar6 + 1), uVar7 == 0)))) {
      *(undefined4 *)(param_2 + 1) = 0;
      *(undefined1 *)*param_2 = 0;
    }
    else {
      pvVar3 = (void *)*param_2;
      *(uint *)(param_2 + 1) = uVar6;
      *(undefined1 *)((ulonglong)uVar6 + (longlong)pvVar3) = 0;
      memcpy(pvVar3,pvVar1,(ulonglong)uVar6);
    }
    uVar6 = *(uint *)(lVar2 + 0x38);
    pvVar1 = *(void **)(lVar2 + 0x30);
    *(undefined1 *)(param_8 + 2) = *(undefined1 *)(lVar2 + 0x40);
    if (((int)uVar6 < 1) ||
       ((*(uint *)((longlong)param_8 + 0xc) < uVar6 + 1 &&
        (uVar7 = FUN_180006060(param_8,uVar6 + 1), uVar7 == 0)))) {
      *(undefined4 *)(param_8 + 1) = 0;
      *(undefined1 *)*param_8 = 0;
    }
    else {
      pvVar3 = (void *)*param_8;
      *(uint *)(param_8 + 1) = uVar6;
      *(undefined1 *)((ulonglong)uVar6 + (longlong)pvVar3) = 0;
      memcpy(pvVar3,pvVar1,(ulonglong)uVar6);
    }
    puVar12 = (ulonglong *)FUN_180006f60((undefined8 *)(lVar2 + 0x60),(int *)&param_9,1,'x');
    lVar15 = *(longlong *)(lVar2 + 0x60);
    uVar13 = *puVar12;
    *(undefined1 *)(param_6 + 2) = *(undefined1 *)(lVar2 + 0x70);
    iVar8 = (int)(uVar13 >> 0x20);
    if ((iVar8 < 1) ||
       ((*(uint *)((longlong)param_6 + 0xc) < iVar8 + 1U &&
        (uVar6 = FUN_180006060(param_6,iVar8 + 1U), uVar6 == 0)))) {
      *(undefined4 *)(param_6 + 1) = 0;
      *(undefined1 *)*param_6 = 0;
    }
    else {
      pvVar1 = (void *)*param_6;
      *(int *)(param_6 + 1) = iVar8;
      *(undefined1 *)((uVar13 >> 0x20) + (longlong)pvVar1) = 0;
      memcpy(pvVar1,(void *)(lVar15 + (uVar13 & 0xffffffff)),uVar13 >> 0x20);
    }
    if (*(int *)(lVar2 + 0x80) == 0) {
      return 2;
    }
    pcVar11 = (char *)0x0;
    iVar8 = 0;
    if (0 < *(int *)(param_1 + 0x24)) {
      lVar15 = 0;
      do {
        pcVar4 = *(char **)(lVar15 + *(longlong *)(param_1 + 0x18));
        if ((((*pcVar4 == '\x01') && (*(int *)(pcVar4 + 0x28) != 0)) &&
            (uVar6 = *(uint *)(pcVar4 + 0x10), uVar6 != 0)) &&
           ((uVar6 == *(uint *)(lVar2 + 0x80) &&
            (iVar9 = strncmp(*(char **)(pcVar4 + 8),*(char **)(lVar2 + 0x78),(ulonglong)uVar6),
            iVar9 == 0)))) {
          if ((pcVar4[1] != '\0') || (pcVar4[2] != '\0')) {
            uVar6 = *(uint *)(pcVar4 + 0x28);
            pvVar1 = *(void **)(pcVar4 + 0x20);
            *(char *)(param_3 + 2) = pcVar4[0x30];
            if (((int)uVar6 < 1) ||
               ((*(uint *)((longlong)param_3 + 0xc) < uVar6 + 1 &&
                (uVar7 = FUN_180006060(param_3,uVar6 + 1), uVar7 == 0)))) {
              *(undefined4 *)(param_3 + 1) = 0;
              *(undefined1 *)*param_3 = 0;
            }
            else {
              pvVar3 = (void *)*param_3;
              *(uint *)(param_3 + 1) = uVar6;
              *(undefined1 *)((ulonglong)uVar6 + (longlong)pvVar3) = 0;
              memcpy(pvVar3,pvVar1,(ulonglong)uVar6);
            }
            break;
          }
          if (pcVar11 == (char *)0x0) {
            pcVar11 = pcVar4;
          }
        }
        iVar8 = iVar8 + 1;
        lVar15 = lVar15 + 8;
      } while (iVar8 < *(int *)(param_1 + 0x24));
    }
    if (*(int *)(param_3 + 1) != 0) {
      return 2;
    }
    if (pcVar11 != (char *)0x0) {
      uVar6 = *(uint *)(pcVar11 + 0x28);
      pvVar1 = *(void **)(pcVar11 + 0x20);
      *(char *)(param_3 + 2) = pcVar11[0x30];
      if ((0 < (int)uVar6) &&
         ((uVar6 + 1 <= *(uint *)((longlong)param_3 + 0xc) ||
          (uVar7 = FUN_180006060(param_3,uVar6 + 1), uVar7 != 0)))) {
        pvVar3 = (void *)*param_3;
        *(uint *)(param_3 + 1) = uVar6;
        *(undefined1 *)((ulonglong)uVar6 + (longlong)pvVar3) = 0;
        memcpy(pvVar3,pvVar1,(ulonglong)uVar6);
        return 2;
      }
      *(undefined4 *)(param_3 + 1) = 0;
      *(undefined1 *)*param_3 = 0;
      return 2;
    }
    return 2;
  }
  if (0 < *(int *)(param_1 + 0xd8)) {
    return 0;
  }
  pcVar11 = _i64toa((longlong)*(double *)(param_1 + 200),local_48,10);
  if (pcVar11 == (char *)0x0) {
    *(undefined1 *)(param_7 + 2) = 0;
  }
  else {
    sVar10 = strlen(pcVar11);
    *(undefined1 *)(param_7 + 2) = 0;
    iVar8 = (int)sVar10;
    if ((0 < iVar8) &&
       ((iVar8 + 1U <= *(uint *)((longlong)param_7 + 0xc) ||
        (uVar6 = FUN_180006060(param_7,iVar8 + 1U), uVar6 != 0)))) {
      pvVar1 = (void *)*param_7;
      *(int *)(param_7 + 1) = iVar8;
      *(undefined1 *)((sVar10 & 0xffffffff) + (longlong)pvVar1) = 0;
      memcpy(pvVar1,pcVar11,sVar10 & 0xffffffff);
      goto LAB_180034014;
    }
  }
  *(undefined4 *)(param_7 + 1) = 0;
  *(undefined1 *)*param_7 = 0;
LAB_180034014:
  lVar2 = *(longlong *)(param_1 + 0x80);
  if (lVar2 != 0) {
    uVar6 = *(uint *)(lVar2 + 0x18);
    pvVar1 = *(void **)(lVar2 + 0x10);
    *(undefined1 *)(param_4 + 2) = *(undefined1 *)(lVar2 + 0x20);
    if ((0 < (int)uVar6) &&
       ((uVar6 + 1 <= *(uint *)((longlong)param_4 + 0xc) ||
        (uVar7 = FUN_180006060(param_4,uVar6 + 1), uVar7 != 0)))) {
      pvVar3 = (void *)*param_4;
      *(uint *)(param_4 + 1) = uVar6;
      *(undefined1 *)((ulonglong)uVar6 + (longlong)pvVar3) = 0;
      memcpy(pvVar3,pvVar1,(ulonglong)uVar6);
      *(int *)(param_1 + 0xd8) = *(int *)(param_1 + 0xd8) + 1;
      return 0xff;
    }
    *(undefined4 *)(param_4 + 1) = 0;
    *(undefined1 *)*param_4 = 0;
  }
  *(int *)(param_1 + 0xd8) = *(int *)(param_1 + 0xd8) + 1;
  return 0xff;
}


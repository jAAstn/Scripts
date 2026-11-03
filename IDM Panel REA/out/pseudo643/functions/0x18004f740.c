// rea decompile_all
// name: FUN_18004f740
// address: 0x18004f740
// body: available
// range: 0x18004f740-0x18004fdf2 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_18004f740(longlong param_1,undefined8 *param_2)

{
  byte *pbVar1;
  longlong *plVar2;
  char cVar3;
  byte bVar4;
  int iVar5;
  uint uVar6;
  int iVar7;
  uint uVar8;
  int iVar9;
  int iVar10;
  char *pcVar11;
  size_t sVar12;
  void *pvVar13;
  uint uVar14;
  uint uVar15;
  uint *puVar16;
  char *pcVar17;
  int iVar18;
  char *pcVar19;
  char *pcVar20;
  bool bVar21;
  undefined8 local_478;
  uint local_470;
  uint local_468;
  undefined8 local_464;
  undefined8 local_45c;
  char *local_450;
  longlong *local_448;
  uint *local_438;
  int local_430;
  undefined4 local_428;
  uint local_424 [251];
  
  if (*(char *)(param_1 + 0x28) < '\x01') {
    return;
  }
  uVar6 = 0;
  plVar2 = (longlong *)(param_1 + 0x140);
  local_438 = local_424;
  pcVar20 = (char *)*param_2;
  iVar10 = 0;
  cVar3 = *(char *)(param_2 + 2);
  local_470 = *(uint *)(param_2 + 1);
  bVar21 = false;
  local_430 = 0;
  local_428 = 0x32;
  local_450 = pcVar20;
  local_448 = plVar2;
  do {
    iVar5 = FUN_180006cd0(plVar2,0x3d,uVar6,0xffffffff,'\0');
    if (iVar5 < 0) break;
    pcVar17 = (char *)((longlong)(int)uVar6 + *plVar2);
    for (pcVar11 = pcVar17;
        (pcVar11 < (char *)((ulonglong)*(uint *)(param_1 + 0x148) + *plVar2) && (*pcVar11 == ' '));
        pcVar11 = pcVar11 + 1) {
    }
    uVar6 = ((int)pcVar11 - (int)pcVar17) + uVar6;
    uVar15 = 0xffffffff;
    if (uVar6 < *(uint *)(param_1 + 0x148)) {
      uVar15 = uVar6;
    }
    iVar7 = FUN_180006cd0(plVar2,0x3b,iVar5 + 1,0xffffffff,'\0');
    uVar14 = *(uint *)(param_1 + 0x148);
    uVar6 = uVar14;
    if (-1 < iVar7) {
      pcVar17 = (char *)((longlong)(iVar7 + 1) + *plVar2);
      for (pcVar11 = pcVar17; (pcVar11 < (char *)((ulonglong)uVar14 + *plVar2) && (*pcVar11 == ' '))
          ; pcVar11 = pcVar11 + 1) {
      }
      uVar8 = ((int)pcVar11 - (int)pcVar17) + iVar7 + 1;
      uVar6 = 0xffffffff;
      if (uVar8 < uVar14) {
        uVar6 = uVar8;
      }
    }
    pcVar11 = (char *)0x0;
    if (uVar15 <= uVar14) {
      pcVar11 = (char *)((ulonglong)uVar15 + *plVar2);
    }
    iVar7 = uVar6 - uVar15;
    local_468 = FUN_180009300(pcVar11,iVar5 - uVar15);
    local_464 = CONCAT44(iVar7,uVar15);
    local_45c = 0;
    FUN_18005a1e0((longlong *)&local_438,(undefined8 *)&local_468);
  } while (-1 < (int)uVar6);
  iVar5 = local_430;
  iVar7 = 0;
LAB_18004f8ec:
  plVar2 = local_448;
  pcVar11 = pcVar20;
  while( true ) {
    if (pcVar20 + local_470 <= pcVar11) goto LAB_18004f90d;
    if (*pcVar11 == '\n') break;
    pcVar11 = pcVar11 + 1;
  }
  uVar6 = ((int)pcVar11 - (int)pcVar20) + 1;
  if (uVar6 == 0) {
LAB_18004f90d:
    if ((0 < iVar7) || (0 < iVar10)) {
      if (iVar10 < iVar7) {
        iVar10 = iVar7;
      }
      if (((int)cVar3 << 8 | (int)(char)local_448[2]) == 0x102) {
        iVar10 = iVar10 * 3;
      }
      uVar6 = (int)local_448[1] + 1 + iVar10;
      if (*(uint *)((longlong)local_448 + 0xc) < uVar6) {
        FUN_180006060(local_448,uVar6);
      }
    }
    pcVar20 = local_450;
    puVar16 = local_438 + ((longlong)iVar5 + -1) * 5;
    if (local_438 <= puVar16) {
      do {
        if ((puVar16[3] != 0) &&
           (FUN_180007100(plVar2,(uint)*(undefined8 *)(puVar16 + 1),
                          (uint)((ulonglong)*(undefined8 *)(puVar16 + 1) >> 0x20)), puVar16[4] != 0)
           ) {
          if ((int)plVar2[1] != 0) {
            sVar12 = strlen("; ");
            iVar10 = (int)sVar12;
            if ((0 < iVar10) &&
               ((uVar6 = (int)plVar2[1] + 1 + iVar10, uVar6 <= *(uint *)((longlong)plVar2 + 0xc) ||
                (uVar6 = FUN_180006060(plVar2,uVar6), uVar6 != 0)))) {
              pvVar13 = (void *)(*plVar2 + (ulonglong)*(uint *)(plVar2 + 1));
              *(uint *)(plVar2 + 1) = iVar10 + *(uint *)(plVar2 + 1);
              *(undefined1 *)((sVar12 & 0xffffffff) + (longlong)pvVar13) = 0;
              memcpy(pvVar13,&DAT_18007aca4,sVar12 & 0xffffffff);
            }
          }
          uVar6 = puVar16[3];
          uVar15 = puVar16[4];
          if (0 < (int)uVar15) {
            uVar14 = uVar15 * 3;
            if (((int)cVar3 << 8 | (int)(char)plVar2[2]) != 0x102) {
              uVar14 = uVar15;
            }
            uVar14 = (int)plVar2[1] + 1 + uVar14;
            if ((uVar14 <= *(uint *)((longlong)plVar2 + 0xc)) ||
               (uVar14 = FUN_180006060(plVar2,uVar14), uVar14 != 0)) {
              pvVar13 = (void *)(*plVar2 + (ulonglong)*(uint *)(plVar2 + 1));
              *(uint *)(plVar2 + 1) = *(uint *)(plVar2 + 1) + uVar15;
              *(undefined1 *)((ulonglong)uVar15 + (longlong)pvVar13) = 0;
              memcpy(pvVar13,pcVar20 + uVar6,(ulonglong)uVar15);
            }
          }
        }
        puVar16 = puVar16 + -5;
      } while (local_438 <= puVar16);
    }
    puVar16 = local_438 + (longlong)iVar5 * 5;
    if (puVar16 < local_438 + (longlong)local_430 * 5) {
      do {
        if ((int)plVar2[1] != 0) {
          sVar12 = strlen("; ");
          iVar10 = (int)sVar12;
          if ((0 < iVar10) &&
             ((uVar6 = (int)plVar2[1] + 1 + iVar10, uVar6 <= *(uint *)((longlong)plVar2 + 0xc) ||
              (uVar6 = FUN_180006060(plVar2,uVar6), uVar6 != 0)))) {
            pvVar13 = (void *)(*plVar2 + (ulonglong)*(uint *)(plVar2 + 1));
            *(uint *)(plVar2 + 1) = iVar10 + *(uint *)(plVar2 + 1);
            *(undefined1 *)((sVar12 & 0xffffffff) + (longlong)pvVar13) = 0;
            memcpy(pvVar13,&DAT_18007aca4,sVar12 & 0xffffffff);
          }
        }
        pcVar20 = local_450 + puVar16[3];
        uVar6 = puVar16[4];
        if (0 < (int)uVar6) {
          uVar15 = uVar6 * 3;
          if (((int)cVar3 << 8 | (int)(char)plVar2[2]) != 0x102) {
            uVar15 = uVar6;
          }
          uVar15 = (int)plVar2[1] + 1 + uVar15;
          if ((uVar15 <= *(uint *)((longlong)plVar2 + 0xc)) ||
             (uVar15 = FUN_180006060(plVar2,uVar15), uVar15 != 0)) {
            pvVar13 = (void *)(*plVar2 + (ulonglong)*(uint *)(plVar2 + 1));
            *(uint *)(plVar2 + 1) = *(uint *)(plVar2 + 1) + uVar6;
            *(undefined1 *)((ulonglong)uVar6 + (longlong)pvVar13) = 0;
            memcpy(pvVar13,pcVar20,(ulonglong)uVar6);
          }
        }
        puVar16 = puVar16 + 5;
      } while (puVar16 < local_438 + (longlong)local_430 * 5);
    }
    if (bVar21) {
      *(undefined4 *)(param_1 + 0x160) = 0;
      **(undefined1 **)(param_1 + 0x158) = 0;
    }
    do {
      iVar10 = local_430 + -1;
      bVar21 = local_430 != 0;
      local_430 = iVar10;
    } while (bVar21);
    if ((local_438 != local_424) && (local_438 != (uint *)0x0)) {
      free(local_438);
    }
    return;
  }
  iVar9 = strncmp(pcVar20,"Set-Cookie:",0xb);
  if (iVar9 == 0) {
    pcVar11 = pcVar20 + 0xb;
    bVar4 = *(byte *)(&DAT_18006e420 + (byte)pcVar20[0xb]);
    while (pcVar17 = pcVar20 + uVar6, (bVar4 & 1) != 0) {
      pbVar1 = (byte *)(pcVar11 + 1);
      pcVar11 = pcVar11 + 1;
      bVar4 = *(byte *)(&DAT_18006e420 + *pbVar1);
    }
    do {
      pcVar19 = pcVar17;
      if (pcVar19 <= pcVar11) break;
      pcVar17 = pcVar19 + -1;
    } while ((*(byte *)(&DAT_18006e420 + (byte)pcVar19[-1]) & 1) != 0);
    pcVar17 = pcVar11;
    if (pcVar19 <= pcVar11) goto LAB_18004fb3d;
    do {
      if (*pcVar17 == ';') {
        if ((pcVar17 == (char *)0x0) || (pcVar19 = pcVar11, pcVar17 <= pcVar11)) goto LAB_18004fb3d;
        goto LAB_18004fa25;
      }
      pcVar17 = pcVar17 + 1;
    } while (pcVar17 < pcVar19);
    pcVar20 = pcVar20 + uVar6;
    local_470 = local_470 - uVar6;
    goto LAB_18004f8ec;
  }
LAB_18004fb3d:
  pcVar20 = pcVar20 + uVar6;
  local_470 = local_470 - uVar6;
  goto LAB_18004f8ec;
  while (pcVar19 = pcVar19 + 1, pcVar19 < pcVar17) {
LAB_18004fa25:
    if (*pcVar19 == '=') {
      iVar9 = strncmp(pcVar11,&DAT_18008ae58,7);
      if (((iVar9 == 0) || (iVar9 = strncmp(pcVar11,&DAT_18008ae60,0x11), iVar9 == 0)) ||
         (iVar9 = strncmp(pcVar11,&DAT_18008ae78,0x11), iVar9 == 0)) {
        bVar21 = true;
      }
      iVar9 = (int)pcVar11;
      uVar15 = FUN_180009300(pcVar11,(int)pcVar19 - iVar9);
      iVar18 = (int)pcVar17 - iVar9;
      if (pcVar19 + 1 == pcVar17) {
        iVar18 = 0;
      }
      local_478 = CONCAT44(iVar18,iVar9 - (int)local_450);
      puVar16 = local_438;
      goto joined_r0x00018004fad6;
    }
  }
  goto LAB_18004fb3d;
joined_r0x00018004fad6:
  if (local_438 + (longlong)local_430 * 5 <= puVar16) goto LAB_18004fb07;
  if (*puVar16 == uVar15) {
    iVar18 = iVar18 - puVar16[2];
    iVar7 = iVar7 + iVar18;
    *(undefined8 *)(puVar16 + 3) = local_478;
    local_478 = 0;
    if (iVar10 < iVar18) {
      iVar10 = iVar18;
    }
    iVar18 = 0;
    goto LAB_18004fb07;
  }
  puVar16 = puVar16 + 5;
  goto joined_r0x00018004fad6;
LAB_18004fb07:
  if (iVar18 != 0) {
    local_45c = local_478;
    local_464 = 0;
    local_468 = uVar15;
    FUN_18005a1e0((longlong *)&local_438,(undefined8 *)&local_468);
    iVar7 = iVar7 + iVar18 + 2;
  }
  goto LAB_18004fb3d;
}


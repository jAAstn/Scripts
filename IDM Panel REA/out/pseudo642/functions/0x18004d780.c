// rea decompile_all
// name: FUN_18004d780
// address: 0x18004d780
// body: available
// range: 0x18004d780-0x18004de50 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_18004d780(longlong param_1,undefined8 *param_2)

{
  byte *pbVar1;
  longlong *plVar2;
  char cVar3;
  byte bVar4;
  longlong lVar5;
  int iVar6;
  uint uVar7;
  int iVar8;
  uint uVar9;
  int iVar10;
  int iVar11;
  char *pcVar12;
  size_t sVar13;
  void *pvVar14;
  uint uVar15;
  uint uVar16;
  uint *puVar17;
  char *pcVar18;
  int iVar19;
  char *pcVar20;
  char *pcVar21;
  bool bVar22;
  uint local_res20;
  undefined8 local_478;
  uint local_46c;
  undefined8 local_468;
  undefined8 local_460;
  char *local_458;
  longlong *local_450;
  longlong local_448;
  uint *local_438;
  int local_430;
  undefined4 local_428;
  uint local_424 [251];
  
  if (*(char *)(param_1 + 0x24) < '\x01') {
    return;
  }
  uVar7 = 0;
  iVar11 = 0;
  pcVar21 = (char *)*param_2;
  local_res20 = *(uint *)(param_2 + 1);
  lVar5 = *(longlong *)(*(longlong *)(*(longlong *)(param_1 + 0x10) + 0x20) + 0x18);
  local_438 = local_424;
  local_430 = 0;
  plVar2 = (longlong *)(lVar5 + 0x2128);
  local_428 = 0x32;
  cVar3 = *(char *)(param_2 + 2);
  bVar22 = false;
  local_458 = pcVar21;
  local_450 = plVar2;
  local_448 = lVar5;
  do {
    iVar6 = FUN_180006aa0(plVar2,0x3d,uVar7,0xffffffff,'\0');
    if (iVar6 < 0) break;
    pcVar18 = (char *)((longlong)(int)uVar7 + *plVar2);
    for (pcVar12 = pcVar18;
        (pcVar12 < (char *)((ulonglong)*(uint *)(lVar5 + 0x2130) + *plVar2) && (*pcVar12 == ' '));
        pcVar12 = pcVar12 + 1) {
    }
    uVar7 = ((int)pcVar12 - (int)pcVar18) + uVar7;
    uVar16 = 0xffffffff;
    if (uVar7 < *(uint *)(lVar5 + 0x2130)) {
      uVar16 = uVar7;
    }
    iVar8 = FUN_180006aa0(plVar2,0x3b,iVar6 + 1,0xffffffff,'\0');
    uVar15 = *(uint *)(lVar5 + 0x2130);
    uVar7 = uVar15;
    if (-1 < iVar8) {
      pcVar18 = (char *)((longlong)(iVar8 + 1) + *plVar2);
      for (pcVar12 = pcVar18; (pcVar12 < (char *)((ulonglong)uVar15 + *plVar2) && (*pcVar12 == ' '))
          ; pcVar12 = pcVar12 + 1) {
      }
      uVar9 = ((int)pcVar12 - (int)pcVar18) + iVar8 + 1;
      uVar7 = 0xffffffff;
      if (uVar9 < uVar15) {
        uVar7 = uVar9;
      }
    }
    pcVar12 = (char *)0x0;
    if (uVar16 <= uVar15) {
      pcVar12 = (char *)((ulonglong)uVar16 + *plVar2);
    }
    iVar8 = uVar7 - uVar16;
    local_46c = FUN_1800090c0(pcVar12,iVar6 - uVar16);
    local_468 = CONCAT44(iVar8,uVar16);
    local_460 = 0;
    FUN_180056ca0((longlong *)&local_438,(undefined8 *)&local_46c);
  } while (-1 < (int)uVar7);
  iVar6 = local_430;
  iVar8 = 0;
LAB_18004d93c:
  plVar2 = local_450;
  pcVar12 = pcVar21;
  while( true ) {
    if (pcVar21 + local_res20 <= pcVar12) goto LAB_18004d95e;
    if (*pcVar12 == '\n') break;
    pcVar12 = pcVar12 + 1;
  }
  uVar7 = ((int)pcVar12 - (int)pcVar21) + 1;
  if (uVar7 == 0) {
LAB_18004d95e:
    if ((0 < iVar8) || (0 < iVar11)) {
      if (iVar11 < iVar8) {
        iVar11 = iVar8;
      }
      if (((int)(char)local_450[2] | (int)cVar3 << 8) == 0x102) {
        iVar11 = iVar11 * 3;
      }
      uVar7 = (int)local_450[1] + 1 + iVar11;
      if (*(uint *)((longlong)local_450 + 0xc) < uVar7) {
        FUN_180005e30(local_450,uVar7);
      }
    }
    pcVar21 = local_458;
    puVar17 = local_438 + ((longlong)iVar6 + -1) * 5;
    if (local_438 <= puVar17) {
      do {
        if ((puVar17[3] != 0) &&
           (FUN_180006ed0(plVar2,(uint)*(undefined8 *)(puVar17 + 1),
                          (uint)((ulonglong)*(undefined8 *)(puVar17 + 1) >> 0x20)), puVar17[4] != 0)
           ) {
          if ((int)plVar2[1] != 0) {
            sVar13 = strlen("; ");
            iVar11 = (int)sVar13;
            if ((0 < iVar11) &&
               ((uVar7 = (int)plVar2[1] + 1 + iVar11, uVar7 <= *(uint *)((longlong)plVar2 + 0xc) ||
                (uVar7 = FUN_180005e30(plVar2,uVar7), uVar7 != 0)))) {
              pvVar14 = (void *)(*plVar2 + (ulonglong)*(uint *)(plVar2 + 1));
              *(uint *)(plVar2 + 1) = iVar11 + *(uint *)(plVar2 + 1);
              *(undefined1 *)((sVar13 & 0xffffffff) + (longlong)pvVar14) = 0;
              memcpy(pvVar14,&DAT_1800767bc,sVar13 & 0xffffffff);
            }
          }
          uVar7 = puVar17[3];
          uVar16 = puVar17[4];
          if (0 < (int)uVar16) {
            uVar15 = uVar16 * 3;
            if (((int)(char)plVar2[2] | (int)cVar3 << 8) != 0x102) {
              uVar15 = uVar16;
            }
            uVar15 = (int)plVar2[1] + 1 + uVar15;
            if ((uVar15 <= *(uint *)((longlong)plVar2 + 0xc)) ||
               (uVar15 = FUN_180005e30(plVar2,uVar15), uVar15 != 0)) {
              pvVar14 = (void *)(*plVar2 + (ulonglong)*(uint *)(plVar2 + 1));
              *(uint *)(plVar2 + 1) = *(uint *)(plVar2 + 1) + uVar16;
              *(undefined1 *)((longlong)pvVar14 + (ulonglong)uVar16) = 0;
              memcpy(pvVar14,pcVar21 + uVar7,(ulonglong)uVar16);
            }
          }
        }
        puVar17 = puVar17 + -5;
      } while (local_438 <= puVar17);
    }
    puVar17 = local_438 + (longlong)iVar6 * 5;
    if (puVar17 < local_438 + (longlong)local_430 * 5) {
      do {
        if ((int)plVar2[1] != 0) {
          sVar13 = strlen("; ");
          iVar11 = (int)sVar13;
          if ((0 < iVar11) &&
             ((uVar7 = (int)plVar2[1] + 1 + iVar11, uVar7 <= *(uint *)((longlong)plVar2 + 0xc) ||
              (uVar7 = FUN_180005e30(plVar2,uVar7), uVar7 != 0)))) {
            pvVar14 = (void *)(*plVar2 + (ulonglong)*(uint *)(plVar2 + 1));
            *(uint *)(plVar2 + 1) = *(uint *)(plVar2 + 1) + iVar11;
            *(undefined1 *)((sVar13 & 0xffffffff) + (longlong)pvVar14) = 0;
            memcpy(pvVar14,&DAT_1800767bc,sVar13 & 0xffffffff);
          }
        }
        pcVar21 = local_458 + puVar17[3];
        uVar7 = puVar17[4];
        if (0 < (int)uVar7) {
          uVar16 = uVar7 * 3;
          if (((int)(char)plVar2[2] | (int)cVar3 << 8) != 0x102) {
            uVar16 = uVar7;
          }
          uVar16 = (int)plVar2[1] + 1 + uVar16;
          if ((uVar16 <= *(uint *)((longlong)plVar2 + 0xc)) ||
             (uVar16 = FUN_180005e30(plVar2,uVar16), uVar16 != 0)) {
            pvVar14 = (void *)(*plVar2 + (ulonglong)*(uint *)(plVar2 + 1));
            *(uint *)(plVar2 + 1) = *(uint *)(plVar2 + 1) + uVar7;
            *(undefined1 *)((longlong)pvVar14 + (ulonglong)uVar7) = 0;
            memcpy(pvVar14,pcVar21,(ulonglong)uVar7);
          }
        }
        puVar17 = puVar17 + 5;
      } while (puVar17 < local_438 + (longlong)local_430 * 5);
    }
    if (bVar22) {
      *(undefined4 *)(local_448 + 0x2148) = 0;
      **(undefined1 **)(local_448 + 0x2140) = 0;
    }
    do {
      iVar11 = local_430 + -1;
      bVar22 = local_430 != 0;
      local_430 = iVar11;
    } while (bVar22);
    if ((local_438 != local_424) && (local_438 != (uint *)0x0)) {
      free(local_438);
    }
    return;
  }
  iVar10 = strncmp(pcVar21,"Set-Cookie:",0xb);
  if (iVar10 == 0) {
    pcVar12 = pcVar21 + 0xb;
    bVar4 = (&DAT_18006a4d0)[(ulonglong)(byte)pcVar21[0xb] * 4];
    while (pcVar18 = pcVar21 + uVar7, (bVar4 & 1) != 0) {
      pbVar1 = (byte *)(pcVar12 + 1);
      pcVar12 = pcVar12 + 1;
      bVar4 = (&DAT_18006a4d0)[(ulonglong)*pbVar1 * 4];
    }
    do {
      pcVar20 = pcVar18;
      if (pcVar20 <= pcVar12) break;
      pcVar18 = pcVar20 + -1;
    } while (((&DAT_18006a4d0)[(ulonglong)(byte)pcVar20[-1] * 4] & 1) != 0);
    pcVar18 = pcVar12;
    if (pcVar20 <= pcVar12) goto LAB_18004db95;
    do {
      if (*pcVar18 == ';') {
        if ((pcVar18 == (char *)0x0) || (pcVar20 = pcVar12, pcVar18 <= pcVar12)) goto LAB_18004db95;
        goto LAB_18004da77;
      }
      pcVar18 = pcVar18 + 1;
    } while (pcVar18 < pcVar20);
    pcVar21 = pcVar21 + uVar7;
    local_res20 = local_res20 - uVar7;
    goto LAB_18004d93c;
  }
LAB_18004db95:
  pcVar21 = pcVar21 + uVar7;
  local_res20 = local_res20 - uVar7;
  goto LAB_18004d93c;
  while (pcVar20 = pcVar20 + 1, pcVar20 < pcVar18) {
LAB_18004da77:
    if (*pcVar20 == '=') {
      iVar10 = strncmp(pcVar12,&DAT_180086cf8,7);
      if (((iVar10 == 0) || (iVar10 = strncmp(pcVar12,&DAT_180086d00,0x11), iVar10 == 0)) ||
         (iVar10 = strncmp(pcVar12,&DAT_180086d18,0x11), iVar10 == 0)) {
        bVar22 = true;
      }
      iVar10 = (int)pcVar12;
      uVar16 = FUN_1800090c0(pcVar12,(int)pcVar20 - iVar10);
      iVar19 = (int)pcVar18 - iVar10;
      if (pcVar20 + 1 == pcVar18) {
        iVar19 = 0;
      }
      local_478 = CONCAT44(iVar19,iVar10 - (int)local_458);
      puVar17 = local_438;
      goto joined_r0x00018004db28;
    }
  }
  goto LAB_18004db95;
joined_r0x00018004db28:
  if (local_438 + (longlong)local_430 * 5 <= puVar17) goto LAB_18004db5f;
  if (*puVar17 == uVar16) {
    iVar19 = iVar19 - puVar17[2];
    iVar8 = iVar8 + iVar19;
    *(undefined8 *)(puVar17 + 3) = local_478;
    local_478 = 0;
    if (iVar11 < iVar19) {
      iVar11 = iVar19;
    }
    iVar19 = 0;
    goto LAB_18004db5f;
  }
  puVar17 = puVar17 + 5;
  goto joined_r0x00018004db28;
LAB_18004db5f:
  if (iVar19 != 0) {
    local_460 = local_478;
    local_468 = 0;
    local_46c = uVar16;
    FUN_180056ca0((longlong *)&local_438,(undefined8 *)&local_46c);
    iVar8 = iVar8 + iVar19 + 2;
  }
  goto LAB_18004db95;
}


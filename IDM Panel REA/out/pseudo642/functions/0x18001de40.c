// rea decompile_all
// name: FUN_18001de40
// address: 0x18001de40
// body: available
// range: 0x18001de40-0x18001e7a7 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


/* WARNING: Type propagation algorithm not settling */

int FUN_18001de40(ulonglong param_1,longlong param_2)

{
  char cVar1;
  void *pvVar2;
  longlong lVar3;
  bool bVar4;
  longlong lVar5;
  int iVar6;
  uint uVar7;
  int iVar8;
  size_t sVar9;
  char *pcVar10;
  char *pcVar11;
  undefined8 *puVar12;
  ulonglong uVar13;
  char *******pppppppcVar14;
  char *******_Str;
  char *******pppppppcVar15;
  char *pcVar16;
  char *_Dst;
  char *_Str_00;
  char *pcVar17;
  char *******local_e8;
  undefined8 local_e0;
  undefined2 local_d8;
  char *local_d0;
  undefined8 local_c8;
  ushort local_c0;
  char *******local_b8;
  undefined8 local_b0;
  ushort local_a8;
  char *local_a0;
  undefined8 local_98;
  ushort local_90;
  char *local_88;
  undefined8 local_80;
  ushort local_78;
  char *******local_70;
  undefined8 local_68;
  undefined2 local_60;
  char *local_58;
  undefined8 local_50;
  undefined2 local_48;
  
  pcVar16 = (char *)(param_2 + 5);
  uVar13 = param_1;
  if (pcVar16 != (char *)0x0) {
    while (cVar1 = *pcVar16, cVar1 != '\0') {
      uVar13 = (ulonglong)(uint)(int)cVar1;
      iVar6 = isspace((int)cVar1);
      if ((((iVar6 == 0) && (*pcVar16 != '\n')) && (*pcVar16 != '\r')) ||
         (pcVar16 = pcVar16 + 1, pcVar16 == (char *)0x0)) break;
    }
  }
  local_a0 = (char *)&DAT_1800847c4;
  local_98 = 0;
  local_90 = 0;
  pcVar17 = (char *)&DAT_1800847c4;
  local_d0 = (char *)&DAT_1800847c4;
  _Str_00 = (char *)&DAT_1800847c4;
  local_c8 = 0;
  local_c0 = 0;
  _Dst = (char *)&DAT_1800847c4;
  local_58 = (char *)&DAT_1800847c4;
  local_50 = 0;
  local_48 = 0;
  local_88 = (char *)&DAT_1800847c4;
  local_80 = 0;
  local_78 = 0;
  local_b8 = (char *******)&DAT_1800847c4;
  local_b0 = 0;
  local_a8 = 0;
  local_e8 = (char *******)&DAT_1800847c4;
  local_e0 = 0;
  local_d8 = 0;
  local_70 = (char *******)&DAT_1800847c4;
  local_68 = 0;
  local_60 = 0;
  pcVar16 = FUN_18001d570(uVar13,pcVar16,&local_e8,&local_70);
  pppppppcVar15 = local_e8;
  while (local_e8 = pppppppcVar15, pcVar16 != (char *)0x0) {
    iVar6 = _stricmp((char *)pppppppcVar15,"bootstrapInfoId");
    _Str = local_70;
    if (iVar6 == 0) {
      if (local_70 == (char *******)0x0) {
        local_90 = local_90 & 0xff00;
      }
      else {
        sVar9 = strlen((char *)local_70);
        local_90 = local_90 & 0xff00;
        iVar6 = (int)sVar9;
        if (0 < iVar6) {
          if ((iVar6 + 1U <= local_98._4_4_) ||
             (uVar7 = FUN_180005e30(&local_a0,iVar6 + 1U), pcVar17 = local_a0, uVar7 != 0)) {
            local_98 = CONCAT44(local_98._4_4_,iVar6);
            pcVar17[sVar9 & 0xffffffff] = '\0';
            memcpy(pcVar17,_Str,sVar9 & 0xffffffff);
            goto LAB_18001df96;
          }
        }
      }
      local_98 = local_98 & 0xffffffff00000000;
      *pcVar17 = '\0';
    }
LAB_18001df96:
    iVar6 = _stricmp((char *)pppppppcVar15,"url");
    if (iVar6 == 0) {
      if (_Str == (char *******)0x0) {
        local_c0 = local_c0 & 0xff00;
      }
      else {
        sVar9 = strlen((char *)_Str);
        local_c0 = local_c0 & 0xff00;
        iVar6 = (int)sVar9;
        if (0 < iVar6) {
          if ((iVar6 + 1U <= local_c8._4_4_) ||
             (uVar7 = FUN_180005e30(&local_d0,iVar6 + 1U), _Str_00 = local_d0, uVar7 != 0)) {
            local_c8 = CONCAT44(local_c8._4_4_,iVar6);
            _Str_00[sVar9 & 0xffffffff] = '\0';
            memcpy(_Str_00,_Str,sVar9 & 0xffffffff);
            goto LAB_18001e004;
          }
        }
      }
      local_c8 = local_c8 & 0xffffffff00000000;
      *_Str_00 = '\0';
    }
LAB_18001e004:
    iVar6 = _stricmp((char *)pppppppcVar15,"height");
    if (iVar6 == 0) {
      if (_Str == (char *******)0x0) {
        local_78 = local_78 & 0xff00;
      }
      else {
        sVar9 = strlen((char *)_Str);
        local_78 = local_78 & 0xff00;
        iVar6 = (int)sVar9;
        if (0 < iVar6) {
          if ((iVar6 + 1U <= local_80._4_4_) ||
             (uVar7 = FUN_180005e30(&local_88,iVar6 + 1U), _Dst = local_88, uVar7 != 0)) {
            local_80 = CONCAT44(local_80._4_4_,iVar6);
            _Dst[sVar9 & 0xffffffff] = '\0';
            memcpy(_Dst,_Str,sVar9 & 0xffffffff);
            goto LAB_18001e072;
          }
        }
      }
      local_80 = local_80 & 0xffffffff00000000;
      *_Dst = '\0';
    }
LAB_18001e072:
    pppppppcVar14 = pppppppcVar15;
    iVar6 = _stricmp((char *)pppppppcVar15,"bitrate");
    if (iVar6 == 0) {
      if (_Str == (char *******)0x0) {
        local_a8 = local_a8 & 0xff00;
      }
      else {
        pppppppcVar14 = _Str;
        sVar9 = strlen((char *)_Str);
        local_a8 = local_a8 & 0xff00;
        iVar6 = (int)sVar9;
        if (0 < iVar6) {
          if (local_b0._4_4_ < iVar6 + 1U) {
            pppppppcVar14 = (char *******)&local_b8;
            uVar7 = FUN_180005e30(pppppppcVar14,iVar6 + 1U);
            if (uVar7 == 0) goto LAB_18001e21f;
          }
          local_b0 = CONCAT44(local_b0._4_4_,iVar6);
          *(char *)((longlong)local_b8 + (sVar9 & 0xffffffff)) = '\0';
          pppppppcVar14 = local_b8;
          memcpy(local_b8,_Str,sVar9 & 0xffffffff);
          goto LAB_18001e0dc;
        }
      }
LAB_18001e21f:
      local_b0 = local_b0 & 0xffffffff00000000;
      *(char *)local_b8 = '\0';
    }
LAB_18001e0dc:
    if (pcVar16 != (char *)0x0) {
      while (cVar1 = *pcVar16, cVar1 != '\0') {
        pppppppcVar14 = (char *******)(ulonglong)(uint)(int)cVar1;
        iVar6 = isspace((int)cVar1);
        if ((((iVar6 == 0) && (*pcVar16 != '\n')) && (*pcVar16 != '\r')) ||
           (pcVar16 = pcVar16 + 1, pcVar16 == (char *)0x0)) break;
      }
    }
    if (*pcVar16 == '/') {
      bVar4 = true;
      if (_Str != (char *******)&DAT_1800847c4) {
        free(_Str);
      }
      if (pppppppcVar15 != (char *******)&DAT_1800847c4) {
        free(pppppppcVar15);
      }
      goto joined_r0x00018001e25a;
    }
    if (*pcVar16 == '>') {
      if (_Str != (char *******)&DAT_1800847c4) {
        free(_Str);
      }
      if (pppppppcVar15 != (char *******)&DAT_1800847c4) {
        free(pppppppcVar15);
      }
      bVar4 = false;
      goto joined_r0x00018001e25a;
    }
    if (_Str != (char *******)&DAT_1800847c4) {
      free(_Str);
      pppppppcVar14 = _Str;
    }
    if (pppppppcVar15 != (char *******)&DAT_1800847c4) {
      free(pppppppcVar15);
      pppppppcVar14 = pppppppcVar15;
    }
    local_e8 = (char *******)&DAT_1800847c4;
    local_e0 = 0;
    local_d8 = 0;
    local_70 = (char *******)&DAT_1800847c4;
    local_68 = 0;
    local_60 = 0;
    pcVar16 = FUN_18001d570(pppppppcVar14,pcVar16,&local_e8,&local_70);
    pppppppcVar15 = local_e8;
  }
  if (local_70 != (char *******)&DAT_1800847c4) {
    free(local_70);
  }
  if (local_e8 != (char *******)&DAT_1800847c4) {
    free(local_e8);
  }
  iVar6 = 5;
  pcVar11 = local_58;
  goto LAB_18001e1ad;
  while ((iVar6 = isspace((int)*pcVar16), iVar6 != 0 || ((*pcVar16 == '\n' || (*pcVar16 == '\r')))))
  {
joined_r0x00018001e25a:
    pcVar16 = pcVar16 + 1;
    if ((pcVar16 == (char *)0x0) || (*pcVar16 == '\0')) break;
  }
  iVar8 = (int)param_2;
  iVar6 = (int)pcVar16 - iVar8;
  if (!bVar4) {
    pcVar10 = strstr(pcVar16,"</");
    pcVar11 = local_58;
    if (pcVar10 == (char *)0x0) goto LAB_18001e1ad;
    pcVar16 = strchr(pcVar16,0x3c);
    if ((pcVar16 != (char *)0x0) && (pcVar16 < pcVar10)) {
      do {
        pcVar16 = pcVar16 + 1;
        if ((pcVar16 == (char *)0x0) || (*pcVar16 == '\0')) break;
        iVar6 = isspace((int)*pcVar16);
      } while (((iVar6 != 0) || (*pcVar16 == '\n')) || (*pcVar16 == '\r'));
      local_d0 = (char *)&DAT_1800847c4;
      local_c8 = 0;
      local_c0 = 0;
      local_e8 = (char *******)&DAT_1800847c4;
      local_e0 = 0;
      local_d8 = 0;
      pcVar11 = FUN_18001d6e0(&DAT_1800847c4,pcVar16,&local_d0,&local_e8);
      pcVar16 = local_d0;
      pppppppcVar15 = local_e8;
      if (pcVar11 != (char *)0x0) {
        iVar6 = _stricmp(local_d0,"metadata");
        if (iVar6 == 0) {
          if (pppppppcVar15 != (char *******)0x0) {
            sVar9 = strlen((char *)pppppppcVar15);
            if ((0 < (int)sVar9) &&
               ((uVar7 = (int)sVar9 + 1, uVar7 == 0 ||
                (uVar7 = FUN_180005e30(&local_58,uVar7), uVar7 != 0)))) {
              local_58[sVar9 & 0xffffffff] = '\0';
              memcpy(local_58,pppppppcVar15,sVar9 & 0xffffffff);
              goto LAB_18001e3e0;
            }
          }
          *local_58 = '\0';
        }
LAB_18001e3e0:
        pcVar10 = strstr(pcVar11,"</");
        if (pcVar10 == (char *)0x0) {
          iVar6 = (int)pcVar11 - iVar8;
          if (pppppppcVar15 != (char *******)&DAT_1800847c4) {
            free(pppppppcVar15);
          }
          pcVar11 = local_58;
          if (pcVar16 != (char *)&DAT_1800847c4) {
            free(pcVar16);
            pcVar11 = local_58;
          }
          goto LAB_18001e1ad;
        }
      }
      if (pppppppcVar15 != (char *******)&DAT_1800847c4) {
        free(pppppppcVar15);
      }
      if (pcVar16 != (char *)&DAT_1800847c4) {
        free(pcVar16);
      }
    }
    for (pcVar16 = pcVar10 + 2;
        ((pcVar16 != (char *)0x0 && (*pcVar16 != '\0')) &&
        ((iVar6 = isspace((int)*pcVar16), iVar6 != 0 || ((*pcVar16 == '\n' || (*pcVar16 == '\r')))))
        ); pcVar16 = pcVar16 + 1) {
    }
    iVar6 = _strnicmp(pcVar16,"media",5);
    if (iVar6 != 0) {
      iVar6 = (int)pcVar10 - iVar8;
      pcVar11 = local_58;
      goto LAB_18001e1ad;
    }
    for (pcVar16 = pcVar16 + 5;
        ((pcVar16 != (char *)0x0 && (*pcVar16 != '\0')) &&
        ((iVar6 = isspace((int)*pcVar16), iVar6 != 0 || ((*pcVar16 == '\n' || (*pcVar16 == '\r')))))
        ); pcVar16 = pcVar16 + 1) {
    }
    if (*pcVar16 != '>') {
      iVar6 = (int)pcVar16 - iVar8;
      pcVar11 = local_58;
      goto LAB_18001e1ad;
    }
    iVar6 = ((int)pcVar16 - iVar8) + 1;
  }
  puVar12 = malloc(0xa0);
  pcVar11 = local_58;
  if (puVar12 == (undefined8 *)0x0) goto LAB_18001e1ad;
  *puVar12 = &DAT_1800847c4;
  puVar12[1] = 0;
  *(undefined2 *)(puVar12 + 2) = 0;
  puVar12[4] = 0;
  *(undefined2 *)(puVar12 + 5) = 0;
  puVar12[3] = &DAT_1800847c4;
  puVar12[7] = 0;
  *(undefined2 *)(puVar12 + 8) = 0;
  puVar12[6] = &DAT_1800847c4;
  puVar12[10] = 0;
  *(undefined2 *)(puVar12 + 0xb) = 0;
  puVar12[9] = &DAT_1800847c4;
  puVar12[0xd] = 0;
  *(undefined2 *)(puVar12 + 0xe) = 0;
  puVar12[0xc] = &DAT_1800847c4;
  puVar12[0x10] = 0;
  *(undefined2 *)(puVar12 + 0x11) = 0;
  puVar12[0xf] = &DAT_1800847c4;
  puVar12[0x13] = 0;
  *(undefined4 *)(puVar12 + 0x12) = 0;
  if (local_b8 == (char *******)0x0) {
    *(undefined1 *)(puVar12 + 0x11) = 0;
LAB_18001e5c4:
    *(undefined4 *)(puVar12 + 0x10) = 0;
    *(undefined1 *)puVar12[0xf] = 0;
  }
  else {
    sVar9 = strlen((char *)local_b8);
    *(undefined1 *)(puVar12 + 0x11) = 0;
    iVar8 = (int)sVar9;
    if ((iVar8 < 1) ||
       ((*(uint *)((longlong)puVar12 + 0x84) < iVar8 + 1U &&
        (uVar7 = FUN_180005e30(puVar12 + 0xf,iVar8 + 1U), uVar7 == 0)))) goto LAB_18001e5c4;
    pvVar2 = (void *)puVar12[0xf];
    *(int *)(puVar12 + 0x10) = iVar8;
    *(undefined1 *)((sVar9 & 0xffffffff) + (longlong)pvVar2) = 0;
    memcpy(pvVar2,local_b8,sVar9 & 0xffffffff);
  }
  pcVar16 = local_a0;
  if (local_a0 == (char *)0x0) {
    *(undefined1 *)(puVar12 + 0xb) = 0;
LAB_18001e629:
    *(undefined4 *)(puVar12 + 10) = 0;
    *(undefined1 *)puVar12[9] = 0;
  }
  else {
    sVar9 = strlen(local_a0);
    *(undefined1 *)(puVar12 + 0xb) = 0;
    iVar8 = (int)sVar9;
    if ((iVar8 < 1) ||
       ((*(uint *)((longlong)puVar12 + 0x54) < iVar8 + 1U &&
        (uVar7 = FUN_180005e30(puVar12 + 9,iVar8 + 1U), uVar7 == 0)))) goto LAB_18001e629;
    pvVar2 = (void *)puVar12[9];
    *(int *)(puVar12 + 10) = iVar8;
    *(undefined1 *)((sVar9 & 0xffffffff) + (longlong)pvVar2) = 0;
    memcpy(pvVar2,pcVar16,sVar9 & 0xffffffff);
  }
  _Dst = local_88;
  if (local_88 == (char *)0x0) {
    *(undefined1 *)(puVar12 + 0xe) = 0;
LAB_18001e68a:
    *(undefined4 *)(puVar12 + 0xd) = 0;
    *(undefined1 *)puVar12[0xc] = 0;
  }
  else {
    sVar9 = strlen(local_88);
    *(undefined1 *)(puVar12 + 0xe) = 0;
    iVar8 = (int)sVar9;
    if ((iVar8 < 1) ||
       ((*(uint *)((longlong)puVar12 + 0x6c) < iVar8 + 1U &&
        (uVar7 = FUN_180005e30(puVar12 + 0xc,iVar8 + 1U), uVar7 == 0)))) goto LAB_18001e68a;
    pvVar2 = (void *)puVar12[0xc];
    *(int *)(puVar12 + 0xd) = iVar8;
    *(undefined1 *)((sVar9 & 0xffffffff) + (longlong)pvVar2) = 0;
    memcpy(pvVar2,_Dst,sVar9 & 0xffffffff);
  }
  if (local_58 == (char *)0x0) {
    *(undefined1 *)(puVar12 + 5) = 0;
LAB_18001e6f2:
    *(undefined4 *)(puVar12 + 4) = 0;
    *(undefined1 *)puVar12[3] = 0;
    pcVar11 = local_58;
  }
  else {
    sVar9 = strlen(local_58);
    *(undefined1 *)(puVar12 + 5) = 0;
    iVar8 = (int)sVar9;
    if ((iVar8 < 1) ||
       ((*(uint *)((longlong)puVar12 + 0x24) < iVar8 + 1U &&
        (uVar7 = FUN_180005e30(puVar12 + 3,iVar8 + 1U), uVar7 == 0)))) goto LAB_18001e6f2;
    pcVar11 = local_58;
    pvVar2 = (void *)puVar12[3];
    *(int *)(puVar12 + 4) = iVar8;
    *(undefined1 *)((sVar9 & 0xffffffff) + (longlong)pvVar2) = 0;
    memcpy(pvVar2,local_58,sVar9 & 0xffffffff);
  }
  if (_Str_00 == (char *)0x0) {
    *(undefined1 *)(puVar12 + 2) = 0;
LAB_18001e746:
    *(undefined4 *)(puVar12 + 1) = 0;
    *(undefined1 *)*puVar12 = 0;
  }
  else {
    sVar9 = strlen(_Str_00);
    *(undefined1 *)(puVar12 + 2) = 0;
    iVar8 = (int)sVar9;
    if ((iVar8 < 1) ||
       ((*(uint *)((longlong)puVar12 + 0xc) < iVar8 + 1U &&
        (uVar7 = FUN_180005e30(puVar12,iVar8 + 1U), uVar7 == 0)))) goto LAB_18001e746;
    pvVar2 = (void *)*puVar12;
    *(int *)(puVar12 + 1) = iVar8;
    *(undefined1 *)((sVar9 & 0xffffffff) + (longlong)pvVar2) = 0;
    memcpy(pvVar2,_Str_00,sVar9 & 0xffffffff);
  }
  lVar3 = *(longlong *)(param_1 + 0x50);
  pcVar17 = local_a0;
  if (lVar3 == 0) {
    *(undefined8 **)(param_1 + 0x50) = puVar12;
  }
  else {
    for (lVar5 = *(longlong *)(lVar3 + 0x98); lVar5 != 0; lVar5 = *(longlong *)(lVar5 + 0x98)) {
      lVar3 = lVar5;
    }
    *(undefined8 **)(lVar3 + 0x98) = puVar12;
  }
LAB_18001e1ad:
  if (local_b8 != (char *******)&DAT_1800847c4) {
    free(local_b8);
  }
  if (_Dst != (char *)&DAT_1800847c4) {
    free(_Dst);
  }
  if (pcVar11 != (char *)&DAT_1800847c4) {
    free(pcVar11);
  }
  if (_Str_00 != (char *)&DAT_1800847c4) {
    free(_Str_00);
  }
  if (pcVar17 != (char *)&DAT_1800847c4) {
    free(pcVar17);
  }
  return iVar6;
}


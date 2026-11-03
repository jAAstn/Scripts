// rea decompile_all
// name: FUN_18001d9c0
// address: 0x18001d9c0
// body: available
// range: 0x18001d9c0-0x18001de3e inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


int FUN_18001d9c0(ulonglong param_1,longlong param_2)

{
  char cVar1;
  void *pvVar2;
  longlong lVar3;
  longlong lVar4;
  int iVar5;
  uint uVar6;
  int iVar7;
  uint uVar8;
  int iVar9;
  size_t sVar10;
  char *pcVar11;
  undefined8 *puVar12;
  ulonglong uVar13;
  char ****ppppcVar14;
  char ****_Src;
  char ****_Str1;
  char *pcVar15;
  char *pcVar16;
  char ****_Str;
  char ***local_88;
  undefined8 local_80;
  undefined2 local_78;
  char ***local_70;
  undefined8 local_68;
  undefined2 local_60;
  char ***local_58;
  undefined8 local_50;
  ushort local_48;
  
  pcVar15 = (char *)(param_2 + 0xd);
  uVar13 = param_1;
  if (pcVar15 != (char *)0x0) {
    while (cVar1 = *pcVar15, cVar1 != '\0') {
      uVar13 = (ulonglong)(uint)(int)cVar1;
      iVar5 = isspace((int)cVar1);
      if ((((iVar5 == 0) && (*pcVar15 != '\n')) && (*pcVar15 != '\r')) ||
         (pcVar15 = pcVar15 + 1, pcVar15 == (char *)0x0)) break;
    }
  }
  local_50 = 0;
  local_58 = (char ***)&DAT_1800847c4;
  local_48 = 0;
  local_88 = (char ***)&DAT_1800847c4;
  _Str = (char ****)&DAT_1800847c4;
  local_80 = 0;
  local_78 = 0;
  local_70 = (char ***)&DAT_1800847c4;
  local_68 = 0;
  local_60 = 0;
  pcVar15 = FUN_18001d570(uVar13,pcVar15,&local_88,&local_70);
  _Str1 = (char ****)local_88;
  _Src = (char ****)local_70;
  while (local_88 = (char ***)_Str1, local_70 = (char ***)_Src, pcVar15 != (char *)0x0) {
    ppppcVar14 = _Str1;
    iVar5 = _stricmp((char *)_Str1,"id");
    _Src = (char ****)local_70;
    if (iVar5 == 0) {
      if ((char ****)local_70 == (char ****)0x0) {
        local_48 = local_48 & 0xff00;
      }
      else {
        ppppcVar14 = (char ****)local_70;
        sVar10 = strlen((char *)local_70);
        local_48 = local_48 & 0xff00;
        iVar5 = (int)sVar10;
        if (0 < iVar5) {
          if (local_50._4_4_ < iVar5 + 1U) {
            ppppcVar14 = &local_58;
            uVar6 = FUN_180005e30(ppppcVar14,iVar5 + 1U);
            _Str = (char ****)local_58;
            if (uVar6 == 0) goto LAB_18001dadb;
          }
          local_50 = CONCAT44(local_50._4_4_,iVar5);
          *(char *)((longlong)_Str + (sVar10 & 0xffffffff)) = '\0';
          ppppcVar14 = _Str;
          memcpy(_Str,_Src,sVar10 & 0xffffffff);
          goto LAB_18001dae3;
        }
      }
LAB_18001dadb:
      local_50 = local_50 & 0xffffffff00000000;
      *(char *)_Str = '\0';
    }
LAB_18001dae3:
    if (pcVar15 != (char *)0x0) {
      while (cVar1 = *pcVar15, cVar1 != '\0') {
        ppppcVar14 = (char ****)(ulonglong)(uint)(int)cVar1;
        iVar5 = isspace((int)cVar1);
        if ((((iVar5 == 0) && (*pcVar15 != '\n')) && (*pcVar15 != '\r')) ||
           (pcVar15 = pcVar15 + 1, pcVar15 == (char *)0x0)) break;
      }
    }
    iVar5 = (int)param_2;
    if (*pcVar15 == '/') {
      iVar5 = (int)pcVar15 - iVar5;
      goto LAB_18001db85;
    }
    if (*pcVar15 == '>') {
      if (_Src != (char ****)&DAT_1800847c4) {
        free(_Src);
      }
      if (_Str1 != (char ****)&DAT_1800847c4) {
        free(_Str1);
      }
      goto joined_r0x00018001dc1d;
    }
    if (_Src != (char ****)&DAT_1800847c4) {
      free(_Src);
      ppppcVar14 = _Src;
    }
    if (_Str1 != (char ****)&DAT_1800847c4) {
      free(_Str1);
      ppppcVar14 = _Str1;
    }
    local_88 = (char ***)&DAT_1800847c4;
    local_80 = 0;
    local_78 = 0;
    local_70 = (char ***)&DAT_1800847c4;
    local_68 = 0;
    local_60 = 0;
    pcVar15 = FUN_18001d570(ppppcVar14,pcVar15,&local_88,&local_70);
    _Str1 = (char ****)local_88;
    _Src = (char ****)local_70;
  }
  iVar5 = 0xd;
LAB_18001db85:
  if (_Src != (char ****)&DAT_1800847c4) {
    free(_Src);
  }
  if (_Str1 != (char ****)&DAT_1800847c4) {
    free(_Str1);
  }
  goto LAB_18001dbae;
  while ((iVar7 = isspace((int)*pcVar15), iVar7 != 0 || ((*pcVar15 == '\n' || (*pcVar15 == '\r')))))
  {
joined_r0x00018001dc1d:
    pcVar15 = pcVar15 + 1;
    if ((pcVar15 == (char *)0x0) || (*pcVar15 == '\0')) break;
  }
  pcVar11 = strstr(pcVar15,"</");
  if (pcVar11 == (char *)0x0) {
    iVar5 = (int)pcVar15 - iVar5;
    goto LAB_18001dbae;
  }
  for (pcVar16 = pcVar11 + 2;
      ((pcVar16 != (char *)0x0 && (*pcVar16 != '\0')) &&
      ((iVar7 = isspace((int)*pcVar16), iVar7 != 0 || ((*pcVar16 == '\n' || (*pcVar16 == '\r'))))));
      pcVar16 = pcVar16 + 1) {
  }
  iVar7 = _strnicmp(pcVar16,"bootstrapInfo",0xd);
  if (iVar7 != 0) {
    iVar5 = (int)pcVar11 - iVar5;
    goto LAB_18001dbae;
  }
  for (pcVar16 = pcVar16 + 0xd;
      ((pcVar16 != (char *)0x0 && (*pcVar16 != '\0')) &&
      ((iVar7 = isspace((int)*pcVar16), iVar7 != 0 || ((*pcVar16 == '\n' || (*pcVar16 == '\r'))))));
      pcVar16 = pcVar16 + 1) {
  }
  if (*pcVar16 != '>') {
LAB_18001dce9:
    iVar5 = (int)pcVar16 - iVar5;
    goto LAB_18001dbae;
  }
  pcVar16 = pcVar16 + 1;
  do {
    if ((*pcVar11 == '\0') ||
       (((iVar7 = isspace((int)*pcVar11), iVar7 == 0 && (*pcVar11 != '\n')) && (*pcVar11 != '\r'))))
    break;
    pcVar11 = pcVar11 + -1;
  } while (pcVar11 != (char *)0x0);
  iVar7 = (int)pcVar16;
  if (pcVar11 <= pcVar15) {
    iVar5 = iVar7 - iVar5;
    goto LAB_18001dbae;
  }
  puVar12 = malloc(0x38);
  if (puVar12 == (undefined8 *)0x0) goto LAB_18001dce9;
  puVar12[1] = 0;
  *puVar12 = &DAT_1800847c4;
  uVar6 = (int)pcVar11 - (int)pcVar15;
  *(undefined2 *)(puVar12 + 2) = 0;
  puVar12[3] = &DAT_1800847c4;
  puVar12[4] = 0;
  *(undefined2 *)(puVar12 + 5) = 0;
  puVar12[6] = 0;
  if (((int)uVar6 < 1) ||
     ((*(uint *)((longlong)puVar12 + 0x24) < uVar6 + 1 &&
      (uVar8 = FUN_180005e30(puVar12 + 3,uVar6 + 1), uVar8 == 0)))) {
    *(undefined4 *)(puVar12 + 4) = 0;
    *(undefined1 *)puVar12[3] = 0;
  }
  else {
    pvVar2 = (void *)puVar12[3];
    *(uint *)(puVar12 + 4) = uVar6;
    *(undefined1 *)((ulonglong)uVar6 + (longlong)pvVar2) = 0;
    memcpy(pvVar2,pcVar15,(ulonglong)uVar6);
  }
  if (_Str == (char ****)0x0) {
    *(undefined1 *)(puVar12 + 2) = 0;
LAB_18001ddea:
    *(undefined4 *)(puVar12 + 1) = 0;
    *(undefined1 *)*puVar12 = 0;
  }
  else {
    sVar10 = strlen((char *)_Str);
    *(undefined1 *)(puVar12 + 2) = 0;
    iVar9 = (int)sVar10;
    if ((iVar9 < 1) ||
       ((*(uint *)((longlong)puVar12 + 0xc) < iVar9 + 1U &&
        (uVar6 = FUN_180005e30(puVar12,iVar9 + 1U), uVar6 == 0)))) goto LAB_18001ddea;
    pvVar2 = (void *)*puVar12;
    *(int *)(puVar12 + 1) = iVar9;
    *(undefined1 *)((sVar10 & 0xffffffff) + (longlong)pvVar2) = 0;
    memcpy(pvVar2,_Str,sVar10 & 0xffffffff);
  }
  lVar3 = *(longlong *)(param_1 + 0x48);
  if (lVar3 == 0) {
    *(undefined8 **)(param_1 + 0x48) = puVar12;
    iVar5 = iVar7 - iVar5;
  }
  else {
    for (lVar4 = *(longlong *)(lVar3 + 0x30); lVar4 != 0; lVar4 = *(longlong *)(lVar4 + 0x30)) {
      lVar3 = lVar4;
    }
    *(undefined8 **)(lVar3 + 0x30) = puVar12;
    iVar5 = iVar7 - iVar5;
  }
LAB_18001dbae:
  if (_Str != (char ****)&DAT_1800847c4) {
    free(_Str);
  }
  return iVar5;
}


// rea decompile_all
// name: FUN_180064b00
// address: 0x180064b00
// body: available
// range: 0x180064b00-0x180064ee8 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_180064b00(longlong param_1,char *param_2,ulonglong param_3,int *param_4,uint param_5)

{
  char *pcVar1;
  undefined8 *puVar2;
  char cVar3;
  uint uVar4;
  int iVar5;
  ulonglong uVar6;
  size_t sVar7;
  char *pcVar8;
  byte *pbVar9;
  byte *pbVar10;
  ulonglong uVar11;
  int *piVar12;
  longlong lVar13;
  char *_Buf1;
  uint uVar14;
  longlong local_98;
  uint local_90;
  void *local_88;
  char *local_80;
  char *local_78;
  char *local_70;
  byte *local_68;
  void *local_60;
  undefined8 local_54;
  undefined8 local_4c;
  
  uVar14 = *(int *)(param_1 + 0x30) + 1;
  uVar4 = *(uint *)(param_1 + 0x34);
  uVar6 = 0;
  if ((*(byte *)(param_1 + 0x28) & 4) == 0) {
    uVar6 = param_3;
  }
  if ((param_5 & 4) == 0) {
    sVar7 = strlen(param_2);
    local_78 = param_2;
  }
  else {
    sVar7 = (size_t)param_4[1];
    local_78 = param_2 + *param_4;
  }
  pcVar1 = param_2 + sVar7;
  if (pcVar1 < local_78) {
    return 0x10;
  }
  pcVar8 = *(char **)(param_1 + 0x50);
  if (pcVar8 != (char *)0x0) {
    _Buf1 = local_78;
    if (local_78 < pcVar1) {
      cVar3 = *pcVar8;
      do {
        if (((*_Buf1 == cVar3) &&
            ((longlong)*(int *)(param_1 + 0x58) <= (longlong)pcVar1 - (longlong)_Buf1)) &&
           (iVar5 = memcmp(_Buf1,pcVar8,(longlong)*(int *)(param_1 + 0x58)), iVar5 == 0)) break;
        _Buf1 = _Buf1 + 1;
      } while (_Buf1 < pcVar1);
    }
    if (_Buf1 == pcVar1) {
      return 1;
    }
  }
  local_88 = (void *)0x0;
  local_60 = (void *)0x0;
  local_54 = 0;
  local_4c = 0;
  local_98 = param_1;
  local_90 = param_5;
  local_80 = param_2;
  local_70 = pcVar1;
  pcVar8 = FUN_180064650(&local_98,local_78,pcVar1,uVar14,uVar4);
  while( true ) {
    if (pcVar8 == (char *)0x0) {
      return 1;
    }
    if ((uVar6 == 0) && (*(int *)(param_1 + 0x68) == 0)) goto LAB_180064ec5;
    pbVar9 = (byte *)FUN_180064ef0(&local_98,(char *)local_68,pcVar1,uVar14,uVar4);
    while (pbVar9 == (byte *)0x0) {
      local_68 = local_68 + 1;
      pbVar9 = (byte *)FUN_180064ef0(&local_98,(char *)local_68,pcVar1,uVar14,uVar4);
    }
    if ((uVar6 == 1) && (*(int *)(param_1 + 0x68) == 0)) break;
    if ((local_88 == (void *)0x0) &&
       (local_88 = malloc(*(longlong *)(local_98 + 0x60) * 8 + 8), local_88 == (void *)0x0)) {
      return 0xc;
    }
    iVar5 = 1;
    if (*(longlong *)(local_98 + 0x60) != 0) {
      lVar13 = 8;
      do {
        iVar5 = iVar5 + 1;
        *(undefined4 *)(lVar13 + 4 + (longlong)local_88) = 0xffffffff;
        *(undefined4 *)(lVar13 + (longlong)local_88) = 0xffffffff;
        lVar13 = lVar13 + 8;
      } while ((ulonglong)(longlong)iVar5 <= *(ulonglong *)(local_98 + 0x60));
    }
    if ((*(int *)(param_1 + 0x68) != 0) || ((local_90 & 0x400) != 0)) {
      if ((0 < *(int *)(param_1 + 0x6c)) && (local_60 == (void *)0x0)) {
        local_60 = malloc((longlong)(*(int *)(param_1 + 0x6c) + 1) << 3);
      }
      if (*(int *)(param_1 + 0x6c) < 1) goto LAB_180064dac;
      if (local_60 != (void *)0x0) goto LAB_180064dac;
      free(local_88);
      return 0xc;
    }
    pcVar8 = FUN_180064230(&local_98,(char *)local_68,(char *)pbVar9,uVar14,uVar4);
    if (pcVar8 != (char *)0x0) {
LAB_180064d51:
      if (uVar6 != 0) break;
      goto LAB_180064e67;
    }
    while ((local_68 < pbVar9 &&
           (pbVar9 = (byte *)FUN_180064ef0(&local_98,(char *)local_68,(char *)(pbVar9 + -1),uVar14,
                                           uVar4), pbVar9 != (byte *)0x0))) {
LAB_180064dac:
      pbVar10 = FUN_180062410(&local_98,local_68,pbVar9,uVar14,uVar4,0);
      if ((pbVar10 != (byte *)0x0) && (pbVar10 == pbVar9)) goto LAB_180064d51;
    }
    pcVar8 = FUN_180064650(&local_98,(char *)(local_68 + 1),pcVar1,uVar14,uVar4);
  }
  param_4[1] = (int)pbVar9 - (int)local_80;
  *param_4 = (int)local_68 - (int)local_80;
LAB_180064e67:
  if (1 < uVar6) {
    iVar5 = 1;
    uVar11 = 1;
    piVar12 = param_4;
    do {
      piVar12 = piVar12 + 2;
      puVar2 = (undefined8 *)((longlong)piVar12 + ((longlong)local_88 - (longlong)param_4));
      if (*(ulonglong *)(local_98 + 0x60) < uVar11) {
        *piVar12 = -1;
        *(undefined4 *)((longlong)param_4 + (4 - (longlong)local_88) + (longlong)puVar2) =
             0xffffffff;
      }
      else {
        *(undefined8 *)piVar12 = *puVar2;
      }
      iVar5 = iVar5 + 1;
      uVar11 = (ulonglong)iVar5;
    } while (uVar11 < uVar6);
  }
LAB_180064ec5:
  if (local_88 != (void *)0x0) {
    free(local_88);
  }
  if (local_60 != (void *)0x0) {
    free(local_60);
  }
  return 0;
}


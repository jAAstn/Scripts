// rea decompile_all
// name: FUN_1800634a0
// address: 0x1800634a0
// body: available
// range: 0x1800634a0-0x180063913 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_1800634a0(longlong param_1,char *param_2,ulonglong param_3,int *param_4,uint param_5)

{
  char *pcVar1;
  undefined8 *puVar2;
  int iVar3;
  char *_Buf2;
  char cVar4;
  int iVar5;
  ulonglong uVar6;
  size_t sVar7;
  char *pcVar8;
  byte *pbVar9;
  byte *pbVar10;
  undefined8 uVar11;
  ulonglong uVar12;
  int *piVar13;
  longlong lVar14;
  char *_Buf1;
  uint uVar15;
  int iVar16;
  longlong local_a8;
  uint local_a0;
  void *local_98;
  char *local_90;
  char *local_88;
  char *local_80;
  byte *local_78;
  void *local_70;
  undefined4 local_68;
  void *local_60;
  void *local_58;
  longlong local_50;
  longlong local_48;
  void *local_40;
  
  iVar3 = *(int *)(param_1 + 0x34);
  uVar15 = *(int *)(param_1 + 0x30) + 1;
  uVar6 = 0;
  if ((*(byte *)(param_1 + 0x28) & 4) == 0) {
    uVar6 = param_3;
  }
  if ((param_5 & 4) == 0) {
    sVar7 = strlen(param_2);
    pcVar8 = param_2;
  }
  else {
    sVar7 = (size_t)param_4[1];
    pcVar8 = param_2 + *param_4;
  }
  pcVar1 = param_2 + sVar7;
  if (pcVar1 < pcVar8) {
    return 0x10;
  }
  _Buf2 = *(char **)(param_1 + 0x50);
  if (_Buf2 != (char *)0x0) {
    _Buf1 = pcVar8;
    if (pcVar8 < pcVar1) {
      cVar4 = *_Buf2;
      do {
        if (*_Buf1 == cVar4) {
          if (((longlong)*(int *)(param_1 + 0x58) <= (longlong)pcVar1 - (longlong)_Buf1) &&
             (iVar5 = memcmp(_Buf1,_Buf2,(longlong)*(int *)(param_1 + 0x58)), iVar5 == 0)) break;
          cVar4 = *_Buf2;
        }
        _Buf1 = _Buf1 + 1;
      } while (_Buf1 < pcVar1);
    }
    if (_Buf1 == pcVar1) {
      return 1;
    }
  }
  local_a0 = param_5;
  local_98 = (void *)0x0;
  local_70 = (void *)0x0;
  local_a8 = param_1;
  local_90 = param_2;
  local_88 = pcVar8;
  local_80 = pcVar1;
  local_60 = malloc((longlong)(*(int *)(param_1 + 0x2c) << 2));
  if (local_60 == (void *)0x0) {
LAB_180063885:
    uVar11 = 0xc;
  }
  else {
    local_50 = (longlong)*(int *)(local_a8 + 0x2c) + (longlong)local_60;
    local_48 = (longlong)(*(int *)(local_a8 + 0x2c) * 2) + (longlong)local_60;
    local_68 = 4;
    local_40 = (void *)((longlong)(*(int *)(local_a8 + 0x2c) * 3) + (longlong)local_60);
    local_58 = local_60;
    memset(local_40,0,(longlong)*(int *)(local_a8 + 0x2c));
    pcVar8 = FUN_180062fa0(&local_a8,pcVar8,pcVar1,uVar15,iVar3);
    iVar5 = 1;
    if (pcVar8 == (char *)0x0) {
LAB_180063843:
      free(local_60);
      uVar11 = 1;
    }
    else {
      while( true ) {
        if ((uVar6 == 0) && (*(int *)(param_1 + 0x68) == 0)) goto LAB_1800638e6;
        pbVar9 = (byte *)FUN_180063920(&local_a8,(char *)local_78,pcVar1,uVar15,iVar3);
        while (pbVar9 == (byte *)0x0) {
          local_78 = local_78 + 1;
          pbVar9 = (byte *)FUN_180063920(&local_a8,(char *)local_78,pcVar1,uVar15,iVar3);
        }
        if ((uVar6 == 1) && (*(int *)(param_1 + 0x68) == 0)) break;
        if ((local_98 == (void *)0x0) &&
           (local_98 = malloc(*(longlong *)(local_a8 + 0x60) * 8 + 8), local_98 == (void *)0x0)) {
LAB_18006387b:
          free(local_60);
          goto LAB_180063885;
        }
        iVar16 = 1;
        if (*(longlong *)(local_a8 + 0x60) != 0) {
          lVar14 = 8;
          do {
            iVar16 = iVar16 + 1;
            *(undefined4 *)(lVar14 + 4 + (longlong)local_98) = 0xffffffff;
            *(undefined4 *)(lVar14 + (longlong)local_98) = 0xffffffff;
            lVar14 = lVar14 + 8;
          } while ((ulonglong)(longlong)iVar16 <= *(ulonglong *)(local_a8 + 0x60));
        }
        if ((*(int *)(param_1 + 0x68) != 0) || ((local_a0 & 0x400) != 0)) {
          if ((0 < *(int *)(param_1 + 0x6c)) && (local_70 == (void *)0x0)) {
            local_70 = malloc((longlong)(*(int *)(param_1 + 0x6c) + 1) << 3);
          }
          if (*(int *)(param_1 + 0x6c) < 1) goto LAB_1800637c0;
          if (local_70 != (void *)0x0) goto LAB_1800637c0;
          free(local_98);
          goto LAB_18006387b;
        }
        pcVar8 = FUN_180062b80(&local_a8,(char *)local_78,(char *)pbVar9,uVar15,iVar3);
        if (pcVar8 != (char *)0x0) {
LAB_180063761:
          if (uVar6 != 0) break;
          goto LAB_180063890;
        }
        while ((local_78 < pbVar9 &&
               (pbVar9 = (byte *)FUN_180063920(&local_a8,(char *)local_78,(char *)(pbVar9 + -1),
                                               uVar15,iVar3), pbVar9 != (byte *)0x0))) {
LAB_1800637c0:
          pbVar10 = FUN_180062410(&local_a8,local_78,pbVar9,uVar15,iVar3,0);
          if ((pbVar10 != (byte *)0x0) && (pbVar10 == pbVar9)) goto LAB_180063761;
        }
        pcVar8 = FUN_180062fa0(&local_a8,(char *)(local_78 + 1),pcVar1,uVar15,iVar3);
        if (pcVar8 == (char *)0x0) goto LAB_180063843;
      }
      param_4[1] = (int)pbVar9 - (int)local_90;
      *param_4 = (int)local_78 - (int)local_90;
LAB_180063890:
      if (1 < uVar6) {
        uVar12 = 1;
        piVar13 = param_4;
        do {
          piVar13 = piVar13 + 2;
          puVar2 = (undefined8 *)(((longlong)local_98 - (longlong)param_4) + (longlong)piVar13);
          if (*(ulonglong *)(local_a8 + 0x60) < uVar12) {
            *piVar13 = -1;
            *(undefined4 *)((longlong)param_4 + (4 - (longlong)local_98) + (longlong)puVar2) =
                 0xffffffff;
          }
          else {
            *(undefined8 *)piVar13 = *puVar2;
          }
          iVar5 = iVar5 + 1;
          uVar12 = (ulonglong)iVar5;
        } while (uVar12 < uVar6);
      }
LAB_1800638e6:
      if (local_98 != (void *)0x0) {
        free(local_98);
      }
      if (local_70 != (void *)0x0) {
        free(local_70);
      }
      free(local_60);
      uVar11 = 0;
    }
  }
  return uVar11;
}


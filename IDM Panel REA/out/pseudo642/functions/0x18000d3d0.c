// rea decompile_all
// name: FUN_18000d3d0
// address: 0x18000d3d0
// body: available
// range: 0x18000d3d0-0x18000d668 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


int FUN_18000d3d0(longlong *param_1,byte *param_2)

{
  byte *pbVar1;
  char *pcVar2;
  char cVar3;
  byte bVar4;
  longlong lVar5;
  uint uVar6;
  uint uVar7;
  int iVar8;
  uint uVar9;
  size_t sVar10;
  byte *pbVar11;
  uint uVar12;
  byte *_Str;
  uint uVar13;
  char *pcVar14;
  ulonglong uVar15;
  int iVar16;
  uint uVar17;
  
  uVar7 = FUN_180006aa0(param_1,0x3f,0,0xffffffff,'\0');
  if ((int)uVar7 < 0) {
    return 0;
  }
  if (param_2 == (byte *)0x0) {
    if (uVar7 < *(uint *)(param_1 + 1)) {
      *(uint *)(param_1 + 1) = uVar7;
      *(undefined1 *)((ulonglong)uVar7 + *param_1) = 0;
    }
    return -1;
  }
  iVar16 = 0;
  uVar7 = uVar7 + 1;
  do {
    uVar6 = uVar7;
    if ((int)uVar6 < 0) {
      return iVar16;
    }
    lVar5 = *param_1;
    uVar17 = 0xffffffff;
    pcVar2 = (char *)(lVar5 + (ulonglong)*(uint *)(param_1 + 1));
    for (pcVar14 = (char *)(lVar5 + (ulonglong)uVar6); pcVar14 < pcVar2; pcVar14 = pcVar14 + 1) {
      cVar3 = *pcVar14;
      if (cVar3 == '=') {
        iVar8 = 0;
      }
      else if (cVar3 == '&') {
        iVar8 = 1;
      }
      else if (cVar3 == ';') {
        iVar8 = 2;
      }
      else {
        iVar8 = 3;
        if (cVar3 != '#') {
          iVar8 = -1;
        }
      }
      if (-1 < iVar8) {
        uVar15 = (ulonglong)(uint)((int)pcVar14 - (int)*param_1);
        goto LAB_18000d4d1;
      }
    }
    uVar15 = 0xffffffff;
LAB_18000d4d1:
    if (uVar15 >> 0x1f == 0) {
      uVar12 = (int)uVar15 - uVar6;
      if (*(char *)(uVar15 + lVar5) == '=') {
        for (pcVar14 = (char *)(((int)uVar15 + 1) + lVar5); pcVar14 < pcVar2; pcVar14 = pcVar14 + 1)
        {
          cVar3 = *pcVar14;
          if (cVar3 == '&') {
            iVar8 = 0;
          }
          else if (cVar3 == ';') {
            iVar8 = 1;
          }
          else {
            iVar8 = 2;
            if (cVar3 != '#') {
              iVar8 = -1;
            }
          }
          if (-1 < iVar8) {
            uVar7 = (int)pcVar14 - (int)*param_1;
            goto LAB_18000d52f;
          }
        }
        uVar7 = 0xffffffff;
LAB_18000d52f:
        uVar15 = (ulonglong)uVar7;
      }
      uVar17 = 0xffffffff;
      if (uVar15 >> 0x1f == 0) {
        uVar17 = ((int)uVar15 - uVar6) + 1;
        if (*(char *)(uVar15 + lVar5) == '#') {
          uVar15 = 0xffffffff;
        }
        else {
          uVar15 = (ulonglong)((int)uVar15 + 1);
        }
      }
    }
    else {
      uVar12 = *(uint *)(param_1 + 1) - uVar6;
    }
    uVar13 = (uint)uVar15;
    pbVar11 = param_2;
    while (uVar7 = uVar13, *pbVar11 != 0) {
      _Str = pbVar11 + 1;
      if ((*(uint *)(&DAT_18006a4d0 + (ulonglong)*pbVar11 * 4) & 0x1e) != 0) {
        _Str = pbVar11;
      }
      bVar4 = *_Str;
      pbVar11 = _Str;
      while (bVar4 != 0) {
        if (bVar4 == 0x7c) {
          if (pbVar11 != (byte *)0x0) {
            uVar9 = (int)pbVar11 - (int)_Str;
            pbVar11 = pbVar11 + 1;
            goto LAB_18000d5aa;
          }
          break;
        }
        pbVar1 = pbVar11 + 1;
        pbVar11 = pbVar11 + 1;
        bVar4 = *pbVar1;
      }
      pbVar11 = (byte *)0x0;
      sVar10 = strlen((char *)_Str);
      uVar9 = (uint)sVar10;
LAB_18000d5aa:
      if (((uVar12 == uVar9) && (uVar6 + uVar12 <= *(uint *)(param_1 + 1))) &&
         (iVar8 = strncmp((char *)(*param_1 + (ulonglong)uVar6),(char *)_Str,(ulonglong)uVar12),
         iVar8 == 0)) {
        uVar7 = uVar6;
        if (uVar15 >> 0x1f != 0) {
          uVar7 = uVar6 - 1;
        }
        FUN_180006ed0(param_1,uVar7,uVar17);
        iVar16 = iVar16 + 1;
        uVar7 = uVar6;
        if (uVar15 >> 0x1f != 0) {
          uVar7 = uVar13;
        }
        break;
      }
      if (pbVar11 == (byte *)0x0) break;
    }
  } while( true );
}


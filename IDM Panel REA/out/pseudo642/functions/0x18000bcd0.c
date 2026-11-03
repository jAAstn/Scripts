// rea decompile_all
// name: FUN_18000bcd0
// address: 0x18000bcd0
// body: available
// range: 0x18000bcd0-0x18000bfbd inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_18000bcd0(longlong *param_1,byte *param_2,ulonglong param_3,longlong *param_4,
                       uint *param_5,int *param_6)

{
  byte *pbVar1;
  char cVar2;
  byte bVar3;
  uint uVar4;
  longlong lVar5;
  longlong lVar6;
  bool bVar7;
  int iVar8;
  uint *puVar9;
  size_t sVar10;
  undefined4 extraout_var;
  uint uVar11;
  char *pcVar12;
  ulonglong uVar13;
  ulonglong uVar14;
  byte *pbVar15;
  byte *_Str;
  uint uVar16;
  uint uVar17;
  uint *puVar18;
  uint uVar19;
  
  uVar19 = 0;
  uVar17 = *(uint *)(param_1 + 1);
  puVar18 = (uint *)(param_3 & 0xffffffff);
  *param_6 = 0;
  bVar7 = true;
  *param_5 = 0;
  puVar9 = param_5;
  while( true ) {
    uVar16 = (uint)puVar18;
    if (uVar17 <= uVar16) goto LAB_18000bfad;
    puVar9 = (uint *)*param_1;
    if (*(char *)((longlong)puVar18 + (longlong)puVar9) != '?') break;
    puVar18 = (uint *)(ulonglong)(uVar16 + 1);
  }
  pcVar12 = (char *)((longlong)puVar18 + (longlong)puVar9);
  uVar14 = (ulonglong)(uVar17 - uVar16);
  do {
    puVar9 = (uint *)0x0;
    if ((*pcVar12 == '&') || (*pcVar12 == ';')) {
      bVar7 = true;
    }
    else if (bVar7) {
      bVar7 = false;
      uVar19 = uVar19 + 1;
    }
    pcVar12 = pcVar12 + 1;
    uVar14 = uVar14 - 1;
  } while (uVar14 != 0);
  if (uVar19 != 0) {
    uVar14 = (ulonglong)uVar19 << 3;
    if ((ulonglong)param_4[2] < uVar14) {
      (**(code **)(*param_4 + 8))(param_4);
      puVar9 = malloc(uVar14);
      param_4[1] = (longlong)puVar9;
      uVar13 = 0;
      if (puVar9 != (uint *)0x0) {
        uVar13 = uVar14;
      }
      param_4[2] = uVar13;
    }
    lVar5 = param_4[1];
    if (lVar5 == 0) {
      return (ulonglong)puVar9 & 0xffffffffffffff00;
    }
    if (uVar16 < *(uint *)(param_1 + 1)) {
      do {
        puVar9 = puVar18;
        lVar6 = *param_1;
        cVar2 = *(char *)((longlong)puVar9 + lVar6);
        puVar18 = puVar9;
        while ((uVar17 = (uint)puVar18, cVar2 == '&' || (cVar2 == ';'))) {
          puVar18 = (uint *)(ulonglong)(uVar17 + 1);
          cVar2 = *(char *)((longlong)puVar18 + lVar6);
        }
        if (cVar2 == '\0') break;
        uVar19 = *(uint *)(param_1 + 1);
        pcVar12 = (char *)((int)uVar17 + lVar6);
        if (pcVar12 < (char *)(lVar6 + (ulonglong)uVar19)) {
          do {
            if (*pcVar12 == '&') {
              iVar8 = 0;
            }
            else {
              iVar8 = 1;
              if (*pcVar12 != ';') {
                iVar8 = -1;
              }
            }
            if (-1 < iVar8) {
              uVar16 = (int)pcVar12 - (int)*param_1;
              uVar19 = *(uint *)(param_1 + 1);
              goto LAB_18000be54;
            }
            pcVar12 = pcVar12 + 1;
          } while (pcVar12 < (char *)(lVar6 + (ulonglong)uVar19));
          uVar19 = *(uint *)(param_1 + 1);
        }
        uVar16 = 0xffffffff;
LAB_18000be54:
        if ((int)uVar16 < 0) {
          uVar16 = uVar19;
        }
        if (param_2 != (byte *)0x0) {
          pbVar15 = param_2;
          do {
            if (*pbVar15 == 0) break;
            _Str = pbVar15 + 1;
            if ((*(uint *)(&DAT_18006a4d0 + (ulonglong)*pbVar15 * 4) & 0x1e) != 0) {
              _Str = pbVar15;
            }
            bVar3 = *_Str;
            pbVar15 = _Str;
            while (bVar3 != 0) {
              if (bVar3 == 0x7c) {
                if (pbVar15 != (byte *)0x0) {
                  uVar19 = (int)pbVar15 - (int)_Str;
                  pbVar15 = pbVar15 + 1;
                  goto LAB_18000bed4;
                }
                break;
              }
              pbVar1 = pbVar15 + 1;
              pbVar15 = pbVar15 + 1;
              bVar3 = *pbVar1;
            }
            pbVar15 = (byte *)0x0;
            sVar10 = strlen((char *)_Str);
            uVar19 = (uint)sVar10;
LAB_18000bed4:
            uVar4 = *(uint *)(param_1 + 1);
            uVar11 = uVar19 + uVar17;
            if (uVar11 == uVar4) {
LAB_18000bf2e:
              if (uVar17 <= uVar4) {
                iVar8 = strncmp((char *)(*param_1 + (longlong)(int)uVar17),(char *)_Str,
                                (ulonglong)uVar19);
                puVar9 = (uint *)CONCAT44(extraout_var,iVar8);
                if (iVar8 == 0) goto LAB_18000bf80;
              }
            }
            else if (uVar11 < uVar4) {
              cVar2 = *(char *)((ulonglong)uVar11 + *param_1);
              if (cVar2 == '=') {
                iVar8 = 0;
              }
              else if (cVar2 == '&') {
                iVar8 = 1;
              }
              else {
                iVar8 = 2;
                if (cVar2 != ';') {
                  iVar8 = -1;
                }
              }
              if (-1 < iVar8) goto LAB_18000bf2e;
            }
          } while (pbVar15 != (byte *)0x0);
        }
        uVar19 = *param_5;
        *(uint *)(lVar5 + (ulonglong)uVar19 * 8) = uVar17;
        *param_5 = uVar19 + 1;
        *(uint *)(lVar5 + 4 + (ulonglong)uVar19 * 8) = uVar16 - uVar17;
        *param_6 = *param_6 + (uVar16 - uVar17);
        puVar9 = (uint *)param_6;
LAB_18000bf80:
        puVar18 = (uint *)(ulonglong)uVar16;
      } while (uVar16 < *(uint *)(param_1 + 1));
    }
  }
LAB_18000bfad:
  return CONCAT71((int7)((ulonglong)puVar9 >> 8),1);
}


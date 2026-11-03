// rea decompile_all
// name: FUN_1800668e0
// address: 0x1800668e0
// body: available
// range: 0x1800668e0-0x180066dd8 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


char * FUN_1800668e0(longlong *param_1,char *param_2,char *param_3,int param_4,int param_5)

{
  byte *pbVar1;
  byte bVar2;
  uint uVar3;
  void *_Dst;
  void *_Dst_00;
  longlong lVar4;
  char *pcVar5;
  byte bVar6;
  uint uVar7;
  void *_Dst_01;
  uint uVar8;
  longlong lVar9;
  int iVar10;
  uint uVar11;
  uint uVar12;
  int iVar13;
  uint uVar14;
  char *pcVar15;
  int iVar16;
  int iVar17;
  uint uVar18;
  bool bVar19;
  
  _Dst = (void *)param_1[0xb];
  uVar18 = 0x80;
  _Dst_00 = (void *)param_1[0xc];
  _Dst_01 = (void *)param_1[10];
  if (param_2 != (char *)param_1[4]) {
    uVar18 = (uint)param_2[-1];
  }
  uVar8 = *(uint *)(*param_1 + 0x28) & 8;
  uVar3 = *(uint *)(param_1 + 1);
  memset(_Dst_01,0,(longlong)*(int *)(*param_1 + 0x2c));
  *(undefined1 *)((longlong)param_4 + (longlong)_Dst_01) = 1;
  lVar4 = *param_1;
  iVar17 = param_4;
  for (iVar13 = param_4; iVar13 != param_5; iVar13 = iVar13 + 1) {
    lVar9 = *(longlong *)(lVar4 + 8);
    uVar14 = *(uint *)(lVar9 + (longlong)iVar13 * 4);
    uVar7 = uVar14 & 0x7c000000;
    if (uVar7 < 0x38000001) {
      if (uVar7 == 0x38000000) goto LAB_180066b34;
      if (uVar7 < 0x20000001) {
        bVar19 = (uVar7 + 0xe4000000 & 0xfbffffff) == 0;
        goto LAB_180066b32;
      }
      if (uVar7 == 0x24000000) goto LAB_180066b34;
      if (uVar7 == 0x28000000) {
        bVar6 = *(byte *)((longlong)iVar17 + (longlong)_Dst_01);
        pbVar1 = (byte *)((longlong)_Dst_01 + (longlong)iVar17 + 1);
        *pbVar1 = *pbVar1 | bVar6;
        lVar9 = (longlong)(int)(iVar17 - (uVar14 & 0x3ffffff));
        bVar2 = *(byte *)(lVar9 + (longlong)_Dst_01);
        bVar6 = bVar2 | bVar6;
        *(byte *)(lVar9 + (longlong)_Dst_01) = bVar6;
        if ((bVar2 == 0) && (bVar6 != 0)) {
          iVar13 = iVar13 + (-1 - (uVar14 & 0x3ffffff));
          iVar17 = iVar13;
        }
      }
      else {
        if (uVar7 == 0x2c000000) goto LAB_1800669ee;
        if ((uVar7 == 0x30000000) || (uVar7 == 0x34000000)) goto LAB_180066b34;
      }
    }
    else {
      if (uVar7 < 0x50000001) {
        if (uVar7 != 0x50000000) {
          if (uVar7 == 0x3c000000) {
LAB_1800669ee:
            bVar6 = *(byte *)((longlong)iVar17 + (longlong)_Dst_01);
            pbVar1 = (byte *)((longlong)_Dst_01 + (longlong)iVar17 + 1);
            *pbVar1 = *pbVar1 | bVar6;
            pbVar1 = (byte *)((longlong)(int)(iVar17 + (uVar14 & 0x3ffffff)) + (longlong)_Dst_01);
            *pbVar1 = *pbVar1 | bVar6;
          }
          else if (uVar7 == 0x40000000) {
            if (*(byte *)((longlong)iVar17 + (longlong)_Dst_01) != 0) {
              uVar14 = *(uint *)(lVar9 + 4 + (longlong)iVar13 * 4);
              iVar16 = 1;
              if ((uVar14 & 0x7c000000) != 0x48000000) {
                iVar10 = iVar13 + 1;
                do {
                  iVar10 = iVar10 + (uVar14 & 0x3ffffff);
                  iVar16 = iVar16 + (uVar14 & 0x3ffffff);
                  uVar14 = *(uint *)(lVar9 + (longlong)iVar10 * 4);
                } while ((uVar14 & 0x7c000000) != 0x48000000);
              }
              pbVar1 = (byte *)((longlong)(iVar16 + iVar17) + (longlong)_Dst_01);
              *pbVar1 = *pbVar1 | *(byte *)((longlong)iVar17 + (longlong)_Dst_01);
            }
          }
          else {
            if (uVar7 != 0x44000000) {
              bVar19 = uVar7 == 0x48000000;
              goto LAB_180066b32;
            }
            bVar6 = *(byte *)((longlong)iVar17 + (longlong)_Dst_01);
            pbVar1 = (byte *)((longlong)_Dst_01 + (longlong)iVar17 + 1);
            *pbVar1 = *pbVar1 | bVar6;
            if ((*(uint *)(*(longlong *)(lVar4 + 8) +
                          (longlong)(int)((uVar14 & 0x3ffffff) + iVar13) * 4) & 0x7c000000) !=
                0x48000000) {
              pbVar1 = (byte *)((longlong)(int)((uVar14 & 0x3ffffff) + iVar17) + (longlong)_Dst_01);
              *pbVar1 = *pbVar1 | bVar6;
            }
          }
        }
        goto LAB_180066b42;
      }
      bVar19 = uVar7 == 0x58000000;
LAB_180066b32:
      if (bVar19) {
LAB_180066b34:
        pbVar1 = (byte *)((longlong)_Dst_01 + (longlong)iVar17 + 1);
        *pbVar1 = *pbVar1 | *(byte *)((longlong)iVar17 + (longlong)_Dst_01);
      }
    }
LAB_180066b42:
    iVar17 = iVar17 + 1;
  }
  memcpy(_Dst,_Dst_01,(longlong)*(int *)(*param_1 + 0x2c));
  pcVar15 = (char *)0x0;
  do {
    uVar14 = 0;
    pcVar5 = (char *)param_1[5];
    uVar7 = 0x80;
    if (param_2 != pcVar5) {
      uVar7 = (uint)*param_2;
    }
    lVar4 = *param_1;
    iVar13 = memcmp(_Dst_01,_Dst,(longlong)*(int *)(lVar4 + 0x2c));
    if (iVar13 == 0) {
      pcVar15 = param_2;
    }
    if (uVar18 == 0x80) {
      uVar14 = ((uVar3 & 1 ^ 1) + 2) * 0x80000;
LAB_180066bd3:
      uVar12 = *(uint *)(lVar4 + 0x3c);
    }
    else {
      uVar12 = uVar14;
      if ((uVar18 == 10) && (uVar8 != 0)) {
        uVar14 = 0x80000;
        goto LAB_180066bd3;
      }
    }
    if (uVar7 == 0x80) {
      uVar11 = 0x600000;
      if ((uVar3 & 2) != 0) {
        uVar11 = 0x400000;
      }
LAB_180066c2f:
      uVar14 = uVar14 | uVar11;
      uVar12 = uVar12 + *(int *)(lVar4 + 0x40);
    }
    else if ((uVar7 == 10) && ((param_2 + 1 == pcVar5 || (uVar8 != 0)))) {
      uVar11 = 0;
      if (param_2 + 1 == pcVar5) {
        uVar11 = 0x800000;
      }
      uVar11 = uVar11 | -(uint)(uVar8 != 0) & 0x200000;
      goto LAB_180066c2f;
    }
    for (; 0 < (int)uVar12; uVar12 = uVar12 - 1) {
      _Dst_01 = (void *)FUN_180067780(*param_1,param_4,param_5,(longlong)_Dst_01,uVar14,
                                      (longlong)_Dst_01);
    }
    if ((uVar14 >> 0x13 & 1) == 0) {
      if (uVar18 != 0x80) {
        iVar13 = isalnum(uVar18 & 0xff);
        if ((iVar13 == 0) && (uVar18 != 0x5f)) goto LAB_180066c99;
        goto LAB_180066cc3;
      }
LAB_180066d00:
      if (uVar14 == 0x10001) goto LAB_180066d08;
    }
    else {
LAB_180066c99:
      if ((uVar7 != 0x80) && ((iVar13 = isalnum(uVar7 & 0xff), iVar13 != 0 || (uVar7 == 0x5f)))) {
        uVar14 = 0x10001;
      }
      if (uVar18 == 0x80) goto LAB_180066d00;
LAB_180066cc3:
      iVar13 = isalnum(uVar18 & 0xff);
      if (((iVar13 == 0) && (uVar18 != 0x5f)) ||
         (((uVar14 >> 0x15 & 1) == 0 &&
          (((uVar7 == 0x80 || (iVar13 = isalnum(uVar7 & 0xff), iVar13 != 0)) || (uVar7 == 0x5f))))))
      goto LAB_180066d00;
      uVar14 = 0x10002;
LAB_180066d08:
      _Dst_01 = (void *)FUN_180067780(*param_1,param_4,param_5,(longlong)_Dst_01,uVar14,
                                      (longlong)_Dst_01);
    }
    if ((*(char *)((longlong)param_5 + (longlong)_Dst_01) != '\0') || (param_2 == param_3)) {
      param_1[6] = (longlong)pcVar15;
      pcVar15 = (char *)0x0;
      if (*(char *)((longlong)param_5 + (longlong)_Dst_01) != '\0') {
        pcVar15 = param_2 + 1;
      }
      return pcVar15;
    }
    memcpy(_Dst_00,_Dst_01,(longlong)*(int *)(*param_1 + 0x2c));
    memcpy(_Dst_01,_Dst,(longlong)*(int *)(*param_1 + 0x2c));
    _Dst_01 = (void *)FUN_180067780(*param_1,param_4,param_5,(longlong)_Dst_00,uVar7,
                                    (longlong)_Dst_01);
    param_2 = param_2 + 1;
    uVar18 = uVar7;
  } while( true );
}


// rea decompile_all
// name: FUN_180067260
// address: 0x180067260
// body: available
// range: 0x180067260-0x18006777e inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


char * FUN_180067260(longlong *param_1,char *param_2,char *param_3,int param_4,int param_5)

{
  byte *pbVar1;
  byte bVar2;
  uint uVar3;
  void *_Buf2;
  void *_Dst;
  longlong lVar4;
  byte bVar5;
  uint uVar6;
  void *_Dst_00;
  char *pcVar7;
  uint uVar8;
  longlong lVar9;
  int iVar10;
  uint uVar11;
  int iVar12;
  int iVar13;
  int iVar14;
  char *pcVar15;
  uint uVar16;
  uint uVar17;
  bool bVar18;
  
  _Buf2 = (void *)param_1[0xd];
  _Dst_00 = (void *)param_1[10];
  uVar16 = 0x80;
  _Dst = (void *)param_1[0xc];
  if (param_2 != (char *)param_1[4]) {
    uVar16 = (uint)param_2[-1];
  }
  uVar8 = *(uint *)(*param_1 + 0x28) & 8;
  uVar3 = *(uint *)(param_1 + 1);
  memset(_Dst_00,0,(longlong)*(int *)(*param_1 + 0x2c));
  *(undefined1 *)((longlong)param_4 + (longlong)_Dst_00) = 1;
  lVar4 = *param_1;
  iVar14 = param_4;
  for (iVar12 = param_4; iVar12 != param_5; iVar12 = iVar12 + 1) {
    lVar9 = *(longlong *)(lVar4 + 8);
    uVar17 = *(uint *)(lVar9 + (longlong)iVar12 * 4);
    uVar6 = uVar17 & 0x7c000000;
    if (uVar6 < 0x38000001) {
      if (uVar6 == 0x38000000) goto LAB_180067337;
      if (uVar6 < 0x20000001) {
        bVar18 = (uVar6 + 0xe4000000 & 0xfbffffff) == 0;
        goto LAB_180067335;
      }
      if (uVar6 == 0x24000000) goto LAB_180067337;
      if (uVar6 == 0x28000000) {
        bVar5 = *(byte *)((longlong)iVar14 + (longlong)_Dst_00);
        pbVar1 = (byte *)((longlong)_Dst_00 + (longlong)iVar14 + 1);
        *pbVar1 = *pbVar1 | bVar5;
        lVar9 = (longlong)(int)(iVar14 - (uVar17 & 0x3ffffff));
        bVar2 = *(byte *)(lVar9 + (longlong)_Dst_00);
        bVar5 = bVar2 | bVar5;
        *(byte *)(lVar9 + (longlong)_Dst_00) = bVar5;
        if ((bVar2 == 0) && (bVar5 != 0)) {
          iVar12 = iVar12 + (-1 - (uVar17 & 0x3ffffff));
          iVar14 = iVar12;
        }
      }
      else {
        if (uVar6 == 0x2c000000) goto LAB_1800673e6;
        if ((uVar6 == 0x30000000) || (uVar6 == 0x34000000)) goto LAB_180067337;
      }
    }
    else {
      if (uVar6 < 0x50000001) {
        if (uVar6 != 0x50000000) {
          if (uVar6 == 0x3c000000) {
LAB_1800673e6:
            bVar5 = *(byte *)((longlong)iVar14 + (longlong)_Dst_00);
            pbVar1 = (byte *)((longlong)_Dst_00 + (longlong)iVar14 + 1);
            *pbVar1 = *pbVar1 | bVar5;
            pbVar1 = (byte *)((longlong)(int)(iVar14 + (uVar17 & 0x3ffffff)) + (longlong)_Dst_00);
            *pbVar1 = *pbVar1 | bVar5;
          }
          else if (uVar6 == 0x40000000) {
            if (*(byte *)((longlong)iVar14 + (longlong)_Dst_00) != 0) {
              uVar17 = *(uint *)(lVar9 + 4 + (longlong)iVar12 * 4);
              iVar13 = 1;
              if ((uVar17 & 0x7c000000) != 0x48000000) {
                iVar10 = iVar12 + 1;
                do {
                  iVar10 = iVar10 + (uVar17 & 0x3ffffff);
                  iVar13 = iVar13 + (uVar17 & 0x3ffffff);
                  uVar17 = *(uint *)(lVar9 + (longlong)iVar10 * 4);
                } while ((uVar17 & 0x7c000000) != 0x48000000);
              }
              pbVar1 = (byte *)((longlong)(iVar13 + iVar14) + (longlong)_Dst_00);
              *pbVar1 = *pbVar1 | *(byte *)((longlong)iVar14 + (longlong)_Dst_00);
            }
          }
          else {
            if (uVar6 != 0x44000000) {
              bVar18 = uVar6 == 0x48000000;
              goto LAB_180067335;
            }
            bVar5 = *(byte *)((longlong)iVar14 + (longlong)_Dst_00);
            pbVar1 = (byte *)((longlong)_Dst_00 + (longlong)iVar14 + 1);
            *pbVar1 = *pbVar1 | bVar5;
            if ((*(uint *)(*(longlong *)(lVar4 + 8) +
                          (longlong)(int)((uVar17 & 0x3ffffff) + iVar12) * 4) & 0x7c000000) !=
                0x48000000) {
              pbVar1 = (byte *)((longlong)(int)((uVar17 & 0x3ffffff) + iVar14) + (longlong)_Dst_00);
              *pbVar1 = *pbVar1 | bVar5;
            }
          }
        }
        goto LAB_180067345;
      }
      bVar18 = uVar6 == 0x58000000;
LAB_180067335:
      if (bVar18) {
LAB_180067337:
        pbVar1 = (byte *)((longlong)_Dst_00 + (longlong)iVar14 + 1);
        *pbVar1 = *pbVar1 | *(byte *)((longlong)iVar14 + (longlong)_Dst_00);
      }
    }
LAB_180067345:
    iVar14 = iVar14 + 1;
  }
  pcVar15 = (char *)0x0;
  do {
    pcVar7 = (char *)param_1[5];
    uVar17 = 0x80;
    if (param_2 != pcVar7) {
      uVar17 = (uint)*param_2;
    }
    if (uVar16 == 0x80) {
      uVar6 = ((uVar3 & 1 ^ 1) + 2) * 0x80000;
LAB_18006755e:
      iVar12 = *(int *)(*param_1 + 0x3c);
    }
    else {
      iVar12 = 0;
      uVar6 = 0;
      if ((uVar16 == 10) && (iVar12 = 0, uVar6 = 0, uVar8 != 0)) {
        uVar6 = 0x80000;
        goto LAB_18006755e;
      }
    }
    if (uVar17 == 0x80) {
      uVar11 = 0x600000;
      if ((uVar3 & 2) != 0) {
        uVar11 = 0x400000;
      }
LAB_1800675bd:
      uVar6 = uVar6 | uVar11;
      iVar12 = iVar12 + *(int *)(*param_1 + 0x40);
    }
    else if ((uVar17 == 10) && ((param_2 + 1 == pcVar7 || (uVar8 != 0)))) {
      uVar11 = 0;
      if (param_2 + 1 == pcVar7) {
        uVar11 = 0x800000;
      }
      uVar11 = uVar11 | -(uint)(uVar8 != 0) & 0x200000;
      goto LAB_1800675bd;
    }
    for (; 0 < iVar12; iVar12 = iVar12 + -1) {
      _Dst_00 = (void *)FUN_180067780(*param_1,param_4,param_5,(longlong)_Dst_00,uVar6,
                                      (longlong)_Dst_00);
    }
    if ((uVar6 >> 0x13 & 1) == 0) {
      if (uVar16 != 0x80) {
        iVar12 = isalnum(uVar16 & 0xff);
        if ((iVar12 == 0) && (uVar16 != 0x5f)) goto LAB_180067630;
        goto LAB_18006765a;
      }
LAB_180067697:
      if (uVar6 == 0x10001) goto LAB_18006769f;
    }
    else {
LAB_180067630:
      if ((uVar17 != 0x80) && ((iVar12 = isalnum(uVar17 & 0xff), iVar12 != 0 || (uVar17 == 0x5f))))
      {
        uVar6 = 0x10001;
      }
      if (uVar16 == 0x80) goto LAB_180067697;
LAB_18006765a:
      iVar12 = isalnum(uVar16 & 0xff);
      if (((iVar12 == 0) && (uVar16 != 0x5f)) ||
         (((uVar6 >> 0x15 & 1) == 0 &&
          (((uVar17 == 0x80 || (iVar12 = isalnum(uVar17 & 0xff), iVar12 != 0)) || (uVar17 == 0x5f)))
          ))) goto LAB_180067697;
      uVar6 = 0x10002;
LAB_18006769f:
      _Dst_00 = (void *)FUN_180067780(*param_1,param_4,param_5,(longlong)_Dst_00,uVar6,
                                      (longlong)_Dst_00);
    }
    pcVar7 = param_2;
    if (*(char *)((longlong)_Dst_00 + (longlong)param_5) == '\0') {
      pcVar7 = pcVar15;
    }
    iVar12 = *(int *)(*param_1 + 0x2c);
    iVar14 = memcmp(_Dst_00,_Buf2,(longlong)iVar12);
    if ((iVar14 == 0) || (param_2 == param_3)) {
      return pcVar7;
    }
    memcpy(_Dst,_Dst_00,(longlong)iVar12);
    memcpy(_Dst_00,_Buf2,(longlong)*(int *)(*param_1 + 0x2c));
    _Dst_00 = (void *)FUN_180067780(*param_1,param_4,param_5,(longlong)_Dst,uVar17,(longlong)_Dst_00
                                   );
    param_2 = param_2 + 1;
    pcVar15 = pcVar7;
    uVar16 = uVar17;
  } while( true );
}


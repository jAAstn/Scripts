// rea decompile_all
// name: FUN_180022850
// address: 0x180022850
// body: available
// range: 0x180022850-0x180022f6b inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180022850(longlong param_1,longlong *param_2)

{
  int *piVar1;
  int iVar2;
  longlong lVar3;
  uint uVar4;
  uint uVar5;
  int iVar6;
  uint uVar7;
  ulonglong *puVar8;
  ulonglong uVar9;
  uint uVar10;
  ulonglong uVar11;
  ulonglong uVar12;
  char *_Dst;
  ulonglong uVar13;
  char *local_e8;
  undefined8 local_e0;
  undefined1 local_d8;
  undefined1 local_d7;
  undefined2 *local_d0;
  undefined8 local_c8;
  undefined2 local_c0;
  undefined2 *local_b8;
  undefined8 local_b0;
  undefined2 local_a8;
  uint local_a0;
  uint local_98;
  uint uStack_94;
  uint local_90;
  uint uStack_8c;
  uint local_88;
  uint uStack_84;
  uint local_80;
  uint uStack_7c;
  uint local_78;
  uint uStack_74;
  uint local_70;
  uint uStack_6c;
  uint local_68;
  uint uStack_64;
  int local_60 [2];
  int local_58 [6];
  
  uVar11 = 0;
  local_c8 = 0;
  local_d0 = &DAT_1800847c4;
  _Dst = (char *)&DAT_1800847c4;
  local_c0 = 0;
  local_e8 = (char *)&DAT_1800847c4;
  local_b8 = &DAT_1800847c4;
  lVar3 = *(longlong *)(*(longlong *)(param_1 + 0x10) + 0x20);
  local_e0 = 0;
  local_d7 = 0;
  local_b0 = 0;
  piVar1 = (int *)(lVar3 + 0x20);
  *piVar1 = *piVar1 + 1;
  iVar2 = *(int *)(lVar3 + 0x20);
  local_a8 = 0;
  do {
    uVar5 = 0;
    lVar3 = *param_2;
    FUN_18000b470((int *)&local_98,"Representation",lVar3,uVar11,0xffffffff);
    uVar10 = uStack_94;
    uVar7 = local_98;
    local_d8 = 0;
    uVar11 = (ulonglong)uStack_94;
    if ((int)uStack_94 < 1) {
LAB_180022939:
      local_e0 = local_e0 & 0xffffffff00000000;
      *_Dst = '\0';
    }
    else {
      if ((local_e0._4_4_ < uStack_94 + 1) &&
         (uVar4 = FUN_180005e30(&local_e8,uStack_94 + 1), _Dst = local_e8, uVar4 == 0))
      goto LAB_180022939;
      local_e0 = CONCAT44(local_e0._4_4_,uVar10);
      _Dst[uVar11] = '\0';
      memcpy(_Dst,(void *)((ulonglong)uVar7 + lVar3),uVar11);
      uVar5 = uVar10;
    }
    uVar13 = 0xffffffff;
    if (0 < (int)uStack_94) {
      uVar13 = (ulonglong)uVar7;
    }
    if (uVar13 >> 0x1f != 0) {
LAB_180022f25:
      if (local_b8 != &DAT_1800847c4) {
        free(local_b8);
      }
      if (local_d0 != &DAT_1800847c4) {
        free(local_d0);
      }
      if (_Dst != (char *)&DAT_1800847c4) {
        free(_Dst);
      }
      return;
    }
    lVar3 = *param_2;
    FUN_18000b470((int *)&local_90,"/Representation",lVar3,(ulonglong)(uVar5 + (int)uVar13),
                  0xffffffff);
    uVar10 = uStack_8c;
    uVar7 = local_90;
    local_d8 = 0;
    uVar11 = (ulonglong)uStack_8c;
    if ((int)uStack_8c < 1) {
LAB_1800229ca:
      local_e0 = local_e0 & 0xffffffff00000000;
      *_Dst = '\0';
    }
    else {
      if ((local_e0._4_4_ < uStack_8c + 1) &&
         (uVar5 = FUN_180005e30(&local_e8,uStack_8c + 1), _Dst = local_e8, uVar5 == 0))
      goto LAB_1800229ca;
      local_e0 = CONCAT44(local_e0._4_4_,uVar10);
      _Dst[uVar11] = '\0';
      memcpy(_Dst,(void *)((ulonglong)uVar7 + lVar3),uVar11);
    }
    uVar11 = 0xffffffff;
    if (0 < (int)uStack_8c) {
      uVar11 = (ulonglong)uVar7;
    }
    uVar7 = (uint)uVar11;
    if (uVar11 >> 0x1f != 0) goto LAB_180022f25;
    lVar3 = *param_2;
    FUN_18000b470((int *)&local_88,"BaseURL",lVar3,uVar13,uVar7);
    uVar5 = uStack_84;
    uVar10 = local_88;
    local_d8 = 0;
    uVar12 = (ulonglong)uStack_84;
    if ((int)uStack_84 < 1) {
LAB_180022a5b:
      local_e0 = local_e0 & 0xffffffff00000000;
      uVar5 = 0;
      *_Dst = '\0';
    }
    else {
      if ((local_e0._4_4_ < uStack_84 + 1) &&
         (uVar4 = FUN_180005e30(&local_e8,uStack_84 + 1), _Dst = local_e8, uVar4 == 0))
      goto LAB_180022a5b;
      local_e0 = CONCAT44(local_e0._4_4_,uVar5);
      _Dst[uVar12] = '\0';
      memcpy(_Dst,(void *)((ulonglong)uVar10 + lVar3),uVar12);
    }
    uVar12 = 0xffffffff;
    if (0 < (int)uStack_84) {
      uVar12 = (ulonglong)uVar10;
    }
    iVar6 = (int)uVar12;
    if (uVar12 >> 0x1f == 0) {
      lVar3 = *param_2;
      FUN_18000b470((int *)&local_80,"/BaseURL",lVar3,(ulonglong)(uVar5 + iVar6),uVar7);
      uVar5 = uStack_7c;
      uVar10 = local_80;
      local_d8 = 0;
      uVar12 = (ulonglong)uStack_7c;
      if ((int)uStack_7c < 1) {
LAB_180022aeb:
        local_e0 = local_e0 & 0xffffffff00000000;
        *_Dst = '\0';
      }
      else {
        if ((local_e0._4_4_ < uStack_7c + 1) &&
           (uVar4 = FUN_180005e30(&local_e8,uStack_7c + 1), _Dst = local_e8, uVar4 == 0))
        goto LAB_180022aeb;
        local_e0 = CONCAT44(local_e0._4_4_,uVar5);
        _Dst[uVar12] = '\0';
        memcpy(_Dst,(void *)((ulonglong)uVar10 + lVar3),uVar12);
      }
      uVar12 = 0xffffffff;
      if (0 < (int)uStack_7c) {
        uVar12 = (ulonglong)uVar10;
      }
      if (uVar12 >> 0x1f == 0) {
        uVar10 = (int)uVar12 - iVar6;
        uVar5 = (int)param_2[1] - iVar6;
        if (((int)uVar5 < 0) || (uVar5 <= uVar10)) {
          uVar10 = uVar5;
        }
        lVar3 = *param_2;
        local_a8 = CONCAT11(local_a8._1_1_,(char)param_2[2]);
        if ((int)uVar10 < 1) {
LAB_180022b6b:
          local_b0 = local_b0 & 0xffffffff00000000;
          *(undefined1 *)local_b8 = 0;
        }
        else {
          if ((local_b0._4_4_ < uVar10 + 1) &&
             (uVar5 = FUN_180005e30(&local_b8,uVar10 + 1), uVar5 == 0)) goto LAB_180022b6b;
          local_b0 = CONCAT44(local_b0._4_4_,uVar10);
          *(undefined1 *)((longlong)local_b8 + (ulonglong)uVar10) = 0;
          memcpy(local_b8,(void *)(iVar6 + lVar3),(ulonglong)uVar10);
        }
        FUN_18000f4c0((longlong *)&local_b8);
      }
    }
    lVar3 = *param_2;
    FUN_18000b470((int *)&local_78,"SegmentList",lVar3,uVar13,uVar7);
    uVar5 = uStack_74;
    uVar10 = local_78;
    local_d8 = 0;
    uVar13 = (ulonglong)uStack_74;
    if ((int)uStack_74 < 1) {
LAB_180022bf2:
      uVar13 = 0;
      uVar5 = 0;
      local_e0 = local_e0 & 0xffffffff00000000;
      *_Dst = '\0';
    }
    else {
      if ((local_e0._4_4_ < uStack_74 + 1) &&
         (uVar4 = FUN_180005e30(&local_e8,uStack_74 + 1), _Dst = local_e8, uVar4 == 0))
      goto LAB_180022bf2;
      local_e0 = CONCAT44(local_e0._4_4_,uVar5);
      _Dst[uVar13] = '\0';
      memcpy(_Dst,(void *)((ulonglong)uVar10 + lVar3),uVar13);
    }
    uVar12 = 0xffffffff;
    if (0 < (int)uStack_74) {
      uVar12 = (ulonglong)uVar10;
    }
    if (uVar12 >> 0x1f == 0) {
      local_a0 = uVar5 + (int)uVar12;
LAB_180022c30:
      lVar3 = *param_2;
      FUN_18000b470((int *)&local_70,"SegmentURL",lVar3,(ulonglong)(uint)((int)uVar13 + (int)uVar12)
                    ,uVar7);
      uVar5 = uStack_6c;
      uVar10 = local_70;
      local_d8 = 0;
      uVar13 = (ulonglong)uStack_6c;
      if ((int)uStack_6c < 1) {
LAB_180022ca1:
        uVar13 = 0;
        uVar5 = 0;
        local_e0 = local_e0 & 0xffffffff00000000;
        *_Dst = '\0';
      }
      else {
        if ((local_e0._4_4_ < uStack_6c + 1) &&
           (uVar4 = FUN_180005e30(&local_e8,uStack_6c + 1), _Dst = local_e8, uVar4 == 0))
        goto LAB_180022ca1;
        local_e0 = CONCAT44(local_e0._4_4_,uVar5);
        _Dst[uVar13] = '\0';
        memcpy(_Dst,(void *)((ulonglong)uVar10 + lVar3),uVar13);
      }
      uVar4 = 0;
      uVar12 = 0xffffffff;
      if (0 < (int)uStack_6c) {
        uVar12 = (ulonglong)uVar10;
      }
      if (uVar12 >> 0x1f == 0) {
        puVar8 = (ulonglong *)FUN_18000b570(local_60,"media",_Dst,uVar5);
        uVar9 = *puVar8;
        local_c0 = CONCAT11(local_c0._1_1_,local_d8);
        iVar6 = (int)(uVar9 >> 0x20);
        if (iVar6 < 1) {
LAB_180022d57:
          local_c8 = local_c8 & 0xffffffff00000000;
          *(undefined1 *)local_d0 = 0;
        }
        else {
          if ((local_c8._4_4_ < iVar6 + 1U) &&
             (uVar10 = FUN_180005e30(&local_d0,iVar6 + 1U), uVar10 == 0)) goto LAB_180022d57;
          local_c8 = CONCAT44(local_c8._4_4_,iVar6);
          *(undefined1 *)((uVar9 >> 0x20) + (longlong)local_d0) = 0;
          memcpy(local_d0,_Dst + (uVar9 & 0xffffffff),uVar9 >> 0x20);
          iVar6 = FUN_180006aa0((longlong *)&local_d0,0x26,0,0xffffffff,'\0');
          if (-1 < iVar6) {
            FUN_18000f4c0((longlong *)&local_d0);
          }
        }
        if (((int)local_c8 != 0) &&
           (uVar9 = FUN_18000c2b0((longlong *)&local_d0,(longlong *)&local_b8), (char)uVar9 != '\0')
           ) {
          FUN_1800499a0(*(longlong *)(*(longlong *)(param_1 + 0x10) + 0x20),
                        *(longlong *)(param_1 + 0x10),&local_d0,iVar2,0x200,'\x02',(longlong *)0x0);
        }
        goto LAB_180022c30;
      }
      lVar3 = *param_2;
      FUN_18000b470((int *)&local_68,"Initialization",lVar3,(ulonglong)local_a0,uVar7);
      uVar10 = uStack_64;
      uVar7 = local_68;
      local_d8 = 0;
      uVar13 = (ulonglong)uStack_64;
      if ((int)uStack_64 < 1) {
LAB_180022e1e:
        local_e0 = local_e0 & 0xffffffff00000000;
        *_Dst = '\0';
      }
      else {
        if ((local_e0._4_4_ < uStack_64 + 1) &&
           (uVar5 = FUN_180005e30(&local_e8,uStack_64 + 1), _Dst = local_e8, uVar5 == 0))
        goto LAB_180022e1e;
        local_e0 = CONCAT44(local_e0._4_4_,uVar10);
        _Dst[uVar13] = '\0';
        memcpy(_Dst,(void *)((ulonglong)uVar7 + lVar3),uVar13);
        uVar4 = uVar10;
      }
      uVar10 = 0xffffffff;
      if (0 < (int)uStack_64) {
        uVar10 = uVar7;
      }
      if (-1 < (int)uVar10) {
        puVar8 = (ulonglong *)FUN_18000b570(local_58,"sourceURL",_Dst,uVar4);
        uVar13 = *puVar8;
        local_c0 = CONCAT11(local_c0._1_1_,local_d8);
        iVar6 = (int)(uVar13 >> 0x20);
        if (iVar6 < 1) {
LAB_180022ec9:
          local_c8 = local_c8 & 0xffffffff00000000;
          *(undefined1 *)local_d0 = 0;
        }
        else {
          if ((local_c8._4_4_ < iVar6 + 1U) &&
             (uVar7 = FUN_180005e30(&local_d0,iVar6 + 1U), uVar7 == 0)) goto LAB_180022ec9;
          local_c8 = CONCAT44(local_c8._4_4_,iVar6);
          *(undefined1 *)((uVar13 >> 0x20) + (longlong)local_d0) = 0;
          memcpy(local_d0,_Dst + (uVar13 & 0xffffffff),uVar13 >> 0x20);
          iVar6 = FUN_180006aa0((longlong *)&local_d0,0x26,0,0xffffffff,'\0');
          if (-1 < iVar6) {
            FUN_18000f4c0((longlong *)&local_d0);
          }
        }
        if (((int)local_c8 != 0) &&
           (uVar13 = FUN_18000c2b0((longlong *)&local_d0,(longlong *)&local_b8),
           (char)uVar13 != '\0')) {
          FUN_1800499a0(*(longlong *)(*(longlong *)(param_1 + 0x10) + 0x20),
                        *(longlong *)(param_1 + 0x10),&local_d0,iVar2,0x200,'\x02',(longlong *)0x0);
        }
      }
    }
  } while( true );
}


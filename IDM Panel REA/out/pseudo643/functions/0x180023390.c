// rea decompile_all
// name: FUN_180023390
// address: 0x180023390
// body: available
// range: 0x180023390-0x180023a88 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180023390(longlong param_1,longlong *param_2)

{
  int *piVar1;
  int iVar2;
  longlong lVar3;
  uint uVar4;
  uint uVar5;
  uint uVar6;
  int iVar7;
  uint uVar8;
  ulonglong *puVar9;
  ulonglong uVar10;
  uint uVar11;
  ulonglong uVar12;
  ulonglong uVar13;
  char *_Dst;
  char *local_d8;
  undefined8 local_d0;
  undefined1 local_c8;
  undefined1 local_c7;
  undefined8 *local_c0;
  undefined8 local_b8;
  undefined2 local_b0;
  undefined8 *local_a8;
  undefined8 local_a0;
  undefined2 local_98;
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
  uint local_60;
  uint uStack_5c;
  int local_58 [2];
  int local_50 [4];
  
  uVar12 = 0;
  local_b8 = 0;
  local_c0 = &DAT_180089844;
  _Dst = (char *)&DAT_180089844;
  local_b0 = 0;
  local_d8 = (char *)&DAT_180089844;
  local_a8 = &DAT_180089844;
  lVar3 = *(longlong *)(*(longlong *)(param_1 + 0x10) + 0x20);
  local_d0 = 0;
  local_c7 = 0;
  local_a0 = 0;
  piVar1 = (int *)(lVar3 + 0x20);
  *piVar1 = *piVar1 + 1;
  iVar2 = *(int *)(lVar3 + 0x20);
  local_98 = 0;
LAB_180023400:
  do {
    uVar5 = 0;
    lVar3 = *param_2;
    FUN_18000b6b0((int *)&local_90,"Representation",lVar3,uVar12 & 0xffffffff,0xffffffff);
    uVar11 = uStack_8c;
    uVar8 = local_90;
    local_c8 = 0;
    uVar12 = (ulonglong)uStack_8c;
    if ((int)uStack_8c < 1) {
LAB_180023467:
      local_d0 = local_d0 & 0xffffffff00000000;
      *_Dst = '\0';
    }
    else {
      if ((local_d0._4_4_ < uStack_8c + 1) &&
         (uVar4 = FUN_180006060(&local_d8,uStack_8c + 1), _Dst = local_d8, uVar4 == 0))
      goto LAB_180023467;
      local_d0 = CONCAT44(local_d0._4_4_,uVar11);
      _Dst[uVar12] = '\0';
      memcpy(_Dst,(void *)((ulonglong)uVar8 + lVar3),uVar12);
      uVar5 = uVar11;
    }
    uVar13 = 0xffffffff;
    if (0 < (int)uStack_8c) {
      uVar13 = (ulonglong)uVar8;
    }
    if (uVar13 >> 0x1f != 0) {
LAB_180023a42:
      if (local_a8 != &DAT_180089844) {
        free(local_a8);
      }
      if (local_c0 != &DAT_180089844) {
        free(local_c0);
      }
      if (_Dst != (char *)&DAT_180089844) {
        free(_Dst);
      }
      return;
    }
    lVar3 = *param_2;
    FUN_18000b6b0((int *)&local_88,"/Representation",lVar3,(ulonglong)(uVar5 + (int)uVar13),
                  0xffffffff);
    uVar11 = uStack_84;
    uVar8 = local_88;
    uVar12 = CONCAT44(uStack_84,local_88);
    local_c8 = 0;
    uVar10 = (ulonglong)uStack_84;
    if ((int)uStack_84 < 1) {
LAB_1800234fb:
      local_d0 = local_d0 & 0xffffffff00000000;
      *_Dst = '\0';
    }
    else {
      if ((local_d0._4_4_ < uStack_84 + 1) &&
         (uVar5 = FUN_180006060(&local_d8,uStack_84 + 1), _Dst = local_d8, uVar5 == 0))
      goto LAB_1800234fb;
      local_d0 = CONCAT44(local_d0._4_4_,uVar11);
      _Dst[uVar10] = '\0';
      memcpy(_Dst,(void *)((ulonglong)uVar8 + lVar3),uVar10);
    }
    if (((int)uStack_84 < 1) || ((int)uVar8 < 0)) goto LAB_180023a42;
    lVar3 = *param_2;
    FUN_18000b6b0((int *)&local_80,"BaseURL",lVar3,uVar13,uVar8);
    uVar5 = uStack_7c;
    uVar11 = local_80;
    local_c8 = 0;
    uVar10 = (ulonglong)uStack_7c;
    if ((int)uStack_7c < 1) {
LAB_18002357c:
      local_d0 = local_d0 & 0xffffffff00000000;
      uVar5 = 0;
      *_Dst = '\0';
    }
    else {
      if ((local_d0._4_4_ < uStack_7c + 1) &&
         (uVar4 = FUN_180006060(&local_d8,uStack_7c + 1), _Dst = local_d8, uVar4 == 0))
      goto LAB_18002357c;
      local_d0 = CONCAT44(local_d0._4_4_,uVar5);
      _Dst[uVar10] = '\0';
      memcpy(_Dst,(void *)((ulonglong)uVar11 + lVar3),uVar10);
    }
    uVar10 = 0xffffffff;
    if (0 < (int)uStack_7c) {
      uVar10 = (ulonglong)uVar11;
    }
    iVar7 = (int)uVar10;
    if (uVar10 >> 0x1f == 0) {
      lVar3 = *param_2;
      FUN_18000b6b0((int *)&local_78,"/BaseURL",lVar3,(ulonglong)(uVar5 + iVar7),uVar8);
      uVar5 = uStack_74;
      uVar11 = local_78;
      local_c8 = 0;
      uVar10 = (ulonglong)uStack_74;
      if ((int)uStack_74 < 1) {
LAB_18002360a:
        local_d0 = local_d0 & 0xffffffff00000000;
        *_Dst = '\0';
      }
      else {
        if ((local_d0._4_4_ < uStack_74 + 1) &&
           (uVar4 = FUN_180006060(&local_d8,uStack_74 + 1), _Dst = local_d8, uVar4 == 0))
        goto LAB_18002360a;
        local_d0 = CONCAT44(local_d0._4_4_,uVar5);
        _Dst[uVar10] = '\0';
        memcpy(_Dst,(void *)((ulonglong)uVar11 + lVar3),uVar10);
      }
      uVar10 = 0xffffffff;
      if (0 < (int)uStack_74) {
        uVar10 = (ulonglong)uVar11;
      }
      if (uVar10 >> 0x1f == 0) {
        uVar11 = (int)uVar10 - iVar7;
        uVar5 = (int)param_2[1] - iVar7;
        if (((int)uVar5 < 0) || (uVar5 <= uVar11)) {
          uVar11 = uVar5;
        }
        lVar3 = *param_2;
        local_98 = CONCAT11(local_98._1_1_,(char)param_2[2]);
        if (0 < (int)uVar11) {
          if ((uVar11 + 1 <= local_a0._4_4_) ||
             (uVar5 = FUN_180006060(&local_a8,uVar11 + 1), uVar5 != 0)) {
            local_a0 = CONCAT44(local_a0._4_4_,uVar11);
            *(undefined1 *)((longlong)local_a8 + (ulonglong)uVar11) = 0;
            memcpy(local_a8,(void *)(iVar7 + lVar3),(ulonglong)uVar11);
            FUN_18000f1d0((longlong *)&local_a8);
            goto LAB_1800236b7;
          }
        }
        local_a0 = local_a0 & 0xffffffff00000000;
        *(undefined1 *)local_a8 = 0;
        FUN_18000f1d0((longlong *)&local_a8);
      }
    }
LAB_1800236b7:
    lVar3 = *param_2;
    FUN_18000b6b0((int *)&local_70,"SegmentList",lVar3,uVar13,uVar8);
    uVar5 = uStack_6c;
    uVar11 = local_70;
    local_c8 = 0;
    uVar13 = (ulonglong)uStack_6c;
    if ((int)uStack_6c < 1) {
LAB_180023724:
      uVar13 = 0;
      uVar5 = 0;
      local_d0 = local_d0 & 0xffffffff00000000;
      *_Dst = '\0';
    }
    else {
      if ((local_d0._4_4_ < uStack_6c + 1) &&
         (uVar4 = FUN_180006060(&local_d8,uStack_6c + 1), _Dst = local_d8, uVar4 == 0))
      goto LAB_180023724;
      local_d0 = CONCAT44(local_d0._4_4_,uVar5);
      _Dst[uVar13] = '\0';
      memcpy(_Dst,(void *)((ulonglong)uVar11 + lVar3),uVar13);
    }
    if ((0 < (int)uStack_6c) && (-1 < (int)uVar11)) {
      uVar5 = uVar5 + uVar11;
      do {
        lVar3 = *param_2;
        FUN_18000b6b0((int *)&local_68,"SegmentURL",lVar3,(ulonglong)((int)uVar13 + uVar11),uVar8);
        uVar4 = uStack_64;
        uVar11 = local_68;
        local_c8 = 0;
        uVar13 = (ulonglong)uStack_64;
        if ((int)uStack_64 < 1) {
LAB_1800237bd:
          uVar13 = 0;
          uVar4 = 0;
          local_d0 = local_d0 & 0xffffffff00000000;
          *_Dst = '\0';
        }
        else {
          if ((local_d0._4_4_ < uStack_64 + 1) &&
             (uVar6 = FUN_180006060(&local_d8,uStack_64 + 1), _Dst = local_d8, uVar6 == 0))
          goto LAB_1800237bd;
          local_d0 = CONCAT44(local_d0._4_4_,uVar4);
          _Dst[uVar13] = '\0';
          memcpy(_Dst,(void *)((ulonglong)uVar11 + lVar3),uVar13);
        }
        uVar6 = 0;
        if (((int)uStack_64 < 1) || ((int)uVar11 < 0)) goto LAB_1800238cb;
        puVar9 = (ulonglong *)FUN_18000b7b0(local_58,"media",_Dst,uVar4);
        uVar10 = *puVar9;
        local_b0 = CONCAT11(local_b0._1_1_,local_c8);
        iVar7 = (int)(uVar10 >> 0x20);
        if (iVar7 < 1) {
LAB_18002386b:
          local_b8 = local_b8 & 0xffffffff00000000;
          *(undefined1 *)local_c0 = 0;
        }
        else {
          if ((local_b8._4_4_ < iVar7 + 1U) &&
             (uVar4 = FUN_180006060(&local_c0,iVar7 + 1U), uVar4 == 0)) goto LAB_18002386b;
          local_b8 = CONCAT44(local_b8._4_4_,iVar7);
          *(undefined1 *)((uVar10 >> 0x20) + (longlong)local_c0) = 0;
          memcpy(local_c0,_Dst + (uVar10 & 0xffffffff),uVar10 >> 0x20);
          iVar7 = FUN_180006cd0((longlong *)&local_c0,0x26,0,0xffffffff,'\0');
          if (-1 < iVar7) {
            FUN_18000f1d0((longlong *)&local_c0);
          }
        }
        if (((int)local_b8 != 0) &&
           (uVar10 = FUN_18000c3c0((longlong *)&local_c0,(longlong *)&local_a8),
           (char)uVar10 != '\0')) {
          FUN_18004b480(*(longlong *)(*(longlong *)(param_1 + 0x10) + 0x20),
                        *(longlong *)(param_1 + 0x10),&local_c0,iVar2,0x200,'\x02',(longlong *)0x0);
        }
      } while( true );
    }
  } while( true );
LAB_1800238cb:
  lVar3 = *param_2;
  FUN_18000b6b0((int *)&local_60,"Initialization",lVar3,(ulonglong)uVar5,uVar8);
  uVar11 = uStack_5c;
  uVar8 = local_60;
  local_c8 = 0;
  uVar13 = (ulonglong)uStack_5c;
  if ((int)uStack_5c < 1) {
LAB_180023933:
    local_d0 = local_d0 & 0xffffffff00000000;
    *_Dst = '\0';
  }
  else {
    if ((local_d0._4_4_ < uStack_5c + 1) &&
       (uVar5 = FUN_180006060(&local_d8,uStack_5c + 1), _Dst = local_d8, uVar5 == 0))
    goto LAB_180023933;
    local_d0 = CONCAT44(local_d0._4_4_,uVar11);
    _Dst[uVar13] = '\0';
    memcpy(_Dst,(void *)((ulonglong)uVar8 + lVar3),uVar13);
    uVar6 = uVar11;
  }
  uVar11 = 0xffffffff;
  if (0 < (int)uStack_5c) {
    uVar11 = uVar8;
  }
  if ((int)uVar11 < 0) goto LAB_180023400;
  puVar9 = (ulonglong *)FUN_18000b7b0(local_50,"sourceURL",_Dst,uVar6);
  uVar13 = *puVar9;
  local_b0 = CONCAT11(local_b0._1_1_,local_c8);
  iVar7 = (int)(uVar13 >> 0x20);
  if (0 < iVar7) {
    if ((iVar7 + 1U <= local_b8._4_4_) || (uVar8 = FUN_180006060(&local_c0,iVar7 + 1U), uVar8 != 0))
    {
      local_b8 = CONCAT44(local_b8._4_4_,iVar7);
      *(undefined1 *)((uVar13 >> 0x20) + (longlong)local_c0) = 0;
      memcpy(local_c0,_Dst + (uVar13 & 0xffffffff),uVar13 >> 0x20);
      iVar7 = FUN_180006cd0((longlong *)&local_c0,0x26,0,0xffffffff,'\0');
      if (-1 < iVar7) {
        FUN_18000f1d0((longlong *)&local_c0);
      }
      goto LAB_1800239ed;
    }
  }
  local_b8 = local_b8 & 0xffffffff00000000;
  *(undefined1 *)local_c0 = 0;
LAB_1800239ed:
  if (((int)local_b8 != 0) &&
     (uVar13 = FUN_18000c3c0((longlong *)&local_c0,(longlong *)&local_a8), (char)uVar13 != '\0')) {
    FUN_18004b480(*(longlong *)(*(longlong *)(param_1 + 0x10) + 0x20),*(longlong *)(param_1 + 0x10),
                  &local_c0,iVar2,0x200,'\x02',(longlong *)0x0);
  }
  goto LAB_180023400;
}


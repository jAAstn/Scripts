// rea decompile_all
// name: FUN_18002dd20
// address: 0x18002dd20
// body: available
// range: 0x18002dd20-0x18002e72d inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_18002dd20(longlong param_1,longlong *param_2,char param_3)

{
  byte *pbVar1;
  byte bVar2;
  void *_Src;
  void *_Dst;
  byte *pbVar3;
  LPCWSTR pWVar4;
  char *_Str1;
  bool bVar5;
  uint uVar6;
  int iVar7;
  uint uVar8;
  uint uVar9;
  ulonglong in_RAX;
  undefined2 *_Dst_00;
  longlong lVar10;
  ulonglong extraout_RAX;
  ulonglong uVar11;
  undefined4 extraout_var;
  undefined4 extraout_var_00;
  undefined4 extraout_var_01;
  ulonglong extraout_RAX_00;
  ulonglong extraout_RAX_01;
  uint uVar12;
  undefined2 *_Memory;
  char *pcVar13;
  undefined1 uVar14;
  undefined2 *puVar15;
  longlong *plVar16;
  char **ppcVar17;
  byte *_Str1_00;
  longlong *plVar18;
  char *_Str1_01;
  char local_res10;
  undefined2 *local_a8;
  undefined8 local_a0;
  ushort local_98;
  LPCWSTR local_90;
  undefined8 local_88;
  undefined2 local_80;
  char *local_78;
  undefined8 local_70;
  undefined2 local_68;
  undefined2 *local_60;
  int local_58;
  
  if ((int)param_2[1] == 0) {
    return in_RAX & 0xffffffffffffff00;
  }
  local_res10 = (char)param_2[2];
  uVar11 = 0;
  if (local_res10 == '\x01') {
    uVar8 = 0;
    uVar6 = FUN_180006aa0(param_2,10,0,0xffffffff,'\0');
    uVar9 = uVar8;
    while ((-1 < (int)uVar6 &&
           (((uVar9 = (uint)uVar11, uVar11 >> 0x1f != 0 || (*(uint *)(param_2 + 1) < uVar9 + 0xd))
            || (iVar7 = _strnicmp((char *)((longlong)(int)uVar9 + *param_2),"Content-Type:",0xd),
               iVar7 != 0))))) {
      uVar9 = uVar6 + 1;
      uVar11 = (ulonglong)uVar9;
      uVar6 = FUN_180006aa0(param_2,10,uVar9,0xffffffff,'\0');
    }
    if (-1 < (int)uVar6) {
      uVar12 = (int)param_2[1] - (uVar9 + 0xd);
      if (((int)uVar12 < 0) || (uVar12 <= uVar6)) {
        uVar6 = uVar12;
      }
      lVar10 = *param_2;
      local_98 = (ushort)*(byte *)(param_2 + 2);
      if ((int)uVar6 < 1) {
LAB_18002de78:
        local_a0 = 0;
        _Dst_00 = &DAT_1800847c4;
        local_a8 = &DAT_1800847c4;
      }
      else {
        local_a0._4_4_ = uVar6 + 0x10;
        _Dst_00 = malloc((ulonglong)(uVar6 + 0x10));
        if (_Dst_00 == (undefined2 *)0x0) goto LAB_18002de78;
        local_a0 = CONCAT44(local_a0._4_4_,uVar6);
        *(undefined1 *)((longlong)_Dst_00 + (ulonglong)uVar6) = 0;
        local_a8 = _Dst_00;
        memcpy(_Dst_00,(void *)((int)(uVar9 + 0xd) + lVar10),(ulonglong)uVar6);
      }
      FUN_18000d720((longlong *)&local_60,&local_a8,"charset",(byte *)0x0,'\x01');
      if (local_58 != 0) {
        local_90 = &DAT_1800847c4;
        local_88 = 0;
        local_80 = 0xff;
        FUN_180005ea0(param_2,(longlong *)&local_90,&local_60);
        pWVar4 = local_90;
        local_a8 = &DAT_1800847c4;
        local_a0 = 0;
        local_98 = 2;
        FUN_180006180((longlong *)&local_a8,local_90,(uint)local_88,(byte)local_80,0);
        if ((undefined2 *)*param_2 != &DAT_1800847c4) {
          free((undefined2 *)*param_2);
        }
        *(undefined1 *)(param_2 + 2) = (undefined1)local_98;
        *(uint *)((longlong)param_2 + 0xc) = local_a0._4_4_;
        if (local_a0._4_4_ == 0) {
          *(undefined4 *)((longlong)param_2 + 0xc) = 0;
          puVar15 = &DAT_1800847c4;
          _Memory = local_a8;
        }
        else {
          _Memory = &DAT_1800847c4;
          puVar15 = local_a8;
          uVar8 = (uint)local_a0;
        }
        *param_2 = (longlong)puVar15;
        *(uint *)(param_2 + 1) = uVar8;
        if (_Memory != &DAT_1800847c4) {
          free(_Memory);
        }
        if (pWVar4 != &DAT_1800847c4) {
          free(pWVar4 + -2);
        }
      }
      if (local_60 != &DAT_1800847c4) {
        free(local_60);
      }
      if (_Dst_00 != &DAT_1800847c4) {
        free(_Dst_00);
      }
    }
    *(undefined1 *)(param_2 + 2) = 2;
    local_res10 = '\x02';
  }
  _Str1_01 = (char *)*param_2;
  uVar9 = *(uint *)(param_2 + 1);
  local_78 = (char *)&DAT_1800847c4;
  local_70 = 0;
  local_68 = 0;
  while( true ) {
    _Str1 = local_78;
    pcVar13 = _Str1_01;
    while( true ) {
      if (_Str1_01 + uVar9 <= pcVar13) goto LAB_18002dfb8;
      if (*pcVar13 == '\n') break;
      pcVar13 = pcVar13 + 1;
    }
    uVar6 = ((int)pcVar13 - (int)_Str1_01) + 1;
    if (uVar6 == 0) break;
    for (pcVar13 = _Str1_01; pcVar13 < _Str1_01 + uVar6; pcVar13 = pcVar13 + 1) {
      if (*pcVar13 == ':') {
        uVar8 = (int)pcVar13 - (int)_Str1_01;
        goto LAB_18002e116;
      }
    }
    uVar8 = 0xffffffff;
LAB_18002e116:
    if (-1 < (int)uVar8) {
      _Str1_00 = (byte *)(_Str1_01 + (ulonglong)uVar8 + 1);
      bVar2 = (&DAT_18006a4d0)[(ulonglong)*_Str1_00 * 4];
      while ((bVar2 & 1) != 0) {
        pbVar1 = _Str1_00 + 1;
        _Str1_00 = _Str1_00 + 1;
        bVar2 = (&DAT_18006a4d0)[(ulonglong)*pbVar1 * 4];
      }
      pbVar1 = (byte *)(_Str1_01 + uVar6);
      do {
        pbVar3 = pbVar1;
        if (pbVar3 <= _Str1_00) break;
        pbVar1 = pbVar3 + -1;
      } while (((&DAT_18006a4d0)[(ulonglong)pbVar3[-1] * 4] & 1) != 0);
      uVar12 = (int)pbVar3 - (int)_Str1_00;
      if (param_3 == '\0') {
        if (uVar8 == 4) {
          iVar7 = _strnicmp(_Str1_01,"Host",4);
          if (iVar7 == 0) {
            ppcVar17 = (char **)(param_1 + 0x100);
            goto LAB_18002e421;
          }
        }
        else if (uVar8 == 7) {
          iVar7 = _strnicmp(_Str1_01,"Referer",7);
          if (iVar7 == 0) {
            lVar10 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) + 0x18;
LAB_18002e41e:
            ppcVar17 = (char **)(lVar10 + param_1);
            goto LAB_18002e421;
          }
LAB_18002e4bf:
          iVar7 = _strnicmp(_Str1_01,"Purpose",7);
          if (iVar7 != 0) {
LAB_18002e4d9:
            if ((uVar8 != 0xb) || (iVar7 = _strnicmp(_Str1_01,"Sec-Purpose",0xb), iVar7 != 0))
            goto LAB_18002e52a;
          }
          if ((uVar12 == 8) && (iVar7 = _strnicmp((char *)_Str1_00,"prefetch",8), iVar7 == 0)) {
            uVar14 = 1;
          }
          else {
            uVar14 = 0;
          }
          *(undefined1 *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) + 0x11 + param_1) =
               uVar14;
        }
        else if (uVar8 == 6) {
          iVar7 = _strnicmp(_Str1_01,"Cookie",6);
          if (iVar7 == 0) {
            lVar10 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) + 0x48;
            goto LAB_18002e41e;
          }
        }
        else if (uVar8 == 10) {
          iVar7 = _strnicmp(_Str1_01,"User-Agent",10);
          if (iVar7 == 0) {
            lVar10 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) + 0x90;
            goto LAB_18002e41e;
          }
        }
        else if (uVar8 == 0xc) {
          iVar7 = _strnicmp(_Str1_01,"Content-Type",0xc);
          if (iVar7 == 0) {
            lVar10 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) + 0xa8;
            goto LAB_18002e41e;
          }
        }
        else if (uVar8 == 5) {
          iVar7 = _strnicmp(_Str1_01,"Range",5);
          if (iVar7 == 0) {
            lVar10 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) + 0x108;
            goto LAB_18002e41e;
          }
        }
        else {
          if (uVar8 != 0xd) {
            if (uVar8 == 7) goto LAB_18002e4bf;
            goto LAB_18002e4d9;
          }
          iVar7 = _strnicmp(_Str1_01,"Authorization",0xd);
          if (iVar7 == 0) {
            lVar10 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc);
            FUN_18000e230((char *)_Str1_00,uVar12,(longlong *)(param_1 + 0x60 + lVar10),
                          (undefined8 *)(param_1 + 0x78 + lVar10));
          }
        }
      }
      else if (uVar8 == 0xc) {
        iVar7 = _strnicmp(_Str1_01,"Content-Type",0xc);
        if (iVar7 == 0) {
          lVar10 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) + 0xc0;
          goto LAB_18002e41e;
        }
      }
      else if (uVar8 == 0x10) {
        iVar7 = _strnicmp(_Str1_01,"Content-Encoding",0x10);
        if (iVar7 == 0) {
          ppcVar17 = (char **)(param_1 + 0x128);
LAB_18002e421:
          if (ppcVar17 != (char **)0x0) {
LAB_18002e42a:
            *(char *)(ppcVar17 + 2) = local_res10;
            if (((int)uVar12 < 1) ||
               ((*(uint *)((longlong)ppcVar17 + 0xc) < uVar12 + 1 &&
                (uVar8 = FUN_180005e30(ppcVar17,uVar12 + 1), uVar8 == 0)))) {
              *(undefined4 *)(ppcVar17 + 1) = 0;
              **ppcVar17 = '\0';
            }
            else {
              pcVar13 = *ppcVar17;
              *(uint *)(ppcVar17 + 1) = uVar12;
              pcVar13[uVar12] = '\0';
              memcpy(pcVar13,_Str1_00,(ulonglong)uVar12);
            }
          }
        }
      }
      else if (uVar8 == 0x13) {
        iVar7 = _strnicmp(_Str1_01,"Content-Disposition",0x13);
        if (iVar7 == 0) {
          ppcVar17 = (char **)(param_1 + 0x140);
          goto LAB_18002e421;
        }
      }
      else if (uVar8 == 0xe) {
        iVar7 = _strnicmp(_Str1_01,"Content-Length",0xe);
        if (iVar7 == 0) {
          ppcVar17 = (char **)(param_1 + 0x158);
          goto LAB_18002e421;
        }
      }
      else if (uVar8 == 8) {
        iVar7 = _strnicmp(_Str1_01,"Location",8);
        if (iVar7 == 0) {
          lVar10 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) + 0x30;
          goto LAB_18002e41e;
        }
      }
      else if (uVar8 == 0xd) {
        iVar7 = _strnicmp(_Str1_01,"Content-Range",0xd);
        if (iVar7 == 0) {
          lVar10 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) + 0x120;
          goto LAB_18002e41e;
        }
      }
      else if ((uVar8 == 0x11) && (iVar7 = _strnicmp(_Str1_01,"Transfer-Encoding",0x11), iVar7 == 0)
              ) {
        ppcVar17 = &local_78;
        goto LAB_18002e42a;
      }
    }
LAB_18002e52a:
    _Str1_01 = _Str1_01 + uVar6;
    uVar9 = uVar9 - uVar6;
  }
LAB_18002dfb8:
  if (param_3 == '\0') {
    plVar18 = FUN_18000d720((longlong *)&local_60,
                            (undefined8 *)
                            ((longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) + 0xa8 + param_1),
                            "charset",(byte *)0x0,'\x01');
    _strlwr((char *)*plVar18);
    plVar16 = (longlong *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xa0 + param_1);
    if ((undefined2 *)*plVar16 != &DAT_1800847c4) {
      free((undefined2 *)*plVar16);
    }
    *(char *)(plVar16 + 2) = (char)plVar18[2];
    iVar7 = *(int *)((longlong)plVar18 + 0xc);
    *(int *)((longlong)plVar16 + 0xc) = iVar7;
    if (iVar7 == 0) {
      *plVar16 = (longlong)&DAT_1800847c4;
      plVar16[1] = 0;
    }
    else {
      *plVar16 = *plVar18;
      *(int *)(plVar16 + 1) = (int)plVar18[1];
      plVar18[1] = 0;
      *plVar18 = (longlong)&DAT_1800847c4;
    }
    uVar11 = 0;
    if (local_60 != &DAT_1800847c4) {
      free(local_60);
      uVar11 = extraout_RAX_00;
    }
  }
  else {
    lVar10 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc);
    if (*(int *)(param_1 + 0xe0 + lVar10) == 0) {
      uVar9 = *(uint *)(lVar10 + 200 + param_1);
      _Src = *(void **)(lVar10 + 0xc0 + param_1);
      plVar18 = (longlong *)(param_1 + 0xd8 + lVar10);
      *(undefined1 *)(plVar18 + 2) = *(undefined1 *)(lVar10 + 0xd0 + param_1);
      if (((int)uVar9 < 1) ||
         ((*(uint *)((longlong)plVar18 + 0xc) < uVar9 + 1 &&
          (uVar6 = FUN_180005e30(plVar18,uVar9 + 1), uVar6 == 0)))) {
        *(undefined4 *)(plVar18 + 1) = 0;
        *(undefined1 *)*plVar18 = 0;
      }
      else {
        _Dst = (void *)*plVar18;
        *(uint *)(plVar18 + 1) = uVar9;
        *(undefined1 *)((ulonglong)uVar9 + (longlong)_Dst) = 0;
        memcpy(_Dst,_Src,(ulonglong)uVar9);
      }
      bVar5 = FUN_18000d670(plVar18);
      if (bVar5) {
        _strlwr(*(char **)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) + 0xd8 + param_1));
      }
    }
    plVar18 = FUN_18000d720((longlong *)&local_60,
                            (undefined8 *)
                            ((longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) + 0xc0 + param_1),
                            "charset",(byte *)0x0,'\x01');
    _strlwr((char *)*plVar18);
    plVar16 = (longlong *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) + 0xf0 + param_1);
    if ((undefined2 *)*plVar16 != &DAT_1800847c4) {
      free((undefined2 *)*plVar16);
    }
    *(char *)(plVar16 + 2) = (char)plVar18[2];
    iVar7 = *(int *)((longlong)plVar18 + 0xc);
    *(int *)((longlong)plVar16 + 0xc) = iVar7;
    if (iVar7 == 0) {
      *plVar16 = (longlong)&DAT_1800847c4;
      plVar16[1] = 0;
      uVar9 = 0;
    }
    else {
      *plVar16 = *plVar18;
      uVar9 = *(uint *)(plVar18 + 1);
      *(uint *)(plVar16 + 1) = uVar9;
      *plVar18 = (longlong)&DAT_1800847c4;
      plVar18[1] = 0;
    }
    uVar11 = (ulonglong)uVar9;
    if (local_60 != &DAT_1800847c4) {
      free(local_60);
      uVar11 = extraout_RAX;
    }
    if (*(byte *)(param_1 + 0xb0) < 5) {
      if ((*(longlong *)(param_1 + 0x70) == 0) ||
         (uVar11 = *(ulonglong *)(param_1 + 8),
         *(int *)((longlong)*(int *)(uVar11 + 0xc) + 0x110 + param_1) == 0)) {
        uVar11 = (ulonglong)*(int *)(*(longlong *)(param_1 + 8) + 0xc);
        if (*(int *)(uVar11 + 0x128 + param_1) == 0) {
          if ((*(longlong *)(param_1 + 0x70) == 0) && (*(int *)(param_1 + 0x160) != 0)) {
            lVar10 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc);
            if (*(int *)(lVar10 + 0xe0 + param_1) == 0x14) {
              iVar7 = _strnicmp(*(char **)(lVar10 + 0xd8 + param_1),"multipart/byteranges",0x14);
              uVar11 = CONCAT44(extraout_var,iVar7);
              if (iVar7 == 0) goto LAB_18002e6ea;
            }
            if ((int)local_70 == 7) {
              iVar7 = strncmp(_Str1,"chunked",7);
              uVar11 = CONCAT44(extraout_var_00,iVar7);
              if (iVar7 == 0) goto LAB_18002e6ea;
            }
            iVar7 = FUN_18000f6c0(*(byte **)(param_1 + 0x158),(longlong *)(param_1 + 0x70),
                                  *(uint *)(param_1 + 0x160));
            uVar11 = CONCAT44(extraout_var_01,iVar7);
          }
        }
        else {
          uVar11 = FUN_18002e730(param_1,(longlong *)(param_1 + 0x70));
        }
      }
    }
  }
LAB_18002e6ea:
  if (_Str1 != (char *)&DAT_1800847c4) {
    free(_Str1);
    uVar11 = extraout_RAX_01;
  }
  return CONCAT71((int7)(uVar11 >> 8),1);
}


// rea decompile_all
// name: FUN_18002e930
// address: 0x18002e930
// body: available
// range: 0x18002e930-0x18002f3ba inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_18002e930(longlong param_1,longlong *param_2,char param_3)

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
  undefined4 uVar8;
  int iVar9;
  ulonglong in_RAX;
  undefined8 *_Dst_00;
  longlong lVar10;
  ulonglong extraout_RAX;
  ulonglong uVar11;
  undefined4 extraout_var;
  undefined4 extraout_var_00;
  undefined4 extraout_var_01;
  ulonglong extraout_RAX_00;
  ulonglong extraout_RAX_01;
  uint uVar12;
  undefined8 *_Memory;
  char *pcVar13;
  undefined1 uVar14;
  undefined8 *puVar15;
  uint uVar16;
  longlong *plVar17;
  char **ppcVar18;
  byte *_Str1_00;
  longlong *plVar19;
  char *_Str1_01;
  char local_res10;
  undefined8 *local_a8;
  undefined8 local_a0;
  ushort local_98;
  uint local_90;
  LPCWSTR local_88;
  undefined8 local_80;
  undefined2 local_78;
  char *local_70;
  undefined8 local_68;
  undefined2 local_60;
  undefined8 *local_58;
  int local_50;
  
  if ((int)param_2[1] == 0) {
    return in_RAX & 0xffffffffffffff00;
  }
  local_res10 = (char)param_2[2];
  if (local_res10 == '\x01') {
    uVar16 = 0;
    uVar6 = FUN_180006cd0(param_2,10,0,0xffffffff,'\0');
    while ((-1 < (int)uVar6 &&
           ((((int)uVar16 < 0 || (*(uint *)(param_2 + 1) < uVar16 + 0xd)) ||
            (iVar7 = _strnicmp((char *)((longlong)(int)uVar16 + *param_2),"Content-Type:",0xd),
            iVar7 != 0))))) {
      uVar16 = uVar6 + 1;
      uVar6 = FUN_180006cd0(param_2,10,uVar16,0xffffffff,'\0');
    }
    if (-1 < (int)uVar6) {
      uVar12 = (int)param_2[1] - (uVar16 + 0xd);
      if (((int)uVar12 < 0) || (uVar12 <= uVar6)) {
        uVar6 = uVar12;
      }
      lVar10 = *param_2;
      local_98 = (ushort)*(byte *)(param_2 + 2);
      if ((int)uVar6 < 1) {
LAB_18002ea8e:
        local_a0 = 0;
        _Dst_00 = &DAT_180089844;
        local_a8 = &DAT_180089844;
      }
      else {
        local_a0._4_4_ = uVar6 + 0x10;
        _Dst_00 = malloc((ulonglong)(uVar6 + 0x10));
        if (_Dst_00 == (undefined8 *)0x0) goto LAB_18002ea8e;
        local_a0 = CONCAT44(local_a0._4_4_,uVar6);
        *(undefined1 *)((longlong)_Dst_00 + (ulonglong)uVar6) = 0;
        local_a8 = _Dst_00;
        memcpy(_Dst_00,(void *)((int)(uVar16 + 0xd) + lVar10),(ulonglong)uVar6);
      }
      FUN_18000d840((longlong *)&local_58,&local_a8,"charset",(byte *)0x0,'\x01');
      if (local_50 != 0) {
        local_88 = (LPCWSTR)&DAT_180089844;
        local_80 = 0;
        local_78 = 0xff;
        FUN_1800060d0(param_2,(longlong *)&local_88,&local_58);
        pWVar4 = local_88;
        local_a8 = &DAT_180089844;
        local_a0 = 0;
        local_98 = 2;
        FUN_1800063b0((longlong *)&local_a8,local_88,(uint)local_80,(byte)local_78,0);
        if ((undefined8 *)*param_2 != &DAT_180089844) {
          free((undefined8 *)*param_2);
        }
        *(undefined1 *)(param_2 + 2) = (undefined1)local_98;
        *(uint *)((longlong)param_2 + 0xc) = local_a0._4_4_;
        if (local_a0._4_4_ == 0) {
          uVar8 = 0;
          *(undefined4 *)((longlong)param_2 + 0xc) = 0;
          puVar15 = &DAT_180089844;
          _Memory = local_a8;
        }
        else {
          _Memory = &DAT_180089844;
          puVar15 = local_a8;
          uVar8 = (undefined4)local_a0;
        }
        *param_2 = (longlong)puVar15;
        *(undefined4 *)(param_2 + 1) = uVar8;
        if (_Memory != &DAT_180089844) {
          free(_Memory);
        }
        if (pWVar4 != (LPCWSTR)&DAT_180089844) {
          free(pWVar4 + -2);
        }
      }
      if (local_58 != &DAT_180089844) {
        free(local_58);
      }
      if (_Dst_00 != &DAT_180089844) {
        free(_Dst_00);
      }
    }
    *(undefined1 *)(param_2 + 2) = 2;
    local_res10 = '\x02';
  }
  _Str1_01 = (char *)*param_2;
  local_90 = *(uint *)(param_2 + 1);
  local_70 = (char *)&DAT_180089844;
  local_68 = 0;
  local_60 = 0;
  while( true ) {
    _Str1 = local_70;
    pcVar13 = _Str1_01;
    while( true ) {
      if (_Str1_01 + local_90 <= pcVar13) goto LAB_18002ebf3;
      if (*pcVar13 == '\n') break;
      pcVar13 = pcVar13 + 1;
    }
    iVar7 = (int)_Str1_01;
    uVar16 = ((int)pcVar13 - iVar7) + 1;
    if (uVar16 == 0) break;
    for (pcVar13 = _Str1_01; pcVar13 < _Str1_01 + uVar16; pcVar13 = pcVar13 + 1) {
      if (*pcVar13 == ':') {
        uVar6 = (int)pcVar13 - iVar7;
        goto LAB_18002ed56;
      }
    }
    uVar6 = 0xffffffff;
LAB_18002ed56:
    if (-1 < (int)uVar6) {
      _Str1_00 = (byte *)(_Str1_01 + (ulonglong)uVar6 + 1);
      bVar2 = *(byte *)(&DAT_18006e420 + *_Str1_00);
      while ((bVar2 & 1) != 0) {
        pbVar1 = _Str1_00 + 1;
        _Str1_00 = _Str1_00 + 1;
        bVar2 = *(byte *)(&DAT_18006e420 + *pbVar1);
      }
      pbVar1 = (byte *)(_Str1_01 + uVar16);
      do {
        pbVar3 = pbVar1;
        if (pbVar3 <= _Str1_00) break;
        pbVar1 = pbVar3 + -1;
      } while ((*(byte *)(&DAT_18006e420 + pbVar3[-1]) & 1) != 0);
      uVar12 = (int)pbVar3 - (int)_Str1_00;
      if (param_3 == '\0') {
        if (uVar6 == 4) {
          iVar7 = _strnicmp(_Str1_01,"Host",4);
          if (iVar7 == 0) {
            ppcVar18 = (char **)(param_1 + 0x100);
            goto LAB_18002f0aa;
          }
        }
        else if (uVar6 == 7) {
          iVar7 = _strnicmp(_Str1_01,"Referer",7);
          if (iVar7 == 0) {
            lVar10 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) + 0x18;
LAB_18002f0a7:
            ppcVar18 = (char **)(lVar10 + param_1);
            goto LAB_18002f0aa;
          }
LAB_18002f148:
          iVar7 = _strnicmp(_Str1_01,"Purpose",7);
          if (iVar7 != 0) {
LAB_18002f162:
            if ((uVar6 != 0xb) || (iVar7 = _strnicmp(_Str1_01,"Sec-Purpose",0xb), iVar7 != 0))
            goto LAB_18002f1b3;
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
        else if (uVar6 == 6) {
          iVar7 = _strnicmp(_Str1_01,"Cookie",6);
          if (iVar7 == 0) {
            lVar10 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) + 0x48;
            goto LAB_18002f0a7;
          }
        }
        else if (uVar6 == 10) {
          iVar7 = _strnicmp(_Str1_01,"User-Agent",10);
          if (iVar7 == 0) {
            lVar10 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) + 0x90;
            goto LAB_18002f0a7;
          }
        }
        else if (uVar6 == 0xc) {
          iVar7 = _strnicmp(_Str1_01,"Content-Type",0xc);
          if (iVar7 == 0) {
            lVar10 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) + 0xa8;
            goto LAB_18002f0a7;
          }
        }
        else if (uVar6 == 0x10) {
          iVar9 = _strnicmp(_Str1_01,"Content-Encoding",0x10);
          if (iVar9 == 0) {
            lVar10 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc);
            ppcVar18 = (char **)(param_1 + 0xc0 + lVar10);
            *(int *)(lVar10 + 0x180 + param_1) = iVar7 - (int)*param_2;
            goto LAB_18002f0aa;
          }
        }
        else if (uVar6 == 5) {
          iVar7 = _strnicmp(_Str1_01,"Range",5);
          if (iVar7 == 0) {
            lVar10 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) + 0x120;
            goto LAB_18002f0a7;
          }
        }
        else {
          if (uVar6 != 0xd) {
            if (uVar6 == 7) goto LAB_18002f148;
            goto LAB_18002f162;
          }
          iVar7 = _strnicmp(_Str1_01,"Authorization",0xd);
          if (iVar7 == 0) {
            lVar10 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc);
            FUN_18000e350((char *)_Str1_00,uVar12,(longlong *)(param_1 + 0x60 + lVar10),
                          (undefined8 *)(param_1 + 0x78 + lVar10));
          }
        }
      }
      else if (uVar6 == 0xc) {
        iVar7 = _strnicmp(_Str1_01,"Content-Type",0xc);
        if (iVar7 == 0) {
          lVar10 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) + 0xd8;
          goto LAB_18002f0a7;
        }
      }
      else if (uVar6 == 0x10) {
        iVar7 = _strnicmp(_Str1_01,"Content-Encoding",0x10);
        if (iVar7 == 0) {
          ppcVar18 = (char **)(param_1 + 0x128);
LAB_18002f0aa:
          if (ppcVar18 != (char **)0x0) {
LAB_18002f0b3:
            *(char *)(ppcVar18 + 2) = local_res10;
            if (((int)uVar12 < 1) ||
               ((*(uint *)((longlong)ppcVar18 + 0xc) < uVar12 + 1 &&
                (uVar6 = FUN_180006060(ppcVar18,uVar12 + 1), uVar6 == 0)))) {
              *(undefined4 *)(ppcVar18 + 1) = 0;
              **ppcVar18 = '\0';
            }
            else {
              pcVar13 = *ppcVar18;
              *(uint *)(ppcVar18 + 1) = uVar12;
              pcVar13[uVar12] = '\0';
              memcpy(pcVar13,_Str1_00,(ulonglong)uVar12);
            }
          }
        }
      }
      else if (uVar6 == 0x13) {
        iVar7 = _strnicmp(_Str1_01,"Content-Disposition",0x13);
        if (iVar7 == 0) {
          ppcVar18 = (char **)(param_1 + 0x140);
          goto LAB_18002f0aa;
        }
      }
      else if (uVar6 == 0xe) {
        iVar7 = _strnicmp(_Str1_01,"Content-Length",0xe);
        if (iVar7 == 0) {
          ppcVar18 = (char **)(param_1 + 0x158);
          goto LAB_18002f0aa;
        }
      }
      else if (uVar6 == 8) {
        iVar7 = _strnicmp(_Str1_01,"Location",8);
        if (iVar7 == 0) {
          lVar10 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) + 0x30;
          goto LAB_18002f0a7;
        }
      }
      else if (uVar6 == 0xd) {
        iVar7 = _strnicmp(_Str1_01,"Content-Range",0xd);
        if (iVar7 == 0) {
          lVar10 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) + 0x138;
          goto LAB_18002f0a7;
        }
      }
      else if ((uVar6 == 0x11) && (iVar7 = _strnicmp(_Str1_01,"Transfer-Encoding",0x11), iVar7 == 0)
              ) {
        ppcVar18 = &local_70;
        goto LAB_18002f0b3;
      }
    }
LAB_18002f1b3:
    _Str1_01 = _Str1_01 + uVar16;
    local_90 = local_90 - uVar16;
  }
LAB_18002ebf3:
  if (param_3 == '\0') {
    plVar19 = FUN_18000d840((longlong *)&local_58,
                            (undefined8 *)
                            ((longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) + 0xa8 + param_1),
                            "charset",(byte *)0x0,'\x01');
    _strlwr((char *)*plVar19);
    plVar17 = (longlong *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xa0 + param_1);
    if ((undefined8 *)*plVar17 != &DAT_180089844) {
      free((undefined8 *)*plVar17);
    }
    *(char *)(plVar17 + 2) = (char)plVar19[2];
    iVar7 = *(int *)((longlong)plVar19 + 0xc);
    *(int *)((longlong)plVar17 + 0xc) = iVar7;
    if (iVar7 == 0) {
      *plVar17 = (longlong)&DAT_180089844;
      plVar17[1] = 0;
      uVar16 = 0;
    }
    else {
      *plVar17 = *plVar19;
      uVar16 = *(uint *)(plVar19 + 1);
      *(uint *)(plVar17 + 1) = uVar16;
      *plVar19 = (longlong)&DAT_180089844;
      plVar19[1] = 0;
    }
    uVar11 = (ulonglong)uVar16;
    if (local_58 != &DAT_180089844) {
      free(local_58);
      uVar11 = extraout_RAX_00;
    }
  }
  else {
    lVar10 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc);
    if (*(int *)(param_1 + 0xf8 + lVar10) == 0) {
      uVar16 = *(uint *)(lVar10 + 0xe0 + param_1);
      _Src = *(void **)(lVar10 + 0xd8 + param_1);
      plVar19 = (longlong *)(param_1 + 0xf0 + lVar10);
      *(undefined1 *)(plVar19 + 2) = *(undefined1 *)(lVar10 + 0xe8 + param_1);
      if (((int)uVar16 < 1) ||
         ((*(uint *)((longlong)plVar19 + 0xc) < uVar16 + 1 &&
          (uVar6 = FUN_180006060(plVar19,uVar16 + 1), uVar6 == 0)))) {
        *(undefined4 *)(plVar19 + 1) = 0;
        *(undefined1 *)*plVar19 = 0;
      }
      else {
        _Dst = (void *)*plVar19;
        *(uint *)(plVar19 + 1) = uVar16;
        *(undefined1 *)((ulonglong)uVar16 + (longlong)_Dst) = 0;
        memcpy(_Dst,_Src,(ulonglong)uVar16);
      }
      bVar5 = FUN_18000d790(plVar19);
      if (bVar5) {
        _strlwr(*(char **)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) + 0xf0 + param_1));
      }
    }
    plVar19 = FUN_18000d840((longlong *)&local_58,
                            (undefined8 *)
                            ((longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) + 0xd8 + param_1),
                            "charset",(byte *)0x0,'\x01');
    _strlwr((char *)*plVar19);
    plVar17 = (longlong *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) + 0x108 + param_1);
    if ((undefined8 *)*plVar17 != &DAT_180089844) {
      free((undefined8 *)*plVar17);
    }
    *(char *)(plVar17 + 2) = (char)plVar19[2];
    iVar7 = *(int *)((longlong)plVar19 + 0xc);
    *(int *)((longlong)plVar17 + 0xc) = iVar7;
    if (iVar7 == 0) {
      *plVar17 = (longlong)&DAT_180089844;
      plVar17[1] = 0;
      uVar16 = 0;
    }
    else {
      *plVar17 = *plVar19;
      uVar16 = *(uint *)(plVar19 + 1);
      *(uint *)(plVar17 + 1) = uVar16;
      *plVar19 = (longlong)&DAT_180089844;
      plVar19[1] = 0;
    }
    uVar11 = (ulonglong)uVar16;
    if (local_58 != &DAT_180089844) {
      free(local_58);
      uVar11 = extraout_RAX;
    }
    if (*(byte *)(param_1 + 0xb0) < 5) {
      if ((*(longlong *)(param_1 + 0x70) == 0) ||
         (uVar11 = *(ulonglong *)(param_1 + 8),
         *(int *)((longlong)*(int *)(uVar11 + 0xc) + 0x128 + param_1) == 0)) {
        uVar11 = (ulonglong)*(int *)(*(longlong *)(param_1 + 8) + 0xc);
        if (*(int *)(uVar11 + 0x140 + param_1) == 0) {
          if ((*(longlong *)(param_1 + 0x70) == 0) && (*(int *)(param_1 + 0x160) != 0)) {
            lVar10 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc);
            if (*(int *)(lVar10 + 0xf8 + param_1) == 0x14) {
              iVar7 = _strnicmp(*(char **)(lVar10 + 0xf0 + param_1),"multipart/byteranges",0x14);
              uVar11 = CONCAT44(extraout_var,iVar7);
              if (iVar7 == 0) goto LAB_18002f376;
            }
            if ((int)local_68 == 7) {
              iVar7 = strncmp(_Str1,"chunked",7);
              uVar11 = CONCAT44(extraout_var_00,iVar7);
              if (iVar7 == 0) goto LAB_18002f376;
            }
            iVar7 = FUN_18000f3d0(*(byte **)(param_1 + 0x158),(longlong *)(param_1 + 0x70),
                                  *(uint *)(param_1 + 0x160));
            uVar11 = CONCAT44(extraout_var_01,iVar7);
          }
        }
        else {
          uVar11 = FUN_18002f3c0(param_1,(longlong *)(param_1 + 0x70));
        }
      }
    }
  }
LAB_18002f376:
  if (_Str1 != (char *)&DAT_180089844) {
    free(_Str1);
    uVar11 = extraout_RAX_01;
  }
  return CONCAT71((int7)(uVar11 >> 8),1);
}


// rea decompile_all
// name: FUN_180038310
// address: 0x180038310
// body: available
// range: 0x180038310-0x180039261 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180038310(longlong param_1)

{
  longlong *plVar1;
  longlong *plVar2;
  char cVar3;
  void *pvVar4;
  undefined4 uVar5;
  uint uVar6;
  int iVar7;
  int iVar8;
  uint uVar9;
  int iVar10;
  uint uVar11;
  uint uVar12;
  char *_Str1;
  undefined8 *puVar13;
  longlong lVar14;
  undefined2 *_Dst;
  BYTE *pBVar15;
  byte bVar16;
  byte *pbVar17;
  uint *puVar18;
  int *piVar19;
  ulonglong uVar20;
  uint uVar21;
  ulonglong uVar22;
  byte *pbVar23;
  bool bVar24;
  uint local_res8;
  undefined4 uStackX_c;
  int local_res10 [2];
  byte *local_res18;
  ulonglong local_res20;
  undefined1 in_stack_fffffffffffffe38;
  undefined7 in_stack_fffffffffffffe39;
  byte *local_1b8;
  undefined8 local_1b0;
  undefined2 local_1a8;
  undefined2 *local_1a0;
  undefined8 uStack_198;
  undefined4 local_190;
  byte local_188 [27];
  char local_16d;
  byte local_168 [50];
  char local_136;
  char local_130 [56];
  char local_f8 [56];
  char local_c0 [56];
  char local_88 [72];
  
  pbVar23 = (byte *)(*(longlong *)(param_1 + 0x60) + *(longlong *)(param_1 + 0x90));
  local_res20 = *(longlong *)(param_1 + 0x68) - *(longlong *)(param_1 + 0x90);
  cVar3 = *(char *)(param_1 + 0x38);
  uVar5 = local_190;
  while (local_res18 = pbVar23, cVar3 < '\x03') {
    local_190._2_2_ = (undefined2)((uint)uVar5 >> 0x10);
    pbVar17 = pbVar23;
    while( true ) {
      if (pbVar23 + (local_res20 & 0xffffffff) <= pbVar17) goto LAB_18003838d;
      if (*pbVar17 == 10) break;
      pbVar17 = pbVar17 + 1;
    }
    uVar12 = ((int)pbVar17 - (int)pbVar23) + 1;
    if (uVar12 == 0) break;
    local_190 = uVar5;
    if (*(char *)(param_1 + 0x38) == '\x01') {
      uVar11 = 0;
      pbVar17 = pbVar23;
      if (uVar12 != 0) {
        do {
          if (((&DAT_18006a4d0)[(ulonglong)*pbVar17 * 4] & 1) != 0) break;
          uVar11 = uVar11 + 1;
          pbVar17 = pbVar17 + 1;
        } while (uVar11 < uVar12);
      }
      uVar6 = 0xffffffff;
      if (uVar11 != 0) {
        uVar6 = uVar11;
      }
      if ((int)uVar6 < 1) goto LAB_180038aae;
      if (uVar6 == 3) {
        iVar10 = _strnicmp((char *)pbVar23,"GET",3);
        if (iVar10 != 0) goto LAB_180038aae;
        *(undefined4 *)(param_1 + 0xbc) = 0;
      }
      else if ((uVar6 != 4) || (iVar10 = _strnicmp((char *)pbVar23,"POST",4), iVar10 != 0))
      goto LAB_180038aae;
      pbVar17 = pbVar23 + uVar6;
      uVar11 = uVar6;
      while ((uVar11 < uVar12 && (((&DAT_18006a4d0)[(ulonglong)*pbVar17 * 4] & 1) != 0))) {
        uVar11 = uVar11 + 1;
        pbVar17 = pbVar17 + 1;
      }
      uVar21 = 0xffffffff;
      if (uVar6 < uVar11) {
        uVar21 = uVar11;
      }
      if ((int)uVar21 < 1) goto LAB_180038aae;
      pbVar17 = pbVar23 + uVar21;
      uVar11 = uVar21;
      while ((uVar11 < uVar12 && (((&DAT_18006a4d0)[(ulonglong)*pbVar17 * 4] & 1) == 0))) {
        uVar11 = uVar11 + 1;
        pbVar17 = pbVar17 + 1;
      }
      uVar6 = 0xffffffff;
      if (uVar21 < uVar11) {
        uVar6 = uVar11;
      }
      if ((int)uVar6 < 1) goto LAB_180038aae;
      puVar13 = (undefined8 *)(param_1 + 0xc0);
      uVar11 = uVar6 - uVar21;
      *(undefined1 *)(param_1 + 0xd0) = 2;
      if (((int)uVar11 < 1) ||
         ((*(uint *)(param_1 + 0xcc) < uVar11 + 1 &&
          (uVar9 = FUN_180005e30(puVar13,uVar11 + 1), uVar9 == 0)))) {
        *(undefined4 *)(param_1 + 200) = 0;
        *(undefined1 *)*puVar13 = 0;
      }
      else {
        pvVar4 = (void *)*puVar13;
        *(uint *)(param_1 + 200) = uVar11;
        *(undefined1 *)((ulonglong)uVar11 + (longlong)pvVar4) = 0;
        memcpy(pvVar4,pbVar23 + uVar21,(ulonglong)uVar11);
      }
      pbVar17 = local_res18;
      pbVar23 = local_res18 + uVar6;
      uVar11 = uVar6;
      while ((uVar11 < uVar12 && (((&DAT_18006a4d0)[(ulonglong)*pbVar23 * 4] & 1) != 0))) {
        uVar11 = uVar11 + 1;
        pbVar23 = pbVar23 + 1;
      }
      uVar22 = 0xffffffff;
      if (uVar6 < uVar11) {
        uVar22 = (ulonglong)uVar11;
      }
      if ((((int)uVar22 < 1) || (uVar12 - (int)uVar22 < 8)) ||
         (iVar10 = _strnicmp((char *)(local_res18 + uVar22),"HTTP/",5), iVar10 != 0))
      goto LAB_180038aae;
      *(undefined1 *)(param_1 + 0x38) = 2;
      local_res18 = pbVar17;
    }
    else if (*(char *)(param_1 + 0x38) == '\x02') {
      uVar11 = 0;
      pbVar17 = pbVar23;
      if (uVar12 != 0) {
        do {
          if (((&DAT_18006a4d0)[(ulonglong)*pbVar17 * 4] & 1) == 0) break;
          uVar11 = uVar11 + 1;
          pbVar17 = pbVar17 + 1;
        } while (uVar11 < uVar12);
      }
      uVar6 = 0xffffffff;
      if (uVar11 != 0) {
        uVar6 = uVar11;
      }
      local_res8 = uVar12;
      if (uVar6 == uVar12) {
        if (*(int *)(param_1 + 0xbc) == -1) goto LAB_180038aae;
        *(char *)(param_1 + 0x38) = (*(int *)(param_1 + 0xbc) == 0) + '\x03';
      }
      else {
        for (pbVar17 = pbVar23; pbVar17 < pbVar23 + uVar12; pbVar17 = pbVar17 + 1) {
          if (*pbVar17 == 0x3a) {
            uVar11 = (int)pbVar17 - (int)pbVar23;
            goto LAB_18003847b;
          }
        }
        uVar11 = 0xffffffff;
LAB_18003847b:
        if ((int)uVar11 < 0) goto LAB_180038aae;
        uVar22 = 0x34;
        FUN_18000fa30(&DAT_180075190,(longlong)local_130,0x34);
        FUN_18000fa30(&DAT_180075158,(longlong)local_f8,uVar22);
        FUN_18000fa30(&DAT_180075120,(longlong)local_c0,uVar22);
        FUN_18000fa30(&DAT_1800750e8,(longlong)local_88,uVar22);
        FUN_18000fa30(&DAT_1800750d0,(longlong)&local_1a0,0x11);
        FUN_18000fa30(&DAT_180075098,(longlong)local_168,0x34);
        FUN_18000fa30(&DAT_180075078,(longlong)local_188,0x1d);
        uVar6 = uVar11 + 1;
        if (((int)uVar11 < 1) || (_Str1 = malloc((ulonglong)(uVar11 + 0x10)), _Str1 == (char *)0x0))
        {
          _Str1 = (char *)&DAT_1800847c4;
          uVar11 = 0;
        }
        else {
          _Str1[uVar11] = '\0';
          memcpy(_Str1,pbVar23,(ulonglong)uVar11);
        }
        local_1a8 = 0;
        uVar12 = uVar12 - uVar6;
        if ((int)uVar12 < 1) {
LAB_180038599:
          local_1b8 = (byte *)&DAT_1800847c4;
          local_1b0 = 0;
        }
        else {
          local_1b0._4_4_ = uVar12 + 0x10;
          local_1b8 = malloc((ulonglong)(uVar12 + 0x10));
          if (local_1b8 == (byte *)0x0) goto LAB_180038599;
          local_1b0 = CONCAT44(local_1b0._4_4_,uVar12);
          local_1b8[uVar12] = 0;
          memcpy(local_1b8,pbVar23 + uVar6,(ulonglong)uVar12);
        }
        FUN_180006fb0((longlong *)&local_1b8);
        if (uVar11 == 10) {
          iVar10 = _strnicmp(_Str1,"Connection",10);
          pbVar23 = local_1b8;
          if (iVar10 == 0) {
            _strlwr((char *)local_1b8);
            iVar10 = FUN_180006bd0((longlong *)&local_1b8,(byte *)"upgrade",0,0xffffffff,
                                   CONCAT71(in_stack_fffffffffffffe39,in_stack_fffffffffffffe38),
                                   '\0');
            if (-1 < iVar10) {
              *(byte *)(param_1 + 0xb9) = *(byte *)(param_1 + 0xb9) | 1;
            }
          }
        }
        else if (uVar11 == 7) {
          iVar10 = _strnicmp(_Str1,"Upgrade",7);
          pbVar23 = local_1b8;
          if (iVar10 == 0) {
            _strlwr((char *)local_1b8);
            if (((uint)local_1b0 == 9) &&
               (iVar10 = strncmp((char *)pbVar23,"websocket",9), iVar10 == 0)) {
              *(byte *)(param_1 + 0xb9) = *(byte *)(param_1 + 0xb9) | 2;
            }
          }
        }
        else if (uVar11 == 0x15) {
          iVar10 = _strnicmp(_Str1,"Sec-WebSocket-Version",0x15);
          pbVar23 = local_1b8;
          if (((iVar10 == 0) && ((uint)local_1b0 == 2)) &&
             (iVar10 = strncmp((char *)local_1b8,"13",2), iVar10 == 0)) {
            *(byte *)(param_1 + 0xb9) = *(byte *)(param_1 + 0xb9) | 4;
          }
        }
        else if (uVar11 == 4) {
          iVar10 = _strnicmp(_Str1,"Host",4);
          pbVar23 = local_1b8;
          if ((iVar10 == 0) &&
             (((iVar10 = (uint)local_1b0, (uint)local_1b0 == 0xe &&
               (iVar7 = strncmp((char *)local_1b8,"127.0.0.1:1001",0xe), iVar7 == 0)) ||
              ((iVar10 == 0xc && (iVar10 = strncmp((char *)pbVar23,"0.1.0.1:1001",0xc), iVar10 == 0)
               ))))) {
            *(byte *)(param_1 + 0xb9) = *(byte *)(param_1 + 0xb9) | 8;
          }
        }
        else {
          iVar10 = 0;
          if (uVar11 == 6) {
            iVar7 = _strnicmp(_Str1,"Origin",6);
            pbVar23 = local_1b8;
            if (iVar7 == 0) {
              uVar12 = (uint)local_1b0;
              if (((uint)local_1b0 == 0x33) &&
                 ((((iVar7 = strncmp((char *)local_1b8,local_130,0x33), iVar7 == 0 ||
                    (iVar7 = strncmp((char *)pbVar23,local_f8,0x33), iVar7 == 0)) ||
                   (iVar7 = strncmp((char *)pbVar23,local_c0,0x33), iVar7 == 0)) ||
                  (iVar7 = strncmp((char *)pbVar23,local_88,0x33), iVar7 == 0)))) {
                *(byte *)(param_1 + 0xb9) = *(byte *)(param_1 + 0xb9) | 0x10;
                *(undefined1 *)(param_1 + 0x3f1) = 3;
              }
              else {
                uVar11 = 0x10;
                if (uStack_198._7_1_ == '\b') {
                  uVar11 = 0xe;
                  iVar10 = 2;
                }
                if (uVar11 <= uVar12) {
                  iVar7 = strncmp((char *)pbVar23,(char *)&local_1a0,(ulonglong)uVar11);
                  if ((iVar7 == 0) &&
                     (((iVar10 == 0 || (uVar11 == uVar12)) ||
                      (pbVar23[uVar11] == *(byte *)((longlong)&local_1a0 + (ulonglong)uVar11))))) {
                    *(byte *)(param_1 + 0xb9) = *(byte *)(param_1 + 0xb9) | 0x10;
                    *(undefined1 *)(param_1 + 0x3f1) = 2;
                    goto LAB_18003895f;
                  }
                }
                bVar24 = local_136 == '\b';
                uVar11 = 0x33;
                if (bVar24) {
                  uVar11 = 0x31;
                }
                if (uVar12 < uVar11) {
LAB_1800388c2:
                  bVar24 = local_16d != '\b';
                  uVar11 = 0x1c;
                  if (!bVar24) {
                    uVar11 = 0x1a;
                  }
                  if (uVar11 <= uVar12) {
                    iVar10 = strncmp((char *)pbVar23,(char *)local_188,(ulonglong)uVar11);
                    if ((iVar10 == 0) &&
                       (((bVar24 || (uVar11 == uVar12)) || (pbVar23[uVar11] == local_188[uVar11]))))
                    goto LAB_18003890f;
                  }
                }
                else {
                  iVar10 = strncmp((char *)pbVar23,(char *)local_168,(ulonglong)uVar11);
                  if ((iVar10 != 0) ||
                     (((bVar24 && (uVar11 != uVar12)) && (pbVar23[uVar11] != local_168[uVar11]))))
                  goto LAB_1800388c2;
LAB_18003890f:
                  *(byte *)(param_1 + 0xb9) = *(byte *)(param_1 + 0xb9) | 0x10;
                  *(undefined1 *)(param_1 + 0x3f1) = 4;
                }
              }
            }
          }
          else if (uVar11 == 0x16) {
            iVar10 = _strnicmp(_Str1,"Sec-WebSocket-Protocol",0x16);
            pbVar23 = local_1b8;
            if (iVar10 == 0) {
              puVar13 = (undefined8 *)(param_1 + 0xf8);
LAB_1800389ef:
              iVar10 = (uint)local_1b0;
              uVar22 = local_1b0 & 0xffffffff;
              *(undefined1 *)(puVar13 + 2) = (undefined1)local_1a8;
              if (((int)(uint)local_1b0 < 1) ||
                 ((*(uint *)((longlong)puVar13 + 0xc) < (uint)local_1b0 + 1 &&
                  (uVar12 = FUN_180005e30(puVar13,(uint)local_1b0 + 1), uVar12 == 0)))) {
                *(undefined4 *)(puVar13 + 1) = 0;
                *(undefined1 *)*puVar13 = 0;
                pbVar23 = local_1b8;
              }
              else {
                pbVar23 = local_1b8;
                pvVar4 = (void *)*puVar13;
                *(int *)(puVar13 + 1) = iVar10;
                *(undefined1 *)(uVar22 + (longlong)pvVar4) = 0;
                memcpy(pvVar4,local_1b8,uVar22);
              }
            }
          }
          else if (uVar11 == 0x11) {
            iVar10 = _strnicmp(_Str1,"Sec-WebSocket-Key",0x11);
            pbVar23 = local_1b8;
            if (iVar10 == 0) {
              puVar13 = (undefined8 *)(param_1 + 0x110);
              goto LAB_1800389ef;
            }
          }
          else if (uVar11 == 0xe) {
            iVar10 = _strnicmp(_Str1,"Content-Length",0xe);
            pbVar23 = local_1b8;
            if (iVar10 == 0) {
              puVar18 = (uint *)(param_1 + 0xbc);
              if (*puVar18 == 0xffffffff) {
                iVar10 = FUN_18000f650(local_1b8,(int *)puVar18,(uint)local_1b0,10);
                if ((iVar10 != 0) && (*puVar18 < 0x400001)) goto LAB_18003895f;
              }
              if (pbVar23 != (byte *)&DAT_1800847c4) {
                free(pbVar23);
              }
              if (_Str1 != (char *)&DAT_1800847c4) {
                free(_Str1);
              }
              goto LAB_180038aae;
            }
          }
          else {
            pbVar23 = local_1b8;
            if ((uVar11 == 0xf) &&
               (iVar7 = _strnicmp(_Str1,"X-IDM-ProcessId",0xf), pbVar23 = local_1b8, iVar7 == 0)) {
              local_res10[0] = 0;
              if (((uint)local_1b0 == 0) ||
                 (iVar8 = FUN_18000f650(local_1b8,local_res10,(uint)local_1b0,10),
                 iVar7 = local_res10[0], iVar8 == 0)) {
                iVar7 = iVar10;
              }
              *(int *)(param_1 + 0x3f4) = iVar7;
            }
          }
        }
LAB_18003895f:
        if (pbVar23 != (byte *)&DAT_1800847c4) {
          free(pbVar23);
        }
        uVar12 = local_res8;
        if (_Str1 != (char *)&DAT_1800847c4) {
          free(_Str1);
          uVar12 = local_res8;
        }
      }
    }
    pbVar23 = local_res18 + uVar12;
    local_res20 = local_res20 - uVar12;
    uVar5 = local_190;
    cVar3 = *(char *)(param_1 + 0x38);
  }
LAB_18003838d:
  lVar14 = *(longlong *)(param_1 + 0x68);
  *(ulonglong *)(param_1 + 0x90) = lVar14 - local_res20;
  if (*(char *)(param_1 + 0x38) == '\x03') {
    if (local_res20 != *(uint *)(param_1 + 0xbc)) {
      if (local_res20 <= *(uint *)(param_1 + 0xbc)) {
        return;
      }
      goto LAB_180038aae;
    }
    *(longlong *)(param_1 + 0x90) = lVar14;
    piVar19 = (int *)((*(longlong *)(param_1 + 0x60) - local_res20) + lVar14);
    *(undefined1 *)(param_1 + 0x38) = 4;
  }
  else {
    if (*(char *)(param_1 + 0x38) != '\x04') {
      return;
    }
    piVar19 = (int *)CONCAT44(uStackX_c,local_res8);
  }
  plVar1 = (longlong *)(param_1 + 0xc0);
  if (7 < *(uint *)(param_1 + 200)) {
    iVar10 = strncmp((char *)*plVar1,"/client/",8);
    if ((iVar10 == 0) && (*(int *)(param_1 + 0xbc) != 0)) {
      FUN_18000f650((byte *)(*plVar1 + 8),(int *)&local_res8,*(int *)(param_1 + 200) - 8,10);
      uVar11 = FUN_180006aa0(plVar1,0x3f,0,0xffffffff,'\0');
      uVar12 = local_res8;
      if (uVar11 < *(uint *)(param_1 + 200)) {
        *(uint *)(param_1 + 200) = uVar11;
        *(undefined1 *)((ulonglong)uVar11 + *plVar1) = 0;
      }
      puVar13 = FUN_180041e10(*(undefined8 **)(param_1 + 0x10),local_res8);
      if (puVar13 != (undefined8 *)0x0) {
        FUN_180039b00((longlong)puVar13,piVar19,*(uint *)(param_1 + 0xbc),param_1);
        return;
      }
      local_1b8 = (byte *)&DAT_1800847c4;
      local_1b0 = 0;
      local_1a8 = 0;
      FUN_180005e30(&local_1b8,0xc0);
      FUN_1800049e0((longlong *)&local_1b8,"HTTP/1.0 404 IDM Client %u Not Found\r\n",0,
                    (ulonglong)uVar12);
LAB_180038e28:
      FUN_180029ca0((longlong *)&local_1b8,
                    "Content-Type: text/plain\r\nContent-Length: %u\r\nAccess-Control-Allow-Origin: *\r\nCache-Control: no-cache\r\nPragma: no-cache\r\nConnection: close\r\n\r\n"
                    ,0x8e,0);
      pbVar23 = local_1b8;
      lVar14 = *(longlong *)(param_1 + 0x80);
      uVar20 = local_1b0 & 0xffffffff;
      uVar22 = uVar20 + lVar14;
      if ((uVar22 <= *(ulonglong *)(param_1 + 0x88)) ||
         ((lVar14 = FUN_180003280((undefined8 *)(param_1 + 0x78),uVar22), lVar14 != 0 &&
          (lVar14 = *(longlong *)(param_1 + 0x80), *(longlong *)(param_1 + 0x78) + lVar14 != 0)))) {
        memcpy((void *)(*(longlong *)(param_1 + 0x78) + lVar14),pbVar23,uVar20);
        *(ulonglong *)(param_1 + 0x80) = uVar22;
      }
      *(undefined1 *)(param_1 + 0x38) = 5;
      if (local_1b8 == (byte *)&DAT_1800847c4) {
        return;
      }
      free(local_1b8);
      return;
    }
    plVar2 = (longlong *)(param_1 + 0xc0);
    if ((7 < *(uint *)(param_1 + 200)) &&
       (iVar10 = strncmp((char *)*plVar1,"/status/",8), iVar10 == 0)) {
      uVar12 = FUN_180006aa0(plVar2,0x3f,0,0xffffffff,'\0');
      if (uVar12 < *(uint *)(param_1 + 200)) {
        *(uint *)(param_1 + 200) = uVar12;
        *(undefined1 *)((ulonglong)uVar12 + *plVar2) = 0;
      }
      FUN_180006ed0(plVar2,0,8);
      FUN_180006500(plVar2,0x2b,0x20);
      local_1b8 = (byte *)&DAT_1800847c4;
      local_1b0 = 0;
      local_1a8 = 0;
      if ((0 < *(int *)(param_1 + 200) + 0x9c) &&
         (uVar12 = *(int *)(param_1 + 200) + 0x9d, uVar12 != 0)) {
        FUN_180005e30(&local_1b8,uVar12);
      }
      FUN_1800049e0((longlong *)&local_1b8,"HTTP/1.0 %s\r\n",0,*(undefined8 *)(param_1 + 0xc0));
      goto LAB_180038e28;
    }
  }
  bVar16 = 1;
  if ((*(uint *)(DAT_180084840 + 0x119c) & 0x40000000) != 0) {
    bVar16 = 0x19;
  }
  if (((bVar16 | *(byte *)(param_1 + 0xb9)) != 0x1f) ||
     (iVar10 = FUN_180006bd0((longlong *)(param_1 + 0xf8),
                             (byte *)"plugin.v3.internetdownloadmanager.com",0,0xffffffff,
                             CONCAT71(in_stack_fffffffffffffe39,in_stack_fffffffffffffe38),'\0'),
     iVar10 < 0)) {
LAB_180038aae:
    FUN_180038260(param_1,'\x01');
    FUN_180037dc0(param_1);
    return;
  }
  uVar12 = *(uint *)(param_1 + 0x118);
  uVar22 = (ulonglong)uVar12;
  pvVar4 = *(void **)(param_1 + 0x110);
  local_190._0_2_ = (ushort)*(byte *)(param_1 + 0x120);
  if ((int)uVar12 < 1) {
LAB_180039046:
    uVar11 = 0;
    _Dst = &DAT_1800847c4;
    local_1a0 = &DAT_1800847c4;
    uStack_198 = 0;
    uVar22 = 0;
  }
  else {
    uVar11 = uVar12 + 0x10;
    uStack_198._4_4_ = uVar11;
    _Dst = malloc((ulonglong)uVar11);
    if (_Dst == (undefined2 *)0x0) goto LAB_180039046;
    uStack_198 = CONCAT44(uStack_198._4_4_,uVar12);
    *(undefined1 *)(uVar22 + (longlong)_Dst) = 0;
    local_1a0 = _Dst;
    memcpy(_Dst,pvVar4,uVar22);
  }
  uVar12 = (int)uVar22 + 0x25;
  if (uVar11 < uVar12) {
    uVar12 = FUN_180005e30(&local_1a0,uVar12);
    _Dst = local_1a0;
    if (uVar12 == 0) goto LAB_1800390aa;
    uVar22 = uStack_198 & 0xffffffff;
  }
  puVar13 = (undefined8 *)(uVar22 + (longlong)_Dst);
  uStack_198 = CONCAT44(uStack_198._4_4_,(int)uVar22 + 0x24);
  *(undefined1 *)((longlong)puVar13 + 0x24) = 0;
  *puVar13 = 0x3541464145383532;
  puVar13[1] = 0x37342d343139452d;
  puVar13[2] = 0x2d414335392d4144;
  puVar13[3] = 0x3843443042413543;
  *(undefined4 *)(puVar13 + 4) = 0x31314235;
LAB_1800390aa:
  pBVar15 = FUN_18000c090((BYTE *)&local_1b8,&local_1a0);
  local_1a0 = *(undefined2 **)pBVar15;
  uStack_198 = *(ulonglong *)(pBVar15 + 8);
  local_190 = *(undefined4 *)(pBVar15 + 0x10);
  FUN_18000e400((longlong *)&local_1b8,(byte *)&local_1a0,0x14,'\0');
  lVar14 = *(longlong *)(param_1 + 0x80);
  uVar22 = lVar14 + 0xa0;
  if ((uVar22 <= *(ulonglong *)(param_1 + 0x88)) ||
     ((lVar14 = FUN_180003280((undefined8 *)(param_1 + 0x78),uVar22), lVar14 != 0 &&
      (lVar14 = *(longlong *)(param_1 + 0x80), *(longlong *)(param_1 + 0x78) + lVar14 != 0)))) {
    builtin_strncpy((char *)(*(longlong *)(param_1 + 0x78) + lVar14),
                    "HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Protocol: plugin.v3.internetdownloadmanager.com\r\nSec-WebSocket-Accept: "
                    ,0xa0);
    *(ulonglong *)(param_1 + 0x80) = uVar22;
  }
  pbVar23 = local_1b8;
  lVar14 = *(longlong *)(param_1 + 0x80);
  uVar20 = local_1b0 & 0xffffffff;
  uVar22 = uVar20 + lVar14;
  if ((uVar22 <= *(ulonglong *)(param_1 + 0x88)) ||
     ((lVar14 = FUN_180003280((undefined8 *)(param_1 + 0x78),uVar22), lVar14 != 0 &&
      (lVar14 = *(longlong *)(param_1 + 0x80), *(longlong *)(param_1 + 0x78) + lVar14 != 0)))) {
    memcpy((void *)(*(longlong *)(param_1 + 0x78) + lVar14),pbVar23,uVar20);
    *(ulonglong *)(param_1 + 0x80) = uVar22;
  }
  lVar14 = *(longlong *)(param_1 + 0x80);
  uVar22 = lVar14 + 4;
  if ((uVar22 <= *(ulonglong *)(param_1 + 0x88)) ||
     ((lVar14 = FUN_180003280((undefined8 *)(param_1 + 0x78),uVar22), lVar14 != 0 &&
      (lVar14 = *(longlong *)(param_1 + 0x80), *(longlong *)(param_1 + 0x78) + lVar14 != 0)))) {
    *(undefined4 *)(lVar14 + *(longlong *)(param_1 + 0x78)) = 0xa0d0a0d;
    *(ulonglong *)(param_1 + 0x80) = uVar22;
  }
  *(undefined1 *)(param_1 + 0x38) = 6;
  if (pbVar23 != (byte *)&DAT_1800847c4) {
    free(pbVar23);
  }
  if (_Dst != &DAT_1800847c4) {
    free(_Dst);
  }
  return;
}


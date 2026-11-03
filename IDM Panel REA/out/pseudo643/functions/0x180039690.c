// rea decompile_all
// name: FUN_180039690
// address: 0x180039690
// body: available
// range: 0x180039690-0x18003a580 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180039690(longlong *param_1)

{
  longlong *plVar1;
  char cVar2;
  void *pvVar3;
  undefined4 uVar4;
  uint uVar5;
  int iVar6;
  int iVar7;
  uint uVar8;
  int iVar9;
  uint uVar10;
  uint uVar11;
  char *_Str1;
  longlong *plVar12;
  longlong lVar13;
  undefined8 *_Dst;
  BYTE *pBVar14;
  size_t sVar15;
  byte bVar16;
  byte *pbVar17;
  undefined8 *puVar18;
  uint *puVar19;
  int *piVar20;
  ulonglong uVar21;
  uint uVar22;
  ulonglong uVar23;
  byte *pbVar24;
  bool bVar25;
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
  undefined8 *local_1a0;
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
  
  pbVar24 = (byte *)(param_1[0x86] + param_1[0x8c]);
  local_res20 = param_1[0x87] - param_1[0x8c];
  cVar2 = (char)param_1[0x82];
  uVar4 = local_190;
  while (local_res18 = pbVar24, cVar2 < '\x03') {
    local_190._2_2_ = (undefined2)((uint)uVar4 >> 0x10);
    pbVar17 = pbVar24;
    while( true ) {
      if (pbVar24 + (local_res20 & 0xffffffff) <= pbVar17) goto LAB_18003970d;
      if (*pbVar17 == 10) break;
      pbVar17 = pbVar17 + 1;
    }
    uVar11 = ((int)pbVar17 - (int)pbVar24) + 1;
    if (uVar11 == 0) break;
    local_190 = uVar4;
    if ((char)param_1[0x82] == '\x01') {
      uVar10 = 0;
      pbVar17 = pbVar24;
      if (uVar11 != 0) {
        do {
          if ((*(byte *)(&DAT_18006e420 + *pbVar17) & 1) != 0) break;
          uVar10 = uVar10 + 1;
          pbVar17 = pbVar17 + 1;
        } while (uVar10 < uVar11);
      }
      uVar5 = 0xffffffff;
      if (uVar10 != 0) {
        uVar5 = uVar10;
      }
      if ((int)uVar5 < 1) goto LAB_180039e42;
      if (uVar5 == 3) {
        iVar9 = _strnicmp((char *)pbVar24,"GET",3);
        if (iVar9 != 0) goto LAB_180039e42;
        *(undefined4 *)((longlong)param_1 + 0x48c) = 0;
      }
      else if ((uVar5 != 4) || (iVar9 = _strnicmp((char *)pbVar24,"POST",4), iVar9 != 0))
      goto LAB_180039e42;
      pbVar17 = pbVar24 + uVar5;
      uVar10 = uVar5;
      while ((uVar10 < uVar11 && ((*(byte *)(&DAT_18006e420 + *pbVar17) & 1) != 0))) {
        uVar10 = uVar10 + 1;
        pbVar17 = pbVar17 + 1;
      }
      uVar22 = 0xffffffff;
      if (uVar5 < uVar10) {
        uVar22 = uVar10;
      }
      if ((int)uVar22 < 1) goto LAB_180039e42;
      pbVar17 = pbVar24 + uVar22;
      uVar10 = uVar22;
      while ((uVar10 < uVar11 && ((*(byte *)(&DAT_18006e420 + *pbVar17) & 1) == 0))) {
        uVar10 = uVar10 + 1;
        pbVar17 = pbVar17 + 1;
      }
      uVar5 = 0xffffffff;
      if (uVar22 < uVar10) {
        uVar5 = uVar10;
      }
      if ((int)uVar5 < 1) goto LAB_180039e42;
      plVar12 = param_1 + 0x92;
      uVar10 = uVar5 - uVar22;
      *(undefined1 *)(param_1 + 0x94) = 2;
      if (((int)uVar10 < 1) ||
         ((*(uint *)((longlong)param_1 + 0x49c) < uVar10 + 1 &&
          (uVar8 = FUN_180006060(plVar12,uVar10 + 1), uVar8 == 0)))) {
        *(undefined4 *)(param_1 + 0x93) = 0;
        *(undefined1 *)*plVar12 = 0;
      }
      else {
        pvVar3 = (void *)*plVar12;
        *(uint *)(param_1 + 0x93) = uVar10;
        *(undefined1 *)((ulonglong)uVar10 + (longlong)pvVar3) = 0;
        memcpy(pvVar3,pbVar24 + uVar22,(ulonglong)uVar10);
      }
      pbVar17 = local_res18;
      pbVar24 = local_res18 + uVar5;
      uVar10 = uVar5;
      while ((uVar10 < uVar11 && ((*(byte *)(&DAT_18006e420 + *pbVar24) & 1) != 0))) {
        uVar10 = uVar10 + 1;
        pbVar24 = pbVar24 + 1;
      }
      uVar23 = 0xffffffff;
      if (uVar5 < uVar10) {
        uVar23 = (ulonglong)uVar10;
      }
      if ((((int)uVar23 < 1) || (uVar11 - (int)uVar23 < 8)) ||
         (iVar9 = _strnicmp((char *)(local_res18 + uVar23),"HTTP/",5), iVar9 != 0))
      goto LAB_180039e42;
      *(undefined1 *)(param_1 + 0x82) = 2;
      local_res18 = pbVar17;
    }
    else if ((char)param_1[0x82] == '\x02') {
      uVar10 = 0;
      pbVar17 = pbVar24;
      if (uVar11 != 0) {
        do {
          if ((*(byte *)(&DAT_18006e420 + *pbVar17) & 1) == 0) break;
          uVar10 = uVar10 + 1;
          pbVar17 = pbVar17 + 1;
        } while (uVar10 < uVar11);
      }
      uVar5 = 0xffffffff;
      if (uVar10 != 0) {
        uVar5 = uVar10;
      }
      local_res8 = uVar11;
      if (uVar5 == uVar11) {
        if (*(int *)((longlong)param_1 + 0x48c) == -1) goto LAB_180039e42;
        *(char *)(param_1 + 0x82) = (*(int *)((longlong)param_1 + 0x48c) == 0) + '\x03';
      }
      else {
        for (pbVar17 = pbVar24; pbVar17 < pbVar24 + uVar11; pbVar17 = pbVar17 + 1) {
          if (*pbVar17 == 0x3a) {
            uVar10 = (int)pbVar17 - (int)pbVar24;
            goto LAB_18003980a;
          }
        }
        uVar10 = 0xffffffff;
LAB_18003980a:
        if ((int)uVar10 < 0) goto LAB_180039e42;
        uVar23 = 0x34;
        FUN_18000fb30(&DAT_180079d28,(longlong)local_130,0x34);
        FUN_18000fb30(&DAT_180079cf0,(longlong)local_f8,uVar23);
        FUN_18000fb30(&DAT_180079cb8,(longlong)local_c0,uVar23);
        FUN_18000fb30(&DAT_180079c80,(longlong)local_88,uVar23);
        FUN_18000fb30(&DAT_180079c68,(longlong)&local_1a0,0x11);
        FUN_18000fb30(&DAT_180079c30,(longlong)local_168,0x34);
        FUN_18000fb30(&DAT_180079c10,(longlong)local_188,0x1d);
        if (((int)uVar10 < 1) || (_Str1 = malloc((ulonglong)(uVar10 + 0x10)), _Str1 == (char *)0x0))
        {
          _Str1 = (char *)&DAT_180089844;
          uVar5 = 0;
        }
        else {
          _Str1[uVar10] = '\0';
          memcpy(_Str1,pbVar24,(ulonglong)uVar10);
          uVar5 = uVar10;
        }
        local_1a8 = 0;
        uVar11 = uVar11 - (uVar10 + 1);
        if ((int)uVar11 < 1) {
LAB_18003992a:
          local_1b8 = (byte *)&DAT_180089844;
          local_1b0 = 0;
        }
        else {
          local_1b0._4_4_ = uVar11 + 0x10;
          local_1b8 = malloc((ulonglong)(uVar11 + 0x10));
          if (local_1b8 == (byte *)0x0) goto LAB_18003992a;
          local_1b0 = CONCAT44(local_1b0._4_4_,uVar11);
          local_1b8[uVar11] = 0;
          memcpy(local_1b8,pbVar24 + (uVar10 + 1),(ulonglong)uVar11);
        }
        FUN_1800071e0((longlong *)&local_1b8);
        if (uVar5 == 10) {
          iVar9 = _strnicmp(_Str1,"Connection",10);
          pbVar24 = local_1b8;
          if (iVar9 == 0) {
            _strlwr((char *)local_1b8);
            iVar9 = FUN_180006e00((longlong *)&local_1b8,(byte *)"upgrade",0,0xffffffff,
                                  CONCAT71(in_stack_fffffffffffffe39,in_stack_fffffffffffffe38),'\0'
                                 );
            if (-1 < iVar9) {
              *(byte *)((longlong)param_1 + 0x489) = *(byte *)((longlong)param_1 + 0x489) | 1;
            }
          }
        }
        else if (uVar5 == 7) {
          iVar9 = _strnicmp(_Str1,"Upgrade",7);
          pbVar24 = local_1b8;
          if (iVar9 == 0) {
            _strlwr((char *)local_1b8);
            if (((uint)local_1b0 == 9) &&
               (iVar9 = strncmp((char *)pbVar24,"websocket",9), iVar9 == 0)) {
              *(byte *)((longlong)param_1 + 0x489) = *(byte *)((longlong)param_1 + 0x489) | 2;
            }
          }
        }
        else if (uVar5 == 0x15) {
          iVar9 = _strnicmp(_Str1,"Sec-WebSocket-Version",0x15);
          pbVar24 = local_1b8;
          if (((iVar9 == 0) && ((uint)local_1b0 == 2)) &&
             (iVar9 = strncmp((char *)local_1b8,"13",2), iVar9 == 0)) {
            *(byte *)((longlong)param_1 + 0x489) = *(byte *)((longlong)param_1 + 0x489) | 4;
          }
        }
        else if (uVar5 == 4) {
          iVar9 = _strnicmp(_Str1,"Host",4);
          pbVar24 = local_1b8;
          if ((iVar9 == 0) &&
             (((iVar9 = (uint)local_1b0, (uint)local_1b0 == 0xe &&
               (iVar6 = strncmp((char *)local_1b8,"127.0.0.1:1001",0xe), iVar6 == 0)) ||
              ((iVar9 == 0xc && (iVar9 = strncmp((char *)pbVar24,"0.1.0.1:1001",0xc), iVar9 == 0))))
             )) {
            *(byte *)((longlong)param_1 + 0x489) = *(byte *)((longlong)param_1 + 0x489) | 8;
          }
        }
        else {
          iVar9 = 0;
          if (uVar5 == 6) {
            iVar6 = _strnicmp(_Str1,"Origin",6);
            pbVar24 = local_1b8;
            if (iVar6 == 0) {
              uVar11 = (uint)local_1b0;
              if (((uint)local_1b0 == 0x33) &&
                 ((((iVar6 = strncmp((char *)local_1b8,local_130,0x33), iVar6 == 0 ||
                    (iVar6 = strncmp((char *)pbVar24,local_f8,0x33), iVar6 == 0)) ||
                   (iVar6 = strncmp((char *)pbVar24,local_c0,0x33), iVar6 == 0)) ||
                  (iVar6 = strncmp((char *)pbVar24,local_88,0x33), iVar6 == 0)))) {
                *(byte *)((longlong)param_1 + 0x489) = *(byte *)((longlong)param_1 + 0x489) | 0x10;
                *(undefined1 *)((longlong)param_1 + 0x2b9) = 3;
              }
              else {
                uVar10 = 0x10;
                if (uStack_198._7_1_ == '\b') {
                  uVar10 = 0xe;
                  iVar9 = 2;
                }
                if (uVar10 <= uVar11) {
                  iVar6 = strncmp((char *)pbVar24,(char *)&local_1a0,(ulonglong)uVar10);
                  if ((iVar6 == 0) &&
                     (((iVar9 == 0 || (uVar10 == uVar11)) ||
                      (pbVar24[uVar10] == *(byte *)((longlong)&local_1a0 + (ulonglong)uVar10))))) {
                    *(byte *)((longlong)param_1 + 0x489) =
                         *(byte *)((longlong)param_1 + 0x489) | 0x10;
                    *(undefined1 *)((longlong)param_1 + 0x2b9) = 2;
                    goto LAB_180039cf0;
                  }
                }
                bVar25 = local_136 == '\b';
                uVar10 = 0x33;
                if (bVar25) {
                  uVar10 = 0x31;
                }
                if (uVar11 < uVar10) {
LAB_180039c53:
                  bVar25 = local_16d != '\b';
                  uVar10 = 0x1c;
                  if (!bVar25) {
                    uVar10 = 0x1a;
                  }
                  if (uVar10 <= uVar11) {
                    iVar9 = strncmp((char *)pbVar24,(char *)local_188,(ulonglong)uVar10);
                    if ((iVar9 == 0) &&
                       (((bVar25 || (uVar10 == uVar11)) || (pbVar24[uVar10] == local_188[uVar10]))))
                    goto LAB_180039ca0;
                  }
                }
                else {
                  iVar9 = strncmp((char *)pbVar24,(char *)local_168,(ulonglong)uVar10);
                  if ((iVar9 != 0) ||
                     (((bVar25 && (uVar10 != uVar11)) && (pbVar24[uVar10] != local_168[uVar10]))))
                  goto LAB_180039c53;
LAB_180039ca0:
                  *(byte *)((longlong)param_1 + 0x489) = *(byte *)((longlong)param_1 + 0x489) | 0x10
                  ;
                  *(undefined1 *)((longlong)param_1 + 0x2b9) = 4;
                }
              }
            }
          }
          else if (uVar5 == 0x16) {
            iVar9 = _strnicmp(_Str1,"Sec-WebSocket-Protocol",0x16);
            pbVar24 = local_1b8;
            if (iVar9 == 0) {
              plVar12 = param_1 + 0x99;
LAB_180039d83:
              iVar9 = (uint)local_1b0;
              uVar23 = local_1b0 & 0xffffffff;
              *(undefined1 *)(plVar12 + 2) = (undefined1)local_1a8;
              if (((int)(uint)local_1b0 < 1) ||
                 ((*(uint *)((longlong)plVar12 + 0xc) < (uint)local_1b0 + 1 &&
                  (uVar11 = FUN_180006060(plVar12,(uint)local_1b0 + 1), uVar11 == 0)))) {
                *(undefined4 *)(plVar12 + 1) = 0;
                *(undefined1 *)*plVar12 = 0;
                pbVar24 = local_1b8;
              }
              else {
                pbVar24 = local_1b8;
                pvVar3 = (void *)*plVar12;
                *(int *)(plVar12 + 1) = iVar9;
                *(undefined1 *)(uVar23 + (longlong)pvVar3) = 0;
                memcpy(pvVar3,local_1b8,uVar23);
              }
            }
          }
          else if (uVar5 == 0x11) {
            iVar9 = _strnicmp(_Str1,"Sec-WebSocket-Key",0x11);
            pbVar24 = local_1b8;
            if (iVar9 == 0) {
              plVar12 = param_1 + 0x9c;
              goto LAB_180039d83;
            }
          }
          else if (uVar5 == 0xe) {
            iVar9 = _strnicmp(_Str1,"Content-Length",0xe);
            pbVar24 = local_1b8;
            if (iVar9 == 0) {
              puVar19 = (uint *)((longlong)param_1 + 0x48c);
              if (*puVar19 == 0xffffffff) {
                iVar9 = FUN_18000f360(local_1b8,(int *)puVar19,(uint)local_1b0,10);
                if ((iVar9 != 0) && (*puVar19 < 0x400001)) goto LAB_180039cf0;
              }
              if (pbVar24 != (byte *)&DAT_180089844) {
                free(pbVar24);
              }
              if (_Str1 != (char *)&DAT_180089844) {
                free(_Str1);
              }
              goto LAB_180039e42;
            }
          }
          else {
            pbVar24 = local_1b8;
            if ((uVar5 == 0xf) &&
               (iVar6 = _strnicmp(_Str1,"X-IDM-ProcessId",0xf), pbVar24 = local_1b8, iVar6 == 0)) {
              local_res10[0] = 0;
              if (((uint)local_1b0 == 0) ||
                 (iVar7 = FUN_18000f360(local_1b8,local_res10,(uint)local_1b0,10),
                 iVar6 = local_res10[0], iVar7 == 0)) {
                iVar6 = iVar9;
              }
              *(int *)((longlong)param_1 + 700) = iVar6;
            }
          }
        }
LAB_180039cf0:
        if (pbVar24 != (byte *)&DAT_180089844) {
          free(pbVar24);
        }
        uVar11 = local_res8;
        if (_Str1 != (char *)&DAT_180089844) {
          free(_Str1);
          uVar11 = local_res8;
        }
      }
    }
    pbVar24 = local_res18 + uVar11;
    local_res20 = local_res20 - uVar11;
    uVar4 = local_190;
    cVar2 = (char)param_1[0x82];
  }
LAB_18003970d:
  lVar13 = param_1[0x87];
  param_1[0x8c] = lVar13 - local_res20;
  if ((char)param_1[0x82] == '\x03') {
    if (local_res20 != *(uint *)((longlong)param_1 + 0x48c)) {
      if (local_res20 <= *(uint *)((longlong)param_1 + 0x48c)) {
        return;
      }
      goto LAB_180039e42;
    }
    param_1[0x8c] = lVar13;
    piVar20 = (int *)((param_1[0x86] - local_res20) + lVar13);
    *(undefined1 *)(param_1 + 0x82) = 4;
  }
  else {
    if ((char)param_1[0x82] != '\x04') {
      return;
    }
    piVar20 = (int *)CONCAT44(uStackX_c,local_res8);
  }
  plVar12 = param_1 + 0x92;
  if (7 < *(uint *)(param_1 + 0x93)) {
    iVar9 = strncmp((char *)*plVar12,"/client/",8);
    if ((iVar9 == 0) && (*(int *)((longlong)param_1 + 0x48c) != 0)) {
      FUN_18000f360((byte *)(*plVar12 + 8),(int *)&local_res8,(int)param_1[0x93] - 8,10);
      uVar10 = FUN_180006cd0(plVar12,0x3f,0,0xffffffff,'\0');
      uVar11 = local_res8;
      if (uVar10 < *(uint *)(param_1 + 0x93)) {
        *(uint *)(param_1 + 0x93) = uVar10;
        *(undefined1 *)((ulonglong)uVar10 + *plVar12) = 0;
      }
      plVar12 = FUN_1800439d0((longlong *)param_1[3],local_res8);
      if (plVar12 != (longlong *)0x0) {
        FUN_18003ae20(plVar12,piVar20,*(uint *)((longlong)param_1 + 0x48c),param_1);
        return;
      }
      local_1b8 = (byte *)&DAT_180089844;
      local_1b0 = 0;
      local_1a8 = 0;
      FUN_180006060(&local_1b8,0xc0);
      FUN_180004c30((longlong *)&local_1b8,"HTTP/1.0 404 IDM Client %u Not Found\r\n",0,
                    (ulonglong)uVar11);
LAB_18003a19d:
      FUN_18002a660((longlong *)&local_1b8,
                    "Content-Type: text/plain\r\nContent-Length: %u\r\nAccess-Control-Allow-Origin: *\r\nCache-Control: no-cache\r\nPragma: no-cache\r\nConnection: close\r\n\r\n"
                    ,0x8e,0);
      pbVar24 = local_1b8;
      uVar21 = local_1b0 & 0xffffffff;
      plVar12 = param_1 + 0x89;
      lVar13 = param_1[0x8a];
      uVar23 = uVar21 + lVar13;
      if ((uVar23 <= (ulonglong)param_1[0x8b]) ||
         ((lVar13 = FUN_180003340(plVar12,uVar23), lVar13 != 0 &&
          (lVar13 = param_1[0x8a], *plVar12 + lVar13 != 0)))) {
        memcpy((void *)(*plVar12 + lVar13),pbVar24,uVar21);
        param_1[0x8a] = uVar23;
      }
      *(undefined1 *)(param_1 + 0x82) = 5;
      if (local_1b8 == (byte *)&DAT_180089844) {
        return;
      }
      free(local_1b8);
      return;
    }
    plVar1 = param_1 + 0x92;
    if ((7 < *(uint *)(param_1 + 0x93)) &&
       (iVar9 = strncmp((char *)*plVar12,"/status/",8), iVar9 == 0)) {
      uVar11 = FUN_180006cd0(plVar1,0x3f,0,0xffffffff,'\0');
      if (uVar11 < *(uint *)(param_1 + 0x93)) {
        *(uint *)(param_1 + 0x93) = uVar11;
        *(undefined1 *)((ulonglong)uVar11 + *plVar1) = 0;
      }
      FUN_180007100(plVar1,0,8);
      FUN_180006730(plVar1,0x2b,0x20);
      local_1b8 = (byte *)&DAT_180089844;
      local_1b0 = 0;
      local_1a8 = 0;
      if ((0 < (int)param_1[0x93] + 0x9c) && (uVar11 = (int)param_1[0x93] + 0x9d, uVar11 != 0)) {
        FUN_180006060(&local_1b8,uVar11);
      }
      FUN_180004c30((longlong *)&local_1b8,"HTTP/1.0 %s\r\n",0,param_1[0x92]);
      goto LAB_18003a19d;
    }
  }
  bVar16 = 1;
  if ((*(uint *)(DAT_1800898c0 + 0x1194) & 0x40000000) != 0) {
    bVar16 = 0x19;
  }
  if (((bVar16 | *(byte *)((longlong)param_1 + 0x489)) != 0x1f) ||
     (iVar9 = FUN_180006e00(param_1 + 0x99,(byte *)"plugin.v3.internetdownloadmanager.com",0,
                            0xffffffff,CONCAT71(in_stack_fffffffffffffe39,in_stack_fffffffffffffe38)
                            ,'\0'), iVar9 < 0)) {
LAB_180039e42:
    FUN_1800395e0((longlong)param_1,'\x01');
    FUN_180039110((longlong)param_1);
    return;
  }
  uVar11 = *(uint *)(param_1 + 0x9d);
  uVar23 = (ulonglong)uVar11;
  pvVar3 = (void *)param_1[0x9c];
  local_190._0_2_ = (ushort)*(byte *)(param_1 + 0x9e);
  if ((int)uVar11 < 1) {
LAB_18003a3bd:
    uVar10 = 0;
    _Dst = &DAT_180089844;
    local_1a0 = &DAT_180089844;
    uStack_198 = 0;
    uVar23 = 0;
  }
  else {
    uVar10 = uVar11 + 0x10;
    uStack_198._4_4_ = uVar10;
    _Dst = malloc((ulonglong)uVar10);
    if (_Dst == (undefined8 *)0x0) goto LAB_18003a3bd;
    uStack_198 = CONCAT44(uStack_198._4_4_,uVar11);
    *(undefined1 *)(uVar23 + (longlong)_Dst) = 0;
    local_1a0 = _Dst;
    memcpy(_Dst,pvVar3,uVar23);
  }
  uVar11 = (int)uVar23 + 0x25;
  if (uVar10 < uVar11) {
    uVar11 = FUN_180006060(&local_1a0,uVar11);
    _Dst = local_1a0;
    if (uVar11 == 0) goto LAB_18003a421;
    uVar23 = uStack_198 & 0xffffffff;
  }
  puVar18 = (undefined8 *)(uVar23 + (longlong)_Dst);
  uStack_198 = CONCAT44(uStack_198._4_4_,(int)uVar23 + 0x24);
  *(undefined1 *)((longlong)puVar18 + 0x24) = 0;
  *puVar18 = 0x3541464145383532;
  puVar18[1] = 0x37342d343139452d;
  puVar18[2] = 0x2d414335392d4144;
  puVar18[3] = 0x3843443042413543;
  *(undefined4 *)(puVar18 + 4) = 0x31314235;
LAB_18003a421:
  pBVar14 = FUN_180003b60((BYTE *)&local_1b8,&local_1a0);
  local_1a0 = *(undefined8 **)pBVar14;
  uStack_198 = *(ulonglong *)(pBVar14 + 8);
  local_190 = *(undefined4 *)(pBVar14 + 0x10);
  FUN_18000e520((longlong *)&local_1b8,(byte *)&local_1a0,0x14,'\0');
  plVar12 = param_1 + 0x89;
  sVar15 = strlen(
                 "HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Protocol: plugin.v3.internetdownloadmanager.com\r\nSec-WebSocket-Accept: "
                 );
  lVar13 = param_1[0x8a];
  uVar23 = lVar13 + sVar15;
  if ((uVar23 <= (ulonglong)param_1[0x8b]) ||
     ((lVar13 = FUN_180003340(plVar12,uVar23), lVar13 != 0 &&
      (lVar13 = param_1[0x8a], *plVar12 + lVar13 != 0)))) {
    memcpy((void *)(*plVar12 + lVar13),
           "HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Protocol: plugin.v3.internetdownloadmanager.com\r\nSec-WebSocket-Accept: "
           ,sVar15);
    param_1[0x8a] = uVar23;
  }
  pbVar24 = local_1b8;
  lVar13 = param_1[0x8a];
  uVar21 = local_1b0 & 0xffffffff;
  uVar23 = uVar21 + lVar13;
  if ((uVar23 <= (ulonglong)param_1[0x8b]) ||
     ((lVar13 = FUN_180003340(plVar12,uVar23), lVar13 != 0 &&
      (lVar13 = param_1[0x8a], *plVar12 + lVar13 != 0)))) {
    memcpy((void *)(*plVar12 + lVar13),pbVar24,uVar21);
    param_1[0x8a] = uVar23;
  }
  plVar12 = param_1 + 0x89;
  sVar15 = strlen("\r\n\r\n");
  lVar13 = param_1[0x8a];
  uVar23 = sVar15 + lVar13;
  if ((uVar23 <= (ulonglong)param_1[0x8b]) ||
     ((lVar13 = FUN_180003340(plVar12,uVar23), lVar13 != 0 &&
      (lVar13 = param_1[0x8a], *plVar12 + lVar13 != 0)))) {
    memcpy((void *)(*plVar12 + lVar13),&DAT_180079724,sVar15);
    param_1[0x8a] = uVar23;
  }
  *(undefined1 *)(param_1 + 0x82) = 6;
  if (pbVar24 != (byte *)&DAT_180089844) {
    free(pbVar24);
  }
  if (_Dst != &DAT_180089844) {
    free(_Dst);
  }
  return;
}


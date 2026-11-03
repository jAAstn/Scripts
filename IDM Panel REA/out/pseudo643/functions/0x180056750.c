// rea decompile_all
// name: FUN_180056750
// address: 0x180056750
// body: available
// range: 0x180056750-0x180056ef9 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


byte FUN_180056750(undefined8 *param_1,longlong *param_2,undefined8 *param_3,int param_4,
                  byte param_5)

{
  longlong lVar1;
  ulonglong uVar2;
  undefined1 uVar3;
  LPCWSTR _Memory;
  byte bVar4;
  uint uVar5;
  int iVar6;
  ulonglong *puVar7;
  undefined8 uVar8;
  LPCWSTR _Dst;
  longlong *plVar9;
  uint uVar10;
  char cVar11;
  undefined1 *_Src;
  char *_Memory_00;
  size_t _Size;
  undefined8 *_Memory_01;
  char *_Str1;
  bool bVar12;
  char local_117;
  byte local_115;
  char local_114;
  char local_113 [3];
  uint local_110;
  undefined8 *local_108;
  undefined8 local_100;
  undefined2 local_f8;
  uint local_f0 [2];
  undefined8 *local_e8;
  undefined8 local_e0;
  undefined2 local_d8;
  char *local_d0;
  undefined8 local_c8;
  undefined2 local_c0;
  uint local_b8;
  uint local_b4;
  uint local_b0;
  undefined8 *local_a8;
  undefined8 local_a0;
  undefined1 local_98;
  undefined1 local_97;
  char *local_90;
  undefined8 local_88;
  undefined2 local_80;
  int local_78;
  LPCWSTR local_70;
  LPCWSTR local_68;
  int local_60 [2];
  int local_58 [2];
  longlong local_50 [2];
  
  local_b0 = 0;
  local_a8 = &DAT_180089844;
  _Str1 = (char *)&DAT_180089844;
  local_d0 = (char *)&DAT_180089844;
  local_e8 = &DAT_180089844;
  _Memory_00 = (char *)&DAT_180089844;
  local_90 = (char *)&DAT_180089844;
  local_108 = &DAT_180089844;
  local_78 = *(int *)(param_1 + 0x31);
  local_110 = 0;
  local_a0 = 0;
  local_97 = 0;
  local_c8 = 0;
  local_c0 = 0;
  local_e0 = 0;
  local_d8 = 0;
  local_88 = 0;
  local_80 = 0;
  local_100 = 0;
  local_f8 = 0;
  local_115 = 0;
LAB_1800567e4:
  _Memory_01 = local_a8;
  puVar7 = (ulonglong *)FUN_180006f60(param_2,local_60,local_b0,',');
  lVar1 = *param_2;
  local_98 = (undefined1)param_2[2];
  uVar2 = *puVar7;
  iVar6 = (int)(uVar2 >> 0x20);
  if (0 < iVar6) {
    if ((iVar6 + 1U <= local_a0._4_4_) ||
       (uVar5 = FUN_180006060(&local_a8,iVar6 + 1U), _Memory_01 = local_a8, uVar5 != 0)) {
      uVar3 = local_98;
      local_a0 = CONCAT44(local_a0._4_4_,iVar6);
      *(undefined1 *)((longlong)_Memory_01 + (uVar2 >> 0x20)) = 0;
      memcpy(_Memory_01,(void *)((uVar2 & 0xffffffff) + lVar1),uVar2 >> 0x20);
      local_e0 = local_e0 & 0xffffffff00000000;
      _Size = 0;
      local_88 = local_88 & 0xffffffff00000000;
      local_117 = '\0';
      *(undefined1 *)local_e8 = 0;
      *_Memory_00 = '\0';
      local_100 = local_100 & 0xffffffff00000000;
      local_114 = '\0';
      local_113[0] = '\0';
      *(undefined1 *)local_108 = 0;
      local_b8 = 0;
      local_f0[0] = 0;
      local_b4 = 0;
      cVar11 = '\0';
LAB_18005689c:
      do {
        puVar7 = (ulonglong *)FUN_180006f60(&local_a8,local_58,local_b8,'&');
        local_c0 = CONCAT11(local_c0._1_1_,uVar3);
        uVar2 = *puVar7;
        _Src = (undefined1 *)((longlong)local_a8 + (uVar2 & 0xffffffff));
        iVar6 = (int)(uVar2 >> 0x20);
        if (iVar6 < 1) goto LAB_180056c65;
        if ((local_c8._4_4_ < iVar6 + 1U) &&
           (uVar5 = FUN_180006060(&local_d0,iVar6 + 1U), _Str1 = local_d0, uVar5 == 0))
        goto LAB_180056c65;
        local_c8 = CONCAT44(local_c8._4_4_,iVar6);
        _Str1[uVar2 >> 0x20] = '\0';
        memcpy(_Str1,_Src,uVar2 >> 0x20);
        FUN_18000e980(&local_d0,'\0');
        _Str1 = local_d0;
        uVar5 = (uint)local_c8;
        if (((uint)local_c8 < 4) || (iVar6 = strncmp(local_d0,"url=",4), iVar6 != 0)) {
          if (uVar5 < 5) {
LAB_180056a1e:
            if (3 < uVar5) {
              iVar6 = strncmp(_Str1,"fps=",4);
              if (iVar6 == 0) {
                FUN_18000f940((byte *)(_Str1 + 4),(int *)&local_b4,uVar5 - 4);
                local_b8 = local_b8 + 1;
                goto LAB_18005689c;
              }
              if ((3 < uVar5) && (iVar6 = strncmp(_Str1,"drc=",4), iVar6 == 0)) {
                FUN_18000f850((byte *)(_Str1 + 4),local_113,uVar5 - 4);
                local_b8 = local_b8 + 1;
                goto LAB_18005689c;
              }
            }
            if ((2 < uVar5) && (iVar6 = strncmp(_Str1,"sp=",3), iVar6 == 0)) {
              uVar10 = uVar5 - 3;
              _Size = (size_t)uVar10;
              local_80 = CONCAT11(local_80._1_1_,(undefined1)local_c0);
              if (0 < (int)uVar10) {
                if ((uVar5 - 2 <= local_88._4_4_) ||
                   (uVar5 = FUN_180006060(&local_90,uVar5 - 2), _Memory_00 = local_90, uVar5 != 0))
                {
                  local_88 = CONCAT44(local_88._4_4_,uVar10);
                  _Memory_00[_Size] = '\0';
                  memcpy(_Memory_00,_Str1 + 3,_Size);
                  local_b8 = local_b8 + 1;
                  goto LAB_18005689c;
                }
              }
              _Size = 0;
              local_88 = local_88 & 0xffffffff00000000;
              local_b8 = local_b8 + 1;
              *_Memory_00 = '\0';
              goto LAB_18005689c;
            }
            bVar12 = DAT_18008ad1b == '\b';
            uVar10 = 4;
            if (bVar12) {
              uVar10 = 2;
            }
            if (uVar10 <= uVar5) {
              iVar6 = strncmp(_Str1,&DAT_18008ad18,(ulonglong)uVar10);
              cVar11 = local_117;
              if ((iVar6 == 0) &&
                 (((!bVar12 || (uVar10 == uVar5)) || (_Str1[uVar10] == (&DAT_18008ad18)[uVar10]))))
              {
                uVar10 = uVar5 - 4;
                local_f8 = CONCAT11(local_f8._1_1_,(undefined1)local_c0);
                if (0 < (int)uVar10) {
                  if ((uVar5 - 3 <= local_100._4_4_) ||
                     (uVar5 = FUN_180006060(&local_108,uVar5 - 3), uVar5 != 0)) {
                    local_100 = CONCAT44(local_100._4_4_,uVar10);
                    *(undefined1 *)((longlong)local_108 + (ulonglong)uVar10) = 0;
                    memcpy(local_108,_Str1 + 4,(ulonglong)uVar10);
                    local_b8 = local_b8 + 1;
                    goto LAB_18005689c;
                  }
                }
                local_100 = local_100 & 0xffffffff00000000;
                *(undefined1 *)local_108 = 0;
                local_b8 = local_b8 + 1;
                goto LAB_18005689c;
              }
            }
            if ((uVar5 < 2) || (iVar6 = strncmp(_Str1,&DAT_18008ad10,2), iVar6 != 0))
            goto LAB_180056c5b;
            uVar10 = uVar5 - 2;
            local_f8 = CONCAT11(local_f8._1_1_,(undefined1)local_c0);
            if ((int)uVar10 < 1) {
LAB_180056c3f:
              local_100 = local_100 & 0xffffffff00000000;
              *(undefined1 *)local_108 = 0;
            }
            else {
              if ((local_100._4_4_ < uVar5 - 1) &&
                 (uVar5 = FUN_180006060(&local_108,uVar5 - 1), uVar5 == 0)) goto LAB_180056c3f;
              local_100 = CONCAT44(local_100._4_4_,uVar10);
              *(undefined1 *)((longlong)local_108 + (ulonglong)uVar10) = 0;
              memcpy(local_108,_Str1 + 2,(ulonglong)uVar10);
            }
            cVar11 = '\x01';
            local_117 = '\x01';
          }
          else {
            iVar6 = strncmp(_Str1,"itag=",5);
            if (iVar6 != 0) {
              if ((uVar5 < 5) || (iVar6 = strncmp(_Str1,"clen=",5), iVar6 != 0)) goto LAB_180056a1e;
              FUN_18000f3d0((byte *)(_Str1 + 5),local_50,uVar5 - 5);
              local_b8 = local_b8 + 1;
              goto LAB_18005689c;
            }
            iVar6 = FUN_18000f940((byte *)(_Str1 + 5),(int *)local_f0,uVar5 - 5);
            if (iVar6 == 0) {
              local_f0[0] = 0xffffffff;
              local_b8 = local_b8 + 1;
              goto LAB_18005689c;
            }
          }
LAB_180056c5b:
          local_b8 = local_b8 + 1;
          goto LAB_18005689c;
        }
        uVar10 = uVar5 - 4;
        local_d8 = CONCAT11(local_d8._1_1_,(undefined1)local_c0);
        if (0 < (int)uVar10) {
          if ((uVar5 - 3 <= local_e0._4_4_) ||
             (uVar5 = FUN_180006060(&local_e8,uVar5 - 3), uVar5 != 0)) {
            local_e0 = CONCAT44(local_e0._4_4_,uVar10);
            *(undefined1 *)((ulonglong)uVar10 + (longlong)local_e8) = 0;
            memcpy(local_e8,_Str1 + 4,(ulonglong)uVar10);
            local_b8 = local_b8 + 1;
            goto LAB_18005689c;
          }
        }
        local_e0 = local_e0 & 0xffffffff00000000;
        *(undefined1 *)local_e8 = 0;
        local_b8 = local_b8 + 1;
      } while( true );
    }
  }
  *(undefined1 *)_Memory_01 = 0;
  *(short *)((longlong)param_1 + 0x2c) = *(short *)((longlong)param_1 + 0x2c) + (ushort)local_115;
  if (local_108 != &DAT_180089844) {
    free(local_108);
  }
  if (_Memory_00 != (char *)&DAT_180089844) {
    free(_Memory_00);
  }
  if (local_e8 != &DAT_180089844) {
    free(local_e8);
  }
  if (_Str1 != (char *)&DAT_180089844) {
    free(_Str1);
  }
  if (_Memory_01 != &DAT_180089844) {
    free(_Memory_01);
  }
  return local_115;
LAB_180056c65:
  uVar5 = local_f0[0];
  *_Str1 = '\0';
  local_c8 = local_c8 & 0xffffffff00000000;
  if (((int)local_e0 == 0) || (local_f0[0] == 0)) goto LAB_180056e6a;
  iVar6 = (int)_Size;
  bVar4 = param_5;
  if (iVar6 == 0) {
    uVar10 = FUN_18000c980((longlong *)&local_e8,(char *)&DAT_18008ad20);
    if ((int)uVar10 < 0) {
      uVar10 = FUN_18000c980((longlong *)&local_e8,&DAT_18008ad14);
      goto LAB_180056ccb;
    }
LAB_180056dfc:
    cVar11 = '\0';
  }
  else {
    uVar10 = FUN_18000c980((longlong *)&local_e8,_Memory_00);
LAB_180056ccb:
    if (-1 < (int)uVar10) goto LAB_180056dfc;
    if ((int)local_100 == 0) {
      cVar11 = '\x01';
LAB_180056cda:
      bVar4 = 1;
    }
    else {
      if (cVar11 != '\0') {
        if ((local_78 == 0) ||
           (uVar8 = FUN_18005cdb0((longlong *)&local_108,(short)local_78), (char)uVar8 == '\0'))
        goto LAB_180056cda;
        cVar11 = '\0';
        local_114 = '\x01';
      }
      if (iVar6 == 0) {
        uVar10 = local_110 | 2;
        local_110 = uVar10;
        local_70 = malloc(0x19);
        if (local_70 == (LPCWSTR)0x0) {
          local_70 = (LPCWSTR)&DAT_180089844;
          _Dst = local_70;
        }
        else {
          *(undefined1 *)((longlong)local_70 + 9) = 0;
          *(undefined8 *)local_70 = DAT_18008ad20;
          *(undefined1 *)(local_70 + 4) = DAT_18008ad28;
          _Dst = local_70;
        }
      }
      else {
        uVar10 = local_110 | 1;
        local_110 = uVar10;
        if ((iVar6 < 1) || (_Dst = malloc((ulonglong)(iVar6 + 0x10)), _Dst == (LPCWSTR)0x0)) {
          local_68 = (LPCWSTR)&DAT_180089844;
          _Dst = (LPCWSTR)&DAT_180089844;
        }
        else {
          *(undefined1 *)((longlong)_Dst + _Size) = 0;
          local_68 = _Dst;
          memcpy(_Dst,_Memory_00,_Size);
        }
      }
      _Memory = local_70;
      FUN_18000d110((longlong *)&local_e8,_Dst,(longlong *)&local_108);
      if (((uVar10 & 2) != 0) &&
         (uVar10 = uVar10 & 0xfffffffd, local_110 = uVar10, _Memory != (LPCWSTR)&DAT_180089844)) {
        free(_Memory);
      }
      if (((uVar10 & 1) != 0) &&
         (local_110 = uVar10 & 0xfffffffe, local_68 != (LPCWSTR)&DAT_180089844)) {
        free(local_68);
      }
    }
  }
  plVar9 = FUN_180057e40(param_1,&local_e8,param_3,param_4,uVar5,local_b4,local_113[0],0,bVar4,
                         cVar11,local_114,0,0,0);
  if ((plVar9 != (longlong *)0x0) && (cVar11 == '\0')) {
    local_115 = local_115 + 1;
  }
LAB_180056e6a:
  local_b0 = local_b0 + 1;
  goto LAB_1800567e4;
}


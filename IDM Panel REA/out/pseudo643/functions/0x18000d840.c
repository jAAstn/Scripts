// rea decompile_all
// name: FUN_18000d840
// address: 0x18000d840
// body: available
// range: 0x18000d840-0x18000dd04 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


longlong *
FUN_18000d840(longlong *param_1,undefined8 *param_2,char *param_3,byte *param_4,char param_5)

{
  byte bVar1;
  byte bVar2;
  bool bVar3;
  uint uVar4;
  int iVar5;
  size_t sVar6;
  bool bVar7;
  ulonglong uVar8;
  byte *pbVar9;
  byte *pbVar10;
  byte *pbVar11;
  byte *_Str1;
  byte *pbVar12;
  byte *pbVar13;
  uint uVar14;
  char cVar15;
  uint local_res8;
  
  param_1[1] = 0;
  *param_1 = (longlong)&DAT_180089844;
  *(undefined2 *)(param_1 + 2) = 0;
  cVar15 = '\0';
  sVar6 = strlen(param_3);
  pbVar9 = (byte *)*param_2;
  pbVar13 = (byte *)0x0;
  pbVar11 = pbVar9 + *(uint *)(param_2 + 1);
  if (pbVar9 == (byte *)0x0) {
    return param_1;
  }
  local_res8 = (uint)sVar6;
  uVar14 = local_res8;
  pbVar12 = pbVar9;
  pbVar10 = pbVar9;
joined_r0x00018000d8c6:
  do {
    if (pbVar9 < pbVar11) {
      bVar1 = *pbVar9;
      if (bVar1 == 0x20) {
        iVar5 = 0;
      }
      else if (bVar1 == 9) {
        iVar5 = 1;
      }
      else if (bVar1 == 0xc) {
        iVar5 = 2;
      }
      else if (bVar1 == 0xd) {
        iVar5 = 3;
      }
      else {
        iVar5 = 4;
        if (bVar1 != 10) {
          iVar5 = -1;
        }
      }
      if (-1 < iVar5) {
        pbVar9 = pbVar9 + 1;
        goto joined_r0x00018000d8c6;
      }
    }
    _Str1 = pbVar12 + (uint)((int)pbVar9 - (int)pbVar12);
    for (pbVar9 = _Str1; pbVar9 < pbVar11; pbVar9 = pbVar9 + 1) {
      bVar1 = *pbVar9;
      if (bVar1 == 0x20) {
        iVar5 = 0;
      }
      else if (bVar1 == 9) {
        iVar5 = 1;
      }
      else if (bVar1 == 0xc) {
        iVar5 = 2;
      }
      else if (bVar1 == 0xd) {
        iVar5 = 3;
      }
      else if (bVar1 == 10) {
        iVar5 = 4;
      }
      else if (bVar1 == 0x2a) {
        iVar5 = 5;
      }
      else if (bVar1 == 0x3d) {
        iVar5 = 6;
      }
      else {
        iVar5 = 7;
        if (bVar1 != 0x3b) {
          iVar5 = -1;
        }
      }
      if (-1 < iVar5) goto LAB_18000d994;
    }
    pbVar9 = (byte *)0x0;
LAB_18000d994:
    iVar5 = (int)pbVar11;
    if (pbVar9 != (byte *)0x0) {
      iVar5 = (int)pbVar9;
    }
    uVar4 = iVar5 - (int)_Str1;
    if (uVar4 != 0) {
      if (uVar4 == local_res8) {
        if (param_5 == '\0') {
          iVar5 = strncmp((char *)_Str1,param_3,(ulonglong)uVar4);
        }
        else {
          iVar5 = _strnicmp((char *)_Str1,param_3,(ulonglong)uVar4);
        }
        if (iVar5 != 0) goto LAB_18000d9d5;
        bVar3 = true;
      }
      else {
LAB_18000d9d5:
        bVar3 = false;
      }
      pbVar10 = _Str1 + uVar4;
      for (pbVar9 = pbVar10; pbVar9 < pbVar11; pbVar9 = pbVar9 + 1) {
        bVar1 = *pbVar9;
        if (bVar1 == 0x20) {
          iVar5 = 0;
        }
        else if (bVar1 == 9) {
          iVar5 = 1;
        }
        else if (bVar1 == 0xc) {
          iVar5 = 2;
        }
        else if (bVar1 == 0xd) {
          iVar5 = 3;
        }
        else {
          iVar5 = 4;
          if (bVar1 != 10) {
            iVar5 = -1;
          }
        }
        if (iVar5 < 0) break;
      }
      pbVar10 = pbVar10 + (uint)((int)pbVar9 - (int)pbVar10);
      bVar1 = *pbVar10;
      if (bVar1 == 0x2a) {
        pbVar10 = pbVar10 + 1;
        for (pbVar9 = pbVar10; pbVar9 < pbVar11; pbVar9 = pbVar9 + 1) {
          bVar2 = *pbVar9;
          if (bVar2 == 0x20) {
            iVar5 = 0;
          }
          else if (bVar2 == 9) {
            iVar5 = 1;
          }
          else if (bVar2 == 0xc) {
            iVar5 = 2;
          }
          else if (bVar2 == 0xd) {
            iVar5 = 3;
          }
          else {
            iVar5 = 4;
            if (bVar2 != 10) {
              iVar5 = -1;
            }
          }
          if (iVar5 < 0) break;
        }
        pbVar10 = pbVar10 + (uint)((int)pbVar9 - (int)pbVar10);
      }
      if (*pbVar10 == 0x3d) {
        pbVar10 = pbVar10 + 1;
        for (pbVar9 = pbVar10; pbVar9 < pbVar11; pbVar9 = pbVar9 + 1) {
          bVar2 = *pbVar9;
          if (bVar2 == 0x20) {
            iVar5 = 0;
          }
          else if (bVar2 == 9) {
            iVar5 = 1;
          }
          else if (bVar2 == 0xc) {
            iVar5 = 2;
          }
          else if (bVar2 == 0xd) {
            iVar5 = 3;
          }
          else {
            iVar5 = 4;
            if (bVar2 != 10) {
              iVar5 = -1;
            }
          }
          if (iVar5 < 0) break;
        }
        bVar7 = true;
        _Str1 = pbVar10 + (uint)((int)pbVar9 - (int)pbVar10);
        if ((bVar1 == 0x2a) || (*_Str1 != 0x27)) {
          if (*_Str1 == 0x22) {
            pbVar9 = _Str1 + 1;
            _Str1 = _Str1 + 1;
            bVar2 = *pbVar9;
            pbVar10 = _Str1;
            while (bVar2 != 0) {
              if (bVar2 == 0x22) goto LAB_18000db81;
              pbVar9 = pbVar10 + 1;
              pbVar10 = pbVar10 + 1;
              bVar2 = *pbVar9;
            }
          }
          else {
            bVar7 = false;
            bVar2 = *_Str1;
            pbVar10 = _Str1;
            while (bVar2 != 0) {
              if (bVar2 == 0x3b) goto LAB_18000db81;
              pbVar9 = pbVar10 + 1;
              pbVar10 = pbVar10 + 1;
              bVar2 = *pbVar9;
            }
          }
        }
        else {
          pbVar9 = _Str1 + 1;
          _Str1 = _Str1 + 1;
          bVar2 = *pbVar9;
          pbVar10 = _Str1;
          while (bVar2 != 0) {
            if (bVar2 == 0x27) goto LAB_18000db81;
            pbVar9 = pbVar10 + 1;
            pbVar10 = pbVar10 + 1;
            bVar2 = *pbVar9;
          }
        }
        pbVar10 = (byte *)0x0;
LAB_18000db81:
        if (pbVar10 == (byte *)0x0) {
          bVar2 = *_Str1;
          pbVar10 = _Str1;
          while (bVar2 != 0) {
            if (bVar2 == 10) {
              if (pbVar10 != (byte *)0x0) goto LAB_18000dbae;
              break;
            }
            pbVar9 = pbVar10 + 1;
            pbVar10 = pbVar10 + 1;
            bVar2 = *pbVar9;
          }
          pbVar10 = pbVar11;
        }
LAB_18000dbae:
        if (!bVar7) {
          while( true ) {
            bVar2 = pbVar10[-1];
            if (bVar2 == 0x20) {
              uVar8 = 0;
            }
            else if (bVar2 == 9) {
              uVar8 = 1;
            }
            else if (bVar2 == 0xc) {
              uVar8 = 2;
            }
            else if (bVar2 == 0xd) {
              uVar8 = 3;
            }
            else {
              uVar8 = 4;
              if (bVar2 != 10) {
                uVar8 = 0xffffffff;
              }
            }
            if ((uVar8 >> 0x1f != 0) || (uVar8 == 0xfffffffe7ff89b80)) break;
            pbVar10 = pbVar10 + -1;
          }
        }
        if ((bVar3) && (uVar14 = (int)pbVar10 - (int)_Str1, 0 < (int)uVar14)) {
          if ((uVar14 < 6) || (iVar5 = strncmp((char *)_Str1,"utf-8\'",6), iVar5 != 0)) {
            bVar3 = false;
            if ((cVar15 != '\0') && (pbVar13 != (byte *)0x0)) goto LAB_18000dc7c;
          }
          else {
            bVar3 = true;
          }
          pbVar13 = _Str1;
          if ((bVar1 == 0x2a) || (bVar3)) {
            cVar15 = '\x01';
            if (bVar3) {
LAB_18000dcb5:
              if (_Str1 != (byte *)0x0) {
                FUN_18000dd10(param_1,_Str1,uVar14,cVar15,param_4);
              }
              return param_1;
            }
          }
          else {
            cVar15 = '\0';
          }
        }
      }
    }
LAB_18000dc7c:
    pbVar12 = _Str1;
    if (_Str1 < pbVar10) {
      pbVar12 = pbVar10;
    }
    bVar1 = *pbVar12;
    while( true ) {
      _Str1 = pbVar13;
      if (bVar1 == 0) goto LAB_18000dcb5;
      if (bVar1 == 0x3b) break;
      bVar1 = pbVar12[1];
      pbVar12 = pbVar12 + 1;
    }
    pbVar9 = pbVar12 + 1;
    if (pbVar12 == (byte *)0x0) {
      pbVar9 = (byte *)0x0;
    }
    pbVar12 = pbVar9;
    if (pbVar9 == (byte *)0x0) goto LAB_18000dcb5;
  } while( true );
}


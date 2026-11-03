// rea decompile_all
// name: FUN_18005c530
// address: 0x18005c530
// body: available
// range: 0x18005c530-0x18005ca2f inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_18005c530(HKEY param_1,longlong param_2)

{
  wchar_t *_Str;
  longlong *plVar1;
  WCHAR WVar2;
  LSTATUS LVar3;
  uint uVar4;
  int iVar5;
  undefined8 *_Memory;
  longlong lVar6;
  undefined8 uVar7;
  ulonglong uVar8;
  ulonglong uVar9;
  undefined8 *puVar10;
  bool bVar11;
  DWORD local_res10 [2];
  uint local_res18 [2];
  DWORD local_res20 [2];
  undefined **local_d8;
  LPCWSTR local_d0;
  ulonglong local_c8;
  HKEY local_c0;
  undefined8 local_b8;
  undefined8 uStack_b0;
  undefined2 local_a8;
  LPWSTR local_98;
  uint local_90;
  uint local_88;
  WCHAR local_84 [38];
  
  uVar9 = 0;
  local_c0 = (HKEY)0x0;
  local_d8 = MemBuffer::vftable;
  local_d0 = (LPCWSTR)0x0;
  local_c8 = 0;
  lVar6 = param_2;
  FUN_18005dc20((longlong *)&local_98);
  plVar1 = (longlong *)(lVar6 + 0x2098);
  local_a8 = 0;
  local_b8 = 0x7300610067006c;
  uStack_b0 = 0x300030002e0061;
  FUN_18005dab0(plVar1);
  *(undefined4 *)(param_2 + 0x20b8) = 0;
  **(undefined1 **)(param_2 + 0x20b0) = 0;
  LVar3 = RegOpenKeyExW(param_1,L"SpecialData",0,0x20019,&local_c0);
  if (((LVar3 == 0) &&
      (LVar3 = RegQueryInfoKeyW(local_c0,(LPWSTR)0x0,(LPDWORD)0x0,(LPDWORD)0x0,(LPDWORD)0x0,
                                (LPDWORD)0x0,(LPDWORD)0x0,(LPDWORD)0x0,local_res18,local_res10,
                                (LPDWORD)0x0,(PFILETIME)0x0), LVar3 == 0)) &&
     ((local_res18[0] = local_res18[0] + 1, uVar4 = local_88, local_res18[0] <= local_88 ||
      (uVar4 = FUN_180003260((longlong *)&local_98,local_res18[0],2,local_84), uVar4 != 0)))) {
    local_88 = uVar4;
    uVar8 = (ulonglong)local_res10[0];
    if (local_c8 < uVar8) {
      (*(code *)local_d8[1])(&local_d8,0);
      local_d0 = malloc(uVar8);
      local_c8 = uVar9;
      if (local_d0 != (LPCWSTR)0x0) {
        local_c8 = uVar8;
      }
    }
    if (local_d0 != (LPCWSTR)0x0) {
      local_res10[0] = (DWORD)local_c8;
      if (local_90 < 7) {
        local_90 = 7;
      }
      _Str = local_98 + 6;
      local_res18[0] = local_88;
      iVar5 = RegEnumValueW(local_c0,0,local_98,local_res18,(LPDWORD)0x0,local_res20,
                            (LPBYTE)local_d0,local_res10);
      while (iVar5 == 0) {
        uVar4 = (int)uVar9 + 1;
        uVar9 = (ulonglong)uVar4;
        if ((((local_res20[0] == 3) && (6 < local_res18[0])) &&
            (iVar5 = wcsncmp(local_98,L"lgfgf.",6), iVar5 == 0)) && (7 < local_res10[0])) {
          iVar5 = _wtoi(_Str);
          if ((byte)iVar5 != 0) {
            FUN_180003a80((byte *)local_d0,(byte *)local_d0,(ulonglong)local_res10[0],'\x01');
            WVar2 = *local_d0;
            if (*(byte *)((longlong)local_d0 + 1) == (byte)iVar5) {
              if ((byte)WVar2 == 6) {
                uVar8 = (ulonglong)local_res10[0];
                if ((local_res10[0] < 10) ||
                   (uVar8 != (longlong)(char)*(byte *)((longlong)local_d0 + 9) + 10U))
                goto LAB_18005c945;
              }
              else {
                uVar8 = 8;
                local_res10[0] = 8;
              }
              _Memory = malloc(uVar8 + 100);
              if (_Memory != (undefined8 *)0x0) {
                _Memory[2] = 0;
                _Memory[1] = 0;
                *_Memory = 0;
                *(undefined2 *)(_Memory + 3) = 0;
                *(undefined1 *)((longlong)_Memory + 0x1a) = 0;
                *(undefined2 *)((longlong)_Memory + 0x2c) = 0;
                *(undefined8 **)((longlong)_Memory + 0x1c) = &DAT_180089844;
                *(undefined8 *)((longlong)_Memory + 0x24) = 0;
                *(undefined8 **)((longlong)_Memory + 0x34) = &DAT_180089844;
                *(undefined8 *)((longlong)_Memory + 0x3c) = 0;
                *(undefined2 *)((longlong)_Memory + 0x44) = 0;
                *(undefined8 **)((longlong)_Memory + 0x4c) = &DAT_180089844;
                *(undefined8 *)((longlong)_Memory + 0x54) = 0;
                *(undefined2 *)((longlong)_Memory + 0x5c) = 0xff;
                *(undefined2 *)(_Memory + 3) = (undefined2)local_res10[0];
                memcpy((void *)((longlong)_Memory + 100),local_d0,(ulonglong)local_res10[0]);
                puVar10 = _Memory;
                if ((byte)WVar2 != 6) {
                  puVar10 = (undefined8 *)0x0;
                }
                if (puVar10 != (undefined8 *)0x0) {
                  uStack_b0 = CONCAT44(*(undefined4 *)_Str,(undefined4)uStack_b0);
                  local_res10[0] = (uint)local_c8;
                  LVar3 = RegQueryValueExW(local_c0,(LPCWSTR)&local_b8,(LPDWORD)0x0,local_res20,
                                           (LPBYTE)local_d0,local_res10);
                  if (LVar3 != 0) {
                    if (*(undefined8 **)((longlong)_Memory + 0x4c) != &DAT_180089844) {
                      free((void *)((longlong)*(undefined8 **)((longlong)_Memory + 0x4c) + -4));
                    }
                    if (*(undefined8 **)((longlong)_Memory + 0x34) != &DAT_180089844) {
                      free(*(undefined8 **)((longlong)_Memory + 0x34));
                    }
                    if (*(undefined8 **)((longlong)_Memory + 0x1c) != &DAT_180089844) {
                      free(*(undefined8 **)((longlong)_Memory + 0x1c));
                    }
                    free(_Memory);
                    goto LAB_18005c945;
                  }
                  if ((*(short *)((longlong)_Memory + 0x66) == 0x5068) && (local_res10[0] < 16000))
                  {
                    *(undefined1 *)((longlong)_Memory + 100) = 1;
                  }
                  else {
                    FUN_180003a80((byte *)local_d0,(byte *)local_d0,(ulonglong)local_res10[0],'\x01'
                                 );
                    FUN_18005ce90((longlong)puVar10,local_d0,local_res10[0]);
                  }
                }
                puVar10 = *(undefined8 **)(lVar6 + 0x20a0);
                *_Memory = plVar1;
                _Memory[1] = puVar10;
                *puVar10 = _Memory;
                *(undefined8 **)(lVar6 + 0x20a0) = _Memory;
                _Memory[2] = plVar1;
                *(int *)(lVar6 + 0x20a8) = *(int *)(lVar6 + 0x20a8) + 1;
              }
            }
          }
        }
LAB_18005c945:
        local_res10[0] = (uint)local_c8;
        local_res18[0] = local_88;
        iVar5 = RegEnumValueW(local_c0,uVar4,local_98,local_res18,(LPDWORD)0x0,local_res20,
                              (LPBYTE)local_d0,local_res10);
      }
      uVar7 = 1;
      goto LAB_18005c9d0;
    }
  }
  uVar7 = 0;
LAB_18005c9d0:
  do {
    uVar4 = local_90 - 1;
    bVar11 = local_90 != 0;
    local_90 = uVar4;
  } while (bVar11);
  if ((local_98 != local_84) && (local_98 != (wchar_t *)0x0)) {
    free(local_98);
  }
  local_d8 = MemBuffer::vftable;
  if (local_d0 != (LPCWSTR)0x0) {
    free(local_d0);
  }
  if (local_c0 != (HKEY)0x0) {
    RegCloseKey(local_c0);
  }
  return uVar7;
}


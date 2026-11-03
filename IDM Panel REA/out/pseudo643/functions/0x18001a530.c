// rea decompile_all
// name: FUN_18001a530
// address: 0x18001a530
// body: available
// range: 0x18001a530-0x18001a8bb inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


/* WARNING: Function: __chkstk replaced with injection: alloca_probe */

undefined8 FUN_18001a530(longlong param_1)

{
  longlong *plVar1;
  ushort uVar2;
  uint uVar3;
  int iVar4;
  int extraout_EAX;
  uint uVar5;
  FILE *_File;
  undefined **ppuVar7;
  undefined **extraout_RAX;
  void *pvVar8;
  ulonglong _Size;
  longlong lVar9;
  uint *puVar10;
  uint *_Src;
  wchar_t *_Filename;
  uint *puVar11;
  bool bVar12;
  bool bVar13;
  wchar_t *local_2078;
  undefined8 local_2070;
  undefined2 local_2068;
  undefined1 local_2060 [24];
  longlong local_2048;
  ushort *local_2038;
  undefined **local_2028;
  ushort *local_2020;
  ulonglong local_2018;
  ushort local_2010 [4080];
  undefined8 uStack_30;
  size_t sVar6;
  
  uStack_30 = 0x18001a55a;
  local_2020 = local_2010;
  local_2018 = 0x1fe0;
  local_2028 = AutoBuffer<8160>::vftable;
  local_2068 = 0x1ff;
  local_2078 = (wchar_t *)&DAT_180089844;
  local_2070 = 0;
  uVar3 = FUN_180007a20(&local_2078,*(int *)(param_1 + 0x13b0) * 2 + 0x20);
  _Filename = local_2078;
  if (uVar3 != 0) {
    uVar3 = *(uint *)(param_1 + 0x13b0);
    pvVar8 = *(void **)(param_1 + 0x13a8);
    local_2078[uVar3] = L'\0';
    memcpy(local_2078,pvVar8,(ulonglong)(uVar3 * 2));
    _Filename[(ulonglong)uVar3 + 0xf] = L'\0';
    builtin_wcsncpy(_Filename + uVar3,L"\\urlexclist.dat",0xf);
  }
  bVar12 = *(longlong *)(param_1 + 0x13f8) != 0;
  plVar1 = (longlong *)(param_1 + 0x12a0);
  uVar3 = 0xffffffff;
  _File = _wfopen(_Filename,L"rb");
  if (_File != (FILE *)0x0) {
    iVar4 = _fileno(_File);
    iVar4 = _fstat64(iVar4,local_2060);
    if (((-1 < iVar4) && (bVar12 = *(ushort **)(param_1 + 0x13f8) != local_2038, bVar12)) &&
       (local_2048 < 0xc801)) {
      _Size = local_2048 + 8;
      if (local_2018 < _Size) {
        if ((code *)local_2028[1] == FUN_180005da0) {
          if (local_2020 != (ushort *)0x0) {
            free(local_2020);
          }
        }
        else {
          (*(code *)local_2028[1])(&local_2028,0);
        }
        local_2020 = malloc(_Size);
        local_2018 = 0;
        if (local_2020 != (ushort *)0x0) {
          local_2018 = _Size;
        }
      }
      if (local_2020 != (ushort *)0x0) {
        sVar6 = fread(local_2020,1,local_2018 - 1,_File);
        extraout_EAX = (int)sVar6;
        if (1 < extraout_EAX) {
          *(undefined4 *)(param_1 + 0x12a8) = 0;
          *(undefined1 *)*plVar1 = 0;
          if (*(uint *)(param_1 + 0x12ac) < extraout_EAX + 1U) {
            FUN_180006060(plVar1,extraout_EAX + 1U);
          }
          puVar11 = (uint *)((longlong)extraout_EAX + (longlong)local_2020);
          uVar3 = (uint)*local_2020;
          bVar13 = uVar3 == 0xffff;
          if (bVar13) {
            uVar3 = *(uint *)(local_2020 + 1);
          }
          lVar9 = 6;
          if (!bVar13) {
            lVar9 = 2;
          }
          puVar10 = (uint *)(lVar9 + (longlong)local_2020);
          while (puVar10 < puVar11) {
            sVar6 = (size_t)(byte)*puVar10;
            _Src = (uint *)((longlong)puVar10 + 1);
            if ((byte)*puVar10 == 0xff) {
              uVar2 = *(ushort *)_Src;
              sVar6 = (size_t)uVar2;
              _Src = (uint *)((longlong)puVar10 + 3);
              if (uVar2 == 0xffff) {
                sVar6 = (size_t)*_Src;
                _Src = (uint *)((longlong)puVar10 + 7);
              }
            }
            iVar4 = (int)sVar6;
            _Filename = local_2078;
            if (puVar11 < (uint *)(sVar6 + (longlong)_Src)) break;
            if (iVar4 != 0) {
              if ((*(int *)(param_1 + 0x12a8) != 0) &&
                 ((uVar5 = *(int *)(param_1 + 0x12a8) + 2, uVar5 <= *(uint *)(param_1 + 0x12ac) ||
                  (uVar5 = FUN_180006060(plVar1,uVar5), uVar5 != 0)))) {
                *(undefined1 *)((ulonglong)*(uint *)(param_1 + 0x12a8) + *plVar1) = 0x7c;
                *(int *)(param_1 + 0x12a8) = *(int *)(param_1 + 0x12a8) + 1;
                *(undefined1 *)((ulonglong)*(uint *)(param_1 + 0x12a8) + *plVar1) = 0;
              }
              if ((0 < iVar4) &&
                 ((uVar5 = *(int *)(param_1 + 0x12a8) + 1 + iVar4,
                  uVar5 <= *(uint *)(param_1 + 0x12ac) ||
                  (uVar5 = FUN_180006060(plVar1,uVar5), uVar5 != 0)))) {
                pvVar8 = (void *)(*plVar1 + (ulonglong)*(uint *)(param_1 + 0x12a8));
                *(uint *)(param_1 + 0x12a8) = *(uint *)(param_1 + 0x12a8) + iVar4;
                *(undefined1 *)(sVar6 + (longlong)pvVar8) = 0;
                memcpy(pvVar8,_Src,sVar6);
              }
              _Src = (uint *)((longlong)_Src + sVar6);
            }
            uVar3 = uVar3 - 1;
            _Filename = local_2078;
            puVar10 = _Src + 1;
          }
        }
      }
    }
  }
  if (bVar12) {
    if (uVar3 != 0) {
      FUN_180007180(plVar1);
      local_2038 = (ushort *)0x0;
    }
    *(ushort **)(param_1 + 0x13f8) = local_2038;
  }
  if (_File != (FILE *)0x0) {
    fclose(_File);
  }
  if (_Filename != (wchar_t *)&DAT_180089844) {
    free(_Filename + -2);
  }
  ppuVar7 = MemBuffer::vftable;
  local_2028 = MemBuffer::vftable;
  if (local_2020 == local_2010) {
    local_2020 = (ushort *)0x0;
  }
  if (local_2020 != (ushort *)0x0) {
    free(local_2020);
    ppuVar7 = extraout_RAX;
  }
  return CONCAT71((int7)((ulonglong)ppuVar7 >> 8),1);
}


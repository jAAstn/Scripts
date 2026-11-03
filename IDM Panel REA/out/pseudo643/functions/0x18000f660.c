// rea decompile_all
// name: FUN_18000f660
// address: 0x18000f660
// body: available
// range: 0x18000f660-0x18000f848 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_18000f660(ulonglong *param_1,wchar_t *param_2)

{
  short sVar1;
  uint uVar2;
  uint uVar3;
  longlong lVar4;
  bool bVar5;
  int iVar6;
  ulonglong in_RAX;
  ulonglong uVar7;
  undefined4 extraout_var;
  undefined4 extraout_var_00;
  undefined4 extraout_var_01;
  wchar_t *_Str1;
  uint uVar8;
  wchar_t *_MaxCount;
  wchar_t *_Str2;
  uint uVar9;
  ulonglong uVar10;
  ulonglong uVar11;
  uint uVar12;
  bool bVar13;
  bool bVar14;
  
  if ((*(char *)((longlong)param_1 + 0x11) == '\0') && (*(char *)((longlong)param_2 + 0x11) == '\0')
     ) {
    bVar5 = false;
  }
  else {
    bVar5 = true;
  }
  uVar2 = *(uint *)(param_2 + 4);
  uVar11 = 0;
  uVar3 = (uint)param_1[1];
  _MaxCount = param_2;
  if (uVar2 != 0) {
    do {
      uVar7 = FUN_180007df0((longlong *)param_2,_MaxCount,(uint)uVar11);
      iVar6 = (int)uVar11;
      uVar10 = uVar7 & 0xffffffff;
      in_RAX = 0;
      if ((char)(uVar7 >> 0x18) < '\0') {
        uVar10 = (ulonglong)uVar2;
      }
      uVar9 = (uint)uVar10;
      uVar8 = uVar9 - iVar6;
      _MaxCount = (wchar_t *)(ulonglong)uVar8;
      if ((uVar8 != 0) && (uVar12 = uVar8 - 1, uVar12 <= uVar3)) {
        lVar4 = *(longlong *)param_2;
        in_RAX = (ulonglong)(uVar9 - 1);
        if (*(short *)(lVar4 + in_RAX * 2) == 0x2a) {
          _MaxCount = (wchar_t *)*param_1;
          if ((_MaxCount != (wchar_t *)0x0) && (in_RAX = uVar11 >> 0x1f & 1, (char)in_RAX == '\0'))
          {
            uVar8 = uVar12 + iVar6;
            in_RAX = (ulonglong)uVar8;
            bVar13 = uVar8 < *(uint *)(param_2 + 4);
            bVar14 = uVar8 == *(uint *)(param_2 + 4);
            _Str2 = _MaxCount;
LAB_18000f70b:
            _MaxCount = _Str2;
            if (bVar13 || bVar14) {
LAB_18000f718:
              _Str1 = (wchar_t *)(lVar4 + (longlong)iVar6 * 2);
              _MaxCount = (wchar_t *)(ulonglong)uVar12;
              if (bVar5) {
                iVar6 = _wcsnicmp(_Str1,_Str2,(size_t)_MaxCount);
                in_RAX = CONCAT44(extraout_var,iVar6);
              }
              else {
LAB_18000f802:
                iVar6 = wcsncmp(_Str1,_Str2,(size_t)_MaxCount);
                in_RAX = CONCAT44(extraout_var_01,iVar6);
              }
LAB_18000f808:
              _MaxCount = _Str2;
              if ((int)in_RAX == 0) {
                return CONCAT71((int7)(in_RAX >> 8),1);
              }
            }
          }
        }
        else {
          in_RAX = uVar11 & 0xffffffff;
          sVar1 = *(short *)(lVar4 + in_RAX * 2);
          if (sVar1 == 0x2a) {
            uVar8 = (uVar3 - uVar8) + 1;
            iVar6 = iVar6 + 1;
            if ((uint)param_1[1] < uVar8) {
              _MaxCount = (wchar_t *)&DAT_180089844;
            }
            else {
              in_RAX = *param_1;
              _MaxCount = (wchar_t *)(in_RAX + (ulonglong)uVar8 * 2);
              if (_MaxCount == (wchar_t *)0x0) goto LAB_18000f80c;
            }
            in_RAX = 0;
            if (-1 < iVar6) {
              bVar13 = uVar9 < *(uint *)(param_2 + 4);
              bVar14 = uVar9 == *(uint *)(param_2 + 4);
              _Str2 = _MaxCount;
              goto LAB_18000f70b;
            }
          }
          else if (sVar1 == 0x7e) {
            if ((uVar3 < uVar8) ||
               (in_RAX = *param_1, *(short *)(in_RAX + (ulonglong)(uVar3 - uVar8) * 2) == 0x2e)) {
              uVar8 = (uVar3 - uVar8) + 1;
              iVar6 = iVar6 + 1;
              if ((uint)param_1[1] < uVar8) {
                _MaxCount = (wchar_t *)&DAT_180089844;
              }
              else {
                in_RAX = *param_1;
                _MaxCount = (wchar_t *)(in_RAX + (ulonglong)uVar8 * 2);
                if (_MaxCount == (wchar_t *)0x0) goto LAB_18000f80c;
              }
              in_RAX = 0;
              if ((-1 < iVar6) &&
                 (in_RAX = (ulonglong)(iVar6 + uVar12), _Str2 = _MaxCount,
                 iVar6 + uVar12 <= *(uint *)(param_2 + 4))) goto LAB_18000f718;
            }
          }
          else if ((((uVar3 == uVar8) && (_Str2 = (wchar_t *)*param_1, _Str2 != (wchar_t *)0x0)) &&
                   (in_RAX = uVar11 >> 0x1f & 1, (char)in_RAX == '\0')) &&
                  (uVar9 <= *(uint *)(param_2 + 4))) {
            _Str1 = (wchar_t *)(lVar4 + (longlong)iVar6 * 2);
            if (!bVar5) goto LAB_18000f802;
            iVar6 = _wcsnicmp(_Str1,_Str2,(size_t)_MaxCount);
            in_RAX = CONCAT44(extraout_var_00,iVar6);
            goto LAB_18000f808;
          }
        }
      }
LAB_18000f80c:
      do {
        uVar8 = (int)uVar10 + 1;
        uVar10 = (ulonglong)uVar8;
      } while (*(short *)(*(longlong *)param_2 + uVar10 * 2) == 0x7c);
      uVar11 = (ulonglong)uVar8;
    } while (uVar8 < uVar2);
  }
  return in_RAX & 0xffffffffffffff00;
}


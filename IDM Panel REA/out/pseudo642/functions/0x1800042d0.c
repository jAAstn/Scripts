// rea decompile_all
// name: FUN_1800042d0
// address: 0x1800042d0
// body: available
// range: 0x1800042d0-0x18000455f inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


longlong * FUN_1800042d0(longlong param_1,longlong *param_2)

{
  wchar_t wVar1;
  int iVar2;
  longlong lVar3;
  wchar_t *pwVar4;
  int iVar5;
  UINT UVar6;
  wchar_t *_Str;
  wchar_t *pwVar7;
  wchar_t *pwVar8;
  undefined8 uVar9;
  
  param_2[1] = 0;
  *param_2 = (longlong)&DAT_1800847c4;
  *(undefined2 *)(param_2 + 2) = 0;
  lVar3 = *(longlong *)(param_1 + 0x18);
  if ((lVar3 != 0) &&
     ((((iVar2 = *(int *)(lVar3 + 0x38), iVar2 == -0x7ff5ec6f || (iVar2 == -0x7ff5fe4a)) &&
       (pwVar4 = *(wchar_t **)(lVar3 + 0x10), pwVar4 != (wchar_t *)0x0)) &&
      (pwVar7 = pwVar4, *pwVar4 != L'\0')))) {
    while( true ) {
      _Str = (wchar_t *)0x0;
      if ((pwVar7 == (wchar_t *)0xffffffffffffffff) || (wVar1 = *pwVar7, wVar1 == L'\0'))
      goto LAB_1800043d3;
      if (wVar1 == L'\'') {
        iVar5 = 0;
      }
      else if (wVar1 == L'\"') {
        iVar5 = 1;
      }
      else if (wVar1 == L'«') {
        iVar5 = 2;
      }
      else if (wVar1 == L'»') {
        iVar5 = 3;
      }
      else if (wVar1 == L'“') {
        iVar5 = 4;
      }
      else {
        iVar5 = 5;
        if (wVar1 != L'„') {
          iVar5 = -1;
        }
      }
      if (-1 < iVar5) break;
      pwVar7 = pwVar7 + 1;
    }
    _Str = (wchar_t *)0x0;
    if (pwVar7 != (wchar_t *)0x0) {
      if ((wVar1 == L'\'') || (wVar1 == L'\"')) {
        pwVar7 = pwVar7 + 1;
        _Str = wcspbrk(pwVar7,L"\'\"«»“„ ");
        if (_Str != (wchar_t *)0x0) {
          if (*_Str != wVar1) {
            pwVar7 = _Str;
            if (*_Str == L' ') {
              pwVar7 = wcspbrk(_Str,L"\'\"«»“„");
            }
            _Str = (wchar_t *)0x0;
            goto LAB_18000445d;
          }
          goto LAB_180004486;
        }
LAB_18000445d:
        if (pwVar7 != (wchar_t *)0x0) goto LAB_180004466;
      }
      else {
LAB_180004466:
        pwVar7 = pwVar7 + 1;
        _Str = wcspbrk(pwVar7,L"\'\"«»”");
        if (_Str != (wchar_t *)0x0) {
LAB_180004486:
          if (pwVar7 == (wchar_t *)0x0) {
            return param_2;
          }
          goto LAB_180004515;
        }
      }
    }
LAB_1800043d3:
    iVar5 = wcsncmp(pwVar4,L"Objekt",6);
    if (iVar2 == -0x7ff5ec6f) {
      pwVar7 = pwVar4 + 7;
      if (iVar5 != 0) {
        pwVar7 = pwVar4;
      }
    }
    else if (iVar5 == 0) {
      UVar6 = SysStringLen(pwVar4);
      pwVar7 = pwVar4 + UVar6;
      pwVar8 = pwVar7 + -1;
      _Str = pwVar7 + -1;
      if (pwVar7[-1] != L'.') {
        pwVar8 = pwVar7;
        _Str = pwVar7;
      }
      do {
        if (pwVar8 <= pwVar4) {
          pwVar8 = (wchar_t *)0x0;
          break;
        }
        pwVar8 = pwVar8 + -1;
      } while (*pwVar8 != L' ');
      pwVar7 = pwVar8 + 1;
      if (pwVar8 == (wchar_t *)0x0) {
        pwVar7 = (wchar_t *)0x0;
      }
    }
    else {
      if (pwVar4[0x18] != L' ') {
        return param_2;
      }
      pwVar7 = pwVar4 + 0x19;
    }
    if (pwVar7 != (wchar_t *)0x0) {
      if (_Str == (wchar_t *)0x0) {
        wVar1 = *pwVar7;
        _Str = pwVar7;
        while (wVar1 != L'\0') {
          if (wVar1 == L' ') goto LAB_180004515;
          pwVar4 = _Str + 1;
          _Str = _Str + 1;
          wVar1 = *pwVar4;
        }
        _Str = (wchar_t *)0x0;
LAB_180004515:
        if (_Str == (wchar_t *)0x0) {
          return param_2;
        }
      }
      uVar9 = FUN_180006180(param_2,pwVar7,(uint)((longlong)_Str - (longlong)pwVar7 >> 1),0xff,0);
      if ((char)uVar9 != '\0') {
        FUN_180006fb0(param_2);
      }
    }
  }
  return param_2;
}


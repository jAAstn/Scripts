// rea decompile_all
// name: FUN_1800049b0
// address: 0x1800049b0
// body: available
// range: 0x1800049b0-0x180004b67 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8
FUN_1800049b0(undefined8 param_1,int param_2,undefined8 param_3,undefined8 param_4,longlong *param_5
             )

{
  wchar_t *_Str;
  int iVar1;
  int iVar2;
  int iVar3;
  FILE *_File;
  wchar_t *_Memory;
  wchar_t *pwVar4;
  uint uVar5;
  int iVar6;
  longlong lVar7;
  uint uVar8;
  ulonglong uVar9;
  wchar_t *local_48;
  wchar_t *local_40;
  undefined8 local_38;
  undefined2 local_30;
  
  iVar2 = 0;
  if (param_2 != 1) {
    return 0x80020003;
  }
  local_40 = (wchar_t *)&DAT_180089844;
  uVar8 = *(uint *)(param_5 + 2);
  uVar9 = (ulonglong)uVar8;
  local_38 = 0;
  local_30 = 0xff;
  FUN_180007a20(&local_40,0x20a);
  _Str = local_40;
  if (uVar8 != 0) {
    iVar1 = local_38._4_4_;
    lVar7 = uVar9 * 0x18;
    _Memory = local_48;
    iVar6 = iVar2;
    do {
      uVar8 = (int)uVar9 - 1;
      uVar9 = (ulonglong)uVar8;
      lVar7 = lVar7 + -0x18;
      if (iVar6 != 0) {
        putwchar(L' ');
      }
      if (iVar1 == 0) {
        uVar5 = 0;
      }
      else {
        uVar5 = iVar1 - 1U >> 1;
      }
      iVar3 = VariantToString(*param_5 + lVar7,_Str,uVar5);
      pwVar4 = _Memory;
      if (-1 < iVar3) {
        if (iVar1 == 0) {
          uVar5 = 0;
        }
        else {
          uVar5 = iVar1 - 1U >> 1;
        }
        uVar5 = FUN_18000111c(_Str,(ulonglong)uVar5);
        _Str[uVar5] = L'\0';
        if (uVar5 != 0) {
          iVar2 = 1;
          _File = __acrt_iob_func(1);
          fputws(_Str,_File);
          local_48 = _Str;
          _Memory = _Str;
        }
        pwVar4 = _Memory;
        if (((iVar2 != 0) && (iVar2 = 0, pwVar4 = (wchar_t *)0x0, _Memory != local_48)) &&
           (pwVar4 = _Memory, _Memory != (wchar_t *)0x0)) {
          free(_Memory);
        }
      }
      _Memory = pwVar4;
      iVar6 = iVar6 + 1;
    } while (uVar8 != 0);
  }
  putwchar(L'\n');
  if (_Str != (wchar_t *)&DAT_180089844) {
    free(_Str + -2);
  }
  return 0;
}


// rea decompile_all
// name: FUN_1800144c0
// address: 0x1800144c0
// body: available
// range: 0x1800144c0-0x1800146a7 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_1800144c0(HMODULE param_1,int param_2)

{
  ulonglong uVar1;
  int iVar2;
  uint uVar3;
  ulonglong *puVar4;
  void *pvVar5;
  wchar_t *_Str2;
  wchar_t *pwVar6;
  wchar_t *_String;
  size_t _MaxCount;
  uint local_res20 [2];
  undefined8 *local_38 [4];
  
  if (param_2 == 0) {
    if (DAT_180089865 == '\0') {
      ControlMonitoring(2,0,(undefined8 *)0x0);
      FUN_180009140();
    }
    return 1;
  }
  if (param_2 != 1) {
    return 1;
  }
  DAT_1800898b8 = param_1;
  DisableThreadLibraryCalls(param_1);
  FUN_180009820((longlong *)local_38,0);
  puVar4 = (ulonglong *)FUN_18000efe0(local_res20,local_38,'\x01');
  uVar1 = *puVar4;
  iVar2 = (int)(uVar1 >> 0x20);
  if (iVar2 < 1) {
LAB_180014628:
    _wcslwr((wchar_t *)&DAT_180089844);
    pwVar6 = (wchar_t *)&DAT_180089844;
  }
  else {
    pvVar5 = malloc((ulonglong)(iVar2 * 2 + 0x24));
    _String = (wchar_t *)((longlong)pvVar5 + 4);
    if (pvVar5 == (void *)0x0) {
      _String = (wchar_t *)0x0;
    }
    if (_String == (wchar_t *)0x0) goto LAB_180014628;
    _String[uVar1 >> 0x20] = L'\0';
    memcpy(_String,(void *)((longlong)local_38[0] + (uVar1 & 0xffffffff) * 2),
           (ulonglong)(uint)(iVar2 * 2));
    _wcslwr(_String);
    if (iVar2 * 2 != -0x20) {
      pwVar6 = _String;
      if (iVar2 == 0xc) {
        _MaxCount = 0xc;
        _Str2 = L"explorer.exe";
LAB_1800145e6:
        iVar2 = wcsncmp(_String,_Str2,_MaxCount);
        if (iVar2 != 0) goto LAB_180014634;
      }
      else {
        if (iVar2 == 9) {
          _MaxCount = 9;
          _Str2 = L"idman.exe";
          goto LAB_1800145e6;
        }
        if (iVar2 != 0x13) goto LAB_180014634;
        iVar2 = wcsncmp(_String,L"idmintegrator64.exe",0x13);
        if (iVar2 != 0) {
          _MaxCount = 0x13;
          _Str2 = L"idmintegratoraa.exe";
          goto LAB_1800145e6;
        }
      }
      DAT_180089865 = 0;
      uVar3 = FUN_180009780();
      if (0x601ffff < uVar3) {
        DAT_1800898b0 = DAT_1800898b0 | 0x800;
      }
      FUN_1800494a0();
      goto LAB_18001463b;
    }
    pwVar6 = (wchar_t *)&DAT_180089844;
    if (_String != (wchar_t *)&DAT_180089844) {
      free(_String + -2);
    }
  }
LAB_180014634:
  DAT_180089865 = 1;
LAB_18001463b:
  if (pwVar6 != (wchar_t *)&DAT_180089844) {
    free(pwVar6 + -2);
  }
  if (local_38[0] != &DAT_180089844) {
    free((void *)((longlong)local_38[0] + -4));
  }
  return 1;
}


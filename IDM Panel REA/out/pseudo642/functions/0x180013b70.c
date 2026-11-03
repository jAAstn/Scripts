// rea decompile_all
// name: FUN_180013b70
// address: 0x180013b70
// body: available
// range: 0x180013b70-0x180013d60 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


/* WARNING: Removing unreachable block (ram,0x000180013c32) */

undefined8 FUN_180013b70(HMODULE param_1,int param_2)

{
  ulonglong uVar1;
  int iVar2;
  uint uVar3;
  ulonglong *puVar4;
  void *pvVar5;
  wchar_t *pwVar6;
  wchar_t *_Str1;
  size_t _MaxCount;
  uint local_res20 [2];
  undefined2 *local_48 [4];
  
  if (param_2 == 0) {
    if (DAT_1800847e5 == '\0') {
      ControlMonitoring(2,0,(undefined8 *)0x0);
      FUN_180008f00();
    }
    return 1;
  }
  if (param_2 != 1) {
    return 1;
  }
  DAT_180084838 = param_1;
  DisableThreadLibraryCalls(param_1);
  FUN_1800095e0((longlong *)local_48,0);
  puVar4 = (ulonglong *)FUN_18000eec0(local_res20,local_48,'\x01');
  uVar1 = *puVar4;
  iVar2 = (int)(uVar1 >> 0x20);
  if (iVar2 < 1) {
LAB_180013c37:
    pwVar6 = &DAT_1800847c4;
    _wcslwr(&DAT_1800847c4);
LAB_180013c49:
    iVar2 = 0;
    _Str1 = &DAT_1800847c4;
    if (pwVar6 != &DAT_1800847c4) {
      free(pwVar6 + -2);
    }
  }
  else {
    pvVar5 = malloc((ulonglong)(iVar2 * 2 + 0x24));
    pwVar6 = (wchar_t *)((longlong)pvVar5 + 4);
    if (pvVar5 == (void *)0x0) {
      pwVar6 = (wchar_t *)0x0;
    }
    if (pwVar6 == (wchar_t *)0x0) goto LAB_180013c37;
    pwVar6[uVar1 >> 0x20] = L'\0';
    memcpy(pwVar6,local_48[0] + (uVar1 & 0xffffffff),(ulonglong)(uint)(iVar2 * 2));
    _wcslwr(pwVar6);
    _Str1 = pwVar6;
    if (iVar2 * 2 == -0x20) goto LAB_180013c49;
  }
  if (iVar2 == 0xc) {
    _MaxCount = 0xc;
    pwVar6 = L"explorer.exe";
LAB_180013cc6:
    iVar2 = wcsncmp(_Str1,pwVar6,_MaxCount);
    if (iVar2 != 0) {
LAB_180013cf7:
      DAT_1800847e5 = 1;
      goto LAB_180013cfe;
    }
  }
  else {
    if (iVar2 == 9) {
      _MaxCount = 9;
      pwVar6 = L"idman.exe";
      goto LAB_180013cc6;
    }
    if (iVar2 != 0x13) goto LAB_180013cf7;
    iVar2 = wcsncmp(_Str1,L"idmintegrator64.exe",0x13);
    if (iVar2 != 0) {
      _MaxCount = 0x13;
      pwVar6 = L"idmintegratoraa.exe";
      goto LAB_180013cc6;
    }
  }
  DAT_1800847e5 = 0;
  uVar3 = FUN_180009540();
  if (0x601ffff < uVar3) {
    DAT_180084830 = DAT_180084830 | 0x800;
  }
  FUN_180047970();
LAB_180013cfe:
  if (_Str1 != &DAT_1800847c4) {
    free(_Str1 + -2);
  }
  if (local_48[0] != &DAT_1800847c4) {
    free(local_48[0] + -2);
  }
  return 1;
}


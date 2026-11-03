// rea decompile_all
// name: FUN_180049330
// address: 0x180049330
// body: available
// range: 0x180049330-0x18004949e inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180049330(uint param_1)

{
  uint uVar1;
  void *_Src;
  wchar_t *pwVar2;
  int iVar3;
  ulonglong uVar4;
  uint uVar5;
  LPCWSTR local_38;
  undefined8 local_30;
  undefined2 local_28;
  
  local_38 = (LPCWSTR)&DAT_180089844;
  local_30 = 0;
  local_28 = 0xff;
  FUN_180007a20(&local_38,0xca);
  _Src = (void *)FUN_180008730(0x51a9);
  if (_Src == (void *)0x0) {
LAB_1800493d5:
    local_30 = local_30 & 0xffffffff00000000;
    *local_38 = L'\0';
  }
  else {
    uVar4 = 0xffffffffffffffff;
    do {
      uVar4 = uVar4 + 1;
    } while (*(short *)((longlong)_Src + uVar4 * 2) != 0);
    iVar3 = (int)uVar4;
    if (iVar3 < 1) goto LAB_1800493d5;
    uVar1 = iVar3 * 2 + 2;
    if (local_30._4_4_ < uVar1) {
      uVar1 = FUN_180007a20(&local_38,uVar1);
      if (uVar1 == 0) goto LAB_1800493d5;
    }
    local_30 = CONCAT44(local_30._4_4_,iVar3);
    local_38[uVar4 & 0xffffffff] = L'\0';
    memcpy(local_38,_Src,(ulonglong)(uint)(iVar3 * 2));
  }
  uVar1 = (uint)local_30 * 2 + 10;
  uVar5 = (uint)local_30;
  if (local_30._4_4_ < uVar1) {
    uVar1 = FUN_180007a20(&local_38,uVar1);
    if (uVar1 == 0) goto LAB_18004943d;
    uVar5 = (uint)local_30;
  }
  local_30 = CONCAT44(local_30._4_4_,uVar5 + 4);
  local_38[(ulonglong)uVar5 + 4] = L'\0';
  builtin_wcsncpy(local_38 + uVar5,L"\r\n\r\n",4);
LAB_18004943d:
  pwVar2 = (wchar_t *)FUN_180008730(0x51ac);
  FUN_1800125d0((longlong *)&local_38,pwVar2,0x14,(ulonglong)param_1);
  MessageBoxW((HWND)0x0,local_38,L"Internet Download Manager",0x10040);
  if (local_38 != (LPCWSTR)&DAT_180089844) {
    free(local_38 + -2);
  }
  return;
}


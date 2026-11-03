// rea decompile_all
// name: FUN_180032fe0
// address: 0x180032fe0
// body: available
// range: 0x180032fe0-0x18003311e inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_180032fe0(undefined8 param_1,longlong param_2)

{
  longlong lVar1;
  int iVar2;
  size_t sVar3;
  undefined8 *_Dst;
  ulonglong uVar4;
  undefined8 uVar5;
  undefined8 in_stack_ffffffffffffffc8;
  undefined8 *local_28;
  undefined8 local_20;
  undefined2 local_18;
  
  iVar2 = FUN_180006e00((longlong *)
                        ((longlong)*(int *)(*(longlong *)(param_2 + 8) + 8) + param_2 + 0x70),
                        (byte *)"/frag(",0,0xffffffff,in_stack_ffffffffffffffc8,'\0');
  if (iVar2 < 0) {
    return 6;
  }
  *(undefined1 *)(param_2 + 0xc2) = 1;
  lVar1 = DAT_1800898c0;
  if (*(char *)(param_2 + 0xc1) != '\0') {
    *(undefined1 *)(param_2 + 0xc3) = 1;
    return 6;
  }
  if (2 < *(byte *)(param_2 + 0xb0)) {
    return 6;
  }
  if (*(char *)(DAT_1800898c0 + 0x11bf) != '\0') {
    return 1;
  }
  sVar3 = strlen("FLV");
  local_18 = 0x100;
  iVar2 = (int)sVar3;
  if (0 < iVar2) {
    local_20._4_4_ = iVar2 + 0x10;
    _Dst = malloc((ulonglong)local_20._4_4_);
    if (_Dst != (undefined8 *)0x0) {
      local_20 = CONCAT44(local_20._4_4_,iVar2);
      *(undefined1 *)((sVar3 & 0xffffffff) + (longlong)_Dst) = 0;
      local_28 = _Dst;
      memcpy(_Dst,&DAT_18007648c,sVar3 & 0xffffffff);
      goto LAB_1800330cb;
    }
  }
  _Dst = &DAT_180089844;
  local_28 = &DAT_180089844;
  local_20 = 0;
LAB_1800330cb:
  uVar4 = FUN_18000f460((ulonglong *)&local_28,(longlong *)(lVar1 + 0x11f8));
  if (_Dst != &DAT_180089844) {
    free(_Dst);
  }
  uVar5 = 6;
  if ((char)uVar4 != '\0') {
    uVar5 = 1;
  }
  return uVar5;
}


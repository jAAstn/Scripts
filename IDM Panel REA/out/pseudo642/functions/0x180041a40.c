// rea decompile_all
// name: FUN_180041a40
// address: 0x180041a40
// body: available
// range: 0x180041a40-0x180041c37 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180041a40(longlong param_1)

{
  uint uVar1;
  HRESULT HVar2;
  undefined4 uVar3;
  byte bVar4;
  longlong *local_res8;
  undefined1 local_68 [8];
  undefined8 local_60;
  undefined1 local_58 [8];
  undefined8 local_50;
  undefined1 local_48 [8];
  ulonglong local_40;
  _union_2707 local_38;
  
  VariantInit((VARIANTARG *)&local_38.n2);
  *(uint *)(param_1 + 0x1b0) = *(uint *)(param_1 + 0x1b0) | 0x100000;
  local_38.n2.vt = 0x2008;
  local_38.decVal.u2 = *(_union_1719 *)(param_1 + 0x198);
  bVar4 = 0;
  uVar3 = 4;
  local_res8 = (longlong *)0x0;
  uVar1 = CoCreateInstance((IID *)&DAT_18006bc68,(LPUNKNOWN)0x0,4,(IID *)&DAT_18006bc78,&local_res8)
  ;
  if (uVar1 == 0) {
    bVar4 = 0;
    if (local_res8 != (longlong *)0x0) {
      uVar1 = (**(code **)(*local_res8 + 0x28))(local_res8,0,&local_38);
      if (uVar1 == 0) {
        bVar4 = 3;
      }
      else {
        bVar4 = uVar1 == 0x80004001;
      }
      goto LAB_180041b03;
    }
  }
  else {
LAB_180041b03:
    if (local_res8 != (longlong *)0x0) {
      (**(code **)(*local_res8 + 0x10))();
    }
    if (bVar4 != 0) goto LAB_180041b22;
  }
  FUN_180047800(uVar1);
LAB_180041b22:
  if (*(char *)(param_1 + 0x1ac) != '\0') {
    local_40 = (ulonglong)bVar4;
    local_68[0] = 0;
    if (bVar4 != 0) {
      uVar3 = 2;
    }
    local_60 = 0;
    local_58[0] = 0;
    local_50 = 0;
    local_48[0] = 0;
    FUN_1800401a0(param_1,*(uint *)(param_1 + 0x1a8),uVar3,1,(ulonglong *)local_48,
                  (ulonglong *)local_58,(ulonglong *)local_68);
  }
  *(undefined8 *)(param_1 + 0x1a4) = 0;
  *(undefined4 *)(param_1 + 0x1a0) = 0;
  *(undefined1 *)(param_1 + 0x1ac) = 0;
  *(undefined4 *)(param_1 + 0x1b0) = 0;
  *(undefined4 *)(param_1 + 0x1d8) = 0;
  **(undefined1 **)(param_1 + 0x1d0) = 0;
  *(undefined4 *)(param_1 + 0x1f0) = 0;
  **(undefined1 **)(param_1 + 0x1e8) = 0;
  *(undefined4 *)(param_1 + 0x208) = 0;
  **(undefined1 **)(param_1 + 0x200) = 0;
  *(undefined4 *)(param_1 + 0x220) = 0;
  **(undefined1 **)(param_1 + 0x218) = 0;
  if (*(SAFEARRAY **)(param_1 + 0x198) != (SAFEARRAY *)0x0) {
    HVar2 = SafeArrayUnlock(*(SAFEARRAY **)(param_1 + 0x198));
    if (-1 < HVar2) {
      HVar2 = SafeArrayDestroy(*(SAFEARRAY **)(param_1 + 0x198));
      if (-1 < HVar2) {
        *(undefined8 *)(param_1 + 0x198) = 0;
      }
    }
  }
  return;
}


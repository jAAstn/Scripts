// rea decompile_all
// name: FUN_1800444c0
// address: 0x1800444c0
// body: available
// range: 0x1800444c0-0x1800445fc inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_1800444c0(longlong param_1,uint param_2,undefined8 **param_3)

{
  byte bVar1;
  undefined8 *_Src;
  bool bVar2;
  ulonglong in_RAX;
  longlong lVar3;
  ulonglong uVar4;
  ulonglong _Size;
  bool bVar5;
  undefined8 *local_38;
  undefined8 local_30;
  undefined2 local_28;
  
  bVar5 = false;
  if ((*(char *)(param_1 + 0x30) != '\0') || (*(uint *)(param_3 + 1) == 0)) {
    return in_RAX & 0xffffffffffffff00;
  }
  bVar1 = *(byte *)(param_3 + 2);
  if ((bVar1 == 1) || (bVar1 == 0xff)) {
    local_38 = &DAT_180089844;
    local_30 = 0;
    local_28 = 2;
    FUN_1800063b0((longlong *)&local_38,(LPCWSTR)*param_3,*(uint *)(param_3 + 1),bVar1,0);
    param_3 = &local_38;
    bVar5 = true;
  }
  bVar2 = FUN_1800442b0(param_1,*(int *)(param_3 + 1) + 0x17,",%u=%u:",(ulonglong)param_2);
  if (bVar2) {
    _Size = (ulonglong)*(uint *)(param_3 + 1);
    lVar3 = *(longlong *)(param_1 + 0x20);
    _Src = *param_3;
    uVar4 = lVar3 + _Size;
    if (*(ulonglong *)(param_1 + 0x28) < uVar4) {
      lVar3 = FUN_180003340((undefined8 *)(param_1 + 0x18),uVar4);
      if ((lVar3 == 0) ||
         (lVar3 = *(longlong *)(param_1 + 0x20), *(longlong *)(param_1 + 0x18) + lVar3 == 0))
      goto LAB_1800445b3;
    }
    memcpy((void *)(*(longlong *)(param_1 + 0x18) + lVar3),_Src,_Size);
    *(ulonglong *)(param_1 + 0x20) = uVar4;
    if (_Size != 0) {
      uVar4 = 1;
      goto LAB_1800445b5;
    }
  }
LAB_1800445b3:
  uVar4 = 0;
LAB_1800445b5:
  if ((bVar5) && (local_38 != &DAT_180089844)) {
    free(local_38);
  }
  return uVar4;
}


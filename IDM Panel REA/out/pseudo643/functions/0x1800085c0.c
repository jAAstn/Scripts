// rea decompile_all
// name: FUN_1800085c0
// address: 0x1800085c0
// body: available
// range: 0x1800085c0-0x18000872e inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_1800085c0(undefined8 *param_1,longlong *param_2)

{
  ulonglong *puVar1;
  undefined1 uVar2;
  int iVar3;
  void *_Src;
  longlong lVar4;
  ulonglong uVar5;
  ulonglong uVar6;
  ulonglong _Size;
  
  iVar3 = *(int *)(param_1 + 1);
  puVar1 = (ulonglong *)(param_2 + 1);
  _Size = (ulonglong)(uint)(iVar3 * 2);
  lVar4 = FUN_180003340(param_2,*puVar1 + 3 + _Size);
  if ((lVar4 == 0) || (uVar5 = *puVar1, *param_2 + uVar5 == 0)) {
    return 0;
  }
  uVar6 = uVar5 + 2;
  if ((ulonglong)param_2[2] < uVar6) {
    lVar4 = FUN_180003340(param_2,uVar6);
    uVar5 = *puVar1;
    if ((lVar4 != 0) && (*param_2 + uVar5 != 0)) goto LAB_180008649;
  }
  else {
LAB_180008649:
    *(short *)(uVar5 + *param_2) = (short)(iVar3 * 2);
    param_2[1] = uVar6;
    uVar5 = uVar6;
  }
  uVar2 = *(undefined1 *)(param_1 + 2);
  uVar6 = uVar5 + 1;
  if ((ulonglong)param_2[2] < uVar6) {
    lVar4 = FUN_180003340(param_2,uVar6);
    uVar5 = param_2[1];
    if ((lVar4 == 0) || (*param_2 + uVar5 == 0)) goto LAB_18000869e;
  }
  *(undefined1 *)(uVar5 + *param_2) = uVar2;
  param_2[1] = uVar6;
  uVar5 = uVar6;
LAB_18000869e:
  uVar6 = uVar5;
  if ((_Size != 0) && (_Src = (void *)*param_1, _Src != (void *)0x0)) {
    uVar6 = uVar5 + _Size;
    if ((ulonglong)param_2[2] < uVar6) {
      lVar4 = FUN_180003340(param_2,uVar6);
      uVar5 = param_2[1];
      if (lVar4 == 0) {
        return uVar5;
      }
      if (*param_2 + uVar5 == 0) {
        return uVar5;
      }
    }
    memcpy((void *)(*param_2 + uVar5),_Src,_Size);
    param_2[1] = uVar6;
  }
  return uVar6;
}


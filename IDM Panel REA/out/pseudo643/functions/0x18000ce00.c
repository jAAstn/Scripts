// rea decompile_all
// name: FUN_18000ce00
// address: 0x18000ce00
// body: available
// range: 0x18000ce00-0x18000cf23 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 * FUN_18000ce00(undefined8 *param_1,longlong *param_2,uint *param_3)

{
  char cVar1;
  uint uVar2;
  longlong lVar3;
  void *_Dst;
  int iVar4;
  uint uVar5;
  uint uVar6;
  char *pcVar7;
  
  *param_1 = &DAT_180089844;
  param_1[1] = 0;
  *(undefined2 *)(param_1 + 2) = 0;
  if (0 < (int)param_3[1]) {
    *param_3 = *param_3 + param_3[1] + 1;
    uVar2 = *param_3;
    for (pcVar7 = (char *)((longlong)(int)uVar2 + *param_2);
        pcVar7 < (char *)((ulonglong)*(uint *)(param_2 + 1) + *param_2); pcVar7 = pcVar7 + 1) {
      cVar1 = *pcVar7;
      iVar4 = 0;
      if (cVar1 != '/') {
        if (cVar1 == '?') {
          iVar4 = 1;
        }
        else {
          iVar4 = 2;
          if (cVar1 != '#') {
            iVar4 = -1;
          }
        }
      }
      if (-1 < iVar4) {
        uVar6 = (int)pcVar7 - (int)*param_2;
        goto LAB_18000ce99;
      }
    }
    uVar6 = 0xffffffff;
LAB_18000ce99:
    if ((int)uVar6 < 0) {
      uVar6 = *(uint *)(param_2 + 1);
    }
    uVar6 = uVar6 - uVar2;
    *(ulonglong *)param_3 = CONCAT44(uVar6,uVar2);
    lVar3 = *param_2;
    *(char *)(param_1 + 2) = (char)param_2[2];
    if (((int)uVar6 < 1) ||
       ((*(uint *)((longlong)param_1 + 0xc) < uVar6 + 1 &&
        (uVar5 = FUN_180006060(param_1,uVar6 + 1), uVar5 == 0)))) {
      *(undefined4 *)(param_1 + 1) = 0;
      *(undefined1 *)*param_1 = 0;
    }
    else {
      _Dst = (void *)*param_1;
      *(uint *)(param_1 + 1) = uVar6;
      *(undefined1 *)((longlong)_Dst + (ulonglong)uVar6) = 0;
      memcpy(_Dst,(void *)((ulonglong)uVar2 + lVar3),(ulonglong)uVar6);
      FUN_18000e980(param_1,'\x01');
    }
  }
  return param_1;
}


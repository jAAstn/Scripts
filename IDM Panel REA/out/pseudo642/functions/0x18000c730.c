// rea decompile_all
// name: FUN_18000c730
// address: 0x18000c730
// body: available
// range: 0x18000c730-0x18000c862 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 * FUN_18000c730(undefined8 *param_1,int *param_2)

{
  char *pcVar1;
  int iVar2;
  int iVar3;
  void *_Dst;
  uint uVar4;
  uint uVar5;
  char *pcVar6;
  ulonglong uVar7;
  
  pcVar1 = *(char **)param_2;
  uVar4 = param_2[2];
  for (pcVar6 = pcVar1; pcVar6 < pcVar1 + uVar4; pcVar6 = pcVar6 + 1) {
    iVar2 = 0;
    if ((*pcVar6 != '?') && (iVar2 = 1, *pcVar6 != '#')) {
      iVar2 = -1;
    }
    if (-1 < iVar2) {
      uVar7 = (ulonglong)(uint)((int)pcVar6 - *param_2);
      goto LAB_18000c79f;
    }
  }
  uVar7 = 0xffffffff;
LAB_18000c79f:
  iVar3 = FUN_180006c60((undefined8 *)param_2,0x2f,(uint)uVar7);
  iVar2 = iVar3 + 1;
  if (iVar3 < 0) {
    iVar2 = 0;
  }
  uVar5 = (uint)uVar7 - iVar2;
  if ((uVar7 >> 0x1f & 1) != 0) {
    uVar5 = (uint)uVar7;
  }
  uVar4 = uVar4 - iVar2;
  if (((int)uVar4 < 0) || (uVar4 <= uVar5)) {
    uVar5 = uVar4;
  }
  *(char *)(param_1 + 2) = (char)param_2[4];
  *(undefined1 *)((longlong)param_1 + 0x11) = 0;
  if (0 < (int)uVar5) {
    *(uint *)((longlong)param_1 + 0xc) = uVar5 + 0x10;
    _Dst = malloc((ulonglong)(uVar5 + 0x10));
    *param_1 = _Dst;
    if (_Dst != (void *)0x0) {
      *(uint *)(param_1 + 1) = uVar5;
      *(undefined1 *)((ulonglong)uVar5 + (longlong)_Dst) = 0;
      memcpy(_Dst,pcVar1 + iVar2,(ulonglong)uVar5);
      goto LAB_18000c837;
    }
  }
  param_1[1] = 0;
  *param_1 = &DAT_1800847c4;
LAB_18000c837:
  FUN_18000e860(param_1,'\x01');
  return param_1;
}


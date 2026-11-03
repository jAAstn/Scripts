// rea decompile_all
// name: FUN_18000ce10
// address: 0x18000ce10
// body: available
// range: 0x18000ce10-0x18000cfe4 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_18000ce10(undefined8 *param_1,longlong *param_2,char *param_3)

{
  char *pcVar1;
  char cVar2;
  longlong lVar3;
  void *_Dst;
  undefined1 *puVar4;
  int iVar5;
  int iVar6;
  ulonglong uVar7;
  undefined8 uVar8;
  undefined8 *puVar9;
  char *pcVar10;
  uint uVar11;
  uint uVar12;
  
  uVar7 = FUN_18000c870(param_2,param_3);
  if ((uVar7 >> 0x1f & 1) != 0) {
    return uVar7 & 0xffffffffffffff00;
  }
  lVar3 = *param_2;
  pcVar1 = (char *)(lVar3 + (ulonglong)*(uint *)(param_2 + 1));
  for (pcVar10 = (char *)((int)uVar7 + lVar3); pcVar10 < pcVar1; pcVar10 = pcVar10 + 1) {
    cVar2 = *pcVar10;
    if (cVar2 == '=') {
      iVar5 = 0;
    }
    else if (cVar2 == '&') {
      iVar5 = 1;
    }
    else if (cVar2 == ';') {
      iVar5 = 2;
    }
    else {
      iVar5 = 3;
      if (cVar2 != '#') {
        iVar5 = -1;
      }
    }
    if (-1 < iVar5) {
      uVar12 = (int)pcVar10 - (int)*param_2;
      goto LAB_18000cea0;
    }
  }
  uVar12 = 0xffffffff;
LAB_18000cea0:
  if (((int)uVar12 < 0) || (iVar5 = uVar12 + 1, *(char *)((ulonglong)uVar12 + lVar3) != '=')) {
    puVar9 = FUN_180006f50(param_1);
    return CONCAT71((int7)((ulonglong)puVar9 >> 8),1);
  }
  pcVar10 = (char *)(iVar5 + lVar3);
  do {
    if (pcVar1 <= pcVar10) {
      uVar12 = 0xffffffff;
LAB_18000cf0e:
      uVar11 = uVar12 - iVar5;
      if ((int)uVar12 < 0) {
        uVar11 = uVar12;
      }
      uVar12 = *(uint *)(param_2 + 1) - iVar5;
      if (((int)uVar12 < 0) || (uVar12 <= uVar11)) {
        uVar11 = uVar12;
      }
      *(char *)(param_1 + 2) = (char)param_2[2];
      if ((0 < (int)uVar11) &&
         ((uVar11 + 1 <= *(uint *)((longlong)param_1 + 0xc) ||
          (uVar12 = FUN_180005e30(param_1,uVar11 + 1), uVar12 != 0)))) {
        _Dst = (void *)*param_1;
        *(uint *)(param_1 + 1) = uVar11;
        *(undefined1 *)((ulonglong)uVar11 + (longlong)_Dst) = 0;
        memcpy(_Dst,(char *)(iVar5 + lVar3),(ulonglong)uVar11);
        uVar8 = FUN_18000e860(param_1,'\x01');
        return CONCAT71((int7)((ulonglong)uVar8 >> 8),1);
      }
      puVar4 = (undefined1 *)*param_1;
      *(undefined4 *)(param_1 + 1) = 0;
      *puVar4 = 0;
      return CONCAT71((int7)((ulonglong)puVar4 >> 8),1);
    }
    cVar2 = *pcVar10;
    if (cVar2 == '&') {
      iVar6 = 0;
    }
    else if (cVar2 == ';') {
      iVar6 = 1;
    }
    else {
      iVar6 = 2;
      if (cVar2 != '#') {
        iVar6 = -1;
      }
    }
    if (-1 < iVar6) {
      uVar12 = (int)pcVar10 - (int)*param_2;
      goto LAB_18000cf0e;
    }
    pcVar10 = pcVar10 + 1;
  } while( true );
}


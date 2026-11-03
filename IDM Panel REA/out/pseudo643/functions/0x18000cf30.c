// rea decompile_all
// name: FUN_18000cf30
// address: 0x18000cf30
// body: available
// range: 0x18000cf30-0x18000d104 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_18000cf30(undefined8 *param_1,longlong *param_2,char *param_3)

{
  char *pcVar1;
  char cVar2;
  longlong lVar3;
  void *_Dst;
  undefined1 *puVar4;
  uint uVar5;
  int iVar6;
  int iVar7;
  undefined4 extraout_var;
  undefined8 uVar8;
  undefined8 *puVar9;
  char *pcVar10;
  uint uVar11;
  
  uVar5 = FUN_18000c980(param_2,param_3);
  if ((int)uVar5 < 0) {
    return CONCAT44(extraout_var,uVar5) & 0xffffffffffffff00;
  }
  lVar3 = *param_2;
  pcVar1 = (char *)(lVar3 + (ulonglong)*(uint *)(param_2 + 1));
  for (pcVar10 = (char *)((int)uVar5 + lVar3); pcVar10 < pcVar1; pcVar10 = pcVar10 + 1) {
    cVar2 = *pcVar10;
    if (cVar2 == '=') {
      iVar6 = 0;
    }
    else if (cVar2 == '&') {
      iVar6 = 1;
    }
    else if (cVar2 == ';') {
      iVar6 = 2;
    }
    else {
      iVar6 = 3;
      if (cVar2 != '#') {
        iVar6 = -1;
      }
    }
    if (-1 < iVar6) {
      uVar5 = (int)pcVar10 - (int)*param_2;
      goto LAB_18000cfc0;
    }
  }
  uVar5 = 0xffffffff;
LAB_18000cfc0:
  if (((int)uVar5 < 0) || (iVar6 = uVar5 + 1, *(char *)((ulonglong)uVar5 + lVar3) != '=')) {
    puVar9 = FUN_180007180(param_1);
    return CONCAT71((int7)((ulonglong)puVar9 >> 8),1);
  }
  pcVar10 = (char *)(iVar6 + lVar3);
  do {
    if (pcVar1 <= pcVar10) {
      uVar5 = 0xffffffff;
LAB_18000d02e:
      uVar11 = uVar5 - iVar6;
      if ((int)uVar5 < 0) {
        uVar11 = uVar5;
      }
      uVar5 = *(uint *)(param_2 + 1) - iVar6;
      if (((int)uVar5 < 0) || (uVar5 <= uVar11)) {
        uVar11 = uVar5;
      }
      *(char *)(param_1 + 2) = (char)param_2[2];
      if ((0 < (int)uVar11) &&
         ((uVar11 + 1 <= *(uint *)((longlong)param_1 + 0xc) ||
          (uVar5 = FUN_180006060(param_1,uVar11 + 1), uVar5 != 0)))) {
        _Dst = (void *)*param_1;
        *(uint *)(param_1 + 1) = uVar11;
        *(undefined1 *)((ulonglong)uVar11 + (longlong)_Dst) = 0;
        memcpy(_Dst,(char *)(iVar6 + lVar3),(ulonglong)uVar11);
        uVar8 = FUN_18000e980(param_1,'\x01');
        return CONCAT71((int7)((ulonglong)uVar8 >> 8),1);
      }
      puVar4 = (undefined1 *)*param_1;
      *(undefined4 *)(param_1 + 1) = 0;
      *puVar4 = 0;
      return CONCAT71((int7)((ulonglong)puVar4 >> 8),1);
    }
    cVar2 = *pcVar10;
    if (cVar2 == '&') {
      iVar7 = 0;
    }
    else if (cVar2 == ';') {
      iVar7 = 1;
    }
    else {
      iVar7 = 2;
      if (cVar2 != '#') {
        iVar7 = -1;
      }
    }
    if (-1 < iVar7) {
      uVar5 = (int)pcVar10 - (int)*param_2;
      goto LAB_18000d02e;
    }
    pcVar10 = pcVar10 + 1;
  } while( true );
}


// rea decompile_all
// name: FUN_1800303a0
// address: 0x1800303a0
// body: available
// range: 0x1800303a0-0x18003042f inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_1800303a0(undefined8 *param_1,longlong *param_2)

{
  longlong lVar1;
  undefined1 *puVar2;
  uint uVar3;
  ulonglong *puVar4;
  void *pvVar5;
  ulonglong uVar6;
  int iVar7;
  uint local_res8 [2];
  
  puVar4 = (ulonglong *)FUN_18000c650(local_res8,param_2,'\0');
  lVar1 = *param_2;
  uVar6 = *puVar4;
  *(char *)(param_1 + 2) = (char)param_2[2];
  iVar7 = (int)(uVar6 >> 0x20);
  if (iVar7 < 1) {
LAB_18003040e:
    puVar2 = (undefined1 *)*param_1;
    *(undefined4 *)(param_1 + 1) = 0;
    *puVar2 = 0;
    uVar6 = (ulonglong)puVar2 & 0xffffffffffffff00;
  }
  else {
    if (*(uint *)((longlong)param_1 + 0xc) < iVar7 + 1U) {
      uVar3 = FUN_180006060(param_1,iVar7 + 1U);
      if (uVar3 == 0) goto LAB_18003040e;
    }
    pvVar5 = (void *)*param_1;
    *(int *)(param_1 + 1) = iVar7;
    *(undefined1 *)((uVar6 >> 0x20) + (longlong)pvVar5) = 0;
    pvVar5 = memcpy(pvVar5,(void *)((uVar6 & 0xffffffff) + lVar1),uVar6 >> 0x20);
    uVar6 = CONCAT71((int7)((ulonglong)pvVar5 >> 8),1);
  }
  return uVar6;
}


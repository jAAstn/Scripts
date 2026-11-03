// rea decompile_all
// name: FUN_180044980
// address: 0x180044980
// body: available
// range: 0x180044980-0x180044a4a inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_180044980(longlong param_1,undefined8 param_2,undefined8 *param_3)

{
  ulonglong uVar1;
  undefined8 *puVar2;
  longlong lVar3;
  undefined8 uVar4;
  bool bVar5;
  ulonglong in_RAX;
  undefined7 extraout_var;
  ulonglong uVar6;
  longlong lVar7;
  longlong lVar8;
  
  if (*(char *)(param_1 + 0x30) != '\0') {
    return in_RAX & 0xffffffffffffff00;
  }
  lVar8 = 0x14;
  bVar5 = FUN_1800442b0(param_1,0x2b,",%u=%u/",0x91);
  uVar6 = CONCAT71(extraout_var,bVar5);
  if ((!bVar5) || (param_3 == (undefined8 *)0x0)) goto LAB_180044a39;
  lVar7 = *(longlong *)(param_1 + 0x20);
  uVar1 = lVar7 + 0x14;
  if (*(ulonglong *)(param_1 + 0x28) < uVar1) {
    uVar6 = FUN_180003340((undefined8 *)(param_1 + 0x18),uVar1);
    if ((uVar6 != 0) &&
       (lVar7 = *(longlong *)(param_1 + 0x20), *(longlong *)(param_1 + 0x18) + lVar7 != 0))
    goto LAB_180044a07;
    lVar8 = 0;
  }
  else {
LAB_180044a07:
    uVar4 = param_3[1];
    lVar3 = *(longlong *)(param_1 + 0x18);
    puVar2 = (undefined8 *)(lVar3 + lVar7);
    *puVar2 = *param_3;
    puVar2[1] = uVar4;
    uVar6 = (ulonglong)*(uint *)(param_3 + 2);
    *(uint *)(lVar3 + 0x10 + lVar7) = *(uint *)(param_3 + 2);
    *(ulonglong *)(param_1 + 0x20) = uVar1;
  }
  if (lVar8 != 0) {
    return CONCAT71((int7)(uVar6 >> 8),1);
  }
LAB_180044a39:
  return uVar6 & 0xffffffffffffff00;
}


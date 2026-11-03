// rea decompile_all
// name: FUN_180003790
// address: 0x180003790
// body: available
// range: 0x180003790-0x180003879 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_180003790(longlong param_1,uint param_2)

{
  uint uVar1;
  longlong lVar2;
  uint uVar3;
  ulonglong uVar4;
  ushort *puVar5;
  ushort uVar6;
  uint uVar7;
  
  if (((param_2 == 0) && (param_2 = *(uint *)(param_1 + 0x2c), param_2 == 0)) &&
     (param_2 = *(uint *)(param_1 + 0x30), param_2 < 0x10)) {
    param_2 = 0x10;
  }
  uVar1 = *(uint *)(param_1 + 0x34);
  uVar7 = *(int *)(param_1 + 0x30) + param_2;
  if (uVar7 <= uVar1) {
    return CONCAT71((uint7)(uint3)(uVar1 >> 8),1);
  }
  uVar3 = uVar7 - uVar1;
  if (uVar7 - uVar1 <= param_2 >> 1) {
    uVar3 = param_2 >> 1;
  }
  if ((*(short *)(param_1 + 0x38) == *(short *)(param_1 + 0x3a)) ||
     (*(uint *)(param_1 + 0x28) < uVar7)) {
    uVar4 = FUN_180003880(param_1,uVar7);
    if ((char)uVar4 == '\0') goto LAB_18000386d;
  }
  puVar5 = malloc((ulonglong)*(uint *)(param_1 + 4) * (ulonglong)uVar3 + 0x10);
  uVar4 = 0;
  if (puVar5 != (ushort *)0x0) {
    uVar6 = 0;
    if (*(ushort *)(param_1 + 0x3a) != 0) {
      do {
        if (*(longlong *)(*(longlong *)(param_1 + 0x18) + (ulonglong)uVar6 * 8) == 0) break;
        uVar6 = uVar6 + 1;
      } while (uVar6 < *(ushort *)(param_1 + 0x3a));
    }
    *puVar5 = uVar6;
    puVar5[1] = (ushort)uVar3;
    puVar5[2] = (ushort)uVar3;
    puVar5[3] = 0;
    puVar5[4] = 0;
    puVar5[5] = 0;
    puVar5[6] = 0;
    puVar5[7] = 0;
    lVar2 = *(longlong *)(param_1 + 0x18);
    *(ushort **)(lVar2 + (ulonglong)uVar6 * 8) = puVar5;
    *(int *)(param_1 + 0x34) = *(int *)(param_1 + 0x34) + uVar3;
    *(short *)(param_1 + 0x38) = *(short *)(param_1 + 0x38) + 1;
    *(ushort **)(param_1 + 0x20) = puVar5;
    return CONCAT71((int7)((ulonglong)lVar2 >> 8),1);
  }
LAB_18000386d:
  return uVar4 & 0xffffffffffffff00;
}


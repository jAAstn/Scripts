// rea decompile_all
// name: FUN_18000cc60
// address: 0x18000cc60
// body: available
// range: 0x18000cc60-0x18000cdfd inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


uint * FUN_18000cc60(uint *param_1,longlong *param_2,char *param_3,char *param_4)

{
  longlong lVar1;
  uint uVar2;
  uint uVar3;
  int iVar4;
  int iVar5;
  size_t sVar6;
  size_t sVar7;
  uint uVar8;
  ulonglong uVar9;
  
  sVar6 = strlen(param_3);
  sVar7 = strlen(param_4);
  uVar2 = FUN_180006cd0(param_2,0x2f,0,0xffffffff,'\0');
  while (uVar9 = (ulonglong)uVar2, -1 < (int)uVar2) {
    uVar8 = uVar2 + 1;
    uVar9 = (ulonglong)uVar8;
    uVar3 = uVar8 + (int)sVar6;
    if ((((uVar3 < *(uint *)(param_2 + 1)) &&
         (lVar1 = *param_2, *(char *)((ulonglong)uVar3 + lVar1) == '/')) && (param_3 != (char *)0x0)
        ) && ((-1 < (int)uVar8 &&
              (iVar4 = FUN_1800096b0((char *)(lVar1 + 1 + (ulonglong)uVar2),param_3,
                                     (char *)(lVar1 + (ulonglong)*(uint *)(param_2 + 1)),'\0'),
              0 < iVar4)))) break;
    uVar2 = FUN_180006cd0(param_2,0x2f,uVar8,0xffffffff,'\0');
  }
  if (uVar9 >> 0x1f == 0) {
    for (iVar4 = (int)uVar9 + (int)sVar6; -1 < iVar4;
        iVar4 = FUN_180006cd0(param_2,0x2f,iVar4 + 1,0xffffffff,'\0')) {
      uVar2 = iVar4 + 1;
      iVar4 = FUN_180006cd0(param_2,0x2f,uVar2,0xffffffff,'\0');
      if (iVar4 < 0) break;
      uVar3 = (uint)sVar7;
      if (((iVar4 - uVar2 == uVar3) && (param_4 != (char *)0x0)) &&
         ((-1 < (int)uVar2 &&
          ((uVar2 + uVar3 <= *(uint *)(param_2 + 1) &&
           (iVar5 = strncmp((char *)((longlong)(int)uVar2 + *param_2),param_4,sVar7 & 0xffffffff),
           iVar5 == 0)))))) {
        *param_1 = uVar2;
        param_1[1] = uVar3;
        return param_1;
      }
    }
  }
  param_1[0] = 0;
  param_1[1] = 0;
  return param_1;
}


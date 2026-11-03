// rea decompile_all
// name: FUN_1800628e0
// address: 0x1800628e0
// body: available
// range: 0x1800628e0-0x180062a70 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_1800628e0(longlong *param_1,byte param_2)

{
  byte bVar1;
  byte bVar2;
  uint uVar3;
  longlong lVar4;
  int iVar5;
  int iVar6;
  longlong *plVar7;
  undefined8 uVar8;
  ulonglong uVar9;
  uint uVar10;
  uint uVar11;
  
  plVar7 = FUN_180061420(param_1);
  iVar5 = isupper((uint)param_2);
  iVar6 = tolower((uint)param_2);
  uVar8 = FUN_180061b60(param_1,plVar7,(char)iVar6);
  if ((int)uVar8 == 0) {
    FUN_180061850((longlong)param_1,plVar7);
    return 0;
  }
  if (iVar5 != 0) {
    uVar3 = *(uint *)(param_1[6] + 0x10);
    while (uVar3 = uVar3 - 1, -1 < (int)uVar3) {
      lVar4 = *plVar7;
      bVar1 = *(byte *)(plVar7 + 1);
      uVar9 = (ulonglong)(uVar3 & 0xff);
      bVar2 = *(byte *)(lVar4 + uVar9);
      if ((bVar1 & bVar2) == 0) {
        *(byte *)(lVar4 + uVar9) = bVar2 | bVar1;
        *(char *)((longlong)plVar7 + 9) = *(char *)((longlong)plVar7 + 9) + (char)uVar3;
      }
      else {
        *(byte *)(lVar4 + uVar9) = ~bVar1 & bVar2;
        *(char *)((longlong)plVar7 + 9) = *(char *)((longlong)plVar7 + 9) - (char)uVar3;
      }
    }
    if ((*(byte *)(param_1[6] + 0x28) & 8) != 0) {
      *(byte *)(*plVar7 + 10) = *(byte *)(*plVar7 + 10) & ~*(byte *)(plVar7 + 1);
      *(char *)((longlong)plVar7 + 9) = *(char *)((longlong)plVar7 + 9) + -10;
    }
  }
  uVar11 = 0;
  iVar5 = 0;
  uVar9 = 0;
  uVar3 = *(uint *)(param_1[6] + 0x10);
  if (uVar3 != 0) {
    do {
      iVar6 = iVar5 + 1;
      if ((*(byte *)((uVar9 & 0xff) + *plVar7) & *(byte *)(plVar7 + 1)) == 0) {
        iVar6 = iVar5;
      }
      iVar5 = iVar6;
      uVar10 = (int)uVar9 + 1;
      uVar9 = (ulonglong)uVar10;
    } while (uVar10 < uVar3);
    if (iVar5 == 1) {
      uVar9 = 0;
      do {
        if ((*(byte *)((uVar9 & 0xff) + *plVar7) & *(byte *)(plVar7 + 1)) != 0) {
          uVar11 = (uint)(char)uVar9;
          break;
        }
        uVar10 = (int)uVar9 + 1;
        uVar9 = (ulonglong)uVar10;
      } while (uVar10 < uVar3);
      FUN_180061a20(param_1,uVar11);
      FUN_180061850((longlong)param_1,plVar7);
      return 1;
    }
  }
  uVar9 = FUN_1800618c0((longlong)param_1,plVar7);
  if ((int)param_1[2] == 0) {
    if ((int)param_1[4] <= *(int *)((longlong)param_1 + 0x24)) {
      FUN_1800617e0(param_1,(((int)param_1[4] + 1) / 2) * 3);
    }
    *(uint *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) =
         (uint)uVar9 | 0x18000000;
    *(int *)((longlong)param_1 + 0x24) = *(int *)((longlong)param_1 + 0x24) + 1;
  }
  return 1;
}


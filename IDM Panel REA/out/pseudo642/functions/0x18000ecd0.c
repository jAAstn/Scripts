// rea decompile_all
// name: FUN_18000ecd0
// address: 0x18000ecd0
// body: available
// range: 0x18000ecd0-0x18000ede5 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


int FUN_18000ecd0(longlong *param_1)

{
  uint uVar1;
  short *psVar2;
  int iVar3;
  uint uVar4;
  short *psVar5;
  ulonglong uVar6;
  short sVar7;
  uint uVar8;
  int iVar9;
  
  uVar1 = *(uint *)(param_1 + 1);
  uVar6 = (ulonglong)uVar1;
  iVar9 = 0;
  uVar4 = uVar1;
joined_r0x00018000ece8:
  if (0 < (int)uVar4) {
    do {
      uVar4 = (uint)uVar6;
      uVar8 = uVar4 - 1;
      if (uVar8 < uVar1) {
        sVar7 = *(short *)(*param_1 + (ulonglong)uVar8 * 2);
        if (sVar7 == 0x5c) {
          iVar3 = 0;
        }
        else {
          if (sVar7 != 0x2f) goto LAB_18000ed2d;
          iVar3 = 1;
        }
      }
      else {
        sVar7 = 0;
LAB_18000ed2d:
        iVar3 = 2;
        if (sVar7 != 0x3a) {
          iVar3 = -1;
        }
      }
      if (iVar3 < 0) goto LAB_18000ed46;
      uVar6 = (ulonglong)uVar8;
    } while( true );
  }
LAB_18000edb1:
  uVar8 = 0;
  if (0 < (int)uVar4) {
    uVar8 = uVar4;
  }
  if (uVar8 < uVar1) {
    *(uint *)(param_1 + 1) = uVar8;
    *(undefined2 *)(*param_1 + (ulonglong)uVar8 * 2) = 0;
  }
  return iVar9;
LAB_18000ed46:
  if (iVar9 == 1) goto LAB_18000edb1;
  iVar3 = uVar4 - 1;
  if (iVar3 < 0) {
    iVar3 = iVar3 + uVar1;
  }
  psVar2 = (short *)*param_1;
  uVar4 = iVar3 + 1U;
  if (uVar1 <= iVar3 + 1U) {
    uVar4 = uVar1;
  }
  psVar5 = psVar2 + (longlong)(int)uVar4 + -1;
  while( true ) {
    if (psVar5 < psVar2) {
      uVar4 = 0xffffffff;
      iVar9 = iVar9 + 1;
      goto LAB_18000edb1;
    }
    sVar7 = *psVar5;
    if (sVar7 == 0x5c) {
      iVar3 = 0;
    }
    else if (sVar7 == 0x2f) {
      iVar3 = 1;
    }
    else {
      iVar3 = 2;
      if (sVar7 != 0x3a) {
        iVar3 = -1;
      }
    }
    if (-1 < iVar3) break;
    psVar5 = psVar5 + -1;
  }
  iVar9 = iVar9 + 1;
  uVar6 = (longlong)psVar5 - (longlong)psVar2 >> 1;
  uVar4 = (uint)uVar6;
  goto joined_r0x00018000ece8;
}


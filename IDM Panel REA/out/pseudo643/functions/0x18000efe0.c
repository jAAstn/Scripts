// rea decompile_all
// name: FUN_18000efe0
// address: 0x18000efe0
// body: available
// range: 0x18000efe0-0x18000f0a0 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


uint * FUN_18000efe0(uint *param_1,undefined8 *param_2,char param_3)

{
  short sVar1;
  uint uVar2;
  short *psVar3;
  int iVar4;
  uint uVar5;
  short *psVar6;
  ulonglong uVar7;
  uint uVar8;
  ulonglong uVar9;
  
  psVar3 = (short *)*param_2;
  uVar2 = *(uint *)(param_2 + 1);
  uVar9 = 0xffffffff;
  psVar6 = psVar3 + (longlong)(int)uVar2 + -1;
  do {
    if (psVar6 < psVar3) {
      uVar7 = 0xffffffff;
LAB_18000f04b:
      if (param_3 == '\0') {
        uVar9 = FUN_180007eb0(param_2);
        uVar9 = uVar9 & 0xffffffff;
      }
      uVar5 = (int)uVar7 + 1;
      if ((uVar7 >> 0x1f & 1) != 0) {
        uVar5 = 0;
      }
      if ((uVar9 >> 0x1f != 0) || (uVar8 = (uint)uVar9, (uint)uVar9 <= uVar5)) {
        uVar8 = uVar2;
      }
      param_1[1] = uVar8 - uVar5;
      *param_1 = uVar5;
      return param_1;
    }
    sVar1 = *psVar6;
    if (sVar1 == 0x5c) {
      iVar4 = 0;
    }
    else if (sVar1 == 0x2f) {
      iVar4 = 1;
    }
    else {
      iVar4 = 2;
      if (sVar1 != 0x3a) {
        iVar4 = -1;
      }
    }
    if (-1 < iVar4) {
      uVar7 = (longlong)psVar6 - (longlong)psVar3 >> 1;
      goto LAB_18000f04b;
    }
    psVar6 = psVar6 + -1;
  } while( true );
}


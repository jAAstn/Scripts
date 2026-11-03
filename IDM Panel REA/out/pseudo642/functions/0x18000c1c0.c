// rea decompile_all
// name: FUN_18000c1c0
// address: 0x18000c1c0
// body: available
// range: 0x18000c1c0-0x18000c2a1 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


int * FUN_18000c1c0(int *param_1,longlong *param_2,int param_3)

{
  uint uVar1;
  int iVar2;
  ulonglong uVar3;
  uint uVar4;
  uint uVar5;
  int iVar6;
  uint uVar7;
  ulonglong uVar8;
  ulonglong uVar9;
  uint local_res8 [2];
  
  uVar1 = *(uint *)(param_2 + 1);
  iVar2 = -1;
  iVar6 = 0;
  if (uVar1 != 0) {
    FUN_18000edf0(local_res8,(int *)param_2,'\0');
    if (param_3 < 0) {
      uVar7 = uVar1 - 1;
      uVar8 = (ulonglong)uVar7;
      param_3 = 0;
      if (uVar7 != 0) {
        uVar3 = uVar8;
        do {
          uVar4 = (uint)uVar3;
          if (((&DAT_18006a4d0)[(ulonglong)*(byte *)(uVar3 + *param_2) * 4] & 0x10) == 0) break;
          uVar5 = uVar4 - 1;
          uVar3 = (ulonglong)uVar5;
          uVar4 = 0;
        } while (uVar5 != 0);
        if ((uVar4 < uVar7) && (*(char *)((ulonglong)uVar4 + *param_2) == '.')) {
          uVar1 = uVar4;
        }
      }
    }
    else {
      uVar8 = (ulonglong)local_res8[0];
    }
    uVar7 = (uint)uVar8;
    uVar3 = (ulonglong)uVar1;
    if (-1 < (int)uVar1) {
      uVar9 = (ulonglong)local_res8[0];
      do {
        uVar7 = (uint)uVar8;
        if (param_3 < 0) break;
        uVar7 = (int)uVar3 - 1;
        uVar8 = (ulonglong)uVar7;
        uVar1 = FUN_180006c60(param_2,0x2e,uVar7);
        uVar3 = (ulonglong)uVar1;
        if ((uVar1 <= (uint)uVar9) || (uVar1 == uVar7)) {
          uVar3 = 0xffffffff;
          break;
        }
        param_3 = param_3 + -1;
      } while (-1 < (int)uVar1);
    }
    iVar2 = (int)uVar3;
    if (uVar3 >> 0x1f == 0) {
      iVar6 = uVar7 - iVar2;
      iVar2 = iVar2 + 1;
    }
    else {
      iVar6 = 0;
    }
  }
  *param_1 = iVar2;
  param_1[1] = iVar6;
  return param_1;
}


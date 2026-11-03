// rea decompile_all
// name: FUN_18000e230
// address: 0x18000e230
// body: available
// range: 0x18000e230-0x18000e3f0 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


bool FUN_18000e230(char *param_1,int param_2,longlong *param_3,undefined8 *param_4)

{
  byte bVar1;
  longlong lVar2;
  void *_Dst;
  int iVar3;
  uint uVar4;
  uint uVar5;
  size_t sVar6;
  char *_Str1;
  byte *pbVar7;
  uint uVar8;
  
  for (_Str1 = param_1; (*_Str1 == ' ' || (*_Str1 == '\t')); _Str1 = _Str1 + 1) {
  }
  iVar3 = _strnicmp(_Str1,"Basic ",6);
  if (iVar3 != 0) {
    return false;
  }
  for (pbVar7 = (byte *)(_Str1 + 6); (bVar1 = *pbVar7, bVar1 == 0x20 || (bVar1 == 9));
      pbVar7 = pbVar7 + 1) {
  }
  if (bVar1 != 0) {
    *(undefined1 *)(param_3 + 2) = 0;
    uVar8 = param_2 + ((int)param_1 - (int)pbVar7);
    uVar4 = (uVar8 + 3 >> 2) * 3 + 1;
    if ((*(uint *)((longlong)param_3 + 0xc) < uVar4) &&
       (uVar4 = FUN_180005e30(param_3,uVar4), uVar4 == 0)) {
      return false;
    }
    uVar4 = FUN_18000e5a0((byte *)*param_3,(ulonglong)*(uint *)((longlong)param_3 + 0xc),pbVar7,
                          (ulonglong)uVar8);
    if (0 < (int)uVar4) {
      iVar3 = *(int *)((longlong)param_3 + 0xc);
      uVar8 = iVar3 - 1;
      if (iVar3 == 0) {
        uVar8 = 0;
      }
      if ((uVar8 <= uVar4) && (uVar4 = iVar3 - 1, iVar3 == 0)) {
        uVar4 = 0;
      }
      sVar6 = strnlen((char *)*param_3,(ulonglong)uVar4);
      *(int *)(param_3 + 1) = (int)sVar6;
      *(undefined1 *)((sVar6 & 0xffffffff) + *param_3) = 0;
      uVar4 = FUN_180006aa0(param_3,0x3a,0,0xffffffff,'\0');
      if ((int)uVar4 < 0) {
        FUN_180006f50(param_3);
      }
      else {
        uVar8 = (int)param_3[1] - (uVar4 + 1);
        lVar2 = *param_3;
        *(char *)(param_4 + 2) = (char)param_3[2];
        if (((int)uVar8 < 1) ||
           ((*(uint *)((longlong)param_4 + 0xc) < uVar8 + 1 &&
            (uVar5 = FUN_180005e30(param_4,uVar8 + 1), uVar5 == 0)))) {
          *(undefined4 *)(param_4 + 1) = 0;
          *(undefined1 *)*param_4 = 0;
        }
        else {
          _Dst = (void *)*param_4;
          *(uint *)(param_4 + 1) = uVar8;
          *(undefined1 *)((ulonglong)uVar8 + (longlong)_Dst) = 0;
          memcpy(_Dst,(void *)((int)(uVar4 + 1) + lVar2),(ulonglong)uVar8);
        }
        if (uVar4 < *(uint *)(param_3 + 1)) {
          *(uint *)(param_3 + 1) = uVar4;
          *(undefined1 *)((ulonglong)uVar4 + *param_3) = 0;
        }
      }
      return (int)param_3[1] != 0;
    }
    return false;
  }
  return false;
}


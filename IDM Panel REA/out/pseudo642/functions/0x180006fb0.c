// rea decompile_all
// name: FUN_180006fb0
// address: 0x180006fb0
// body: available
// range: 0x180006fb0-0x1800070f8 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_180006fb0(longlong *param_1)

{
  char cVar1;
  uint uVar2;
  void *_Dst;
  int iVar3;
  uint uVar4;
  uint uVar5;
  int iVar6;
  ulonglong uVar7;
  
  uVar2 = *(uint *)(param_1 + 1);
  uVar7 = 0;
  if (uVar2 == 0) {
    return 0;
  }
  _Dst = (void *)*param_1;
  do {
    cVar1 = *(char *)(uVar7 + (longlong)_Dst);
    if (cVar1 == ' ') {
      iVar6 = 0;
    }
    else if (cVar1 == '\t') {
      iVar6 = 1;
    }
    else if (cVar1 == '\r') {
      iVar6 = 2;
    }
    else if (cVar1 == '\n') {
      iVar6 = 3;
    }
    else {
      iVar6 = 4;
      if (cVar1 != '\f') {
        iVar6 = -1;
      }
    }
  } while ((-1 < iVar6) && (uVar5 = (int)uVar7 + 1, uVar7 = (ulonglong)uVar5, uVar5 < uVar2));
  iVar6 = (int)uVar7;
  if (iVar6 != 0) {
    *(uint *)(param_1 + 1) = uVar2 - iVar6;
    memmove(_Dst,(void *)(uVar7 + (longlong)_Dst),(ulonglong)((uVar2 - iVar6) + 1));
  }
  uVar2 = *(uint *)(param_1 + 1);
  if (uVar2 != 0) {
    uVar5 = uVar2;
    do {
      uVar4 = uVar5;
      uVar5 = uVar4 - 1;
      cVar1 = *(char *)((ulonglong)uVar5 + *param_1);
      if (cVar1 == ' ') {
        iVar3 = 0;
      }
      else if (cVar1 == '\t') {
        iVar3 = 1;
      }
      else if (cVar1 == '\r') {
        iVar3 = 2;
      }
      else if (cVar1 == '\n') {
        iVar3 = 3;
      }
      else {
        iVar3 = 4;
        if (cVar1 != '\f') {
          iVar3 = -1;
        }
      }
    } while ((-1 < iVar3) && (uVar5 != 0));
    if (iVar3 < 0) {
      uVar5 = uVar4;
    }
    if (uVar5 < uVar2) {
      *(uint *)(param_1 + 1) = uVar5;
      *(undefined1 *)((ulonglong)uVar5 + *param_1) = 0;
      return (ulonglong)((uVar2 - uVar5) + iVar6);
    }
  }
  return uVar7;
}


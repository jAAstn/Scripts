// rea decompile_all
// name: FUN_180007d50
// address: 0x180007d50
// body: available
// range: 0x180007d50-0x180007e9c inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


uint FUN_180007d50(longlong *param_1)

{
  short sVar1;
  uint uVar2;
  void *_Dst;
  uint uVar3;
  int iVar4;
  uint uVar5;
  uint uVar6;
  
  uVar2 = *(uint *)(param_1 + 1);
  uVar6 = 0;
  if (uVar2 != 0) {
    _Dst = (void *)*param_1;
    do {
      sVar1 = *(short *)((longlong)_Dst + (ulonglong)uVar6 * 2);
      if (sVar1 == 0x20) {
        iVar4 = 0;
      }
      else if (sVar1 == 9) {
        iVar4 = 1;
      }
      else if (sVar1 == 0xd) {
        iVar4 = 2;
      }
      else if (sVar1 == 10) {
        iVar4 = 3;
      }
      else {
        iVar4 = 4;
        if (sVar1 != 0xc) {
          iVar4 = -1;
        }
      }
    } while ((-1 < iVar4) && (uVar6 = uVar6 + 1, uVar6 < uVar2));
    if (uVar6 != 0) {
      *(uint *)(param_1 + 1) = uVar2 - uVar6;
      memmove(_Dst,(void *)((longlong)_Dst + (ulonglong)uVar6 * 2),
              (ulonglong)((uVar2 - uVar6) * 2 + 2));
    }
    uVar2 = *(uint *)(param_1 + 1);
    if (uVar2 != 0) {
      uVar3 = uVar2;
      do {
        uVar5 = uVar3;
        uVar3 = uVar5 - 1;
        sVar1 = *(short *)(*param_1 + (ulonglong)uVar3 * 2);
        if (sVar1 == 0x20) {
          iVar4 = 0;
        }
        else if (sVar1 == 9) {
          iVar4 = 1;
        }
        else if (sVar1 == 0xd) {
          iVar4 = 2;
        }
        else if (sVar1 == 10) {
          iVar4 = 3;
        }
        else {
          iVar4 = 4;
          if (sVar1 != 0xc) {
            iVar4 = -1;
          }
        }
      } while ((-1 < iVar4) && (uVar3 != 0));
      if (iVar4 < 0) {
        uVar3 = uVar5;
      }
      if (uVar3 < uVar2) {
        *(uint *)(param_1 + 1) = uVar3;
        *(undefined2 *)(*param_1 + (ulonglong)uVar3 * 2) = 0;
        uVar6 = (uVar2 - uVar3) + uVar6;
      }
    }
    return uVar6;
  }
  return 0;
}


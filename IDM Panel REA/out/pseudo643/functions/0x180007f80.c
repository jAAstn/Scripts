// rea decompile_all
// name: FUN_180007f80
// address: 0x180007f80
// body: available
// range: 0x180007f80-0x1800080d5 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


uint FUN_180007f80(longlong *param_1)

{
  uint uVar1;
  short sVar2;
  uint uVar3;
  void *_Dst;
  int iVar4;
  uint uVar5;
  uint uVar6;
  
  uVar3 = *(uint *)(param_1 + 1);
  uVar6 = 0;
  if (uVar3 != 0) {
    _Dst = (void *)*param_1;
    do {
      sVar2 = *(short *)((longlong)_Dst + (ulonglong)uVar6 * 2);
      if (sVar2 == 0x20) {
        iVar4 = 0;
      }
      else if (sVar2 == 9) {
        iVar4 = 1;
      }
      else if (sVar2 == 0xd) {
        iVar4 = 2;
      }
      else if (sVar2 == 10) {
        iVar4 = 3;
      }
      else {
        iVar4 = 4;
        if (sVar2 != 0xc) {
          iVar4 = -1;
        }
      }
    } while ((-1 < iVar4) && (uVar6 = uVar6 + 1, uVar6 < uVar3));
    if (uVar6 != 0) {
      *(uint *)(param_1 + 1) = uVar3 - uVar6;
      memmove(_Dst,(void *)((longlong)_Dst + (ulonglong)uVar6 * 2),
              (ulonglong)((uVar3 - uVar6) * 2 + 2));
    }
    uVar3 = *(uint *)(param_1 + 1);
    if (uVar3 != 0) {
      uVar5 = uVar3;
      do {
        uVar1 = uVar5 - 1;
        sVar2 = *(short *)(*param_1 + (ulonglong)uVar1 * 2);
        if (sVar2 == 0x20) {
          iVar4 = 0;
        }
        else if (sVar2 == 9) {
          iVar4 = 1;
        }
        else if (sVar2 == 0xd) {
          iVar4 = 2;
        }
        else if (sVar2 == 10) {
          iVar4 = 3;
        }
        else {
          iVar4 = 4;
          if (sVar2 != 0xc) {
            iVar4 = -1;
          }
        }
      } while ((-1 < iVar4) && (uVar5 = uVar1, uVar1 != 0));
      if (uVar5 < uVar3) {
        *(uint *)(param_1 + 1) = uVar5;
        uVar6 = (uVar3 - uVar5) + uVar6;
        *(undefined2 *)(*param_1 + (ulonglong)uVar5 * 2) = 0;
      }
    }
    return uVar6;
  }
  return 0;
}


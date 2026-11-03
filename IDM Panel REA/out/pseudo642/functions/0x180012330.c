// rea decompile_all
// name: FUN_180012330
// address: 0x180012330
// body: available
// range: 0x180012330-0x180012446 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


int FUN_180012330(longlong *param_1)

{
  uint uVar1;
  int iVar2;
  int iVar3;
  ulonglong uVar4;
  byte bVar5;
  
  uVar1 = FUN_180006aa0(param_1,0x3f,0,0xffffffff,'\0');
  if ((int)uVar1 < 0) {
    uVar1 = *(uint *)(param_1 + 1);
  }
  iVar2 = FUN_180006c60(param_1,0x2d,uVar1);
  if (((-1 < iVar2) && (iVar2 + 5U <= *(uint *)(param_1 + 1))) &&
     (iVar3 = strncmp((char *)((longlong)iVar2 + *param_1),"-Frag",5), iVar3 == 0)) {
    uVar4 = (ulonglong)(iVar2 - 1U);
    if (iVar2 - 1U < *(uint *)(param_1 + 1)) {
      bVar5 = *(byte *)(uVar4 + *param_1);
    }
    else {
      bVar5 = 0;
    }
    if (((&DAT_18006a4d0)[(ulonglong)bVar5 * 4] & 0x10) != 0) {
      do {
        uVar1 = (uint)uVar4;
        uVar4 = (ulonglong)(uVar1 - 1);
        if (uVar1 - 1 < *(uint *)(param_1 + 1)) {
          bVar5 = *(byte *)(uVar4 + *param_1);
        }
        else {
          bVar5 = 0;
        }
      } while (((&DAT_18006a4d0)[(ulonglong)bVar5 * 4] & 0x10) != 0);
      iVar2 = uVar1 - 3;
      if (((-1 < iVar2) && (uVar1 <= *(uint *)(param_1 + 1))) &&
         (iVar3 = strncmp((char *)((longlong)iVar2 + *param_1),"Seg",3), iVar3 == 0)) {
        return iVar2;
      }
    }
  }
  return -1;
}


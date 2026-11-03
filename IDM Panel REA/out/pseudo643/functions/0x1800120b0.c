// rea decompile_all
// name: FUN_1800120b0
// address: 0x1800120b0
// body: available
// range: 0x1800120b0-0x1800121be inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_1800120b0(undefined8 param_1,longlong param_2,char param_3)

{
  longlong lVar1;
  void *_Dst;
  int iVar2;
  uint uVar3;
  longlong lVar4;
  longlong lVar5;
  uint uVar6;
  
  if (((param_3 != '\0') &&
      (lVar4 = FUN_1800015f8(*(longlong **)
                              ((longlong)*(int *)(*(longlong *)(param_2 + 8) + 8) + 0xf0 + param_2),
                             0,0x180088128,0x180088150,0), lVar4 != 0)) &&
     (*(char *)(lVar4 + 0x6d) == '\0')) {
    iVar2 = FUN_180006cd0((longlong *)
                          ((longlong)*(int *)(*(longlong *)(param_2 + 8) + 8) + 0x70 + param_2),0x3f
                          ,0,0xffffffff,'\0');
    lVar5 = (longlong)*(int *)(*(longlong *)(param_2 + 8) + 8);
    lVar1 = *(longlong *)(lVar5 + 0x70 + param_2);
    uVar6 = *(int *)(lVar5 + 0x78 + param_2) - iVar2;
    *(undefined1 *)(lVar4 + 0x58) = *(undefined1 *)(lVar5 + 0x80 + param_2);
    if (((int)uVar6 < 1) ||
       ((*(uint *)(lVar4 + 0x54) < uVar6 + 1 &&
        (uVar3 = FUN_180006060((undefined8 *)(lVar4 + 0x48),uVar6 + 1), uVar3 == 0)))) {
      *(undefined4 *)(lVar4 + 0x50) = 0;
      **(undefined1 **)(lVar4 + 0x48) = 0;
    }
    else {
      _Dst = *(void **)(lVar4 + 0x48);
      *(uint *)(lVar4 + 0x50) = uVar6;
      *(undefined1 *)((ulonglong)uVar6 + (longlong)_Dst) = 0;
      memcpy(_Dst,(void *)(iVar2 + lVar1),(ulonglong)uVar6);
    }
    FUN_18000d4f0((longlong *)(lVar4 + 0x48),(byte *)"als|hdcore");
  }
  return;
}


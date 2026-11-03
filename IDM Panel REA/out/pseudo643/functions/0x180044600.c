// rea decompile_all
// name: FUN_180044600
// address: 0x180044600
// body: available
// range: 0x180044600-0x1800446c1 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_180044600(longlong param_1,uint param_2,void *param_3,uint param_4)

{
  ulonglong uVar1;
  bool bVar2;
  void *in_RAX;
  undefined7 extraout_var;
  longlong lVar3;
  ulonglong _Size;
  
  _Size = (ulonglong)param_4;
  if ((*(char *)(param_1 + 0x30) != '\0') || (param_4 == 0)) goto LAB_1800446b0;
  bVar2 = FUN_1800442b0(param_1,param_4 + 0x17,",%u=%u/",(ulonglong)param_2);
  in_RAX = (void *)CONCAT71(extraout_var,bVar2);
  if ((!bVar2) || (param_3 == (void *)0x0)) goto LAB_1800446b0;
  lVar3 = *(longlong *)(param_1 + 0x20);
  uVar1 = lVar3 + _Size;
  if (*(ulonglong *)(param_1 + 0x28) < uVar1) {
    in_RAX = (void *)FUN_180003340((undefined8 *)(param_1 + 0x18),uVar1);
    if ((in_RAX != (void *)0x0) &&
       (lVar3 = *(longlong *)(param_1 + 0x20), *(longlong *)(param_1 + 0x18) + lVar3 != 0))
    goto LAB_18004467e;
    _Size = 0;
  }
  else {
LAB_18004467e:
    in_RAX = memcpy((void *)(*(longlong *)(param_1 + 0x18) + lVar3),param_3,_Size);
    *(ulonglong *)(param_1 + 0x20) = uVar1;
  }
  if (_Size != 0) {
    return CONCAT71((int7)((ulonglong)in_RAX >> 8),1);
  }
LAB_1800446b0:
  return (ulonglong)in_RAX & 0xffffffffffffff00;
}


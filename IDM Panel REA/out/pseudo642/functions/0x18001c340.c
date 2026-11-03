// rea decompile_all
// name: FUN_18001c340
// address: 0x18001c340
// body: available
// range: 0x18001c340-0x18001c4fa inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


byte FUN_18001c340(uint *param_1)

{
  uint uVar1;
  uint uVar2;
  uint uVar3;
  byte bVar4;
  longlong *local_res8;
  undefined8 local_58;
  undefined8 uStack_50;
  undefined8 local_48;
  uint local_38;
  uint uStack_34;
  uint uStack_30;
  uint uStack_2c;
  undefined8 local_28;
  
  bVar4 = 0;
  uVar2 = 0x8000ffff;
  local_res8 = (longlong *)0x0;
  uVar3 = 0x8000ffff;
  if (param_1 != (uint *)0x0) {
    uVar2 = CoInitialize((LPVOID)0x0);
    uVar3 = uVar2;
    if (-1 < (int)uVar2) {
      uVar1 = *param_1;
      uVar3 = CoCreateInstance((IID *)&DAT_18006bc68,(LPUNKNOWN)0x0,4,(IID *)&DAT_18006bc78,
                               &local_res8);
      if (uVar3 == 0) {
        local_58 = *(undefined8 *)(param_1 + 0x14);
        uStack_50 = *(undefined8 *)(param_1 + 0x16);
        local_48 = *(undefined8 *)(param_1 + 0x18);
        local_38 = param_1[0x1a];
        uStack_34 = param_1[0x1b];
        uStack_30 = param_1[0x1c];
        uStack_2c = param_1[0x1d];
        local_28 = *(undefined8 *)(param_1 + 0x1e);
        uVar3 = (**(code **)(*local_res8 + 0x20))
                          (local_res8,*(undefined8 *)(param_1 + 2),*(undefined8 *)(param_1 + 4),
                           *(undefined8 *)(param_1 + 6),*(undefined8 *)(param_1 + 8),
                           *(undefined8 *)(param_1 + 10),*(undefined8 *)(param_1 + 0xc),
                           *(undefined8 *)(param_1 + 0xe),*(undefined8 *)(param_1 + 0x10),
                           param_1[0x20],&local_38,&local_58);
        bVar4 = 1;
        if (uVar3 == 0) {
          bVar4 = 3;
        }
        if ((uVar1 != 0) && (DAT_180084840 != 0)) {
          PostThreadMessageW(*(DWORD *)(DAT_180084840 + 0x21b0),0xb1d7,(ulonglong)uVar1,
                             (ulonglong)bVar4);
        }
      }
    }
    if (local_res8 != (longlong *)0x0) {
      (**(code **)(*local_res8 + 0x10))();
    }
    if ((uVar3 == 0) || (uVar3 == 0x80004001)) goto LAB_18001c4c6;
  }
  FUN_180047800(uVar3);
LAB_18001c4c6:
  if (-1 < (int)uVar2) {
    CoUninitialize();
  }
  if (param_1 != (uint *)0x0) {
    FUN_18001bd30(param_1);
  }
  return bVar4;
}


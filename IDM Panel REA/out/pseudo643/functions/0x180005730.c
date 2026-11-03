// rea decompile_all
// name: FUN_180005730
// address: 0x180005730
// body: available
// range: 0x180005730-0x1800058d5 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_180005730(int *param_1)

{
  int *piVar1;
  uint uVar2;
  int iVar3;
  ulonglong uVar4;
  int *piVar5;
  int local_28;
  int local_24;
  int local_20;
  int local_1c;
  int local_18;
  
  uVar4 = 0;
  piVar1 = param_1;
  piVar5 = param_1;
  do {
    FUN_180004c90(piVar1,uVar4 / 5,piVar5);
    uVar2 = (int)uVar4 + 5;
    uVar4 = (ulonglong)uVar2;
    piVar5 = piVar5 + 5;
  } while ((int)uVar2 < 0x1fe);
  FUN_180004c90(piVar1,0x66,&local_28);
  param_1[0x1fe] = local_28;
  param_1[0x1ff] = local_24;
  FUN_180004c90(piVar1,0x333,&local_28);
  piVar5 = param_1 + 0x20c;
  param_1[0x208] = local_24;
  iVar3 = 0x1004;
  param_1[0x209] = local_20;
  param_1[0x20a] = local_1c;
  param_1[0x20b] = local_18;
  do {
    FUN_180004c90(piVar1,(ulonglong)(uint)(iVar3 / 5),piVar5);
    piVar5 = piVar5 + 5;
    iVar3 = iVar3 + 5;
  } while (iVar3 != 0x10fe);
  FUN_180004c90(piVar1,0x366,&local_28);
  param_1[0x306] = local_28;
  param_1[0x307] = local_24;
  FUN_180004c90(piVar1,0x666,&local_28);
  piVar5 = param_1 + 0x314;
  param_1[0x311] = local_20;
  iVar3 = 0x2003;
  param_1[0x312] = local_1c;
  param_1[0x313] = local_18;
  do {
    FUN_180004c90(piVar1,(ulonglong)(uint)(iVar3 / 5),piVar5);
    piVar5 = piVar5 + 5;
    iVar3 = iVar3 + 5;
  } while (iVar3 != 0x200d);
  FUN_180004c90(piVar1,0x669,&local_28);
  param_1[0x31e] = local_28;
  param_1[799] = local_24;
  param_1[800] = local_20;
  return 0;
}


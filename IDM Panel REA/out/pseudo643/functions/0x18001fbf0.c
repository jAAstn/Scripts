// rea decompile_all
// name: FUN_18001fbf0
// address: 0x18001fbf0
// body: available
// range: 0x18001fbf0-0x18001fe85 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Ghidra Listing reports a terminal call at 0x18001fe2c to 0x180044390 FUN_180044390 (external=false, thunk=false, hasNoReturn=false); fallthrough is excluded by Ghidra's flow model. The reason for the terminal flow is not established by this observation.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_18001fbf0(longlong param_1,ushort *param_2,char param_3)

{
  uint uVar1;
  undefined *puVar2;
  uint uVar3;
  
  *(undefined1 *)(param_1 + 0x58) = 0;
  *(undefined8 *)(param_1 + 0x60) = 2;
  FUN_1800443f0(param_1,0x65,&DAT_180089970,0x28);
  FUN_1800443f0(param_1,0x66,&DAT_1800899a0,0x31);
  FUN_1800443f0(param_1,0x71,&DAT_1800899e0,0xb5);
  if (param_3 == '\0') {
    if (*param_2 < 9) {
      FUN_1800443f0(param_1,0x6f,&DAT_180089e48,0x2d);
      uVar3 = 99;
      puVar2 = &DAT_180089e80;
      uVar1 = 0x70;
    }
    else {
      FUN_1800443f0(param_1,0x70,&DAT_180089aa0,0x6d);
      if (0xd < *param_2) {
        FUN_1800443f0(param_1,0x72,&DAT_180089b10,0xf);
        FUN_1800443f0(param_1,0x6f,&DAT_180089b20,0x3e);
        FUN_1800443f0(param_1,0x73,&DAT_180089b60,0x16);
        FUN_1800443f0(param_1,0x74,&DAT_180089b80,0x9b);
        FUN_1800443f0(param_1,0x75,&DAT_180089c20,0x79);
        FUN_1800443f0(param_1,0x76,&DAT_180089ca0,0x1a);
        FUN_1800443f0(param_1,0x7a,&DAT_180089cc0,0x71);
        FUN_1800443f0(param_1,0x77,&DAT_180089d38,0x13);
        FUN_1800443f0(param_1,0x7d,&DAT_180089d50,0x54);
        FUN_1800443f0(param_1,0x7e,&DAT_180089da8,0x26);
        FUN_1800443f0(param_1,0x79,&DAT_180089de0,0x2c);
        FUN_1800443f0(param_1,0x7f,&DAT_180089e10,9);
        FUN_1800443f0(param_1,0x7c,&DAT_180089dd0,0xf);
        FUN_1800443f0(param_1,0x7b,&DAT_180089e20,0x27);
        FUN_180044390(param_1,0x78);
        return;
      }
      uVar3 = 0x4e;
      puVar2 = &DAT_180089ef0;
      uVar1 = 0x6f;
    }
    FUN_1800443f0(param_1,uVar1,puVar2,uVar3);
  }
  return;
}


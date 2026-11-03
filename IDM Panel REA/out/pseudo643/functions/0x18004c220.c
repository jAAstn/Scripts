// rea decompile_all
// name: FUN_18004c220
// address: 0x18004c220
// body: available
// range: 0x18004c220-0x18004c545 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_18004c220(longlong param_1,ushort *param_2,char param_3)

{
  undefined8 **ppuVar1;
  uint uVar2;
  uint uVar3;
  undefined *puVar4;
  uint uVar5;
  undefined8 *local_28 [4];
  
  *(undefined1 *)(param_1 + 0x58) = 0;
  *(undefined8 *)(param_1 + 0x60) = 1;
  uVar3 = 0x65;
  FUN_1800443f0(param_1,0x65,&DAT_18008a050,0xb4);
  FUN_1800443f0(param_1,0x66,&DAT_18008a110,0x59);
  FUN_1800443f0(param_1,0x71,&DAT_18008a210,0x19);
  FUN_1800443f0(param_1,0x6f,&DAT_18008a230,0x11);
  FUN_1800443f0(param_1,0x70,&DAT_18008a248,0x21);
  FUN_1800443f0(param_1,0x72,&DAT_18008a270,0x15);
  if (param_3 == '\0') {
    FUN_1800443f0(param_1,0x73,&DAT_18008a170,0x9a);
    FUN_1800443f0(param_1,0x7c,&DAT_18008a290,100);
    FUN_1800443f0(param_1,0x74,&DAT_18008a300,0x65);
    FUN_1800443f0(param_1,0x75,&DAT_18008a370,0x54);
    FUN_1800443f0(param_1,0x7b,&DAT_18008a3f0,0x11b);
    FUN_1800443f0(param_1,0x77,&DAT_18008a510,0x57);
    FUN_1800443f0(param_1,0x78,&DAT_18008a620,0xb7);
    FUN_1800443f0(param_1,0x79,&DAT_18008a6e0,0x92);
    FUN_1800443f0(param_1,0x85,&DAT_18008aa98,0x21);
    FUN_1800443f0(param_1,0x7e,&DAT_18008aac0,0x36);
    FUN_1800443f0(param_1,0x80,&DAT_18008a3c8,0x1a);
    FUN_1800443f0(param_1,0x81,&DAT_18008a568,0x34);
    FUN_1800443f0(param_1,0x82,&DAT_18008a5a0,0x75);
    FUN_1800443f0(param_1,0x86,&DAT_18008b0c0,0x35);
    uVar2 = 0x7d;
    if (*param_2 < 0x6f) {
      puVar4 = &DAT_18008aa30;
      uVar5 = 0x60;
    }
    else {
      FUN_1800443f0(param_1,0x7d,&DAT_18008a9b0,0x53);
      uVar2 = 0x87;
      puVar4 = &DAT_18008aa08;
      uVar5 = 0x24;
    }
    FUN_1800443f0(param_1,uVar2,puVar4,uVar5);
    uVar2 = 0x7f;
    if (*param_2 < 0x69) {
      puVar4 = &DAT_18008a8a0;
      uVar3 = 0x103;
    }
    else {
      FUN_1800443f0(param_1,0x7f,&DAT_18008a780,0x85);
      FUN_1800443f0(param_1,0x83,&DAT_18008a808,0x20);
      uVar2 = 0x84;
      puVar4 = &DAT_18008a830;
    }
    FUN_1800443f0(param_1,uVar2,puVar4,uVar3);
    ppuVar1 = (undefined8 **)FUN_18005caf0((longlong *)local_28);
    FUN_1800444c0(param_1,0x76,ppuVar1);
    if (local_28[0] != &DAT_180089844) {
      free(local_28[0]);
    }
  }
  return;
}


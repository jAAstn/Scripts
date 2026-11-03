// rea decompile_all
// name: FUN_18004a720
// address: 0x18004a720
// body: available
// range: 0x18004a720-0x18004aa45 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_18004a720(longlong param_1,ushort *param_2,char param_3)

{
  undefined2 **ppuVar1;
  uint uVar2;
  uint uVar3;
  undefined *puVar4;
  uint uVar5;
  undefined2 *local_28 [4];
  
  *(undefined1 *)(param_1 + 0x58) = 0;
  *(undefined8 *)(param_1 + 0x60) = 1;
  uVar3 = 0x65;
  FUN_180042850(param_1,0x65,&DAT_180085f90,0x8f);
  FUN_180042850(param_1,0x66,&DAT_180086020,0x4c);
  FUN_180042850(param_1,0x71,&DAT_1800860f0,0x19);
  FUN_180042850(param_1,0x6f,&DAT_180086110,0x11);
  FUN_180042850(param_1,0x70,&DAT_180086128,0x21);
  FUN_180042850(param_1,0x72,&DAT_180086150,0x15);
  if (param_3 == '\0') {
    FUN_180042850(param_1,0x73,&DAT_180086070,0x79);
    FUN_180042850(param_1,0x7c,&DAT_180086170,100);
    FUN_180042850(param_1,0x74,&DAT_1800861e0,0x65);
    FUN_180042850(param_1,0x75,&DAT_180086250,0x54);
    FUN_180042850(param_1,0x7b,&DAT_1800862d0,0xf7);
    FUN_180042850(param_1,0x77,&DAT_1800863d0,0x57);
    FUN_180042850(param_1,0x78,&DAT_1800864e0,0xb7);
    FUN_180042850(param_1,0x79,&DAT_1800865a0,0x92);
    FUN_180042850(param_1,0x85,&DAT_180086958,0x21);
    FUN_180042850(param_1,0x7e,&DAT_180086980,0x36);
    FUN_180042850(param_1,0x80,&DAT_1800862a8,0x1a);
    FUN_180042850(param_1,0x81,&DAT_180086428,0x34);
    FUN_180042850(param_1,0x82,&DAT_180086460,0x75);
    FUN_180042850(param_1,0x86,&DAT_180086f18,0x35);
    uVar2 = 0x7d;
    if (*param_2 < 0x6f) {
      puVar4 = &DAT_1800868f0;
      uVar5 = 0x60;
    }
    else {
      FUN_180042850(param_1,0x7d,&DAT_180086870,0x53);
      uVar2 = 0x87;
      puVar4 = &DAT_1800868c8;
      uVar5 = 0x24;
    }
    FUN_180042850(param_1,uVar2,puVar4,uVar5);
    uVar2 = 0x7f;
    if (*param_2 < 0x69) {
      puVar4 = &DAT_180086760;
      uVar3 = 0x103;
    }
    else {
      FUN_180042850(param_1,0x7f,&DAT_180086640,0x85);
      FUN_180042850(param_1,0x83,&DAT_1800866c8,0x20);
      uVar2 = 0x84;
      puVar4 = &DAT_1800866f0;
    }
    FUN_180042850(param_1,uVar2,puVar4,uVar3);
    ppuVar1 = (undefined2 **)FUN_1800596d0((longlong *)local_28);
    FUN_180042920(param_1,0x76,ppuVar1);
    if (local_28[0] != &DAT_1800847c4) {
      free(local_28[0]);
    }
  }
  return;
}


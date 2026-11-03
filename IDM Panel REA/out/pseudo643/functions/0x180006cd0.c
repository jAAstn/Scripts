// rea decompile_all
// name: FUN_180006cd0
// address: 0x180006cd0
// body: available
// range: 0x180006cd0-0x180006df4 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


int FUN_180006cd0(longlong *param_1,ushort param_2,uint param_3,uint param_4,char param_5)

{
  int iVar1;
  byte *pbVar2;
  uint uVar3;
  byte bVar4;
  byte *pbVar5;
  byte bVar6;
  undefined8 in_stack_ffffffffffffffd8;
  byte local_18;
  byte local_17;
  byte local_16;
  byte local_15 [21];
  
  bVar4 = (byte)param_2;
  if (0x7f < param_2) {
    if ((char)param_1[2] == '\x02') {
      bVar6 = bVar4 & 0x3f | 0x80;
      bVar4 = (byte)(param_2 >> 6);
      if (param_2 < 0x800) {
        local_18 = bVar4 | 0xc0;
        pbVar2 = &local_16;
        local_17 = bVar6;
      }
      else {
        local_18 = (byte)(param_2 >> 0xc) | 0xe0;
        local_17 = bVar4 & 0x3f | 0x80;
        pbVar2 = local_15;
        local_16 = bVar6;
      }
      *pbVar2 = 0;
      iVar1 = FUN_180006e00(param_1,&local_18,param_3,param_4,in_stack_ffffffffffffffd8,param_5);
      return iVar1;
    }
    if ((param_2 & 0xff00) != 0) {
      return -1;
    }
  }
  uVar3 = (int)param_1[1] - param_3;
  if (((int)uVar3 < 0) || (uVar3 <= param_4)) {
    param_4 = uVar3;
  }
  if (0 < (int)param_4) {
    pbVar2 = (byte *)((ulonglong)param_3 + *param_1);
    if (((param_5 == '\0') && (*(char *)((longlong)param_1 + 0x11) == '\0')) ||
       (0x19 < (byte)((bVar4 | 0x20) + 0x9f))) {
      pbVar5 = pbVar2 + param_4;
      for (; pbVar2 < pbVar5; pbVar2 = pbVar2 + 1) {
        if (*pbVar2 == bVar4) goto LAB_180006dde;
      }
    }
    else {
      pbVar5 = pbVar2 + param_4;
      for (; pbVar2 < pbVar5; pbVar2 = pbVar2 + 1) {
        if (((bVar4 ^ *pbVar2) & 0xdf) == 0) goto LAB_180006dde;
      }
    }
    pbVar2 = (byte *)0x0;
LAB_180006dde:
    if (pbVar2 != (byte *)0x0) {
      return (int)pbVar2 - (int)*param_1;
    }
  }
  return -1;
}


// rea decompile_all
// name: FUN_18004a600
// address: 0x18004a600
// body: available
// range: 0x18004a600-0x18004a71c inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


longlong * FUN_18004a600(longlong *param_1,longlong *param_2,char param_3,ulonglong param_4)

{
  longlong lVar1;
  undefined *_Src;
  uint uVar2;
  void *pvVar3;
  byte *pbVar4;
  ulonglong uVar5;
  uint uVar6;
  
  uVar2 = DAT_180083038;
  _Src = PTR_DAT_180083030;
  uVar6 = (uint)(param_4 >> 0x20);
  if (param_3 != '\x01') {
    if (param_3 == '\x02') {
      if (*(uint *)(param_2 + 1) < (uint)param_4) {
        pbVar4 = (byte *)&DAT_1800847c4;
      }
      else {
        pbVar4 = (byte *)((param_4 & 0xffffffff) + *param_2);
      }
      FUN_18000a9c0(param_1,pbVar4,uVar6,(char)param_2[2]);
      return param_1;
    }
    if (param_3 != '\x04') {
      uVar5 = (ulonglong)DAT_180083038;
      *(undefined1 *)(param_1 + 2) = DAT_180083040;
      *(undefined1 *)((longlong)param_1 + 0x11) = 0;
      if (0 < (int)uVar2) {
        *(uint *)((longlong)param_1 + 0xc) = uVar2 + 0x10;
        pvVar3 = malloc((ulonglong)(uVar2 + 0x10));
        *param_1 = (longlong)pvVar3;
        if (pvVar3 != (void *)0x0) {
          *(uint *)(param_1 + 1) = uVar2;
          *(undefined1 *)(uVar5 + (longlong)pvVar3) = 0;
          memcpy(pvVar3,_Src,(ulonglong)uVar2);
          return param_1;
        }
      }
      goto LAB_18004a6f5;
    }
  }
  lVar1 = *param_2;
  *(char *)(param_1 + 2) = (char)param_2[2];
  *(undefined1 *)((longlong)param_1 + 0x11) = 0;
  if (uVar6 != 0 && -1 < (longlong)param_4) {
    *(uint *)((longlong)param_1 + 0xc) = uVar6 + 0x10;
    pvVar3 = malloc((ulonglong)(uVar6 + 0x10));
    *param_1 = (longlong)pvVar3;
    if (pvVar3 != (void *)0x0) {
      *(uint *)(param_1 + 1) = uVar6;
      *(undefined1 *)((param_4 >> 0x20) + (longlong)pvVar3) = 0;
      memcpy(pvVar3,(void *)((param_4 & 0xffffffff) + lVar1),param_4 >> 0x20);
      return param_1;
    }
  }
LAB_18004a6f5:
  *param_1 = (longlong)&DAT_1800847c4;
  param_1[1] = 0;
  return param_1;
}


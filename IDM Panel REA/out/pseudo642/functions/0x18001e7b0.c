// rea decompile_all
// name: FUN_18001e7b0
// address: 0x18001e7b0
// body: available
// range: 0x18001e7b0-0x18001e8c8 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


int FUN_18001e7b0(undefined2 *param_1,char *param_2)

{
  undefined8 *puVar1;
  void *_Dst;
  char *_Str;
  int iVar2;
  uint uVar3;
  char *pcVar4;
  size_t sVar5;
  char *local_48;
  undefined8 local_40;
  undefined2 local_38;
  char *local_30;
  undefined8 local_28;
  undefined2 local_20;
  
  local_48 = (char *)&DAT_1800847c4;
  local_40 = 0;
  local_38 = 0;
  local_30 = (char *)&DAT_1800847c4;
  local_28 = 0;
  iVar2 = 8;
  local_20 = 0;
  pcVar4 = FUN_18001d6e0(param_1,param_2,&local_48,&local_30);
  _Str = local_30;
  if (pcVar4 == (char *)0x0) goto LAB_18001e888;
  iVar2 = _stricmp(local_48,"duration");
  if (iVar2 == 0) {
    puVar1 = (undefined8 *)(param_1 + 0x10);
    if (_Str == (char *)0x0) {
      *(undefined1 *)(param_1 + 0x18) = 0;
    }
    else {
      sVar5 = strlen(_Str);
      *(undefined1 *)(param_1 + 0x18) = 0;
      iVar2 = (int)sVar5;
      if (0 < iVar2) {
        if (*(uint *)(param_1 + 0x16) < iVar2 + 1U) {
          uVar3 = FUN_180005e30(puVar1,iVar2 + 1U);
          if (uVar3 == 0) goto LAB_18001e878;
        }
        _Dst = (void *)*puVar1;
        *(int *)(param_1 + 0x14) = iVar2;
        *(undefined1 *)((sVar5 & 0xffffffff) + (longlong)_Dst) = 0;
        memcpy(_Dst,_Str,sVar5 & 0xffffffff);
        goto LAB_18001e882;
      }
    }
LAB_18001e878:
    *(undefined4 *)(param_1 + 0x14) = 0;
    *(undefined1 *)*puVar1 = 0;
  }
LAB_18001e882:
  iVar2 = (int)pcVar4 - (int)param_2;
LAB_18001e888:
  if (_Str != (char *)&DAT_1800847c4) {
    free(_Str);
  }
  if (local_48 != (char *)&DAT_1800847c4) {
    free(local_48);
  }
  return iVar2;
}


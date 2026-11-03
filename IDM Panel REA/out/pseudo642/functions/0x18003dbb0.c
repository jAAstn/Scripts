// rea decompile_all
// name: FUN_18003dbb0
// address: 0x18003dbb0
// body: available
// range: 0x18003dbb0-0x18003de23 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_18003dbb0(longlong param_1,uint param_2,undefined1 param_3,byte param_4,char *param_5,
                  LPCWSTR param_6,uint param_7)

{
  uint *puVar1;
  int iVar2;
  HRESULT HVar3;
  SAFEARRAY *psa;
  ULONG local_res18;
  undefined2 *local_b8;
  undefined8 local_b0;
  SAFEARRAYBOUND local_a8;
  undefined8 local_a0;
  undefined2 local_98 [4];
  uint *local_90;
  undefined2 local_88;
  longlong local_80;
  undefined2 local_78;
  longlong local_70;
  undefined2 local_68;
  longlong local_60;
  undefined2 local_58;
  longlong local_50;
  undefined2 local_48;
  longlong local_40;
  undefined1 local_38 [8];
  undefined8 local_30;
  undefined1 local_28 [8];
  undefined8 local_20;
  
  local_res18 = CONCAT31(local_res18._1_3_,param_3);
  if (*(int *)(param_1 + 0x1a4) != 0) {
    FUN_180041a40(param_1);
  }
  iVar2 = sscanf(param_5,"%u");
  if (iVar2 < 1) {
    FUN_180038260(param_1,'\x01');
    FUN_180037dc0(param_1);
  }
  else {
    if (local_res18 != 0) {
      local_80 = param_1 + 0x1b8;
      local_70 = param_1 + 0x1d0;
      puVar1 = (uint *)(param_1 + 0x1b0);
      local_60 = param_1 + 0x1e8;
      local_98[0] = 0x408;
      local_50 = param_1 + 0x200;
      local_40 = param_1 + 0x218;
      local_b8 = local_98;
      local_88 = 0x579;
      local_78 = 0x536;
      local_68 = 0x507;
      local_58 = 0x56e;
      local_48 = 0x56f;
      local_b0 = CONCAT44(local_b0._4_4_,6);
      local_90 = puVar1;
      FUN_18003a200(&local_b8,param_6,param_7,(undefined8 *)0x0);
      *puVar1 = *puVar1 | 0x100000;
      *(ULONG *)(param_1 + 0x1a0) = local_res18;
      *(byte *)(param_1 + 0x1ac) = param_4 & 1;
      *(uint *)(param_1 + 0x1a8) = param_2;
      local_a8.cElements = local_res18;
      local_a8.lLbound = 0;
      local_a0 = 0x1b;
      if (*(longlong *)(param_1 + 0x198) == 0) {
        psa = SafeArrayCreate(8,2,&local_a8);
        *(SAFEARRAY **)(param_1 + 0x198) = psa;
        if ((psa != (SAFEARRAY *)0x0) && (HVar3 = SafeArrayLock(psa), HVar3 == 0)) {
          return;
        }
      }
    }
    if (*(char *)(param_1 + 0x1ac) != '\0') {
      local_b8 = (undefined2 *)((ulonglong)local_b8 & 0xffffffffffffff00);
      local_b0 = 0;
      local_38[0] = 0;
      local_30 = 0;
      local_28[0] = 0;
      local_20 = 0;
      FUN_1800401a0(param_1,param_2,4,1,(ulonglong *)local_28,(ulonglong *)local_38,
                    (ulonglong *)&local_b8);
    }
    *(undefined8 *)(param_1 + 0x1a4) = 0;
    *(undefined4 *)(param_1 + 0x1a0) = 0;
    *(undefined1 *)(param_1 + 0x1ac) = 0;
    *(undefined4 *)(param_1 + 0x1b0) = 0;
    *(undefined4 *)(param_1 + 0x1d8) = 0;
    **(undefined1 **)(param_1 + 0x1d0) = 0;
    *(undefined4 *)(param_1 + 0x1f0) = 0;
    **(undefined1 **)(param_1 + 0x1e8) = 0;
    *(undefined4 *)(param_1 + 0x208) = 0;
    **(undefined1 **)(param_1 + 0x200) = 0;
    *(undefined4 *)(param_1 + 0x220) = 0;
    **(undefined1 **)(param_1 + 0x218) = 0;
    if (((*(SAFEARRAY **)(param_1 + 0x198) != (SAFEARRAY *)0x0) &&
        (HVar3 = SafeArrayUnlock(*(SAFEARRAY **)(param_1 + 0x198)), -1 < HVar3)) &&
       (HVar3 = SafeArrayDestroy(*(SAFEARRAY **)(param_1 + 0x198)), -1 < HVar3)) {
      *(undefined8 *)(param_1 + 0x198) = 0;
    }
  }
  return;
}


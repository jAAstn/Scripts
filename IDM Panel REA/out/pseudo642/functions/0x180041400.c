// rea decompile_all
// name: FUN_180041400
// address: 0x180041400
// body: available
// range: 0x180041400-0x18004155c inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180041400(longlong param_1,uint param_2,undefined1 param_3,undefined8 param_4,char *param_5
                  )

{
  int iVar1;
  undefined4 uVar2;
  ulonglong uVar3;
  short local_res18;
  undefined2 local_48 [4];
  undefined8 *local_40;
  undefined1 local_38 [8];
  ulonglong local_30;
  undefined1 local_28 [8];
  undefined8 local_20;
  undefined2 *local_18;
  undefined8 local_10;
  
  local_res18 = CONCAT11(local_res18._1_1_,param_3);
  iVar1 = sscanf(param_5,"%hu");
  if (iVar1 < 1) {
    FUN_180038260(param_1,'\x01');
    FUN_180037dc0(param_1);
  }
  else if (local_res18 == 0) {
    uVar3 = (ulonglong)*(uint *)(*(longlong *)(param_1 + 0x18) + 0x1188);
    iVar1 = *(int *)(*(longlong *)(param_1 + 0x18) + 0x118c);
    local_40 = FUN_180041de0(*(undefined8 **)(param_1 + 0x10),iVar1);
    local_48[0] = 0x605;
    local_30 = uVar3 & 0xffffffff;
    local_38[0] = 1;
    if (local_40 == (undefined8 *)0x0) {
      local_40 = (undefined8 *)0x0;
      if (((int)uVar3 != 0) || (uVar2 = 4, iVar1 != 0)) {
        uVar2 = 8;
      }
    }
    else {
      local_40 = local_40 + 0x7f;
      uVar2 = 2;
    }
    local_20 = 0;
    local_28[0] = 0;
    local_18 = local_48;
    local_10 = CONCAT44(local_10._4_4_,1);
    FUN_180040300(param_1,param_2,uVar2,2,(ulonglong *)local_28,(ulonglong *)local_38,&local_18);
  }
  else {
    local_28[0] = 0;
    local_20 = 0;
    local_38[0] = 0;
    local_30 = 0;
    local_18 = (undefined2 *)((ulonglong)local_18 & 0xffffffffffffff00);
    local_10 = 0;
    FUN_1800401a0(param_1,param_2,4,0,(ulonglong *)&local_18,(ulonglong *)local_38,
                  (ulonglong *)local_28);
  }
  return;
}


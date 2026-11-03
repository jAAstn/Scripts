// rea decompile_all
// name: FUN_18003f0b0
// address: 0x18003f0b0
// body: available
// range: 0x18003f0b0-0x18003f2f6 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_18003f0b0(longlong param_1,int param_2,undefined1 param_3,uint param_4,char *param_5,
                  LPCWSTR param_6,uint param_7)

{
  int *piVar1;
  ulonglong uVar2;
  int iVar3;
  int iVar4;
  uint uVar5;
  longlong lVar6;
  longlong lVar7;
  byte bVar8;
  undefined8 *puVar9;
  int local_res18;
  undefined2 *local_80;
  undefined4 local_78;
  undefined8 *local_70;
  undefined8 local_68;
  undefined2 local_60;
  undefined2 local_58 [4];
  undefined8 **local_50;
  undefined1 local_48;
  char local_47;
  longlong local_40;
  
  iVar3 = local_res18;
  local_res18 = CONCAT31(local_res18._1_3_,param_3);
  iVar4 = sscanf(param_5,"%u:%d");
  if (iVar4 < 2) {
    FUN_1800395e0(param_1,'\x01');
    FUN_180039110(param_1);
    return;
  }
  lVar6 = FUN_18004b160(*(longlong *)(param_1 + 0x20) + 0x1130,param_1,param_2);
  if (lVar6 != 0) {
    piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar6 + 0x18) + 4) + 0x18 + lVar6);
    *piVar1 = *piVar1 + 1;
    if (*(char *)(lVar6 + 0x2c) == '\0') {
      lVar7 = *(longlong *)(lVar6 + 0x18);
    }
    else {
      if ((iVar3 < 0) && (*(int *)(lVar6 + 0x50) < 0)) {
        *(undefined4 *)(lVar6 + 0x50) = 0;
      }
      uVar2 = *(ulonglong *)(lVar6 + 0x40);
      local_50 = &local_70;
      local_70 = &DAT_180089844;
      local_68 = 0;
      local_47 = ((param_4 & 0x20) == 0) + '\t';
      local_60 = 0xff;
      local_80 = local_58;
      local_58[0] = 0x66e;
      local_48 = 0x73;
      local_78 = 2;
      local_40 = lVar6;
      FUN_18003b4f0(&local_80,param_6,param_7,(undefined8 *)0x0);
      bVar8 = 0;
      if ((int)local_68 != 0) {
        puVar9 = (undefined8 *)((longlong)*(int *)(*(longlong *)(lVar6 + 0x18) + 8) + 200 + lVar6);
        if ((undefined8 *)*puVar9 != &DAT_180089844) {
          free((void *)((longlong)*puVar9 + -4));
        }
        *(undefined1 *)(puVar9 + 2) = (undefined1)local_60;
        *(int *)((longlong)puVar9 + 0xc) = local_68._4_4_;
        if (local_68._4_4_ == 0) {
          *puVar9 = &DAT_180089844;
          puVar9[1] = 0;
        }
        else {
          *puVar9 = local_70;
          *(int *)(puVar9 + 1) = (int)local_68;
          local_70 = &DAT_180089844;
          local_68 = 0;
        }
        *(undefined1 *)((longlong)*(int *)(*(longlong *)(lVar6 + 0x18) + 8) + 0xe0 + lVar6) = 0x50;
      }
      if (uVar2 < *(ulonglong *)(lVar6 + 0x40)) {
        if (iVar3 < 0) {
          local_res18 = 0;
        }
        uVar5 = FUN_1800281c0(lVar6,(longlong)local_res18,0);
        bVar8 = (byte)uVar5 ^ 1;
      }
      if (((param_4 & 0x10) != 0) || (bVar8 != 0)) {
        FUN_1800289c0(lVar6,bVar8);
      }
      if (local_70 != &DAT_180089844) {
        free((void *)((longlong)local_70 + -4));
      }
      lVar7 = *(longlong *)(lVar6 + 0x18);
    }
    piVar1 = (int *)((longlong)*(int *)(lVar7 + 4) + 0x18 + lVar6);
    *piVar1 = *piVar1 + -1;
    if (*piVar1 == 0) {
      puVar9 = (undefined8 *)((longlong)*(int *)(*(longlong *)(lVar6 + 0x18) + 8) + 0x18 + lVar6);
      (**(code **)*puVar9)(puVar9,1);
    }
  }
  return;
}


// rea decompile_all
// name: FUN_18003f640
// address: 0x18003f640
// body: available
// range: 0x18003f640-0x18003f8db inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


/* WARNING: Removing unreachable block (ram,0x00018003f854) */

void FUN_18003f640(longlong param_1,undefined8 param_2,undefined8 param_3,uint param_4,char *param_5
                  ,LPCWSTR param_6,uint param_7,longlong param_8)

{
  int *piVar1;
  ulonglong uVar2;
  longlong *plVar3;
  char cVar4;
  int iVar5;
  undefined8 *puVar6;
  longlong lVar7;
  uint uVar8;
  char cVar9;
  undefined2 local_88 [4];
  undefined2 **local_80;
  undefined2 local_78;
  undefined2 **local_70;
  undefined2 *local_68;
  int local_60;
  undefined2 *local_58;
  undefined8 local_50;
  undefined2 local_48;
  
  uVar8 = param_4 & 2;
  cVar9 = uVar8 != 0;
  iVar5 = sscanf(param_5,"%*u:%u:%d");
  if ((iVar5 < 1) && (uVar8 != 0)) {
LAB_18003f8b2:
    FUN_180038260(param_1,'\x01');
    FUN_180037dc0(param_1);
    return;
  }
  iVar5 = *(int *)(param_8 + 0x28);
  if (iVar5 != 0) {
    if (iVar5 == 1) {
      if (uVar8 == 0) {
        return;
      }
      local_80 = &local_58;
      local_68 = local_88;
      local_58 = &DAT_1800847c4;
      local_50 = 0;
      local_48 = 0;
      local_88[0] = 0x50f;
      local_60 = iVar5;
      cVar9 = FUN_18003a200(&local_68,param_6,param_7,(undefined8 *)0x0);
      if (cVar9 == '\0') {
        FUN_180038260(param_1,'\x01');
        FUN_180037dc0(param_1);
      }
      else if ((int)local_50 != 0) {
        FUN_1800586a0(param_8,(longlong *)&local_58);
      }
      if (local_58 == &DAT_1800847c4) {
        return;
      }
      free(local_58);
      return;
    }
    goto LAB_18003f8b2;
  }
  lVar7 = *(longlong *)(param_8 + 0x30);
  if (lVar7 == 0) goto LAB_18003f8b2;
  if (uVar8 != 0) {
    uVar2 = *(ulonglong *)(lVar7 + 0x40);
    local_50 = 0;
    local_48 = 0;
    local_70 = &local_58;
    local_68 = local_88;
    local_58 = &DAT_1800847c4;
    local_88[0] = 0x80f;
    local_78 = 0x50d;
    local_60 = 2;
    local_80 = (undefined2 **)lVar7;
    cVar4 = FUN_18003a200(&local_68,param_6,param_7,(undefined8 *)0x0);
    if (cVar4 == '\0') {
      FUN_180038260(param_1,'\x01');
      FUN_180037dc0(param_1);
      if (local_58 != &DAT_1800847c4) {
        free(local_58);
      }
      piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar7 + 0x18) + 4) + lVar7 + 0x18);
      *piVar1 = *piVar1 + -1;
      if (*piVar1 != 0) {
        return;
      }
      if (lVar7 + 0x18 == 0) {
        lVar7 = 0;
      }
      goto LAB_18003f7fc;
    }
    if (((int)local_50 != 0) && (plVar3 = *(longlong **)(lVar7 + 0x60), plVar3 != (longlong *)0x0))
    {
      (**(code **)(*plVar3 + 0x38))(plVar3,&local_58);
    }
    if (uVar2 < *(ulonglong *)(lVar7 + 0x40)) {
      uVar8 = FUN_180027830(lVar7,0,*(undefined4 *)(param_8 + 0x2c));
      cVar9 = (char)uVar8;
    }
    if (local_58 != &DAT_1800847c4) {
      free(local_58);
    }
  }
  if (((param_4 & 0x10) != 0) || (cVar9 == '\0')) {
    FUN_180028030(lVar7,cVar9 == '\0');
  }
  piVar1 = (int *)((longlong)*(int *)(*(longlong *)(lVar7 + 0x18) + 4) + lVar7 + 0x18);
  *piVar1 = *piVar1 + -1;
  if (*piVar1 != 0) {
    return;
  }
  if (lVar7 + 0x18 == 0) {
    lVar7 = 0;
  }
LAB_18003f7fc:
  if (lVar7 == 0) {
    return;
  }
  puVar6 = (undefined8 *)((longlong)*(int *)(*(longlong *)(lVar7 + 0x18) + 8) + 0x18 + lVar7);
  (**(code **)*puVar6)(puVar6,1);
  return;
}


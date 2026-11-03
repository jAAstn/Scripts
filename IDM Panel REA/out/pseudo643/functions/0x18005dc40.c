// rea decompile_all
// name: FUN_18005dc40
// address: 0x18005dc40
// body: available
// range: 0x18005dc40-0x18005e12c inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_18005dc40(longlong param_1,undefined8 **param_2,undefined8 *param_3,char param_4,
                  uint param_5)

{
  longlong lVar1;
  void *pvVar2;
  int iVar3;
  uint uVar4;
  uint uVar5;
  undefined8 **ppuVar6;
  undefined8 *_Src;
  uint uVar7;
  undefined8 *puVar8;
  undefined8 *puVar9;
  undefined8 *local_68;
  undefined8 local_60;
  undefined1 local_58;
  undefined8 *local_50;
  int local_48;
  int local_44;
  undefined1 local_40;
  
  uVar7 = 0;
  FUN_18001fa40(&local_68,(byte *)"visitorData",(byte *)*param_3,(ulonglong)*(uint *)(param_3 + 1),
                *(undefined1 *)(param_3 + 2),0,0x7fffffff);
  uVar5 = (uint)local_60;
  if ((uint)local_60 == 0) {
    uVar5 = *(uint *)(param_3 + 1);
    pvVar2 = (void *)*param_3;
    local_58 = *(undefined1 *)(param_3 + 2);
    if (0 < (int)uVar5) {
      if ((uVar5 + 1 <= local_60._4_4_) || (uVar4 = FUN_180006060(&local_68,uVar5 + 1), uVar4 != 0))
      {
        _Src = local_68;
        local_60 = CONCAT44(local_60._4_4_,uVar5);
        *(undefined1 *)((longlong)local_68 + (ulonglong)uVar5) = 0;
        memcpy(local_68,pvVar2,(ulonglong)uVar5);
        uVar7 = uVar5;
        goto LAB_18005dfb5;
      }
    }
    local_60 = local_60 & 0xffffffff00000000;
    *(undefined1 *)local_68 = 0;
    _Src = local_68;
    goto LAB_18005dfb5;
  }
  lVar1 = *(longlong *)
           ((longlong)*(int *)(*(longlong *)(*(longlong *)(param_1 + 0x10) + 0x18) + 8) + 0x68 +
           *(longlong *)(param_1 + 0x10));
  if (*(undefined8 **)(lVar1 + 0x368) != &DAT_180089844) {
    free(*(undefined8 **)(lVar1 + 0x368));
  }
  *(undefined1 *)(lVar1 + 0x378) = local_58;
  *(uint *)(lVar1 + 0x374) = local_60._4_4_;
  if (local_60._4_4_ == 0) {
    *(undefined8 **)(lVar1 + 0x368) = &DAT_180089844;
    *(undefined8 *)(lVar1 + 0x370) = 0;
  }
  else {
    *(uint *)(lVar1 + 0x370) = uVar5;
    *(undefined8 **)(lVar1 + 0x368) = local_68;
    local_68 = &DAT_180089844;
    local_60 = 0;
    uVar5 = 0;
  }
  _Src = local_68;
  FUN_18001fa40(&local_50,(byte *)"deviceExperimentId",(byte *)*param_3,
                (ulonglong)*(uint *)(param_3 + 1),*(undefined1 *)(param_3 + 2),0,0x7fffffff);
  iVar3 = local_48;
  puVar8 = local_50;
  if (local_48 != 0) {
    lVar1 = *(longlong *)
             ((longlong)*(int *)(*(longlong *)(*(longlong *)(param_1 + 0x10) + 0x18) + 8) + 0x68 +
             *(longlong *)(param_1 + 0x10));
    if (*(undefined8 **)(lVar1 + 0x380) != &DAT_180089844) {
      free(*(undefined8 **)(lVar1 + 0x380));
    }
    *(undefined1 *)(lVar1 + 0x390) = local_40;
    *(int *)(lVar1 + 0x38c) = local_44;
    if (local_44 == 0) {
      *(undefined8 **)(lVar1 + 0x380) = &DAT_180089844;
      *(undefined8 *)(lVar1 + 0x388) = 0;
      puVar8 = local_50;
    }
    else {
      *(undefined8 **)(lVar1 + 0x380) = local_50;
      *(int *)(lVar1 + 0x388) = iVar3;
      puVar8 = &DAT_180089844;
    }
  }
  FUN_18001fa40(&local_50,(byte *)"rolloutToken",(byte *)*param_3,(ulonglong)*(uint *)(param_3 + 1),
                *(undefined1 *)(param_3 + 2),0,0x7fffffff);
  iVar3 = local_48;
  puVar9 = local_50;
  if (local_48 != 0) {
    lVar1 = *(longlong *)
             ((longlong)*(int *)(*(longlong *)(*(longlong *)(param_1 + 0x10) + 0x18) + 8) + 0x68 +
             *(longlong *)(param_1 + 0x10));
    if (*(undefined8 **)(lVar1 + 0x398) != &DAT_180089844) {
      free(*(undefined8 **)(lVar1 + 0x398));
    }
    *(undefined1 *)(lVar1 + 0x3a8) = local_40;
    *(int *)(lVar1 + 0x3a4) = local_44;
    if (local_44 == 0) {
      *(undefined8 **)(lVar1 + 0x398) = &DAT_180089844;
      *(undefined8 *)(lVar1 + 0x3a0) = 0;
      puVar9 = local_50;
    }
    else {
      *(int *)(lVar1 + 0x3a0) = iVar3;
      *(undefined8 **)(lVar1 + 0x398) = local_50;
      puVar9 = &DAT_180089844;
    }
  }
  FUN_18001fa40(&local_50,(byte *)"remoteHost",(byte *)*param_3,(ulonglong)*(uint *)(param_3 + 1),
                *(undefined1 *)(param_3 + 2),0,0x7fffffff);
  if (local_48 == 0) {
LAB_18005df30:
    if (local_50 != &DAT_180089844) {
      free(local_50);
    }
  }
  else {
    lVar1 = *(longlong *)
             ((longlong)*(int *)(*(longlong *)(*(longlong *)(param_1 + 0x10) + 0x18) + 8) + 0x68 +
             *(longlong *)(param_1 + 0x10));
    if (*(undefined8 **)(lVar1 + 0x3b0) != &DAT_180089844) {
      free(*(undefined8 **)(lVar1 + 0x3b0));
    }
    *(undefined1 *)(lVar1 + 0x3c0) = local_40;
    *(int *)(lVar1 + 0x3bc) = local_44;
    if (local_44 == 0) {
      *(undefined8 **)(lVar1 + 0x3b0) = &DAT_180089844;
      *(undefined8 *)(lVar1 + 0x3b8) = 0;
      goto LAB_18005df30;
    }
    *(undefined8 **)(lVar1 + 0x3b0) = local_50;
    *(int *)(lVar1 + 0x3b8) = local_48;
  }
  if (puVar9 != &DAT_180089844) {
    free(puVar9);
  }
  uVar7 = uVar5;
  if (puVar8 != &DAT_180089844) {
    free(puVar8);
  }
LAB_18005dfb5:
  ppuVar6 = &local_68;
  if (param_4 != '\0') {
    ppuVar6 = param_2;
  }
  uVar5 = *(uint *)(ppuVar6 + 1);
  if (uVar5 != 0) {
    puVar9 = *ppuVar6;
    puVar8 = (undefined8 *)(param_1 + 0x1f0);
    *(undefined1 *)(param_1 + 0x200) = *(undefined1 *)(ppuVar6 + 2);
    if (((int)uVar5 < 1) ||
       ((*(uint *)(param_1 + 0x1fc) < uVar5 + 1 &&
        (uVar4 = FUN_180006060(puVar8,uVar5 + 1), uVar4 == 0)))) {
      *(undefined4 *)(param_1 + 0x1f8) = 0;
      *(undefined1 *)*puVar8 = 0;
    }
    else {
      pvVar2 = (void *)*puVar8;
      *(uint *)(param_1 + 0x1f8) = uVar5;
      *(undefined1 *)((ulonglong)uVar5 + (longlong)pvVar2) = 0;
      memcpy(pvVar2,puVar9,(ulonglong)uVar5);
    }
  }
  uVar5 = *(uint *)(param_2 + 1);
  if (uVar5 != 0) {
    puVar9 = *param_2;
    puVar8 = (undefined8 *)(param_1 + 0x1c0);
    *(undefined1 *)(param_1 + 0x1d0) = *(undefined1 *)(param_2 + 2);
    if (((int)uVar5 < 1) ||
       ((*(uint *)(param_1 + 0x1cc) < uVar5 + 1 &&
        (uVar4 = FUN_180006060(puVar8,uVar5 + 1), uVar4 == 0)))) {
      *(undefined4 *)(param_1 + 0x1c8) = 0;
      *(undefined1 *)*puVar8 = 0;
    }
    else {
      pvVar2 = (void *)*puVar8;
      *(uint *)(param_1 + 0x1c8) = uVar5;
      *(undefined1 *)((ulonglong)uVar5 + (longlong)pvVar2) = 0;
      memcpy(pvVar2,puVar9,(ulonglong)uVar5);
    }
  }
  if (*(int *)(param_3 + 1) != 0) {
    puVar8 = (undefined8 *)(param_1 + 0x1d8);
    *(undefined1 *)(param_1 + 0x1e8) = local_58;
    if (((int)uVar7 < 1) ||
       ((*(uint *)(param_1 + 0x1e4) < uVar7 + 1 &&
        (uVar5 = FUN_180006060(puVar8,uVar7 + 1), uVar5 == 0)))) {
      *(undefined4 *)(param_1 + 0x1e0) = 0;
      *(undefined1 *)*puVar8 = 0;
    }
    else {
      pvVar2 = (void *)*puVar8;
      *(uint *)(param_1 + 0x1e0) = uVar7;
      *(undefined1 *)((ulonglong)uVar7 + (longlong)pvVar2) = 0;
      memcpy(pvVar2,_Src,(ulonglong)uVar7);
    }
  }
  if (-1 < (int)param_5) {
    FUN_180007980((undefined8 *)(param_1 + 400),param_5);
  }
  *(char *)(param_1 + 0x18c) = param_4;
  if (_Src != &DAT_180089844) {
    free(_Src);
  }
  return;
}


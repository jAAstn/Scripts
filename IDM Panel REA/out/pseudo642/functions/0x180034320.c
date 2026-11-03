// rea decompile_all
// name: FUN_180034320
// address: 0x180034320
// body: available
// range: 0x180034320-0x180034757 inclusive
// range: 0x180034759-0x180034771 inclusive
// non_contiguous: true
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Ghidra Listing reports a terminal call at 0x180034753 to 0x1800656f3 MSVCRT.DLL::_CxxThrowException (external=false, thunk=true, hasNoReturn=true); fallthrough is excluded by Ghidra's flow model. This records Ghidra's FunctionManager flag, not an independent verification that the callee cannot return.; Ghidra Listing reports a terminal call at 0x18003476d to 0x1800656f3 MSVCRT.DLL::_CxxThrowException (external=false, thunk=true, hasNoReturn=true); fallthrough is excluded by Ghidra's flow model. This records Ghidra's FunctionManager flag, not an independent verification that the callee cannot return.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_180034320(longlong param_1,longlong *param_2,longlong param_3)

{
  void *pvVar1;
  undefined8 uVar2;
  undefined1 auVar3 [16];
  undefined1 auVar4 [16];
  int iVar5;
  uint uVar6;
  size_t sVar7;
  undefined2 *puVar8;
  void *pvVar9;
  undefined8 *puVar10;
  byte *pbVar11;
  longlong lVar12;
  longlong lVar13;
  undefined4 local_res10 [2];
  
  for (; ((char)*param_2 == ' ' || ((char)*param_2 == '\t'));
      param_2 = (longlong *)((longlong)param_2 + 1)) {
  }
  sVar7 = strlen((char *)param_2);
  if ((int)sVar7 != 0) {
    pbVar11 = (byte *)((longlong)(int)sVar7 + -1 + (longlong)param_2);
    do {
      if ((0x20 < *pbVar11) || ((0x100002200U >> ((longlong)(char)*pbVar11 & 0x3fU) & 1) == 0))
      break;
      *pbVar11 = 0;
      pbVar11 = pbVar11 + -1;
    } while (pbVar11 + (1 - (longlong)param_2) != (byte *)0x0);
  }
  lVar12 = 0;
  while (lVar13 = lVar12 + 1, *(char *)((longlong)param_2 + lVar12) == (&DAT_180074d28)[lVar12]) {
    lVar12 = lVar13;
    if (lVar13 == 8) {
      *(undefined1 *)(param_3 + 0xc) = 1;
      return 0;
    }
  }
  iVar5 = memcmp(param_2,"#EXT-X-VERSION:",0xf);
  if (iVar5 == 0) {
    sscanf((char *)((longlong)param_2 + 0xf),"%d");
    return 0;
  }
  if (((*param_2 == 0x4d2d582d54584523) && ((int)param_2[1] == 0x41494445)) &&
     (*(char *)((longlong)param_2 + 0xc) == ':')) {
    *(undefined4 *)(param_3 + 8) = 1;
    puVar8 = malloc(0xb0);
    if (puVar8 == (undefined2 *)0x0) {
      return 0;
    }
    *(undefined8 *)(puVar8 + 8) = 0;
    *(undefined2 **)(puVar8 + 4) = &DAT_1800847c4;
    puVar8[0xc] = 0;
    *(undefined2 **)(puVar8 + 0x10) = &DAT_1800847c4;
    *(undefined8 *)(puVar8 + 0x14) = 0;
    puVar8[0x18] = 0;
    *(undefined2 **)(puVar8 + 0x1c) = &DAT_1800847c4;
    *(undefined8 *)(puVar8 + 0x20) = 0;
    puVar8[0x24] = 0;
    *(undefined2 **)(puVar8 + 0x28) = &DAT_1800847c4;
    *(undefined8 *)(puVar8 + 0x2c) = 0;
    puVar8[0x30] = 0;
    *(undefined2 **)(puVar8 + 0x34) = &DAT_1800847c4;
    *(undefined8 *)(puVar8 + 0x38) = 0;
    puVar8[0x3c] = 0;
    *(undefined2 **)(puVar8 + 0x40) = &DAT_1800847c4;
    *(undefined8 *)(puVar8 + 0x44) = 0;
    puVar8[0x48] = 0;
    *(undefined2 **)(puVar8 + 0x4c) = &DAT_1800847c4;
    *(undefined8 *)(puVar8 + 0x50) = 0;
    puVar8[0x54] = 0;
    *puVar8 = 0;
    *(undefined1 *)(puVar8 + 1) = 0;
    FUN_180033640(param_1,(char *)((longlong)param_2 + 0xd),(undefined1 *)puVar8);
    if (*(int *)(param_1 + 0x24) == *(int *)(param_1 + 0x60)) {
      iVar5 = *(int *)(param_1 + 0x60) + 5;
      *(int *)(param_1 + 0x60) = iVar5;
      auVar3._8_8_ = 0;
      auVar3._0_8_ = (longlong)iVar5;
      sVar7 = SUB168(ZEXT816(8) * auVar3,0);
      if (SUB168(ZEXT816(8) * auVar3,8) != 0) {
        sVar7 = 0xffffffffffffffff;
      }
      pvVar9 = malloc(sVar7);
      if (pvVar9 == (void *)0x0) {
        local_res10[0] = 0xc0000017;
                    /* WARNING: Subroutine does not return */
        _CxxThrowException(local_res10,(ThrowInfo *)&DAT_1800803d8);
      }
      pvVar1 = *(void **)(param_1 + 0x18);
      if (pvVar1 != (void *)0x0) {
        memcpy(pvVar9,pvVar1,(longlong)*(int *)(param_1 + 0x24) << 3);
        *(void **)(param_1 + 0x18) = pvVar9;
        free(pvVar1);
        *(undefined2 **)(*(longlong *)(param_1 + 0x18) + (longlong)*(int *)(param_1 + 0x24) * 8) =
             puVar8;
        *(int *)(param_1 + 0x24) = *(int *)(param_1 + 0x24) + 1;
        return 0;
      }
      *(void **)(param_1 + 0x18) = pvVar9;
    }
    *(undefined2 **)(*(longlong *)(param_1 + 0x18) + (longlong)*(int *)(param_1 + 0x24) * 8) =
         puVar8;
    *(int *)(param_1 + 0x24) = *(int *)(param_1 + 0x24) + 1;
    return 0;
  }
  lVar12 = *(longlong *)(param_3 + 0x48);
  if (lVar12 == 0) {
    if (*param_2 != 0x532d582d54584523) {
      return 0;
    }
    if (param_2[1] != 0x4e492d4d41455254) {
      return 0;
    }
    if ((short)param_2[2] != 0x3a46) {
      return 0;
    }
    *(undefined4 *)(param_3 + 8) = 1;
    puVar10 = malloc(200);
    if (puVar10 != (undefined8 *)0x0) {
      puVar10[2] = 0;
      *puVar10 = CM3UParser::MPLVariant::vftable;
      *(undefined2 *)(puVar10 + 3) = 0;
      puVar10[1] = &DAT_1800847c4;
      puVar10[6] = &DAT_1800847c4;
      puVar10[7] = 0;
      *(undefined2 *)(puVar10 + 8) = 0;
      puVar10[9] = &DAT_1800847c4;
      puVar10[10] = 0;
      *(undefined2 *)(puVar10 + 0xb) = 0;
      puVar10[0xc] = &DAT_1800847c4;
      puVar10[0xd] = 0;
      *(undefined2 *)(puVar10 + 0xe) = 0;
      puVar10[0xf] = &DAT_1800847c4;
      puVar10[0x10] = 0;
      *(undefined2 *)(puVar10 + 0x11) = 0;
      puVar10[0x12] = &DAT_1800847c4;
      puVar10[0x13] = 0;
      *(undefined2 *)(puVar10 + 0x14) = 0;
      puVar10[0x15] = &DAT_1800847c4;
      puVar10[0x16] = 0;
      *(undefined2 *)(puVar10 + 0x17) = 0;
      *(undefined8 **)(param_3 + 0x48) = puVar10;
      FUN_180033d00(&DAT_1800847c4,(char *)((longlong)param_2 + 0x12),(longlong)puVar10);
      return 0;
    }
  }
  else {
    if ((char)*param_2 == '#') {
      return 0;
    }
    sVar7 = strlen((char *)param_2);
    *(undefined1 *)(lVar12 + 0x18) = 0;
    iVar5 = (int)sVar7;
    if ((iVar5 < 1) ||
       ((*(uint *)(lVar12 + 0x14) < iVar5 + 1U &&
        (uVar6 = FUN_180005e30((undefined8 *)(lVar12 + 8),iVar5 + 1U), uVar6 == 0)))) {
      *(undefined4 *)(lVar12 + 0x10) = 0;
      **(undefined1 **)(lVar12 + 8) = 0;
    }
    else {
      pvVar9 = *(void **)(lVar12 + 8);
      *(int *)(lVar12 + 0x10) = iVar5;
      *(undefined1 *)((sVar7 & 0xffffffff) + (longlong)pvVar9) = 0;
      memcpy(pvVar9,param_2,sVar7 & 0xffffffff);
    }
    uVar2 = *(undefined8 *)(param_3 + 0x48);
    if (*(int *)(param_1 + 0x20) == *(int *)(param_1 + 0x5c)) {
      iVar5 = *(int *)(param_1 + 0x5c) + 5;
      *(int *)(param_1 + 0x5c) = iVar5;
      auVar4._8_8_ = 0;
      auVar4._0_8_ = (longlong)iVar5;
      sVar7 = SUB168(ZEXT816(8) * auVar4,0);
      if (SUB168(ZEXT816(8) * auVar4,8) != 0) {
        sVar7 = 0xffffffffffffffff;
      }
      pvVar9 = malloc(sVar7);
      if (pvVar9 == (void *)0x0) {
        local_res10[0] = 0xc0000017;
                    /* WARNING: Subroutine does not return */
        _CxxThrowException(local_res10,(ThrowInfo *)&DAT_1800803d8);
      }
      pvVar1 = *(void **)(param_1 + 0x10);
      if (pvVar1 == (void *)0x0) {
        *(void **)(param_1 + 0x10) = pvVar9;
      }
      else {
        memcpy(pvVar9,pvVar1,(longlong)*(int *)(param_1 + 0x20) << 3);
        *(void **)(param_1 + 0x10) = pvVar9;
        free(pvVar1);
      }
    }
    *(undefined8 *)(*(longlong *)(param_1 + 0x10) + (longlong)*(int *)(param_1 + 0x20) * 8) = uVar2;
    *(int *)(param_1 + 0x20) = *(int *)(param_1 + 0x20) + 1;
  }
  *(undefined8 *)(param_3 + 0x48) = 0;
  return 0;
}


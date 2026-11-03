// rea decompile_all
// name: FUN_1800042b0
// address: 0x1800042b0
// body: available
// range: 0x1800042b0-0x1800044ca inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_1800042b0(longlong *param_1,LPCWSTR param_2,longlong *param_3,undefined8 *param_4)

{
  undefined8 *puVar1;
  int iVar2;
  size_t sVar3;
  undefined8 uVar4;
  longlong lVar5;
  uint uVar6;
  undefined4 local_res8 [2];
  undefined8 *local_res10;
  undefined2 uVar7;
  _union_2707 local_a8;
  undefined8 *local_90;
  undefined8 local_88;
  undefined2 local_80;
  _union_2707 *local_78;
  undefined8 local_70;
  undefined8 local_68;
  _union_2707 local_60;
  _union_2707 local_48;
  
  lVar5 = 0;
  local_80 = 0xff;
  local_88 = 0;
  local_90 = &DAT_180089844;
  uVar6 = 0;
  if (param_2 != (LPCWSTR)0x0) {
    sVar3 = strlen((char *)param_2);
    uVar6 = (uint)sVar3;
  }
  FUN_180007aa0((longlong *)&local_90,param_2,uVar6,0,0);
  local_60.n2.vt = 0;
  FUN_180003ee0((VARIANTARG *)&local_60.n2,(char *)*param_4);
  local_48.n2.vt = 0;
  FUN_180003ee0((VARIANTARG *)&local_48.n2,(char *)*param_3);
  puVar1 = local_90;
  *(undefined4 *)(param_3 + 1) = 0;
  *(undefined1 *)*param_3 = 0;
  if (*param_1 == 0) {
    uVar4 = 0;
    goto LAB_180004489;
  }
  local_78 = &local_60;
  local_res10 = local_90;
  local_70 = 0;
  local_a8._16_8_ = 0;
  local_68 = 2;
  local_a8._0_8_ = 0;
  local_a8.decVal.u2.Lo64 = (_union_1719)0x0;
  VariantInit((VARIANTARG *)&local_a8.n2);
  uVar7 = 0;
  iVar2 = (**(code **)(*(longlong *)param_1[1] + 0x28))
                    ((longlong *)param_1[1],&DAT_18006dd90,&local_res10,1,0x7f,local_res8);
  if ((iVar2 < 0) ||
     (iVar2 = (**(code **)(*(longlong *)param_1[1] + 0x30))
                        ((longlong *)param_1[1],local_res8[0],&DAT_18006dd90,0x7f,CONCAT22(uVar7,1),
                         &local_78,&local_a8,0,0), iVar2 < 0)) {
    uVar4 = 0;
  }
  else if (local_a8.n2.vt == 3) {
    FUN_180007980(param_3,local_a8._8_4_);
LAB_180004477:
    uVar4 = 1;
  }
  else if (local_a8.n2.vt == 5) {
    FUN_180004c30(param_3,"%g",0,local_a8.decVal.u2);
    uVar4 = 1;
  }
  else {
    if (local_a8.n2.vt != 8) goto LAB_180004477;
    if (local_a8.decVal.u2.Lo64 != 0) {
      lVar5 = -1;
      do {
        lVar5 = lVar5 + 1;
      } while (*(LPCWSTR)((longlong)local_a8.decVal.u2 + lVar5 * 2) != L'\0');
    }
    FUN_1800063b0(param_3,(LPCWSTR)local_a8.decVal.u2,(uint)lVar5,0xff,0);
    uVar4 = 1;
  }
  VariantClear((VARIANTARG *)&local_a8.n2);
LAB_180004489:
  VariantClear((VARIANTARG *)&local_48.n2);
  VariantClear((VARIANTARG *)&local_60.n2);
  if (puVar1 != &DAT_180089844) {
    free((void *)((longlong)puVar1 + -4));
  }
  return uVar4;
}


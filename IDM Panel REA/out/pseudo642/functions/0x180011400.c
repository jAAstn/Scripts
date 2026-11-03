// rea decompile_all
// name: FUN_180011400
// address: 0x180011400
// body: available
// range: 0x180011400-0x1800115da inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 * FUN_180011400(longlong param_1)

{
  longlong lVar1;
  int iVar2;
  undefined8 uVar3;
  size_t sVar4;
  undefined2 *_Dst;
  ulonglong uVar5;
  undefined8 *puVar6;
  undefined8 *puVar7;
  undefined8 *puVar8;
  undefined8 *puVar9;
  uint uVar10;
  undefined2 *local_38;
  undefined8 local_30;
  undefined2 local_28;
  
  puVar8 = (undefined8 *)0x0;
  if (*(int *)(param_1 + 0x30) == 3) {
    uVar10 = 3;
    iVar2 = _strnicmp(*(char **)(param_1 + 0x28),"F4F",3);
    if (iVar2 == 0) {
      lVar1 = *(longlong *)((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0xe0 + param_1);
      if (lVar1 == 0) {
        return (undefined8 *)0x0;
      }
      uVar3 = FUN_1800280a0(lVar1,param_1);
      if ((char)uVar3 == '\x06') {
        uVar10 = 2;
      }
      else if ((char)uVar3 != '\x02') {
        return (undefined8 *)0x0;
      }
      goto LAB_180011526;
    }
  }
  lVar1 = DAT_180084840;
  sVar4 = strlen("FLV");
  local_28 = 0x100;
  iVar2 = (int)sVar4;
  if (iVar2 < 1) {
LAB_1800114df:
    _Dst = &DAT_1800847c4;
    local_30 = 0;
    local_38 = &DAT_1800847c4;
  }
  else {
    local_30._4_4_ = iVar2 + 0x10;
    _Dst = malloc((ulonglong)local_30._4_4_);
    if (_Dst == (undefined2 *)0x0) goto LAB_1800114df;
    local_30 = CONCAT44(local_30._4_4_,iVar2);
    *(undefined1 *)((sVar4 & 0xffffffff) + (longlong)_Dst) = 0;
    local_38 = _Dst;
    memcpy(_Dst,&DAT_1800721ec,sVar4 & 0xffffffff);
  }
  uVar5 = FUN_18000f0d0((ulonglong *)&local_38,(longlong *)(lVar1 + 0x11e8));
  if (_Dst != &DAT_1800847c4) {
    free(_Dst);
  }
  if ((char)uVar5 == '\0') {
    return (undefined8 *)0x0;
  }
  uVar10 = 1;
LAB_180011526:
  puVar6 = malloc(0x3c0);
  if (((puVar6 != (undefined8 *)0x0) &&
      (puVar6 = FUN_180010d40(puVar6,param_1,uVar10 < 3), puVar6 != (undefined8 *)0x0)) &&
     (*(char *)((longlong)puVar6 + 0xb4) != '\0')) {
    puVar7 = malloc(0x28);
    puVar9 = puVar8;
    if (puVar7 != (undefined8 *)0x0) {
      *(undefined1 *)(puVar7 + 1) = 0;
      *(undefined2 *)((longlong)puVar7 + 10) = 0xfffe;
      *puVar7 = AdobeHDSParser::vftable;
      puVar7[2] = puVar6;
      *(uint *)(puVar7 + 3) = uVar10;
      puVar7[4] = 0;
      puVar9 = puVar7;
    }
    if (uVar10 == 2) {
      puVar7 = malloc(0x50);
      if (puVar7 != (undefined8 *)0x0) {
        puVar8 = FUN_18001eee0(puVar7);
      }
      puVar9[4] = puVar8;
    }
    puVar6[0x1d] = puVar9;
    return puVar6 + 0x11;
  }
  return (undefined8 *)0x0;
}


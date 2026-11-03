// rea decompile_all
// name: FUN_180059760
// address: 0x180059760
// body: available
// range: 0x180059760-0x180059a5c inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180059760(longlong param_1,longlong param_2,undefined8 *param_3)

{
  undefined8 *puVar1;
  void *pvVar2;
  void *_Dst;
  undefined4 *puVar3;
  undefined8 *_Src;
  int iVar4;
  uint uVar5;
  uint uVar6;
  longlong lVar7;
  undefined8 uVar8;
  longlong lVar9;
  ulonglong _Size;
  undefined8 *local_48;
  undefined8 local_40;
  undefined1 local_38;
  undefined1 local_37;
  
  lVar7 = FUN_1800015f8(*(longlong **)(param_2 + 0xe8),0,0x180088128,0x180088290,0);
  if (lVar7 == 0) {
    return;
  }
  if (*(int *)(param_1 + 0x1f8) == 0) {
    return;
  }
  if ((*(ushort *)(DAT_1800898c0 + 0x1190) < 100) || (*(uint *)(DAT_1800898c0 + 0x118c) < 0x62a0f00)
     ) {
    lVar7 = *(longlong *)(param_2 + 0xe8);
    if (lVar7 == 0) {
      FUN_180006ba0((longlong *)(param_2 + 0x58),0,0,(LPCWSTR)"lgcbg:",0xffffffff,0);
      return;
    }
    *(undefined1 *)(lVar7 + 0x28) = 0;
    if ((*(uint *)(lVar7 + 0x24) < 6) &&
       (uVar6 = FUN_180006060((undefined8 *)(lVar7 + 0x18),6), uVar6 == 0)) {
      *(undefined4 *)(lVar7 + 0x20) = 0;
      **(undefined1 **)(lVar7 + 0x18) = 0;
      return;
    }
    puVar3 = *(undefined4 **)(lVar7 + 0x18);
    *(undefined4 *)(lVar7 + 0x20) = 5;
    *(undefined1 *)((longlong)puVar3 + 5) = 0;
    *puVar3 = 0x6263676c;
    *(undefined1 *)(puVar3 + 1) = 0x67;
    return;
  }
  if ((*(uint *)(param_1 + 0x210) == *(uint *)(param_3 + 1)) &&
     (iVar4 = strncmp(*(char **)(param_1 + 0x208),(char *)*param_3,
                      (ulonglong)*(uint *)(param_1 + 0x210)), iVar4 == 0)) goto LAB_180059963;
  uVar6 = *(uint *)(param_3 + 1);
  local_38 = *(undefined1 *)(param_3 + 2);
  pvVar2 = (void *)*param_3;
  local_37 = 0;
  if ((int)uVar6 < 1) {
LAB_180059865:
    local_48 = &DAT_180089844;
    local_40 = 0;
  }
  else {
    local_40._4_4_ = uVar6 + 0x10;
    local_48 = malloc((ulonglong)(uVar6 + 0x10));
    if (local_48 == (undefined8 *)0x0) goto LAB_180059865;
    local_40 = CONCAT44(local_40._4_4_,uVar6);
    *(undefined1 *)((ulonglong)uVar6 + (longlong)local_48) = 0;
    memcpy(local_48,pvVar2,(ulonglong)uVar6);
  }
  uVar8 = FUN_1800042b0((longlong *)
                        (*(longlong *)(*(longlong *)(*(longlong *)(param_1 + 0x10) + 0x20) + 0x18) +
                        0x20c8),(LPCWSTR)"LgCbgPbai",(longlong *)&local_48,
                        (undefined8 *)(param_1 + 0x1f0));
  if (((char)uVar8 == '\0') || ((int)local_40 == 0)) {
    if (local_48 == &DAT_180089844) {
      return;
    }
    free(local_48);
    return;
  }
  uVar6 = *(uint *)(param_3 + 1);
  puVar1 = (undefined8 *)(param_1 + 0x208);
  pvVar2 = (void *)*param_3;
  *(undefined1 *)(param_1 + 0x218) = *(undefined1 *)(param_3 + 2);
  if (((int)uVar6 < 1) ||
     ((*(uint *)(param_1 + 0x214) < uVar6 + 1 &&
      (uVar5 = FUN_180006060(puVar1,uVar6 + 1), uVar5 == 0)))) {
    *(undefined4 *)(param_1 + 0x210) = 0;
    *(undefined1 *)*puVar1 = 0;
  }
  else {
    _Dst = (void *)*puVar1;
    *(uint *)(param_1 + 0x210) = uVar6;
    *(undefined1 *)((ulonglong)uVar6 + (longlong)_Dst) = 0;
    memcpy(_Dst,pvVar2,(ulonglong)uVar6);
  }
  _Src = local_48;
  iVar4 = (int)local_40;
  _Size = local_40 & 0xffffffff;
  puVar1 = (undefined8 *)(param_1 + 0x220);
  *(undefined1 *)(param_1 + 0x230) = local_38;
  if (((int)local_40 < 1) ||
     ((*(uint *)(param_1 + 0x22c) < (int)local_40 + 1U &&
      (uVar6 = FUN_180006060(puVar1,(int)local_40 + 1U), uVar6 == 0)))) {
    *(undefined4 *)(param_1 + 0x228) = 0;
    *(undefined1 *)*puVar1 = 0;
  }
  else {
    pvVar2 = (void *)*puVar1;
    *(int *)(param_1 + 0x228) = iVar4;
    *(undefined1 *)(_Size + (longlong)pvVar2) = 0;
    memcpy(pvVar2,_Src,_Size);
  }
  if (local_48 != &DAT_180089844) {
    free(local_48);
  }
LAB_180059963:
  FUN_18000d110((longlong *)(param_2 + 0x58),(LPCWSTR)&DAT_18008ad60,(longlong *)(param_1 + 0x220));
  *(undefined1 *)(lVar7 + 0x39) = 0xff;
  lVar9 = *(longlong *)(*(longlong *)(param_1 + 0x10) + 0x20);
  lVar7 = FUN_18004b9a0(lVar9,*(int *)(lVar7 + 0x40));
  if (lVar7 != 0) {
    FUN_1800596b0(lVar9,lVar7,(longlong *)(param_1 + 0x220),'\0');
  }
  return;
}


// rea decompile_all
// name: FUN_180055be0
// address: 0x180055be0
// body: available
// range: 0x180055be0-0x180055eaa inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_180055be0(longlong param_1,longlong param_2)

{
  ulonglong *puVar1;
  undefined8 *puVar2;
  char *pcVar3;
  void *pvVar4;
  void *_Dst;
  int iVar5;
  uint uVar6;
  uint uVar7;
  longlong lVar8;
  ulonglong uVar9;
  longlong lVar10;
  size_t sVar11;
  ulonglong uVar12;
  
  lVar8 = FUN_1800015f8(*(longlong **)(param_1 + 0xe8),0,0x180083128,0x180083240,0);
  uVar9 = FUN_1800015f8(*(longlong **)(param_2 + 0xe8),0,0x180083128,0x180083240,0);
  uVar12 = uVar9;
  if ((lVar8 == 0) || (uVar9 == 0)) {
LAB_180055e92:
    return uVar12 & 0xffffffffffffff00;
  }
  if ((*(int *)(lVar8 + 0x20) != 0) || (*(char *)(lVar8 + 0x36) != '\0')) goto LAB_180055de9;
  if (*(int *)(lVar8 + 0x30) - 1U < 0x370) {
    lVar10 = *(longlong *)(&DAT_180088530 + (longlong)*(int *)(lVar8 + 0x30) * 8);
  }
  else {
    lVar10 = 0;
  }
  if (*(int *)(uVar9 + 0x30) - 1U < 0x370) {
    uVar12 = *(ulonglong *)(&DAT_180088530 + (longlong)*(int *)(uVar9 + 0x30) * 8);
  }
  else {
    uVar12 = 0;
  }
  if ((lVar10 == 0) || (uVar12 == 0)) goto LAB_180055e92;
  lVar10 = (longlong)(char)(*(char *)(uVar12 + 8) + *(char *)(lVar10 + 8));
  pcVar3 = *(char **)("spf|pbj|frags|pp|prefetch|feature|start_radio|list|index|t|rv" +
                     lVar10 * 8 + 0x38);
  if (pcVar3 == (char *)0x0) {
    *(undefined1 *)(lVar8 + 0x28) = 0;
LAB_180055d28:
    *(undefined4 *)(lVar8 + 0x20) = 0;
    **(undefined1 **)(lVar8 + 0x18) = 0;
  }
  else {
    sVar11 = strlen(pcVar3);
    *(undefined1 *)(lVar8 + 0x28) = 0;
    iVar5 = (int)sVar11;
    if ((iVar5 < 1) ||
       ((*(uint *)(lVar8 + 0x24) < iVar5 + 1U &&
        (uVar6 = FUN_180005e30((undefined8 *)(lVar8 + 0x18),iVar5 + 1U), uVar6 == 0))))
    goto LAB_180055d28;
    pvVar4 = *(void **)(lVar8 + 0x18);
    *(int *)(lVar8 + 0x20) = iVar5;
    *(undefined1 *)((sVar11 & 0xffffffff) + (longlong)pvVar4) = 0;
    memcpy(pvVar4,pcVar3,sVar11 & 0xffffffff);
  }
  pcVar3 = (&PTR_s_yta5toidm_18006c7d0)[lVar10];
  if (pcVar3 != (char *)0x0) {
    puVar1 = (ulonglong *)(param_1 + 0xa0);
    uVar6 = *(uint *)(param_1 + 0xa8);
    uVar7 = FUN_180009470((char *)*puVar1,pcVar3,(char *)*puVar1 + uVar6,'\x01');
    if (uVar7 != uVar6) {
      sVar11 = strlen(pcVar3);
      *(undefined1 *)(param_1 + 0xb0) = 0;
      iVar5 = (int)sVar11;
      if ((iVar5 < 1) ||
         ((*(uint *)(param_1 + 0xac) < iVar5 + 1U &&
          (uVar6 = FUN_180005e30(puVar1,iVar5 + 1U), uVar6 == 0)))) {
        *(undefined4 *)(param_1 + 0xa8) = 0;
        *(undefined1 *)*puVar1 = 0;
      }
      else {
        pvVar4 = (void *)*puVar1;
        *(int *)(param_1 + 0xa8) = iVar5;
        *(undefined1 *)((sVar11 & 0xffffffff) + (longlong)pvVar4) = 0;
        memcpy(pvVar4,pcVar3,sVar11 & 0xffffffff);
      }
      if (*(short *)(param_1 + 0x40) != 0) {
        *(uint *)(param_1 + 0x40) = *(uint *)(param_1 + 0x40) & 0xffffffdf;
      }
      uVar12 = FUN_18000f0d0(puVar1,(longlong *)(DAT_180084840 + 0x11e8));
      if ((char)uVar12 == '\0') {
        *(uint *)(param_1 + 0x40) = *(uint *)(param_1 + 0x40) | 0x20;
      }
    }
  }
LAB_180055de9:
  puVar2 = (undefined8 *)(lVar8 + 0xa0);
  *(undefined4 *)(lVar8 + 0x40) = *(undefined4 *)(param_2 + 0x30);
  uVar6 = *(uint *)(uVar9 + 0x90);
  pvVar4 = *(void **)(uVar9 + 0x88);
  *(undefined1 *)(lVar8 + 0xb0) = *(undefined1 *)(uVar9 + 0x98);
  if (((int)uVar6 < 1) ||
     ((*(uint *)(lVar8 + 0xac) < uVar6 + 1 && (uVar7 = FUN_180005e30(puVar2,uVar6 + 1), uVar7 == 0))
     )) {
    *(undefined4 *)(lVar8 + 0xa8) = 0;
    *(undefined1 *)*puVar2 = 0;
  }
  else {
    _Dst = (void *)*puVar2;
    *(uint *)(lVar8 + 0xa8) = uVar6;
    *(undefined1 *)((ulonglong)uVar6 + (longlong)_Dst) = 0;
    memcpy(_Dst,pvVar4,(ulonglong)uVar6);
  }
  *(undefined4 *)(lVar8 + 0x3c) = 0;
  if (*(short *)(param_1 + 0x40) != 0) {
    *(uint *)(param_1 + 0x40) = *(uint *)(param_1 + 0x40) & 0xfffffeff;
  }
  lVar8 = DAT_180084840;
  if ((*(byte *)(DAT_180084840 + 0x119c) & 4) != 0) {
    lVar8 = FUN_180012450((longlong *)(param_1 + 0xb8),L"+%u",10,(ulonglong)*(uint *)(uVar9 + 0x30))
    ;
  }
  return CONCAT71((int7)((ulonglong)lVar8 >> 8),1);
}


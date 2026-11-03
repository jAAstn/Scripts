// rea decompile_all
// name: FUN_1800590a0
// address: 0x1800590a0
// body: available
// range: 0x1800590a0-0x180059388 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_1800590a0(longlong param_1,longlong *param_2)

{
  ulonglong *puVar1;
  undefined8 *puVar2;
  char *pcVar3;
  void *pvVar4;
  void *_Dst;
  int iVar5;
  uint uVar6;
  uint uVar7;
  undefined4 uVar8;
  longlong lVar9;
  ulonglong uVar10;
  longlong lVar11;
  size_t sVar12;
  ulonglong uVar13;
  
  lVar9 = FUN_1800015f8(*(longlong **)(param_1 + 0xe8),0,0x180088128,0x180088290,0);
  uVar10 = FUN_1800015f8((longlong *)param_2[0x1d],0,0x180088128,0x180088290,0);
  uVar13 = uVar10;
  if ((lVar9 == 0) || (uVar10 == 0)) {
LAB_180059370:
    return uVar13 & 0xffffffffffffff00;
  }
  iVar5 = *(int *)(lVar9 + 0x40);
  lVar11 = (**(code **)(*param_2 + 0x30))(param_2);
  if (iVar5 == (int)lVar11) goto LAB_18005936c;
  if ((*(int *)(lVar9 + 0x20) == 0) && (*(char *)(lVar9 + 0x36) == '\0')) {
    if (*(int *)(lVar9 + 0x30) - 1U < 0x370) {
      lVar11 = *(longlong *)(&DAT_18008c340 + (longlong)*(int *)(lVar9 + 0x30) * 8);
    }
    else {
      lVar11 = 0;
    }
    if (*(int *)(uVar10 + 0x30) - 1U < 0x370) {
      uVar13 = *(ulonglong *)(&DAT_18008c340 + (longlong)*(int *)(uVar10 + 0x30) * 8);
    }
    else {
      uVar13 = 0;
    }
    if ((lVar11 == 0) || (uVar13 == 0)) goto LAB_180059370;
    lVar11 = (longlong)(char)(*(char *)(uVar13 + 8) + *(char *)(lVar11 + 8)) * 8;
    pcVar3 = *(char **)(&DAT_1800707b0 + lVar11);
    if (pcVar3 == (char *)0x0) {
      *(undefined1 *)(lVar9 + 0x28) = 0;
LAB_180059200:
      *(undefined4 *)(lVar9 + 0x20) = 0;
      **(undefined1 **)(lVar9 + 0x18) = 0;
    }
    else {
      sVar12 = strlen(pcVar3);
      *(undefined1 *)(lVar9 + 0x28) = 0;
      iVar5 = (int)sVar12;
      if ((iVar5 < 1) ||
         ((*(uint *)(lVar9 + 0x24) < iVar5 + 1U &&
          (uVar6 = FUN_180006060((undefined8 *)(lVar9 + 0x18),iVar5 + 1U), uVar6 == 0))))
      goto LAB_180059200;
      pvVar4 = *(void **)(lVar9 + 0x18);
      *(int *)(lVar9 + 0x20) = iVar5;
      *(undefined1 *)((sVar12 & 0xffffffff) + (longlong)pvVar4) = 0;
      memcpy(pvVar4,pcVar3,sVar12 & 0xffffffff);
    }
    pcVar3 = *(char **)("spf|pbj|frags|pp|prefetch|feature|start_radio|list|index|t|rv" +
                       lVar11 + 0x38);
    if (pcVar3 != (char *)0x0) {
      puVar1 = (ulonglong *)(param_1 + 0xa0);
      uVar6 = *(uint *)(param_1 + 0xa8);
      uVar7 = FUN_1800096b0((char *)*puVar1,pcVar3,(char *)*puVar1 + uVar6,'\x01');
      if (uVar7 != uVar6) {
        sVar12 = strlen(pcVar3);
        *(undefined1 *)(param_1 + 0xb0) = 0;
        iVar5 = (int)sVar12;
        if ((iVar5 < 1) ||
           ((*(uint *)(param_1 + 0xac) < iVar5 + 1U &&
            (uVar6 = FUN_180006060(puVar1,iVar5 + 1U), uVar6 == 0)))) {
          *(undefined4 *)(param_1 + 0xa8) = 0;
          *(undefined1 *)*puVar1 = 0;
        }
        else {
          pvVar4 = (void *)*puVar1;
          *(int *)(param_1 + 0xa8) = iVar5;
          *(undefined1 *)((sVar12 & 0xffffffff) + (longlong)pvVar4) = 0;
          memcpy(pvVar4,pcVar3,sVar12 & 0xffffffff);
        }
        if (*(short *)(param_1 + 0x40) != 0) {
          *(uint *)(param_1 + 0x40) = *(uint *)(param_1 + 0x40) & 0xffffffdf;
        }
        uVar13 = FUN_18000f460(puVar1,(longlong *)(DAT_1800898c0 + 0x11f8));
        if ((char)uVar13 == '\0') {
          *(uint *)(param_1 + 0x40) = *(uint *)(param_1 + 0x40) | 0x20;
        }
      }
    }
  }
  uVar8 = (**(code **)(*param_2 + 0x30))(param_2);
  *(undefined4 *)(lVar9 + 0x40) = uVar8;
  puVar2 = (undefined8 *)(lVar9 + 0xb8);
  uVar6 = *(uint *)(uVar10 + 0xa8);
  pvVar4 = *(void **)(uVar10 + 0xa0);
  *(undefined1 *)(lVar9 + 200) = *(undefined1 *)(uVar10 + 0xb0);
  if (((int)uVar6 < 1) ||
     ((*(uint *)(lVar9 + 0xc4) < uVar6 + 1 && (uVar7 = FUN_180006060(puVar2,uVar6 + 1), uVar7 == 0))
     )) {
    *(undefined4 *)(lVar9 + 0xc0) = 0;
    *(undefined1 *)*puVar2 = 0;
  }
  else {
    _Dst = (void *)*puVar2;
    *(uint *)(lVar9 + 0xc0) = uVar6;
    *(undefined1 *)((ulonglong)uVar6 + (longlong)_Dst) = 0;
    memcpy(_Dst,pvVar4,(ulonglong)uVar6);
  }
  *(undefined4 *)(lVar9 + 0x3c) = 0;
  if (*(short *)(param_1 + 0x40) != 0) {
    *(uint *)(param_1 + 0x40) = *(uint *)(param_1 + 0x40) & 0xfffffeff;
  }
  lVar11 = DAT_1800898c0;
  if ((*(byte *)(DAT_1800898c0 + 0x1194) & 4) != 0) {
    lVar11 = FUN_1800125d0((longlong *)(param_1 + 0xb8),L"+%u",10,
                           (ulonglong)*(uint *)(uVar10 + 0x30));
  }
LAB_18005936c:
  return CONCAT71((int7)((ulonglong)lVar11 >> 8),1);
}


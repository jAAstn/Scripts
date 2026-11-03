// rea decompile_all
// name: FUN_180061420
// address: 0x180061420
// body: available
// range: 0x180061420-0x1800615c4 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


longlong * FUN_180061420(undefined8 *param_1)

{
  int iVar1;
  void *pvVar2;
  uint uVar3;
  size_t _NewSize;
  size_t _NewSize_00;
  size_t _Size;
  longlong lVar4;
  longlong *plVar5;
  int iVar6;
  longlong lVar7;
  
  iVar6 = *(int *)(param_1[6] + 0x14);
  lVar7 = (longlong)iVar6;
  *(int *)(param_1[6] + 0x14) = iVar6 + 1;
  _Size = (size_t)*(int *)(param_1[6] + 0x10);
  if (*(int *)(param_1 + 5) <= iVar6) {
    iVar1 = *(int *)(param_1 + 5) + 8;
    *(int *)(param_1 + 5) = iVar1;
    pvVar2 = *(void **)(param_1[6] + 0x18);
    _NewSize_00 = ((ulonglong)(longlong)iVar1 >> 3) * _Size;
    _NewSize = (longlong)iVar1 << 5;
    lVar4 = param_1[6];
    if (pvVar2 == (void *)0x0) {
      pvVar2 = malloc(_NewSize);
    }
    else {
      pvVar2 = realloc(pvVar2,_NewSize);
    }
    *(void **)(lVar4 + 0x18) = pvVar2;
    lVar4 = param_1[6];
    if (*(void **)(lVar4 + 0x20) == (void *)0x0) {
      pvVar2 = malloc(_NewSize_00);
      *(void **)(lVar4 + 0x20) = pvVar2;
    }
    else {
      pvVar2 = realloc(*(void **)(lVar4 + 0x20),_NewSize_00);
      *(void **)(lVar4 + 0x20) = pvVar2;
      if (0 < iVar6) {
        lVar4 = 0;
        iVar1 = 0;
        do {
          *(size_t *)(lVar4 + *(longlong *)(param_1[6] + 0x18)) =
               (longlong)((int)(iVar1 + (iVar1 >> 0x1f & 7U)) >> 3) * _Size +
               *(longlong *)(param_1[6] + 0x20);
          lVar7 = lVar7 + -1;
          lVar4 = lVar4 + 0x20;
          iVar1 = iVar1 + 1;
        } while (lVar7 != 0);
      }
    }
    if ((*(longlong *)(param_1[6] + 0x18) == 0) ||
       (lVar7 = *(longlong *)(param_1[6] + 0x20), lVar7 == 0)) {
      iVar6 = 0;
      if (*(int *)(param_1 + 2) == 0) {
        *(undefined4 *)(param_1 + 2) = 0xc;
      }
      *param_1 = &DAT_1800892a8;
      param_1[1] = &DAT_1800892a8;
    }
    else {
      memset((void *)((lVar7 - _Size) + _NewSize_00),0,_Size);
    }
  }
  uVar3 = iVar6 >> 0x1f & 7;
  iVar1 = iVar6 + uVar3;
  plVar5 = (longlong *)((longlong)iVar6 * 0x20 + *(longlong *)(param_1[6] + 0x18));
  *plVar5 = (longlong)(iVar1 >> 3) * _Size + *(longlong *)(param_1[6] + 0x20);
  *(char *)(plVar5 + 1) = '\x01' << (((byte)iVar1 & 7) - (char)uVar3 & 0x1f);
  *(undefined1 *)((longlong)plVar5 + 9) = 0;
  plVar5[2] = 0;
  plVar5[3] = 0;
  return plVar5;
}


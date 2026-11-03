// rea decompile_all
// name: FUN_180037370
// address: 0x180037370
// body: available
// range: 0x180037370-0x1800374b4 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180037370(undefined8 *param_1,char param_2)

{
  int *piVar1;
  longlong *plVar2;
  longlong lVar3;
  void *_Memory;
  DWORD DVar4;
  longlong lVar5;
  LRESULT LVar6;
  int iVar7;
  bool bVar8;
  
  LOCK();
  iVar7 = *(int *)(param_1 + 0xf);
  *(int *)(param_1 + 0xf) = 1;
  UNLOCK();
  if (((iVar7 == 0) && (param_2 != '\0')) &&
     (lVar5 = FUN_1800015f8(*(longlong **)(param_1[3] + 0x18),0,0x1800881f0,0x180088218,0),
     lVar5 != 0)) {
    lVar5 = FUN_1800015f8(*(longlong **)(param_1[3] + 0x18),0,0x1800881f0,0x180088218,0);
    FUN_180041db0(lVar5,(ulonglong)*(uint *)(param_1 + 5));
  }
  if (param_1[6] != 0) {
    LOCK();
    iVar7 = *(int *)((longlong)param_1 + 0x24);
    *(int *)((longlong)param_1 + 0x24) = 1;
    UNLOCK();
    if (iVar7 != 0) {
      return;
    }
    SetLastError(0);
    LVar6 = SendMessageW((HWND)param_1[6],0x10,0,0xdeadface);
    if (DAT_180089908 < 0x59) {
      return;
    }
    if (LVar6 == 0xdeadface) {
      return;
    }
    DVar4 = GetLastError();
    if (DVar4 != 0x578) {
      return;
    }
    param_1[6] = 0;
  }
  *param_1 = PanelController::vftable;
  lVar5 = param_1[3];
  if (lVar5 != 0) {
    plVar2 = (longlong *)param_1[2];
    lVar3 = param_1[1];
    *plVar2 = lVar3;
    *(longlong **)(lVar3 + 8) = plVar2;
    param_1[3] = 0;
    piVar1 = (int *)(lVar5 + 0x10);
    *piVar1 = *piVar1 + -1;
  }
  iVar7 = *(int *)(param_1 + 0x11);
  do {
    bVar8 = iVar7 != 0;
    iVar7 = iVar7 + -1;
  } while (bVar8);
  *(undefined4 *)(param_1 + 0x11) = 0xffffffff;
  _Memory = (void *)param_1[0x10];
  if ((_Memory != (void *)((longlong)param_1 + 0x94)) && (_Memory != (void *)0x0)) {
    free(_Memory);
  }
  free(param_1);
  return;
}


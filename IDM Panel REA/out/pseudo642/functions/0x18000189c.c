// rea decompile_all
// name: FUN_18000189c
// address: 0x18000189c
// body: available
// range: 0x18000189c-0x180001a6d inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_18000189c(undefined8 param_1,int param_2,undefined8 param_3)

{
  void *pvVar1;
  void *pvVar2;
  int iVar3;
  BOOL BVar4;
  void *pvVar5;
  undefined8 *puVar6;
  undefined8 *puVar7;
  bool bVar8;
  bool bVar9;
  
  pvVar1 = StackBase;
  iVar3 = 0;
  bVar8 = false;
  if (param_2 == 0) {
    if (DAT_180084234 < 1) {
      return 0;
    }
    DAT_180084234 = DAT_180084234 + -1;
    while( true ) {
      puVar7 = DAT_18008c4a8;
      LOCK();
      bVar8 = DAT_18008c488 == (void *)0x0;
      if (bVar8) {
        DAT_18008c488 = (void *)0x1;
      }
      UNLOCK();
      if (bVar8) break;
      Sleep(1000);
    }
    if (DAT_18008c484 == 2) {
      puVar6 = DAT_18008c4a0;
      if (DAT_18008c4a8 != (undefined8 *)0x0) {
        while (puVar6 = puVar6 + -1, puVar7 <= puVar6) {
          if ((code *)*puVar6 != (code *)0x0) {
            (*(code *)*puVar6)();
          }
        }
        free(puVar7);
        DAT_18008c4a0 = (undefined8 *)0x0;
        DAT_18008c4a8 = (undefined8 *)0x0;
      }
      DAT_18008c484 = 0;
      LOCK();
      DAT_18008c488 = (void *)0x0;
      UNLOCK();
    }
    else {
      _amsg_exit(0x1f);
    }
  }
  else if (param_2 == 1) {
    while( true ) {
      pvVar5 = (void *)0x0;
      LOCK();
      bVar9 = DAT_18008c488 == (void *)0x0;
      pvVar2 = pvVar1;
      if (!bVar9) {
        pvVar5 = DAT_18008c488;
        pvVar2 = DAT_18008c488;
      }
      DAT_18008c488 = pvVar2;
      UNLOCK();
      if (bVar9) goto LAB_1800019aa;
      if (pvVar5 == pvVar1) break;
      Sleep(1000);
    }
    bVar8 = true;
LAB_1800019aa:
    if (DAT_18008c484 == 0) {
      puVar7 = &DAT_180066c60;
      DAT_18008c484 = 1;
      do {
        if (iVar3 != 0) {
          return 0;
        }
        if ((code *)*puVar7 != (code *)0x0) {
          iVar3 = (*(code *)*puVar7)();
        }
        puVar7 = puVar7 + 1;
      } while (puVar7 < &DAT_180066c70);
      if (iVar3 != 0) {
        return 0;
      }
      _initterm(&DAT_180066800,&DAT_180066c58);
      DAT_18008c484 = 2;
    }
    else {
      _amsg_exit(0x1f);
    }
    if (!bVar8) {
      LOCK();
      DAT_18008c488 = (void *)0x0;
      UNLOCK();
    }
    if ((DAT_18008c498 != (code *)0x0) &&
       (BVar4 = _IsNonwritableInCurrentImage((PBYTE)&DAT_18008c498), BVar4 != 0)) {
      (*DAT_18008c498)(param_1,2,param_3);
    }
    DAT_180084234 = DAT_180084234 + 1;
  }
  return 1;
}


// rea decompile_all
// name: FUN_180049410
// address: 0x180049410
// body: available
// range: 0x180049410-0x180049514 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180049410(longlong *param_1,undefined8 *param_2)

{
  int *piVar1;
  int iVar2;
  longlong *plVar3;
  undefined8 *puVar4;
  longlong *plVar5;
  undefined8 uVar6;
  longlong lVar7;
  
  lVar7 = (longlong)*(int *)(param_2[3] + 8);
  plVar5 = (longlong *)
           FUN_1800496d0((longlong)param_1,*(int *)(lVar7 + 0x44 + (longlong)param_2),
                         (undefined8 *)((longlong)param_2 + lVar7 + 0x80),
                         *(int *)(lVar7 + 0x70 + (longlong)param_2));
  if (((plVar5 != (longlong *)0x0) && (*(char *)((longlong)plVar5 + 0x2c) == '\0')) &&
     (*(longlong *)((longlong)*(int *)(plVar5[3] + 0xc) + 0x168 + (longlong)plVar5) == 0)) {
    FUN_180049520((longlong)param_1,plVar5);
  }
  if ((299 < (int)param_1[2]) && (plVar5 = (longlong *)*param_1, (longlong *)*param_1 != param_1)) {
    while (plVar5 != (longlong *)0x0) {
      if ((*(char *)((longlong)plVar5 + 0x2c) == '\0') &&
         (uVar6 = FUN_180049520((longlong)param_1,plVar5), (char)uVar6 != '\0')) {
        if ((int)param_1[2] < 300) break;
        plVar5 = (longlong *)0x0;
        if ((longlong *)*param_1 != param_1) {
          plVar5 = (longlong *)*param_1;
        }
      }
      else {
        plVar3 = (longlong *)*plVar5;
        plVar5 = (longlong *)0x0;
        if (plVar3 != param_1) {
          plVar5 = plVar3;
        }
      }
    }
  }
  if (*(int *)((longlong)*(int *)(param_2[3] + 8) + 0x28 + (longlong)param_2) == 0) {
    LOCK();
    piVar1 = (int *)(param_1[3] + 0x2ef0);
    iVar2 = *piVar1;
    *piVar1 = *piVar1 + 1;
    UNLOCK();
    *(int *)((longlong)*(int *)(param_2[3] + 8) + 0x28 + (longlong)param_2) = iVar2 + 1;
  }
  puVar4 = (undefined8 *)param_1[1];
  *param_2 = param_1;
  param_2[1] = puVar4;
  *puVar4 = param_2;
  param_1[1] = (longlong)param_2;
  param_2[2] = param_1;
  *(int *)(param_1 + 2) = (int)param_1[2] + 1;
  return;
}


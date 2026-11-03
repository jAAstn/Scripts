// rea decompile_all
// name: FUN_180046d00
// address: 0x180046d00
// body: available
// range: 0x180046d00-0x180046e16 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8
FUN_180046d00(undefined8 *param_1,undefined8 *param_2,char *param_3,LPCWSTR *param_4,byte param_5,
             uint param_6,undefined4 param_7,char param_8,char param_9)

{
  longlong lVar1;
  bool bVar2;
  int iVar3;
  ulonglong uVar4;
  undefined8 uVar5;
  undefined8 *puVar6;
  undefined8 *puVar7;
  undefined8 *local_1b8;
  uint local_1b0;
  undefined4 local_1a8;
  undefined8 local_1a0 [51];
  
  lVar1 = DAT_1800898c0;
  local_1b8 = local_1a0;
  local_1b0 = 0;
  local_1a8 = 0x19;
  bVar2 = FUN_180046e20(param_1,(longlong *)&local_1b8,param_2,param_3,param_4,param_5,param_6,
                        param_7,param_8,param_9);
  puVar7 = local_1b8;
  if (bVar2) {
    uVar4 = (ulonglong)(int)local_1b0;
    puVar6 = local_1b8;
    if (local_1b8 != local_1b8 + uVar4 * 2) {
      do {
        if (*(char *)((longlong)puVar6 + 0xc) == '\0') {
          FUN_18001cc70(lVar1,(longlong *)*puVar6);
          uVar4 = (ulonglong)local_1b0;
          puVar7 = local_1b8;
        }
        puVar6 = puVar6 + 2;
      } while (puVar6 != puVar7 + (longlong)(int)uVar4 * 2);
    }
    uVar5 = 1;
  }
  else {
    uVar4 = (ulonglong)local_1b0;
    uVar5 = 0;
  }
  do {
    iVar3 = (int)uVar4;
    local_1b0 = iVar3 - 1;
    uVar4 = (ulonglong)local_1b0;
  } while (iVar3 != 0);
  if ((puVar7 != local_1a0) && (puVar7 != (undefined8 *)0x0)) {
    free(puVar7);
  }
  return uVar5;
}


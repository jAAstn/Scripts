// rea decompile_all
// name: FUN_18003bf70
// address: 0x18003bf70
// body: available
// range: 0x18003bf70-0x18003c0cd inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_18003bf70(longlong param_1,undefined8 param_2,undefined1 param_3,uint param_4,char *param_5
                  ,LPCWSTR param_6,uint param_7)

{
  int iVar1;
  longlong *plVar2;
  ulonglong uVar3;
  uint *puVar4;
  uint local_res18 [2];
  
  local_res18[0] = CONCAT31(local_res18[0]._1_3_,param_3);
  puVar4 = local_res18;
  iVar1 = sscanf(param_5,"%u:");
  if (iVar1 != 1) {
    FUN_1800395e0(param_1,'\x01');
    FUN_180039110(param_1);
    return;
  }
  uVar3 = (ulonglong)local_res18[0];
  plVar2 = FUN_180043300(param_1,local_res18[0]);
  if (plVar2 != (longlong *)0x0) {
    iVar1 = *(int *)((longlong)plVar2 + 0x24);
    if (iVar1 == 0xc) {
      FUN_18003f300(param_1,uVar3,puVar4,param_4,param_5,param_6,param_7,(longlong)plVar2);
    }
    else if (iVar1 == 0x14) {
      FUN_18003f650();
    }
    else if (iVar1 == 0x18) {
      FUN_18003f790(param_1,uVar3,puVar4,param_4,param_5,param_6,param_7,(longlong)plVar2);
    }
    else if (iVar1 == 0x9a) {
      FUN_180040bb0(param_1,uVar3,puVar4,param_4,param_5,param_6,param_7,(longlong)plVar2);
    }
    (**(code **)*plVar2)(plVar2,1);
  }
  return;
}


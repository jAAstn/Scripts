// rea decompile_all
// name: FUN_180042b20
// address: 0x180042b20
// body: available
// range: 0x180042b20-0x180042c5b inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180042b20(longlong *param_1,undefined4 param_2,undefined8 param_3,uint param_4,
                  char *param_5,LPCWSTR param_6,uint param_7)

{
  char cVar1;
  int iVar2;
  longlong *plVar3;
  int local_48;
  undefined2 local_40 [4];
  undefined8 **local_38;
  undefined2 *local_30;
  undefined4 local_28;
  undefined8 *local_20;
  undefined8 local_18;
  undefined2 local_10;
  
  local_20 = &DAT_180089844;
  local_18 = 0;
  local_10 = 0;
  iVar2 = sscanf(param_5,"%hu:%u");
  if (1 < iVar2) {
    local_38 = &local_20;
    local_30 = local_40;
    local_40[0] = 0x506;
    local_28 = 1;
    cVar1 = FUN_18003b4f0(&local_30,param_6,param_7,(undefined8 *)0x0);
    if (cVar1 != '\0') {
      plVar3 = FUN_1800439d0((longlong *)param_1[3],local_48);
      if (plVar3 == (longlong *)0x0) {
        (**(code **)(*param_1 + 8))(param_1,param_2,8);
      }
      else if (plVar3[0x83] == 0) {
        FUN_1800421e0((longlong)plVar3,&local_20,(byte)(param_4 >> 4) & 1,param_2,(longlong)param_1)
        ;
      }
      else {
        (**(code **)(*param_1 + 8))(param_1,param_2,0x14);
      }
      goto LAB_180042c36;
    }
  }
  FUN_1800395e0((longlong)param_1,'\x01');
  FUN_180039110((longlong)param_1);
LAB_180042c36:
  if (local_20 != &DAT_180089844) {
    free(local_20);
  }
  return;
}


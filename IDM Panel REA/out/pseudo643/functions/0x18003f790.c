// rea decompile_all
// name: FUN_18003f790
// address: 0x18003f790
// body: available
// range: 0x18003f790-0x18003f8e5 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_18003f790(longlong param_1,undefined8 param_2,undefined8 param_3,uint param_4,char *param_5
                  ,LPCWSTR param_6,uint param_7,longlong param_8)

{
  int iVar1;
  longlong lVar2;
  undefined2 local_78 [4];
  undefined8 **local_70;
  undefined2 *local_68;
  undefined4 local_60;
  undefined1 local_58 [8];
  undefined8 local_50;
  undefined1 local_48 [8];
  undefined8 local_40;
  undefined8 *local_38;
  undefined8 local_30;
  undefined2 local_28;
  
  local_38 = &DAT_180089844;
  local_30 = 0;
  local_28 = 0;
  iVar1 = sscanf(param_5,"%*u:%u");
  if ((iVar1 < 1) && ((param_4 & 2) != 0)) {
    FUN_1800395e0(param_1,'\x01');
    FUN_180039110(param_1);
  }
  else {
    local_70 = &local_38;
    local_68 = local_78;
    local_78[0] = 0x533;
    local_60 = 1;
    FUN_18003b4f0(&local_68,param_6,param_7,(undefined8 *)0x0);
    lVar2 = FUN_1800015f8(*(longlong **)(param_8 + 0x30),0,0x1800881f0,0x180088218,0);
    if (lVar2 != 0) {
      local_40 = 0;
      local_68 = local_78;
      local_58[0] = 0;
      local_50 = 0;
      local_48[0] = 1;
      local_60 = 1;
      FUN_180041980(lVar2,*(uint *)(param_8 + 0x38),param_4,1,(ulonglong *)local_48,
                    (ulonglong *)local_58,&local_68);
    }
  }
  if (local_38 != &DAT_180089844) {
    free(local_38);
  }
  return;
}


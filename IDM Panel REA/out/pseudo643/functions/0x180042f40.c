// rea decompile_all
// name: FUN_180042f40
// address: 0x180042f40
// body: available
// range: 0x180042f40-0x180043129 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180042f40(longlong *param_1,undefined4 param_2,undefined1 param_3,uint param_4,
                  char *param_5,LPCWSTR param_6,uint param_7)

{
  char cVar1;
  int iVar2;
  uint uVar3;
  ulonglong uVar4;
  uint *puVar5;
  uint *puVar6;
  byte bVar7;
  bool bVar8;
  ushort local_res18;
  undefined2 local_c0 [4];
  uint **local_b8;
  uint *local_a8;
  uint local_a0;
  int local_98;
  uint local_94 [23];
  undefined2 *local_38;
  undefined4 local_30;
  
  local_res18 = CONCAT11(local_res18._1_1_,param_3);
  bVar7 = 1;
  iVar2 = sscanf(param_5,"%hu:%hu");
  if (iVar2 < 2) {
    FUN_1800395e0((longlong)param_1,'\x01');
    FUN_180039110((longlong)param_1);
    return;
  }
  local_a8 = local_94;
  local_a0 = 0;
  local_98 = 0x14;
  if ((0x14 < local_res18) &&
     (iVar2 = FUN_180003260((longlong *)&local_a8,(uint)local_res18,4,local_94), iVar2 != 0)) {
    local_98 = iVar2;
  }
  local_b8 = &local_a8;
  local_38 = local_c0;
  local_c0[0] = 0x792;
  local_30 = 1;
  cVar1 = FUN_18003b4f0(&local_38,param_6,param_7,(undefined8 *)0x0);
  if ((cVar1 == '\0') || (uVar4 = (ulonglong)(int)local_a0, local_a0 != local_res18)) {
    FUN_1800395e0((longlong)param_1,'\x01');
    FUN_180039110((longlong)param_1);
    uVar3 = local_a0;
    do {
      local_a0 = uVar3 - 1;
      bVar8 = uVar3 != 0;
      uVar3 = local_a0;
    } while (bVar8);
    if ((local_a8 != local_94) && (local_a8 != (uint *)0x0)) {
      free(local_a8);
      return;
    }
  }
  else {
    puVar6 = local_a8 + uVar4;
    puVar5 = local_a8;
    if (local_a8 < puVar6) {
      do {
        uVar4 = FUN_180037170((longlong *)(param_1[4] + 0x2100),*puVar5);
        bVar7 = bVar7 & (byte)uVar4;
        puVar5 = puVar5 + 1;
      } while (puVar5 < puVar6);
      uVar4 = (ulonglong)local_a0;
    }
    puVar6 = local_a8;
    if ((param_4 & 1) != 0) {
      (**(code **)(*param_1 + 8))(param_1,param_2,(bVar7 ^ 1) * '\x02' + '\x02');
      uVar4 = (ulonglong)local_a0;
      puVar6 = local_a8;
    }
    do {
      iVar2 = (int)uVar4;
      local_a0 = iVar2 - 1;
      uVar4 = (ulonglong)local_a0;
    } while (iVar2 != 0);
    if ((puVar6 != local_94) && (puVar6 != (uint *)0x0)) {
      free(puVar6);
    }
  }
  return;
}


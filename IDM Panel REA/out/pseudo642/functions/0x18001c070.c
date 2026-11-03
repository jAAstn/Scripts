// rea decompile_all
// name: FUN_18001c070
// address: 0x18001c070
// body: available
// range: 0x18001c070-0x18001c251 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


byte FUN_18001c070(longlong param_1,longlong *param_2,undefined8 *param_3)

{
  longlong lVar1;
  undefined8 *puVar2;
  DWORD DVar3;
  int iVar4;
  undefined4 *puVar5;
  BSTR pOVar6;
  undefined8 uVar7;
  wchar_t *bstrString;
  longlong *plVar8;
  undefined8 *puVar9;
  byte bVar10;
  undefined2 *local_108 [3];
  void *local_f0;
  undefined8 *local_10;
  
  if (((*(byte *)(param_2 + 8) & 1) == 0) && (param_3 != (undefined8 *)0x0)) {
    (**(code **)*param_3)(param_3);
    param_3 = (undefined8 *)0x0;
  }
  puVar9 = param_3;
  if (*(longlong *)(param_1 + 0x2eb8) != 0) {
    FUN_180039620(*(longlong *)(param_1 + 0x2eb8),param_2);
    if (param_3 != (undefined8 *)0x0) {
      lVar1 = *(longlong *)(param_1 + 0x2eb8);
      puVar9 = (undefined8 *)0x0;
      *(undefined4 *)(param_3 + 4) = *(undefined4 *)((longlong)param_2 + 0x34);
      if (*(char *)(lVar1 + 0x38) < '\x01') {
        FUN_1800424a0(*(undefined8 **)(lVar1 + 0x10),param_3,8);
      }
      else {
        plVar8 = param_3 + 1;
        puVar2 = *(undefined8 **)(lVar1 + 0x3e0);
        *plVar8 = lVar1 + 0x3d8;
        param_3[2] = puVar2;
        *puVar2 = plVar8;
        *(longlong **)(lVar1 + 0x3e0) = plVar8;
        param_3[3] = lVar1 + 0x3d8;
        *(int *)(lVar1 + 1000) = *(int *)(lVar1 + 1000) + 1;
      }
    }
    bVar10 = 1;
    goto LAB_18001c21b;
  }
  if (*(int *)(param_1 + 0x2ec0) == 0) {
    puVar5 = malloc(0x88);
    if (puVar5 != (undefined4 *)0x0) {
      puVar5 = FUN_18001ba60(puVar5,0);
      if (puVar5 != (undefined4 *)0x0) {
        bstrString = *(wchar_t **)(puVar5 + 2);
        if (bstrString != L"idmcmd://listennetmon/") {
          SysFreeString(bstrString);
          bstrString = L"idmcmd://listennetmon/";
          pOVar6 = SysAllocString(L"idmcmd://listennetmon/");
          *(BSTR *)(puVar5 + 2) = pOVar6;
        }
        uVar7 = FUN_18001bde0(bstrString,puVar5);
        if ((char)uVar7 == -1) {
          DVar3 = GetTickCount();
          *(DWORD *)(param_1 + 0x2ec0) = DVar3 + 10000;
          if (DVar3 + 10000 == 0) {
            *(undefined4 *)(param_1 + 0x2ec0) = 1;
          }
          goto LAB_18001c150;
        }
        FUN_18001bd30(puVar5);
      }
    }
    bVar10 = 0;
  }
  else {
LAB_18001c150:
    FUN_18001b920(local_108,param_2);
    local_10 = param_3;
    iVar4 = FUN_18001d010((longlong *)(param_1 + 0x2460),local_108);
    bVar10 = (byte)((uint)iVar4 >> 0x1f) ^ 1;
    if (local_f0 != (void *)0x0) {
      free(local_f0);
    }
    puVar9 = (undefined8 *)0x0;
    if (local_108[0] != &DAT_1800847c4) {
      free(local_108[0]);
    }
  }
LAB_18001c21b:
  if (puVar9 != (undefined8 *)0x0) {
    (**(code **)*puVar9)(puVar9,1);
  }
  return bVar10;
}


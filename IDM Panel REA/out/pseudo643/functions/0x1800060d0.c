// rea decompile_all
// name: FUN_1800060d0
// address: 0x1800060d0
// body: available
// range: 0x1800060d0-0x1800063a5 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_1800060d0(undefined8 *param_1,longlong *param_2,undefined8 *param_3)

{
  undefined8 *puVar1;
  int iVar2;
  HRESULT HVar3;
  int iVar4;
  ulonglong uVar5;
  void *pvVar6;
  longlong lVar7;
  byte bVar8;
  uint local_res8 [2];
  undefined4 local_res10 [2];
  longlong *local_res20;
  undefined8 *local_c8;
  undefined8 local_c0;
  undefined2 local_b8;
  undefined1 local_a8 [4];
  undefined4 local_a4;
  
  *(undefined4 *)(param_2 + 1) = 0;
  *(undefined2 *)*param_2 = 0;
  *(undefined1 *)(param_2 + 2) = 0xff;
  if (*(int *)(param_1 + 1) != 0) {
    if (*(int *)(param_3 + 1) != 0) {
      bVar8 = 0;
      if (((*(int *)(param_3 + 1) != 8) ||
          (iVar2 = _strnicmp((char *)*param_3,"us-ascii",8), iVar2 != 0)) &&
         ((*(int *)(param_3 + 1) != 5 || (iVar2 = _strnicmp((char *)*param_3,"ascii",5), iVar2 != 0)
          ))) {
        bVar8 = 2;
        if (((*(int *)(param_3 + 1) != 5) ||
            (iVar2 = _strnicmp((char *)*param_3,"utf-8",5), iVar2 != 0)) &&
           ((*(int *)(param_3 + 1) != 4 ||
            (iVar2 = _strnicmp((char *)*param_3,"utf8",4), iVar2 != 0)))) {
          local_res20 = (longlong *)0x0;
          uVar5 = 0;
          HVar3 = CoCreateInstance((IID *)&DAT_18006ddf0,(LPUNKNOWN)0x0,0x17,(IID *)&DAT_180076128,
                                   &local_res20);
          if (HVar3 < 0) {
            return 0;
          }
          local_c8 = &DAT_180089844;
          local_c0 = 0;
          local_b8 = 0x1ff;
          FUN_180007aa0((longlong *)&local_c8,(LPCWSTR)*param_3,*(uint *)(param_3 + 1),
                        *(byte *)(param_3 + 2),0);
          puVar1 = local_c8;
          iVar2 = (**(code **)(*local_res20 + 0x38))(local_res20,local_c8,local_a8);
          if (-1 < iVar2) {
            iVar2 = (((int)*(char *)(param_1 + 2) >> 0x1f & 1U) + 1) * (*(int *)(param_1 + 1) + 1);
            if (*(char *)(param_1 + 2) != -1) {
              iVar2 = iVar2 * 2;
            }
            pvVar6 = malloc((ulonglong)(iVar2 + 0x24));
            lVar7 = (longlong)pvVar6 + 4;
            if (pvVar6 == (void *)0x0) {
              lVar7 = 0;
            }
            if (lVar7 != 0) {
              local_res8[0] = iVar2 + 0x20U >> 1;
              local_res10[0] = 0;
              iVar4 = (**(code **)(*local_res20 + 0x50))
                                (local_res20,local_res10,local_a4,*param_1,param_1 + 1,lVar7,
                                 local_res8);
              if ((iVar4 < 0) || (local_res8[0] == 0)) {
                free((void *)(lVar7 + -4));
              }
              else {
                if ((undefined8 *)*param_2 != &DAT_180089844) {
                  free((void *)(*param_2 + -4));
                }
                *param_2 = lVar7;
                uVar5 = 1;
                *(uint *)((longlong)param_2 + 0xc) = iVar2 + 0x20U;
                *(undefined2 *)(lVar7 + (ulonglong)local_res8[0] * 2) = 0;
                *(uint *)(param_2 + 1) = local_res8[0];
              }
            }
          }
          (**(code **)(*local_res20 + 0x10))();
          if (puVar1 == &DAT_180089844) {
            return uVar5;
          }
          free((void *)((longlong)puVar1 + -4));
          return uVar5;
        }
      }
      *(byte *)(param_1 + 2) = bVar8;
      uVar5 = FUN_180007aa0(param_2,(LPCWSTR)*param_1,*(uint *)(param_1 + 1),bVar8,0);
      return uVar5;
    }
  }
  return (ulonglong)(*(int *)(param_1 + 1) == 0);
}


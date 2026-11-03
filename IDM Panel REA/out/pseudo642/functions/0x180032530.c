// rea decompile_all
// name: FUN_180032530
// address: 0x180032530
// body: available
// range: 0x180032530-0x1800326f3 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


longlong * FUN_180032530(longlong param_1,longlong *param_2,char *param_3)

{
  byte bVar1;
  longlong lVar2;
  undefined *puVar3;
  bool bVar4;
  byte *_Src;
  uint uVar5;
  int iVar6;
  void *_Dst;
  byte *pbVar7;
  uint uVar8;
  byte *pbVar9;
  undefined *puVar10;
  
  uVar5 = FUN_1800323c0(param_1,param_3);
  uVar8 = DAT_180083038;
  _Src = PTR_DAT_180083030;
  if (-1 < (int)uVar5) {
    lVar2 = *(longlong *)(param_1 + 0x10);
    puVar3 = *(undefined **)(lVar2 + 0xc0);
    pbVar7 = puVar3 + uVar5;
    puVar10 = &DAT_1800847b0;
    if (puVar3 != (undefined *)0x0) {
      puVar10 = puVar3;
    }
    pbVar9 = pbVar7;
    if (*pbVar7 == 0x22) {
      bVar4 = false;
      pbVar7 = pbVar7 + 1;
      for (pbVar9 = pbVar7; pbVar9 < puVar10 + *(longlong *)(lVar2 + 200); pbVar9 = pbVar9 + 1) {
        if (bVar4) {
          bVar4 = false;
        }
        else if (*pbVar9 == 0x5c) {
          bVar4 = true;
        }
        else if (*pbVar9 == 0x22) {
          FUN_18000a9c0(param_2,pbVar7,(int)pbVar9 - (int)pbVar7,*(undefined1 *)(lVar2 + 0xbb));
          return param_2;
        }
      }
    }
    else {
      for (; pbVar9 < puVar10 + *(longlong *)(lVar2 + 200); pbVar9 = pbVar9 + 1) {
        bVar1 = *pbVar9;
        if (bVar1 == 0x2c) {
          iVar6 = 0;
        }
        else if (bVar1 == 0x7d) {
          iVar6 = 1;
        }
        else if (bVar1 == 0x20) {
          iVar6 = 2;
        }
        else if (bVar1 == 9) {
          iVar6 = 3;
        }
        else if (bVar1 == 0xd) {
          iVar6 = 4;
        }
        else {
          iVar6 = 5;
          if (bVar1 != 10) {
            iVar6 = -1;
          }
        }
        if (-1 < iVar6) {
          uVar8 = (int)pbVar9 - (int)pbVar7;
          *(undefined1 *)(param_2 + 2) = *(undefined1 *)(lVar2 + 0xbb);
          *(undefined1 *)((longlong)param_2 + 0x11) = 0;
          if ((int)uVar8 < 1) goto LAB_1800326ce;
          *(uint *)((longlong)param_2 + 0xc) = uVar8 + 0x10;
          _Dst = malloc((ulonglong)(uVar8 + 0x10));
          *param_2 = (longlong)_Dst;
          _Src = pbVar7;
          goto joined_r0x0001800326c4;
        }
      }
    }
  }
  *(undefined1 *)(param_2 + 2) = DAT_180083040;
  *(undefined1 *)((longlong)param_2 + 0x11) = 0;
  if (0 < (int)uVar8) {
    *(uint *)((longlong)param_2 + 0xc) = uVar8 + 0x10;
    _Dst = malloc((ulonglong)(uVar8 + 0x10));
    *param_2 = (longlong)_Dst;
joined_r0x0001800326c4:
    if (_Dst != (void *)0x0) {
      *(uint *)(param_2 + 1) = uVar8;
      *(undefined1 *)((ulonglong)uVar8 + (longlong)_Dst) = 0;
      memcpy(_Dst,_Src,(ulonglong)uVar8);
      return param_2;
    }
  }
LAB_1800326ce:
  param_2[1] = 0;
  *param_2 = (longlong)&DAT_1800847c4;
  return param_2;
}


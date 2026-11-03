// rea decompile_all
// name: FUN_1800121c0
// address: 0x1800121c0
// body: available
// range: 0x1800121c0-0x1800123cf inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


bool FUN_1800121c0(undefined8 param_1,longlong *param_2)

{
  char cVar1;
  char cVar2;
  void *_Src;
  void *_Dst;
  uint uVar3;
  uint uVar4;
  longlong lVar5;
  char *pcVar6;
  ulonglong uVar7;
  byte bVar8;
  longlong *plVar9;
  
  lVar5 = FUN_1800015f8(*(longlong **)
                         ((longlong)*(int *)(param_2[1] + 8) + 0xf0 + (longlong)param_2),0,
                        0x180088128,0x180088150,0);
  if ((lVar5 != 0) && (*(char *)(lVar5 + 0x6d) == '\0')) {
    plVar9 = (longlong *)((longlong)*(int *)(param_2[1] + 8) + 0x70 + (longlong)param_2);
    uVar3 = FUN_1800124b0(plVar9);
    uVar4 = FUN_180006cd0(plVar9,0x3f,0,0xffffffff,'\0');
    if ((-1 < (int)uVar4) &&
       ((uVar4 + 1 < *(uint *)(plVar9 + 1) &&
        (FUN_18000d4f0(plVar9,(byte *)"als|hdcore"), uVar4 <= *(uint *)(plVar9 + 1))))) {
      pcVar6 = (char *)((longlong)(int)uVar4 + *plVar9);
      lVar5 = *(longlong *)(lVar5 + 0x48) - (longlong)pcVar6;
      do {
        cVar1 = *pcVar6;
        cVar2 = pcVar6[lVar5];
        if (cVar1 != cVar2) break;
        pcVar6 = pcVar6 + 1;
      } while (cVar2 != '\0');
      if (cVar1 == cVar2) {
        lVar5 = *(longlong *)((longlong)*(int *)(param_2[1] + 8) + 0xe8 + (longlong)param_2);
        if ((*(short *)(lVar5 + 0x40) == 0) ||
           (*(uint *)(lVar5 + 0x40) = *(uint *)(lVar5 + 0x40) & 0xffffffef,
           *(short *)(lVar5 + 0x40) != 0)) {
          bVar8 = 0;
        }
        else {
          bVar8 = 1;
        }
        FUN_180007100(plVar9,uVar3,uVar4 - uVar3);
        FUN_180006ba0(plVar9,uVar3,0,(LPCWSTR)"Seg%ld-Frag%ld",0xffffffff,0);
        *(undefined1 *)(param_2 + 0x16) = 4;
        lVar5 = *(longlong *)((longlong)*(int *)(param_2[1] + 8) + 0xe8 + (longlong)param_2);
        uVar3 = *(uint *)(lVar5 + 0xa8);
        _Src = *(void **)(lVar5 + 0xa0);
        *(undefined1 *)(param_2 + 7) = *(undefined1 *)(lVar5 + 0xb0);
        if (((int)uVar3 < 1) ||
           ((*(uint *)((longlong)param_2 + 0x34) < uVar3 + 1 &&
            (uVar4 = FUN_180006060(param_2 + 5,uVar3 + 1), uVar4 == 0)))) {
          *(undefined4 *)(param_2 + 6) = 0;
          *(undefined1 *)param_2[5] = 0;
        }
        else {
          _Dst = (void *)param_2[5];
          *(uint *)(param_2 + 6) = uVar3;
          *(undefined1 *)((ulonglong)uVar3 + (longlong)_Dst) = 0;
          memcpy(_Dst,_Src,(ulonglong)uVar3);
        }
        param_2[0xe] = 0;
        *(byte *)((longlong)param_2 + 0xc3) = bVar8 ^ 1;
        if (bVar8 != 0) {
          uVar7 = FUN_18001cc70(DAT_1800898c0,param_2);
          return (char)uVar7 != '\0';
        }
      }
    }
  }
  return false;
}


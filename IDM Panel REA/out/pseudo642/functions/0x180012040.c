// rea decompile_all
// name: FUN_180012040
// address: 0x180012040
// body: available
// range: 0x180012040-0x18001224f inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


bool FUN_180012040(undefined8 param_1,longlong *param_2)

{
  char cVar1;
  char cVar2;
  void *_Src;
  void *_Dst;
  byte bVar3;
  uint uVar4;
  uint uVar5;
  longlong lVar6;
  char *pcVar7;
  longlong *plVar8;
  
  lVar6 = FUN_1800015f8(*(longlong **)
                         ((longlong)*(int *)(param_2[1] + 8) + 0xf0 + (longlong)param_2),0,
                        0x180083128,0x180083150,0);
  if ((lVar6 != 0) && (*(char *)(lVar6 + 0x6d) == '\0')) {
    plVar8 = (longlong *)((longlong)*(int *)(param_2[1] + 8) + 0x70 + (longlong)param_2);
    uVar4 = FUN_180012330(plVar8);
    uVar5 = FUN_180006aa0(plVar8,0x3f,0,0xffffffff,'\0');
    if ((-1 < (int)uVar5) &&
       ((uVar5 + 1 < *(uint *)(plVar8 + 1) &&
        (FUN_18000d3d0(plVar8,(byte *)"als|hdcore"), uVar5 <= *(uint *)(plVar8 + 1))))) {
      pcVar7 = (char *)((longlong)(int)uVar5 + *plVar8);
      lVar6 = *(longlong *)(lVar6 + 0x48) - (longlong)pcVar7;
      do {
        cVar1 = *pcVar7;
        cVar2 = pcVar7[lVar6];
        if (cVar1 != cVar2) break;
        pcVar7 = pcVar7 + 1;
      } while (cVar2 != '\0');
      if (cVar1 == cVar2) {
        lVar6 = *(longlong *)((longlong)*(int *)(param_2[1] + 8) + 0xe8 + (longlong)param_2);
        if ((*(short *)(lVar6 + 0x40) == 0) ||
           (*(uint *)(lVar6 + 0x40) = *(uint *)(lVar6 + 0x40) & 0xffffffef,
           *(short *)(lVar6 + 0x40) != 0)) {
          bVar3 = 0;
        }
        else {
          bVar3 = 1;
        }
        FUN_180006ed0(plVar8,uVar4,uVar5 - uVar4);
        FUN_180006970(plVar8,uVar4,0,(LPCWSTR)"Seg%ld-Frag%ld",0xffffffff,0);
        *(undefined1 *)(param_2 + 0x16) = 4;
        lVar6 = *(longlong *)((longlong)*(int *)(param_2[1] + 8) + 0xe8 + (longlong)param_2);
        uVar4 = *(uint *)(lVar6 + 0xa8);
        _Src = *(void **)(lVar6 + 0xa0);
        *(undefined1 *)(param_2 + 7) = *(undefined1 *)(lVar6 + 0xb0);
        if (((int)uVar4 < 1) ||
           ((*(uint *)((longlong)param_2 + 0x34) < uVar4 + 1 &&
            (uVar5 = FUN_180005e30(param_2 + 5,uVar4 + 1), uVar5 == 0)))) {
          *(undefined4 *)(param_2 + 6) = 0;
          *(undefined1 *)param_2[5] = 0;
        }
        else {
          _Dst = (void *)param_2[5];
          *(uint *)(param_2 + 6) = uVar4;
          *(undefined1 *)((ulonglong)uVar4 + (longlong)_Dst) = 0;
          memcpy(_Dst,_Src,(ulonglong)uVar4);
        }
        param_2[0xe] = 0;
        *(byte *)((longlong)param_2 + 0xc3) = bVar3 ^ 1;
        if (bVar3 != 0) {
          bVar3 = FUN_18001c500(DAT_180084840,param_2);
          return bVar3 != 0;
        }
      }
    }
  }
  return false;
}


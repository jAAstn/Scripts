// rea decompile_all
// name: FUN_180033120
// address: 0x180033120
// body: available
// range: 0x180033120-0x180033214 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_180033120(undefined8 param_1,longlong *param_2,longlong *param_3)

{
  char cVar1;
  char cVar2;
  uint uVar3;
  int iVar4;
  char *pcVar5;
  ulonglong uVar6;
  uint uVar7;
  longlong lVar8;
  undefined4 in_stack_ffffffffffffffe8;
  undefined4 in_stack_ffffffffffffffec;
  
  uVar3 = FUN_180006e00(param_3,(byte *)"$fragment$",0,0xffffffff,
                        CONCAT44(in_stack_ffffffffffffffec,in_stack_ffffffffffffffe8),'\0');
  if (-1 < (int)uVar3) {
    iVar4 = strncmp((char *)*param_3,(char *)*param_2,(ulonglong)uVar3);
    if (iVar4 == 0) {
      uVar7 = uVar3;
      while( true ) {
        if (uVar7 < *(uint *)(param_2 + 1)) {
          uVar6 = (ulonglong)*(byte *)((ulonglong)uVar7 + *param_2);
        }
        else {
          uVar6 = 0;
        }
        if ((*(byte *)(&DAT_18006e420 + uVar6) & 0x10) == 0) break;
        uVar7 = uVar7 + 1;
      }
      if ((uVar3 + 10 <= *(uint *)(param_3 + 1)) && (uVar7 <= *(uint *)(param_2 + 1))) {
        pcVar5 = (char *)((longlong)(int)(uVar3 + 10) + *param_3);
        lVar8 = ((longlong)(int)uVar7 + *param_2) - (longlong)pcVar5;
        do {
          cVar1 = *pcVar5;
          cVar2 = pcVar5[lVar8];
          if (cVar1 != cVar2) break;
          pcVar5 = pcVar5 + 1;
        } while (cVar2 != '\0');
        if (cVar1 == cVar2) {
          return CONCAT71((int7)((ulonglong)pcVar5 >> 8),1);
        }
      }
    }
  }
  uVar6 = FUN_18000b9c0(param_2,param_3,'\x01',0,0,(byte *)0x0);
  return uVar6;
}


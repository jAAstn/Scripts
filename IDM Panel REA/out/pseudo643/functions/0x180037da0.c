// rea decompile_all
// name: FUN_180037da0
// address: 0x180037da0
// body: available
// range: 0x180037da0-0x180037e51 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_180037da0(longlong *param_1,int param_2,uint param_3,longlong param_4,LONG *param_5,
                       longlong *param_6)

{
  longlong *plVar1;
  longlong *plVar2;
  bool bVar3;
  longlong *plVar4;
  undefined7 extraout_var;
  undefined8 *puVar5;
  ulonglong uVar6;
  
  plVar4 = FUN_1800380e0(param_1,param_2);
  if (plVar4 == (longlong *)0x0) {
    uVar6 = 0;
    if (param_4 != 0) {
      bVar3 = FUN_1800381c0();
      uVar6 = CONCAT71(extraout_var,bVar3);
      if (bVar3) {
        puVar5 = malloc(0xc0);
        uVar6 = 0;
        if (puVar5 != (undefined8 *)0x0) {
          plVar4 = FUN_1800372b0(puVar5,param_2,param_3,param_4,param_5);
          uVar6 = 0;
          if (plVar4 != (longlong *)0x0) {
            plVar1 = plVar4 + 1;
            plVar2 = (longlong *)param_1[1];
            *plVar1 = (longlong)param_1;
            plVar4[2] = (longlong)plVar2;
            *plVar2 = (longlong)plVar1;
            param_1[1] = (longlong)plVar1;
            plVar4[3] = (longlong)param_1;
            *(int *)(param_1 + 2) = (int)param_1[2] + 1;
            goto LAB_180037e29;
          }
        }
      }
    }
    uVar6 = uVar6 & 0xffffffffffffff00;
  }
  else {
LAB_180037e29:
    uVar6 = FUN_1800374c0((longlong)plVar4,param_6,param_3);
  }
  return uVar6;
}


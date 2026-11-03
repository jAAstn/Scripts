// rea decompile_all
// name: FUN_180011850
// address: 0x180011850
// body: available
// range: 0x180011850-0x18001197a inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


char FUN_180011850(undefined8 param_1,longlong *param_2)

{
  uint uVar1;
  bool bVar2;
  uint uVar3;
  int iVar4;
  int iVar5;
  longlong lVar6;
  byte *pbVar7;
  int local_res10 [2];
  
  lVar6 = FUN_1800015f8(*(longlong **)
                         ((longlong)*(int *)(param_2[1] + 8) + 0xf0 + (longlong)param_2),0,
                        0x180088128,0x180088150,0);
  if (((lVar6 != 0) && (*(char *)(lVar6 + 0x6c) != '\0')) &&
     (*(char *)((longlong)param_2 + 0xc3) != '\0')) {
    iVar5 = *(int *)(param_2[1] + 8);
    uVar3 = FUN_1800124b0((longlong *)((longlong)param_2 + (longlong)iVar5 + 0x70));
    if (-1 < (int)uVar3) {
      iVar4 = FUN_180006cd0((longlong *)((longlong)param_2 + (longlong)iVar5 + 0x70),0x3f,uVar3,
                            0xffffffff,'\0');
      if ((-1 < iVar4) &&
         (uVar1 = *(uint *)((longlong)param_2 + (longlong)iVar5 + 0x78), iVar4 + 1U < uVar1)) {
        pbVar7 = (byte *)((longlong)(int)(uVar3 + 9) +
                         *(longlong *)((longlong)param_2 + (longlong)iVar5 + 0x70));
        iVar5 = FUN_18000f360(pbVar7,local_res10,uVar1 - (uVar3 + 9),10);
        if (iVar5 != 0) {
          if (local_res10[0] == 1) {
            FUN_1800120b0(pbVar7,(longlong)param_2,'\0');
            return '\x06';
          }
          if (local_res10[0] == 2) {
            bVar2 = FUN_1800121c0(pbVar7,param_2);
            return bVar2 + '\x01';
          }
        }
      }
    }
  }
  return '\x01';
}


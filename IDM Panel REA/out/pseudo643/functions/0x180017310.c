// rea decompile_all
// name: FUN_180017310
// address: 0x180017310
// body: available
// range: 0x180017310-0x18001744f inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_180017310(longlong param_1,longlong param_2,longlong param_3,longlong param_4,
                       ulonglong param_5)

{
  uint uVar1;
  ulonglong uVar2;
  undefined4 extraout_var;
  undefined8 uVar3;
  ulonglong uVar4;
  size_t local_res10;
  void *local_38 [2];
  
  if ((*(char *)(param_2 + 1) == '\x01') && (*(char *)(param_2 + 0xc) == '\x05')) {
    uVar2 = FUN_18004b100(param_1 + 0x1130,*(int *)(param_3 + 700),*(longlong *)(param_2 + 0x18),
                          *(int *)(param_2 + 8));
    uVar4 = uVar2;
    if ((uVar2 != 0) && (*(char *)(uVar2 + 0x2c) != '\0')) {
      uVar4 = 0;
      uVar3 = *(undefined8 *)(uVar2 + 0x40);
      if (param_5 != 0) {
        do {
          if (*(char *)(uVar4 + param_4) == '\x0f') {
            uVar4 = FUN_18000eba0((longlong *)local_38,&local_res10,param_4,param_5,uVar4 + 1);
            param_3 = 0;
            if ((-1 < (longlong)uVar4) &&
               (param_3 = FUN_1800280e0(uVar2,local_38[0],local_res10), param_3 != local_res10))
            goto LAB_180017434;
          }
          else {
            param_3 = FUN_18000eb70(param_4,param_5,uVar4 + 1);
            uVar4 = param_3;
          }
          if ((longlong)uVar4 < 0) goto LAB_180017434;
        } while (uVar4 < param_5);
      }
      uVar1 = FUN_1800281c0(uVar2,uVar3,0);
      uVar4 = CONCAT44(extraout_var,uVar1);
      if ((char)uVar1 == '\0') {
        uVar3 = FUN_1800289c0(uVar2,'\x01');
        return CONCAT71((int7)((ulonglong)uVar3 >> 8),0x80);
      }
      if ((*(uint *)(param_2 + 4) & 0x10000) != 0) {
        uVar4 = FUN_1800289c0(uVar2,'\0');
      }
    }
    uVar4 = uVar4 & 0xffffffffffffff00;
  }
  else {
LAB_180017434:
    uVar4 = CONCAT71((int7)((ulonglong)param_3 >> 8),0xfe);
  }
  return uVar4;
}


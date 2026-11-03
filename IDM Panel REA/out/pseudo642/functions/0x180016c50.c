// rea decompile_all
// name: FUN_180016c50
// address: 0x180016c50
// body: available
// range: 0x180016c50-0x180016dab inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_180016c50(longlong param_1,longlong param_2,longlong param_3,longlong param_4,
                       ulonglong param_5)

{
  uint uVar1;
  undefined8 in_RAX;
  ulonglong uVar2;
  ulonglong uVar3;
  size_t sVar4;
  undefined4 extraout_var;
  undefined8 uVar5;
  int iVar6;
  size_t local_res10;
  void *local_38 [2];
  
  if ((*(char *)(param_2 + 1) == '\x01') && (*(char *)(param_2 + 0xc) == '\x05')) {
    if (param_3 == 0) {
      iVar6 = *(int *)(param_2 + 0x20);
    }
    else {
      iVar6 = *(int *)(param_3 + 0x3f4);
    }
    uVar2 = FUN_180049620(param_1 + 0x1138,iVar6,*(longlong *)(param_2 + 0x18),*(int *)(param_2 + 8)
                         );
    uVar3 = uVar2;
    if ((uVar2 != 0) && (*(char *)(uVar2 + 0x2c) != '\0')) {
      uVar3 = 0;
      uVar5 = *(undefined8 *)(uVar2 + 0x40);
      if (param_5 != 0) {
        do {
          if (*(char *)(uVar3 + param_4) == '\x0f') {
            uVar3 = FUN_18000ea80((longlong *)local_38,&local_res10,param_4,param_5,uVar3 + 1);
            if ((-1 < (longlong)uVar3) &&
               (sVar4 = FUN_180027750(uVar2,local_38[0],local_res10), sVar4 != local_res10)) {
              uVar3 = 0xffffffffffffffff;
            }
          }
          else {
            uVar3 = FUN_18000ea50(param_4,param_5,uVar3 + 1);
          }
          in_RAX = 0;
          if ((longlong)uVar3 < 0) goto LAB_180016d8c;
        } while (uVar3 < param_5);
      }
      uVar1 = FUN_180027830(uVar2,uVar5,0);
      uVar3 = CONCAT44(extraout_var,uVar1);
      if ((char)uVar1 == '\0') {
        uVar5 = FUN_180028030(uVar2,'\x01');
        return CONCAT71((int7)((ulonglong)uVar5 >> 8),0x80);
      }
      if ((*(uint *)(param_2 + 4) & 0x10000) != 0) {
        uVar3 = FUN_180028030(uVar2,'\0');
      }
    }
    uVar3 = uVar3 & 0xffffffffffffff00;
  }
  else {
LAB_180016d8c:
    uVar3 = CONCAT71((int7)((ulonglong)in_RAX >> 8),0xfe);
  }
  return uVar3;
}


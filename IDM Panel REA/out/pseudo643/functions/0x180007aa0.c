// rea decompile_all
// name: FUN_180007aa0
// address: 0x180007aa0
// body: available
// range: 0x180007aa0-0x180007b9b inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_180007aa0(longlong *param_1,LPCWSTR param_2,uint param_3,byte param_4,uint param_5)

{
  byte bVar1;
  longlong lVar2;
  uint uVar3;
  uint uVar4;
  
  if (0 < (int)param_3) {
    bVar1 = *(byte *)(param_1 + 2);
    uVar4 = (((int)(char)param_4 >> 0x1f & 1U) + 1) * (param_5 + 1 + param_3);
    if ((bVar1 != 0x80) && (param_4 != bVar1)) {
      if ((char)bVar1 < '\0') {
        uVar4 = uVar4 * 2;
      }
      else {
        uVar3 = uVar4 >> 1;
        if (-1 < (char)param_4) {
          uVar3 = uVar4;
        }
        uVar4 = uVar3;
        if (bVar1 == 2) {
          uVar4 = uVar3 * 3;
        }
      }
    }
    uVar4 = FUN_180007a20(param_1,uVar4);
    if (uVar4 != 0) {
      uVar4 = FUN_180005e50(param_4,param_2,param_3,*(byte *)(param_1 + 2),
                            (LPWSTR)(*param_1 + (ulonglong)param_5 * 2),
                            ((*(uint *)((longlong)param_1 + 0xc) >> 1) - param_5) - 1);
      goto LAB_180007b62;
    }
  }
  uVar4 = -(uint)(param_3 != 0);
LAB_180007b62:
  uVar3 = 0;
  if (0 < (int)uVar4) {
    uVar3 = uVar4;
  }
  *(uint *)(param_1 + 1) = uVar3 + param_5;
  lVar2 = *param_1;
  *(undefined2 *)(lVar2 + (ulonglong)(uVar3 + param_5) * 2) = 0;
  return CONCAT71((int7)((ulonglong)lVar2 >> 8),0 < (int)uVar4);
}


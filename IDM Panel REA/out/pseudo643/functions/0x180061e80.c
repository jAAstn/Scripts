// rea decompile_all
// name: FUN_180061e80
// address: 0x180061e80
// body: available
// range: 0x180061e80-0x180061f32 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_180061e80(longlong *param_1)

{
  byte bVar1;
  char *pcVar2;
  ulonglong uVar3;
  byte *pbVar4;
  
  pbVar4 = (byte *)*param_1;
  if (pbVar4 < (byte *)param_1[1]) {
    if (((pbVar4 + 1 < (byte *)param_1[1]) && (*pbVar4 == 0x5b)) && (pbVar4[1] == 0x2e)) {
      *param_1 = (longlong)(pbVar4 + 2);
      uVar3 = FUN_180061d50(param_1,0x2e);
      pcVar2 = (char *)*param_1;
      if (((pcVar2 < (char *)param_1[1]) && (pcVar2 + 1 < (char *)param_1[1])) &&
         ((*pcVar2 == '.' && (pcVar2[1] == ']')))) {
        *param_1 = (longlong)(pcVar2 + 2);
        return uVar3;
      }
      if ((int)param_1[2] == 0) {
        *(undefined4 *)(param_1 + 2) = 3;
      }
      param_1[1] = (longlong)&DAT_1800892a8;
      *param_1 = (longlong)&DAT_1800892a8;
      return uVar3;
    }
  }
  else {
    if ((int)param_1[2] == 0) {
      *(undefined4 *)(param_1 + 2) = 7;
    }
    pbVar4 = &DAT_1800892a8;
    *param_1 = (longlong)&DAT_1800892a8;
    param_1[1] = (longlong)&DAT_1800892a8;
  }
  bVar1 = *pbVar4;
  *param_1 = (longlong)(pbVar4 + 1);
  return (ulonglong)bVar1;
}


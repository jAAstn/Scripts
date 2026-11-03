// rea decompile_all
// name: FUN_180007880
// address: 0x180007880
// body: available
// range: 0x180007880-0x180007976 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_180007880(longlong *param_1,longlong param_2,ulonglong param_3,longlong param_4)

{
  uint *puVar1;
  byte bVar2;
  void *_Dst;
  uint uVar3;
  uint uVar4;
  ulonglong uVar5;
  
  puVar1 = (uint *)(param_2 + param_4);
  if (param_4 + 4U <= param_3) {
    uVar3 = *puVar1;
    uVar5 = param_4 + 4U + (ulonglong)uVar3;
    uVar4 = uVar3 - 1;
    if ((-1 < (int)uVar4) && (uVar5 <= param_3)) {
      bVar2 = (byte)puVar1[1];
      if ((byte)(bVar2 + 1) < 4) {
        if (uVar4 != 0) {
          if ((char)(bVar2 ^ *(byte *)(param_1 + 2)) < '\0') {
            FUN_1800063b0(param_1,(LPCWSTR)((longlong)puVar1 + 5),
                          uVar4 / (byte)(((char)bVar2 >> 7 & 1U) + 1),bVar2,0);
            return uVar5;
          }
          *(byte *)(param_1 + 2) = bVar2;
          if ((0 < (int)uVar4) &&
             ((uVar3 <= *(uint *)((longlong)param_1 + 0xc) ||
              (uVar3 = FUN_180006060(param_1,uVar3), uVar3 != 0)))) {
            _Dst = (void *)*param_1;
            *(uint *)(param_1 + 1) = uVar4;
            *(undefined1 *)((ulonglong)uVar4 + (longlong)_Dst) = 0;
            memcpy(_Dst,(LPCWSTR)((longlong)puVar1 + 5),(ulonglong)uVar4);
            return uVar5;
          }
        }
        *(undefined4 *)(param_1 + 1) = 0;
        *(undefined1 *)*param_1 = 0;
        return uVar5;
      }
    }
  }
  return 0xffffffff;
}


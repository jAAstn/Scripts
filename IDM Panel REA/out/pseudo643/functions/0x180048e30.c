// rea decompile_all
// name: FUN_180048e30
// address: 0x180048e30
// body: available
// range: 0x180048e30-0x180048f5a inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


longlong * FUN_180048e30(longlong *param_1,DWORD param_2)

{
  BOOL BVar1;
  DWORD DVar2;
  uint uVar3;
  ulonglong uVar4;
  uint uVar5;
  LPCVOID lpBaseAddress;
  ulonglong local_res8;
  HANDLE local_418;
  char local_410;
  ushort local_3c8;
  uint local_3c4;
  ushort local_398;
  LPCVOID local_390;
  
  *(undefined2 *)(param_1 + 2) = 0xff;
  *param_1 = (longlong)&DAT_180089844;
  param_1[1] = 0;
  local_418 = (HANDLE)0x0;
  local_410 = '\0';
  uVar4 = FUN_180048cc0((longlong *)&local_418,param_2);
  if ((char)uVar4 != '\0') {
    lpBaseAddress = local_390;
    if (local_410 != '\0') {
      lpBaseAddress = (LPCVOID)(ulonglong)local_3c4;
      local_398 = local_3c8;
    }
    local_res8 = (ulonglong)local_398;
    uVar5 = (local_398 & 0xfffffffe) + 2;
    if (((uVar5 <= *(uint *)((longlong)param_1 + 0xc)) ||
        (uVar5 = FUN_180007a20(param_1,uVar5), uVar5 != 0)) &&
       ((BVar1 = ReadProcessMemory(local_418,lpBaseAddress,(LPVOID)*param_1,local_res8,&local_res8),
        BVar1 != 0 || (DVar2 = GetLastError(), DVar2 == 299)))) {
      if (*(int *)((longlong)param_1 + 0xc) == 0) {
        uVar5 = 0;
      }
      else {
        uVar5 = *(int *)((longlong)param_1 + 0xc) - 1U >> 1;
      }
      uVar3 = (uint)(local_res8 >> 1);
      if (uVar3 <= uVar5) {
        *(uint *)(param_1 + 1) = uVar3;
        *(undefined2 *)(*param_1 + (local_res8 >> 1 & 0xffffffff) * 2) = 0;
      }
    }
  }
  if (local_418 != (HANDLE)0x0) {
    CloseHandle(local_418);
  }
  return param_1;
}


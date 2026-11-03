// rea decompile_all
// name: FUN_18001b850
// address: 0x18001b850
// body: available
// range: 0x18001b850-0x18001ba76 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


/* WARNING: Restarted to delay deadcode elimination for space: register */

undefined1 FUN_18001b850(longlong param_1)

{
  uint uVar1;
  void *pvVar2;
  void *pvVar3;
  FILE *pFVar4;
  wchar_t *pwVar5;
  wchar_t *local_48;
  undefined8 local_40;
  undefined2 local_38;
  wchar_t *local_30;
  undefined8 local_28;
  undefined2 local_20;
  
  if (*(char *)(param_1 + 0x11c1) == '\0') {
LAB_18001ba66:
    return *(undefined1 *)(param_1 + 0x11c1);
  }
  if (*(longlong *)(param_1 + 0x2e88) != 0) goto LAB_18001ba66;
  uVar1 = *(uint *)(param_1 + 0x13b0);
  pvVar3 = *(void **)(param_1 + 0x13a8);
  local_38 = 0xff;
  if (0 < (int)uVar1) {
    local_40._4_4_ = uVar1 * 2 + 0x20;
    pvVar2 = malloc((ulonglong)(uVar1 * 2 + 0x24));
    local_48 = (wchar_t *)((longlong)pvVar2 + 4);
    if (pvVar2 == (void *)0x0) {
      local_48 = (wchar_t *)0x0;
    }
    if (local_48 != (wchar_t *)0x0) {
      local_40._0_2_ = (short)uVar1;
      local_40._2_2_ = (short)(uVar1 >> 0x10);
      local_48[uVar1] = L'\0';
      memcpy(local_48,pvVar3,(ulonglong)(uVar1 * 2));
      goto LAB_18001b8f4;
    }
  }
  local_48 = (wchar_t *)&DAT_180089844;
  local_40._0_2_ = 0;
  local_40._2_2_ = 0;
  local_40._4_2_ = 0;
  local_40._6_2_ = 0;
LAB_18001b8f4:
  local_20 = 0xff;
  local_28._4_4_ = 0x36;
  pvVar3 = malloc(0x3a);
  pwVar5 = (wchar_t *)((longlong)pvVar3 + 4);
  if (pvVar3 == (void *)0x0) {
    pwVar5 = (wchar_t *)0x0;
  }
  if (pwVar5 == (wchar_t *)0x0) {
    local_30 = (wchar_t *)&DAT_180089844;
    local_28 = 0;
    FUN_18000ec00((longlong *)&local_48,&local_30);
  }
  else {
    builtin_wcsncpy(pwVar5,L"Traffic.log",0xc);
    local_28 = CONCAT44(local_28._4_4_,0xb);
    local_30 = pwVar5;
    FUN_18000ec00((longlong *)&local_48,&local_30);
    if (pwVar5 != (wchar_t *)&DAT_180089844) {
      free(pwVar5 + -2);
    }
  }
  pwVar5 = local_48;
  pFVar4 = _wfopen(local_48,L"ab");
  *(FILE **)(param_1 + 0x2e88) = pFVar4;
  if (pFVar4 == (FILE *)0x0) {
    *(undefined1 *)(param_1 + 0x11c1) = 0;
    FUN_18001a8c0(param_1,'\0');
  }
  else {
    GetLocalTime((LPSYSTEMTIME)&local_48);
    fprintf(*(FILE **)(param_1 + 0x2e88),
            "[%04d-%02d-%02d %02d:%02d:%02d.%03d] Traffic recording started, NetMon version = 6.43.17.373, driver revision/build = %u/%u\r\n"
            ,(ulonglong)local_48 & 0xffff,(ulonglong)local_48 >> 0x10 & 0xffff);
    *(undefined8 *)(param_1 + 0x2e90) = 0;
    *(undefined8 *)(param_1 + 0x2e98) = 0;
    *(undefined8 *)(param_1 + 0x2ea0) = 0;
    *(undefined8 *)(param_1 + 0x2ea8) = 0;
  }
  if (pwVar5 != (wchar_t *)&DAT_180089844) {
    free(pwVar5 + -2);
  }
  return *(undefined1 *)(param_1 + 0x11c1);
}


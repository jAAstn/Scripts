// rea decompile_all
// name: FUN_18001ec60
// address: 0x18001ec60
// body: available
// range: 0x18001ec60-0x18001eed7 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_18001ec60(undefined2 *param_1,void *param_2,int param_3)

{
  int iVar1;
  char *_Str;
  char *pcVar2;
  size_t _Size;
  longlong lVar3;
  
  if ((param_2 != (void *)0x0) && (param_3 != 0)) {
    _Size = (size_t)param_3;
    _Str = malloc(_Size + 1);
    if (_Str != (char *)0x0) {
      memcpy(_Str,param_2,_Size);
      _Str[_Size] = '\0';
      for (pcVar2 = strchr(_Str,0x3c); pcVar2 != (char *)0x0; pcVar2 = strchr(pcVar2,0x3c)) {
        pcVar2 = pcVar2 + 1;
        if (pcVar2 != (char *)0x0) {
          while (*pcVar2 != '\0') {
            iVar1 = isspace((int)*pcVar2);
            if ((((iVar1 == 0) && (*pcVar2 != '\n')) && (*pcVar2 != '\r')) ||
               (pcVar2 = pcVar2 + 1, pcVar2 == (char *)0x0)) break;
          }
        }
        iVar1 = _strnicmp(pcVar2,"bootstrapInfo",0xd);
        if ((iVar1 == 0) &&
           ((iVar1 = isspace((int)pcVar2[0xd]), iVar1 != 0 || (pcVar2[0xd] == '>')))) {
          iVar1 = FUN_18001d9c0((ulonglong)param_1,(longlong)pcVar2);
          pcVar2 = pcVar2 + iVar1;
        }
        else {
          iVar1 = _strnicmp(pcVar2,"media",5);
          if ((iVar1 == 0) && (iVar1 = isspace((int)pcVar2[5]), iVar1 != 0)) {
            iVar1 = FUN_18001de40((ulonglong)param_1,(longlong)pcVar2);
            pcVar2 = pcVar2 + iVar1;
          }
          else {
            iVar1 = _strnicmp(pcVar2,"duration",8);
            if ((iVar1 == 0) &&
               ((iVar1 = isspace((int)pcVar2[8]), iVar1 != 0 || (pcVar2[8] == '>')))) {
              iVar1 = FUN_18001e7b0(param_1,pcVar2);
              pcVar2 = pcVar2 + iVar1;
            }
            else {
              iVar1 = _strnicmp(pcVar2,"baseURL",7);
              if ((iVar1 == 0) &&
                 ((iVar1 = isspace((int)pcVar2[7]), iVar1 != 0 || (pcVar2[7] == '>')))) {
                iVar1 = FUN_18001e8d0(param_1,pcVar2);
                pcVar2 = pcVar2 + iVar1;
              }
              else {
                iVar1 = _strnicmp(pcVar2,"drm",3);
                if (iVar1 == 0) {
                  *(undefined4 *)(param_1 + 0x1c) = 1;
                  pcVar2 = pcVar2 + 3;
                }
                else {
                  iVar1 = _strnicmp(pcVar2,"pv-",3);
                  if (iVar1 == 0) {
                    *(undefined4 *)(param_1 + 0x1e) = 1;
                    pcVar2 = pcVar2 + 3;
                  }
                }
              }
            }
          }
        }
      }
      free(_Str);
      if ((*(longlong *)(param_1 + 0x24) != 0) &&
         (lVar3 = *(longlong *)(param_1 + 0x28), lVar3 != 0)) {
        do {
          FUN_18001e9f0((longlong)param_1,lVar3);
          FUN_18001eac0((longlong)param_1,lVar3);
          lVar3 = *(longlong *)(lVar3 + 0x98);
        } while (lVar3 != 0);
        return 1;
      }
      FUN_18001d370((longlong)param_1);
    }
  }
  return 0;
}


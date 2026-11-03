// rea decompile_all
// name: FUN_18005d980
// address: 0x18005d980
// body: available
// range: 0x18005d980-0x18005daa5 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


bool FUN_18005d980(byte *param_1,void *param_2,int param_3)

{
  char *pcVar1;
  int iVar2;
  int extraout_EAX;
  char *_Str;
  char *_Str1;
  size_t _Size;
  
  if ((param_2 != (void *)0x0) && (param_3 != 0)) {
    _Size = (size_t)param_3;
    _Str = malloc(_Size + 1);
    if (_Str != (char *)0x0) {
      memcpy(_Str,param_2,_Size);
      _Str[_Size] = '\0';
      _Str1 = strchr(_Str,0x3c);
      do {
        if (_Str1 == (char *)0x0) {
          free(_Str);
          return *(longlong *)param_1 != 0;
        }
        do {
          pcVar1 = _Str1;
          _Str1 = pcVar1 + 1;
          if ((_Str1 == (char *)0x0) || (*_Str1 == '\0')) break;
          iVar2 = isspace((int)*_Str1);
        } while ((iVar2 != 0) || ((*_Str1 == '\n' || (*_Str1 == '\r'))));
        iVar2 = _strnicmp(_Str1,"Representation",0xe);
        if ((iVar2 == 0) &&
           ((iVar2 = isspace((int)pcVar1[0xf]), iVar2 != 0 || (pcVar1[0xf] == '>')))) {
          iVar2 = FUN_18005d490(param_1,(longlong)_Str1);
          _Str1 = (char *)((longlong)extraout_EAX + CONCAT44((int)((ulonglong)_Str1 >> 0x20),iVar2))
          ;
        }
        _Str1 = strchr(_Str1,0x3c);
      } while( true );
    }
  }
  return false;
}


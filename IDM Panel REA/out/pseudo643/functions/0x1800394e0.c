// rea decompile_all
// name: FUN_1800394e0
// address: 0x1800394e0
// body: available
// range: 0x1800394e0-0x1800395da inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_1800394e0(longlong param_1)

{
  int iVar1;
  longlong lVar2;
  char cVar3;
  longlong lVar4;
  char *buf;
  
  if (*(char *)(param_1 + 0x488) == '\0') {
    return;
  }
  lVar4 = *(longlong *)(param_1 + 0x450) - *(longlong *)(param_1 + 0x468);
  buf = (char *)(*(longlong *)(param_1 + 0x448) + *(longlong *)(param_1 + 0x468));
  if (*(longlong *)(param_1 + 0x470) == -1) {
LAB_1800395ca:
    if (lVar4 != 0) {
      lVar2 = *(longlong *)(param_1 + 0x450) - lVar4;
      goto LAB_180039572;
    }
  }
  else {
    for (; lVar4 != 0; lVar4 = lVar4 - iVar1) {
      iVar1 = send(*(SOCKET *)(param_1 + 0x470),buf,(int)lVar4,0);
      if (iVar1 == 0) {
        cVar3 = '\0';
LAB_1800395c2:
        FUN_1800395e0(param_1,cVar3);
        goto LAB_1800395ca;
      }
      if (iVar1 == -1) {
        iVar1 = WSAGetLastError();
        if (iVar1 != 0x2733) {
          cVar3 = '\x01';
          goto LAB_1800395c2;
        }
        *(undefined1 *)(param_1 + 0x488) = 0;
        goto LAB_1800395ca;
      }
      buf = buf + iVar1;
    }
  }
  lVar2 = 0;
  *(undefined8 *)(param_1 + 0x450) = 0;
LAB_180039572:
  *(longlong *)(param_1 + 0x468) = lVar2;
  if ((*(char *)(param_1 + 0x410) == '\x05') && (lVar4 == 0)) {
    FUN_1800395e0(param_1,'\x01');
  }
  return;
}


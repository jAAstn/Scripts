// rea decompile_all
// name: FUN_180017a30
// address: 0x180017a30
// body: available
// range: 0x180017a30-0x180017c08 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180017a30(int param_1,ulonglong param_2,undefined4 *param_3)

{
  DWORD idThread;
  HWND hWnd;
  byte bVar1;
  byte bVar2;
  byte bVar3;
  byte bVar4;
  DWORD local_res20 [2];
  
  if ((DAT_1800898c0 == 0) || (*(char *)(DAT_1800898c0 + 0x11b8) == '\0')) goto LAB_180017be9;
  idThread = *(DWORD *)(DAT_1800898c0 + 0x2160);
  if ((idThread == 0) || (param_1 != 0)) goto switchD_180017ae1_caseD_13;
  if (param_2 < 0x106) {
    if ((((param_2 == 0x105) || (param_2 == 0x100)) || (param_2 == 0x101)) || (param_2 == 0x104)) {
      bVar3 = ~(byte)((uint)param_3[2] >> 7);
      bVar4 = bVar3 & 1;
      switch(*param_3) {
      case 0x10:
      case 0xa0:
      case 0xa1:
        bVar3 = DAT_180089866 & 0xfe | bVar4;
        goto LAB_180017b77;
      case 0x11:
      case 0xa2:
      case 0xa3:
        bVar3 = (bVar3 & 1) * '\x02';
        bVar1 = DAT_180089866 >> 1;
        bVar2 = DAT_180089866 & 0xfd;
        break;
      case 0x12:
      case 0xa4:
      case 0xa5:
        bVar3 = (bVar3 & 1) << 2;
        bVar1 = DAT_180089866 >> 2;
        bVar2 = DAT_180089866 & 0xfb;
        break;
      default:
        goto switchD_180017ae1_caseD_13;
      case 0x2d:
        bVar3 = (bVar3 & 1) << 3;
        bVar1 = DAT_180089866 >> 3;
        bVar2 = DAT_180089866 & 0xf7;
        break;
      case 0x2e:
        bVar3 = (bVar3 & 1) << 4;
        bVar1 = DAT_180089866 >> 4;
        bVar2 = DAT_180089866 & 0xef;
        break;
      case 0xbb:
        bVar3 = (bVar3 & 1) << 5;
        bVar1 = DAT_180089866 >> 5;
        bVar2 = DAT_180089866 & 0xdf;
      }
      bVar3 = bVar3 | bVar2;
      DAT_180089866 = bVar1;
LAB_180017b77:
      bVar2 = DAT_180089866 & 1;
      DAT_180089866 = bVar3;
      if (bVar2 != bVar4) {
        local_res20[0] = 0;
        if (bVar4 != 0) goto LAB_180017bb9;
        goto LAB_180017bd1;
      }
    }
  }
  else {
    if (param_2 != 0x201) {
      if (param_2 == 0x202) {
        DAT_180089866 = DAT_180089866 & 0x7f;
      }
      goto switchD_180017ae1_caseD_13;
    }
    DAT_180089866 = DAT_180089866 | 0x80;
LAB_180017bb9:
    local_res20[0] = 0;
    hWnd = GetForegroundWindow();
    GetWindowThreadProcessId(hWnd,local_res20);
LAB_180017bd1:
    PostThreadMessageW(idThread,0xb1d4,(ulonglong)local_res20[0],0);
  }
switchD_180017ae1_caseD_13:
LAB_180017be9:
                    /* WARNING: Could not recover jumptable at 0x000180017c02. Too many branches */
                    /* WARNING: Treating indirect jump as call */
  CallNextHookEx(0,param_1,param_2,param_3);
  return;
}


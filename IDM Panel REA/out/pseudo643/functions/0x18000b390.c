// rea decompile_all
// name: FUN_18000b390
// address: 0x18000b390
// body: available
// range: 0x18000b390-0x18000b62e inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


int FUN_18000b390(longlong *param_1,uint param_2,char param_3)

{
  char *pcVar1;
  uint uVar2;
  char *pcVar3;
  char cVar4;
  short sVar5;
  undefined1 *puVar6;
  char cVar7;
  char *pcVar8;
  char cVar9;
  undefined1 local_res8 [8];
  char local_res18;
  char local_58;
  char acStack_57 [7];
  undefined8 uStack_50;
  undefined4 local_48;
  
  if (*(uint *)(param_1 + 1) < param_2) {
    pcVar1 = (char *)&DAT_180089844;
  }
  else {
    pcVar1 = (char *)((ulonglong)param_2 + *param_1);
  }
  pcVar8 = (char *)((ulonglong)*(uint *)(param_1 + 1) + *param_1);
  cVar7 = '#';
  sVar5 = 0;
  local_48 = 0x5b287b;
  uStack_50 = 0x3b2c3a3f3e3c7e5e;
  cVar9 = '#';
  local_res18 = param_3;
  if (pcVar1 < pcVar8) {
LAB_18000b430:
    cVar4 = cVar9;
    cVar9 = *pcVar1;
    switch(cVar9) {
    case '\"':
    case '\'':
    case '`':
      pcVar3 = pcVar1 + 1;
      while ((pcVar1 = pcVar3, pcVar1 < pcVar8 && (*pcVar1 != cVar9))) {
        pcVar3 = pcVar1 + 1;
        if (*pcVar1 == '\\') {
          pcVar3 = pcVar1 + 2;
        }
      }
      break;
    case '#':
    case '$':
    case '%':
    case '&':
    case '*':
    case '+':
    case '-':
    case '.':
    case '0':
    case '1':
    case '2':
    case '3':
    case '4':
    case '5':
    case '6':
    case '7':
    case '8':
    case '9':
    case ':':
    case '<':
    case '=':
    case '>':
    case '?':
    case '@':
    case 'A':
    case 'B':
    case 'C':
    case 'D':
    case 'E':
    case 'F':
    case 'G':
    case 'H':
    case 'I':
    case 'J':
    case 'K':
    case 'L':
    case 'M':
    case 'N':
    case 'O':
    case 'P':
    case 'Q':
    case 'R':
    case 'S':
    case 'T':
    case 'U':
    case 'V':
    case 'W':
    case 'X':
    case 'Y':
    case 'Z':
    case '\\':
    case '^':
    case '_':
    case 'a':
    case 'b':
    case 'c':
    case 'd':
    case 'e':
    case 'f':
    case 'g':
    case 'h':
    case 'i':
    case 'j':
    case 'k':
    case 'l':
    case 'm':
    case 'n':
    case 'o':
    case 'p':
    case 'q':
    case 'r':
    case 's':
    case 't':
    case 'u':
    case 'v':
    case 'w':
    case 'x':
    case 'y':
    case 'z':
    case '|':
      break;
    case '(':
    case '[':
    case '{':
      sVar5 = sVar5 + 1;
      break;
    case ')':
      sVar5 = sVar5 + -1;
      if (sVar5 < 1) {
        if (sVar5 != 0) goto LAB_18000b49e;
        if (local_res18 < '\x01') goto LAB_18000b4d5;
        local_res18 = -1;
      }
      break;
    case ',':
    case ';':
      if (sVar5 < 1) goto LAB_18000b49e;
      break;
    case '/':
      if (cVar7 == '/') {
        cVar9 = '\n';
        do {
          pcVar1 = pcVar1 + 1;
          if (pcVar8 <= pcVar1) break;
        } while (*pcVar1 != '\n');
      }
      else {
        local_58 = '=';
        pcVar3 = &local_58;
        do {
          if (local_58 == cVar4) {
            if (pcVar3 != (undefined1 *)0x0) {
              pcVar3 = pcVar1 + 1;
              while ((pcVar1 = pcVar3, pcVar1 < pcVar8 && (*pcVar1 != '/'))) {
                if (*pcVar1 == '[') {
                  pcVar3 = pcVar1 + 1;
                  while ((pcVar1 = pcVar3, pcVar1 < pcVar8 && (*pcVar1 != ']'))) {
                    pcVar3 = pcVar1 + 1;
                    if (*pcVar1 == '\\') {
                      pcVar3 = pcVar1 + 2;
                    }
                  }
                }
                pcVar3 = pcVar1 + 1;
                if (*pcVar1 == '\\') {
                  pcVar3 = pcVar1 + 2;
                }
              }
            }
            break;
          }
          local_58 = pcVar3[1];
          pcVar3 = pcVar3 + 1;
        } while (local_58 != '\0');
      }
      break;
    case ']':
    case '}':
      sVar5 = sVar5 + -1;
      if (sVar5 < 1) {
        if (sVar5 == 0) {
LAB_18000b4d5:
          pcVar1 = pcVar1 + 1;
        }
        goto LAB_18000b49e;
      }
      break;
    default:
      goto switchD_18000b466_default;
    }
switchD_18000b466_default:
    cVar7 = cVar9;
    uVar2 = 0;
    if (cVar7 != ' ') {
      if (cVar7 == '\t') {
        uVar2 = 1;
      }
      else if (cVar7 == '\v') {
        uVar2 = 2;
      }
      else if (cVar7 == '\n') {
        uVar2 = 3;
      }
      else if (cVar7 == '\r') {
        uVar2 = 4;
      }
      else {
        uVar2 = 5;
        if (cVar7 != '\f') {
          uVar2 = 0xffffffff;
        }
      }
    }
    if ((int)uVar2 < 0) {
      puVar6 = (undefined1 *)0x0;
    }
    else {
      puVar6 = local_res8 + uVar2;
    }
    pcVar1 = pcVar1 + 1;
    if (pcVar1 < pcVar8) {
      cVar9 = cVar7;
      if (puVar6 != (undefined1 *)0x0) {
        cVar9 = cVar4;
      }
      goto LAB_18000b430;
    }
    if (0 < sVar5) {
      return -1;
    }
  }
LAB_18000b49e:
  return ((int)pcVar1 - (int)*param_1) - param_2;
}


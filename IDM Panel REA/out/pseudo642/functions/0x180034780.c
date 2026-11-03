// rea decompile_all
// name: FUN_180034780
// address: 0x180034780
// body: available
// range: 0x180034780-0x180034af9 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_180034780(longlong param_1,longlong *param_2,longlong param_3)

{
  char *pcVar1;
  char cVar2;
  int iVar3;
  size_t sVar4;
  byte *pbVar5;
  longlong lVar6;
  longlong lVar7;
  longlong *plVar8;
  
  for (; ((char)*param_2 == ' ' || ((char)*param_2 == '\t'));
      param_2 = (longlong *)((longlong)param_2 + 1)) {
  }
  sVar4 = strlen((char *)param_2);
  if ((int)sVar4 != 0) {
    pbVar5 = (byte *)((longlong)(int)sVar4 + -1 + (longlong)param_2);
    do {
      if ((0x20 < *pbVar5) || ((0x100002200U >> ((longlong)(char)*pbVar5 & 0x3fU) & 1) == 0)) break;
      *pbVar5 = 0;
      pbVar5 = pbVar5 + -1;
    } while (pbVar5 + (1 - (longlong)param_2) != (byte *)0x0);
  }
  lVar6 = 0;
  while (lVar7 = lVar6 + 1, *(char *)((longlong)param_2 + lVar6) == (&DAT_180074d28)[lVar6]) {
    lVar6 = lVar7;
    if (lVar7 == 8) {
      *(undefined1 *)(param_3 + 0xc) = 1;
      return 0;
    }
  }
  iVar3 = memcmp(param_2,"#EXT-X-VERSION:",0xf);
  if (iVar3 == 0) {
    sscanf((char *)((longlong)param_2 + 0xf),"%u");
    return 0;
  }
  iVar3 = strcmp((char *)param_2,"EXT-X-ENDLIST");
  if (iVar3 == 0) {
    *(undefined4 *)(param_3 + 8) = 2;
    *(undefined1 *)(param_1 + 0xa9) = 1;
    return 0;
  }
  iVar3 = memcmp(param_2,"#EXT-X-TARGETDURATION:",0x16);
  if (iVar3 == 0) {
    *(undefined4 *)(param_3 + 8) = 2;
    sscanf((char *)((longlong)param_2 + 0x16),"%lf");
    return 0;
  }
  iVar3 = memcmp(param_2,"#EXT-X-MEDIA-SEQUENCE:",0x16);
  if (iVar3 == 0) {
    *(undefined4 *)(param_3 + 8) = 2;
    sscanf((char *)((longlong)param_2 + 0x16),"%I64d");
    return 0;
  }
  plVar8 = param_2;
  iVar3 = memcmp(param_2,"#EXT-X-PLAYLIST-TYPE:",0x15);
  if (iVar3 != 0) {
    if (((*param_2 == 0x4b2d582d54584523) && ((short)param_2[1] == 0x5945)) &&
       (*(char *)((longlong)param_2 + 10) == ':')) {
      *(undefined4 *)(param_3 + 8) = 2;
      *(undefined1 *)(param_3 + 0x12) = 1;
      return 0;
    }
    if ((*(char *)(param_3 + 0x11) != '\0') ||
       (plVar8 = param_2, iVar3 = memcmp(param_2,"#EXT-X-PROGRAM-DATE-TIME:",0x19), iVar3 != 0)) {
      if (((*(char *)(param_3 + 0xf) == '\0') && (*param_2 == 0x422d582d54584523)) &&
         ((param_2[1] == 0x45474e4152455459 && ((char)param_2[2] == ':')))) {
        *(undefined4 *)(param_3 + 8) = 2;
        *(undefined1 *)(param_3 + 0xf) = 1;
        return 0;
      }
      if ((*(char *)(param_3 + 0xe) == '\0') && (*param_2 == 0x3a464e4954584523)) {
        *(undefined4 *)(param_3 + 8) = 2;
        *(undefined1 *)(param_3 + 0xe) = 1;
        FUN_180034200(plVar8,(char *)(param_2 + 1),param_3);
        return 0;
      }
      if ((((*(char *)(param_3 + 0x10) == '\0') && (*param_2 == 0x442d582d54584523)) &&
          (param_2[1] == 0x4e49544e4f435349)) && ((int)param_2[2] == 0x59544955)) {
        *(undefined4 *)(param_3 + 8) = 2;
        *(undefined1 *)(param_3 + 0x10) = 1;
        return 0;
      }
      cVar2 = (char)*param_2;
      if (cVar2 == '#') {
        return 0;
      }
      if (*(char *)(param_3 + 0xe) == '\0') {
        if (*(char *)(param_3 + 0xf) != '\0') {
          *(undefined1 *)(param_3 + 0xf) = 0;
          return 0;
        }
        if (*(char *)(param_3 + 0x10) != '\0') {
          *(undefined1 *)(param_3 + 0x10) = 0;
          return 0;
        }
        if (*(char *)(param_3 + 0x11) != '\0') {
          *(undefined1 *)(param_3 + 0x11) = 0;
          return 0;
        }
        if (*(char *)(param_3 + 0x12) == '\0') {
          return 0;
        }
        *(undefined1 *)(param_3 + 0x12) = 0;
        return 0;
      }
      while ((cVar2 == ' ' || (cVar2 == '\t'))) {
        pcVar1 = (char *)((longlong)param_2 + 1);
        param_2 = (longlong *)((longlong)param_2 + 1);
        cVar2 = *pcVar1;
      }
      sVar4 = strlen((char *)param_2);
      if ((int)sVar4 != 0) {
        pbVar5 = (byte *)((longlong)(int)sVar4 + -1 + (longlong)param_2);
        do {
          if ((0x20 < *pbVar5) || ((0x100002200U >> ((longlong)(char)*pbVar5 & 0x3fU) & 1) == 0))
          break;
          *pbVar5 = 0;
          pbVar5 = pbVar5 + -1;
        } while (pbVar5 + (1 - (longlong)param_2) != (byte *)0x0);
      }
      FUN_180032700(param_1 + 0x68,(char *)param_2,*(double *)(param_3 + 0x28),
                    *(char **)(param_3 + 0x30));
      *(undefined1 *)(param_3 + 0xe) = 0;
      *(undefined8 *)(param_3 + 0x28) = 0;
      *(undefined1 *)(param_3 + 0x40) = 0;
      *(undefined4 *)(param_3 + 0x38) = 0;
      **(undefined1 **)(param_3 + 0x30) = 0;
      return 0;
    }
    *(undefined1 *)(param_3 + 0x11) = 1;
  }
  *(undefined4 *)(param_3 + 8) = 2;
  return 0;
}


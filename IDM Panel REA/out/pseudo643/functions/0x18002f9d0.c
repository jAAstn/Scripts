// rea decompile_all
// name: FUN_18002f9d0
// address: 0x18002f9d0
// body: available
// range: 0x18002f9d0-0x180030181 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


bool FUN_18002f9d0(char *param_1)

{
  uint uVar1;
  int iVar2;
  int iVar3;
  undefined8 *extraout_RAX;
  uint *puVar4;
  undefined8 *puVar5;
  longlong *plVar6;
  char cVar7;
  int iVar8;
  undefined8 *puVar9;
  bool bVar10;
  uint local_res8 [2];
  
  iVar3 = *(int *)(param_1 + 0x108);
  puVar9 = (undefined8 *)0x0;
  iVar8 = iVar3 + -0xb;
  if (iVar8 < 0) {
LAB_18002fa3d:
    iVar3 = *(int *)(param_1 + 0x108);
    iVar8 = iVar3 + -0x14;
    if (-1 < iVar8) {
      iVar2 = _strnicmp((char *)((longlong)iVar8 + *(longlong *)(param_1 + 0x100)),
                        "youtube-nocookie.com",0x14);
      if ((iVar2 == 0) &&
         ((iVar8 == 0 ||
          (*(char *)((ulonglong)(iVar3 - 0x15) + *(longlong *)(param_1 + 0x100)) == '.'))))
      goto LAB_18002fbc8;
    }
    if (-1 < *(int *)(param_1 + 0x108) + -0x10) {
      iVar3 = _strnicmp((char *)((longlong)(*(int *)(param_1 + 0x108) + -0x10) +
                                *(longlong *)(param_1 + 0x100)),".googlevideo.com",0x10);
      if (iVar3 == 0) goto LAB_18002fbc8;
    }
    iVar3 = *(int *)(param_1 + 0x108);
    iVar8 = iVar3 + -0x10;
    if (-1 < iVar8) {
      iVar2 = _strnicmp((char *)((longlong)iVar8 + *(longlong *)(param_1 + 0x100)),
                        "drive.google.com",0x10);
      if ((iVar2 == 0) &&
         ((iVar8 == 0 ||
          (*(char *)((ulonglong)(iVar3 - 0x11) + *(longlong *)(param_1 + 0x100)) == '.'))))
      goto LAB_18002fbc8;
    }
    if (*(int *)(param_1 + 0x108) == 0xf) {
      iVar3 = _strnicmp(*(char **)(param_1 + 0x100),"docs.google.com",0xf);
      if (iVar3 == 0) goto LAB_18002fbc8;
    }
    if (*(int *)(param_1 + 0x108) == 0x16) {
      iVar3 = _strnicmp(*(char **)(param_1 + 0x100),"youtube.googleapis.com",0x16);
      if (iVar3 == 0) goto LAB_18002fbc8;
    }
    if (-1 < *(int *)(param_1 + 0x108) + -0xb) {
      iVar3 = _strnicmp((char *)((longlong)(*(int *)(param_1 + 0x108) + -0xb) +
                                *(longlong *)(param_1 + 0x100)),".google.com",0xb);
      if ((iVar3 == 0) && (0xe < *(uint *)(param_1 + 0x108))) {
        iVar3 = _strnicmp(*(char **)(param_1 + 0x100),"workspacevideo-",0xf);
        if (iVar3 == 0) goto LAB_18002fbc8;
      }
    }
    iVar3 = *(int *)(param_1 + 0x108);
    iVar8 = iVar3 + -0xc;
    if (-1 < iVar8) {
      iVar2 = _strnicmp((char *)((longlong)iVar8 + *(longlong *)(param_1 + 0x100)),"facebook.com",
                        0xc);
      if ((iVar2 != 0) ||
         ((iVar8 != 0 &&
          (*(char *)((ulonglong)(iVar3 - 0xd) + *(longlong *)(param_1 + 0x100)) != '.'))))
      goto LAB_18002fc21;
LAB_18002fc6d:
      puVar9 = FUN_18001fe90((longlong)param_1);
      goto LAB_18003007d;
    }
LAB_18002fc21:
    iVar3 = *(int *)(param_1 + 0x108);
    iVar8 = iVar3 + -0xd;
    if (-1 < iVar8) {
      iVar2 = _strnicmp((char *)((longlong)iVar8 + *(longlong *)(param_1 + 0x100)),"workplace.com",
                        0xd);
      if ((iVar2 == 0) &&
         ((iVar8 == 0 ||
          (*(char *)((ulonglong)(iVar3 - 0xe) + *(longlong *)(param_1 + 0x100)) == '.'))))
      goto LAB_18002fc6d;
    }
    iVar3 = *(int *)(param_1 + 0x108);
    iVar8 = iVar3 + -9;
    if (-1 < iVar8) {
      iVar2 = _strnicmp((char *)((longlong)iVar8 + *(longlong *)(param_1 + 0x100)),"vimeo.com",9);
      if ((iVar2 == 0) &&
         ((iVar8 == 0 ||
          (*(char *)((ulonglong)(iVar3 - 10) + *(longlong *)(param_1 + 0x100)) == '.')))) {
        param_1 = (char *)FUN_180049850((longlong)param_1);
        puVar9 = extraout_RAX;
        goto LAB_18003007d;
      }
    }
    iVar3 = *(int *)(param_1 + 0x108);
    iVar8 = iVar3 + -0xd;
    if (-1 < iVar8) {
      iVar2 = _strnicmp((char *)((longlong)iVar8 + *(longlong *)(param_1 + 0x100)),"instagram.com",
                        0xd);
      if ((iVar2 == 0) &&
         ((iVar8 == 0 ||
          (*(char *)((ulonglong)(iVar3 - 0xe) + *(longlong *)(param_1 + 0x100)) == '.')))) {
        puVar9 = FUN_180030700((longlong)param_1);
        goto LAB_18003007d;
      }
    }
    if (*(int *)(param_1 + 0x30) == 3) {
      iVar3 = _strnicmp(*(char **)(param_1 + 0x28),"F4M",3);
      if (iVar3 == 0) {
LAB_18002fd6e:
        puVar9 = FUN_180011580((longlong)param_1);
        goto LAB_18003007d;
      }
      if (*(int *)(param_1 + 0x30) == 3) {
        iVar3 = _strnicmp(*(char **)(param_1 + 0x28),"F4F",3);
        if (iVar3 == 0) goto LAB_18002fd6e;
      }
    }
    if (*(int *)(param_1 + 0x30) == 4) {
      iVar3 = _strnicmp(*(char **)(param_1 + 0x28),"M3U8",4);
      if (iVar3 != 0) goto LAB_18002fda0;
LAB_18002fe3d:
      puVar9 = FUN_1800128a0((longlong)param_1);
      goto LAB_18003007d;
    }
LAB_18002fda0:
    if (-1 < *(int *)(param_1 + (longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) + 0xf8) + -7) {
      iVar3 = _strnicmp((char *)((longlong)
                                 (*(int *)(param_1 +
                                          (longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) +
                                          0xf8) + -7) +
                                *(longlong *)
                                 (param_1 +
                                 (longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) + 0xf0)),
                        "mpegurl",7);
      if (iVar3 == 0) {
        uVar1 = *(uint *)(param_1 + (longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) + 0xf8) - 8
        ;
        if (uVar1 < *(uint *)(param_1 + (longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) + 0xf8)
           ) {
          cVar7 = *(char *)((ulonglong)uVar1 +
                           *(longlong *)
                            (param_1 + (longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) + 0xf0))
          ;
          if (cVar7 == '/') {
            iVar3 = 0;
          }
          else if (cVar7 == '+') {
            iVar3 = 1;
          }
          else {
            if (cVar7 != '-') goto LAB_18002fe26;
            iVar3 = 2;
          }
        }
        else {
          cVar7 = '\0';
LAB_18002fe26:
          iVar3 = 3;
          if (cVar7 != '.') {
            iVar3 = -1;
          }
        }
        if (-1 < iVar3) goto LAB_18002fe3d;
      }
    }
    if (*(int *)(param_1 + (longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) + 0xf8) == 0x23) {
      iVar3 = _strnicmp(*(char **)(param_1 +
                                  (longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) + 0xf0),
                        "application/vnd.lumberjack.manifest",0x23);
      if (iVar3 == 0) {
        puVar9 = FUN_180032b30((longlong)param_1);
        goto LAB_18003007d;
      }
    }
    if (*(int *)(param_1 + 0x30) == 3) {
      iVar3 = _strnicmp(*(char **)(param_1 + 0x28),"MPD",3);
      if (iVar3 == 0) {
        puVar9 = FUN_180046b80((longlong)param_1);
        goto LAB_18003007d;
      }
    }
    iVar3 = *(int *)(param_1 + 0x108);
    iVar8 = iVar3 + -5;
    if (-1 < iVar8) {
      iVar2 = _strnicmp((char *)((longlong)iVar8 + *(longlong *)(param_1 + 0x100)),"ok.ru",5);
      if ((iVar2 != 0) ||
         ((iVar8 != 0 && (*(char *)((ulonglong)(iVar3 - 6) + *(longlong *)(param_1 + 0x100)) != '.')
          ))) goto LAB_18002ff02;
LAB_18002ff4e:
      puVar9 = FUN_180035ca0((longlong)param_1);
      goto LAB_18003007d;
    }
LAB_18002ff02:
    iVar3 = *(int *)(param_1 + 0x108);
    iVar8 = iVar3 + -8;
    if (-1 < iVar8) {
      iVar2 = _strnicmp((char *)((longlong)iVar8 + *(longlong *)(param_1 + 0x100)),"mycdn.me",8);
      if ((iVar2 == 0) &&
         ((iVar8 == 0 || (*(char *)((ulonglong)(iVar3 - 9) + *(longlong *)(param_1 + 0x100)) == '.')
          ))) goto LAB_18002ff4e;
    }
    iVar3 = *(int *)(param_1 + 0x108);
    iVar8 = iVar3 + -9;
    if (iVar8 < 0) {
LAB_180030054:
      puVar5 = malloc(0x2e8);
      if (puVar5 != (undefined8 *)0x0) {
        puVar9 = FUN_1800103a0(puVar5,(longlong)param_1,1,1);
        goto LAB_18003007d;
      }
    }
    else {
      iVar2 = _strnicmp((char *)((longlong)iVar8 + *(longlong *)(param_1 + 0x100)),"hydrax.to",9);
      if ((iVar2 != 0) ||
         ((iVar8 != 0 &&
          (*(char *)((ulonglong)(iVar3 - 10) + *(longlong *)(param_1 + 0x100)) != '.'))))
      goto LAB_180030054;
      puVar4 = FUN_18000c760(local_res8,
                             (longlong *)
                             (param_1 + (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0x70));
      uVar1 = *puVar4;
      if ((-1 < (int)uVar1) &&
         (uVar1 + 10 <=
          *(uint *)(param_1 + (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0x78))) {
        iVar3 = strncmp((char *)((longlong)(int)uVar1 +
                                *(longlong *)
                                 (param_1 +
                                 (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0x70)),
                        "/playlist/",10);
        if (iVar3 != 0) goto LAB_180030009;
LAB_18003004a:
        puVar9 = FUN_1800128a0((longlong)param_1);
        goto LAB_18003007d;
      }
LAB_180030009:
      if ((-1 < (int)uVar1) &&
         (uVar1 + 5 <=
          *(uint *)(param_1 + (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0x78))) {
        iVar3 = strncmp((char *)((longlong)(int)uVar1 +
                                *(longlong *)
                                 (param_1 +
                                 (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + 0x70)),"/hls/"
                        ,5);
        if (iVar3 == 0) goto LAB_18003004a;
      }
    }
  }
  else {
    iVar2 = _strnicmp((char *)((longlong)iVar8 + *(longlong *)(param_1 + 0x100)),"youtube.com",0xb);
    if ((iVar2 != 0) ||
       ((iVar8 != 0 && (*(char *)((ulonglong)(iVar3 - 0xc) + *(longlong *)(param_1 + 0x100)) != '.')
        ))) goto LAB_18002fa3d;
LAB_18002fbc8:
    puVar9 = FUN_18004c550(param_1);
LAB_18003007d:
    bVar10 = true;
    if (puVar9 == (undefined8 *)0x0) goto LAB_18003016a;
    puVar4 = (uint *)((longlong)*(int *)(puVar9[3] + 8) + 0xe4 + (longlong)puVar9);
    *puVar4 = *puVar4 | 0x104;
    if (*(int *)(param_1 + (longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) + 0x110) == 5) {
      iVar3 = _strnicmp(*(char **)(param_1 +
                                  (longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) + 0x108),
                        "utf-8",5);
      if (iVar3 == 0) {
        *(undefined1 *)((longlong)puVar9 + 0x33) = 2;
      }
    }
    if ((((*(uint *)(param_1 + 0xb4) & 0x1800) != 0) && (param_1[0x120] == '\0')) &&
       (*(int *)(param_1 + (longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) + 0xf8) == 9)) {
      iVar3 = _strnicmp(*(char **)(param_1 +
                                  (longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc) + 0xf0),
                        "text/html",9);
      if (iVar3 == 0) {
        FUN_180028050((longlong)puVar9,(byte)(*(uint *)(param_1 + 0xb4) >> 0xc) & 1);
      }
    }
    if ((*(char *)((longlong)puVar9 + 0x2c) != '\0') && (*(int *)(param_1 + 0x130) != 0)) {
      if (*(int *)(param_1 + 0x130) == 8) {
        iVar3 = _strnicmp(*(char **)(param_1 + 0x128),"identity",8);
        if (iVar3 == 0) goto LAB_180030167;
      }
      plVar6 = FUN_18005e420();
      puVar9[0xb] = plVar6;
    }
  }
LAB_180030167:
  bVar10 = puVar9 == (undefined8 *)0x0;
LAB_18003016a:
  return !bVar10;
}


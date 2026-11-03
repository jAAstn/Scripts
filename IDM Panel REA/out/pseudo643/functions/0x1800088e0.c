// rea decompile_all
// name: FUN_1800088e0
// address: 0x1800088e0
// body: available
// range: 0x1800088e0-0x180008f38 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


/* WARNING: Function: __chkstk replaced with injection: alloca_probe */
/* WARNING: Removing unreachable block (ram,0x000180008be9) */
/* WARNING: Removing unreachable block (ram,0x000180008c0d) */
/* WARNING: Removing unreachable block (ram,0x000180008bed) */
/* WARNING: Removing unreachable block (ram,0x000180008c03) */
/* WARNING: Removing unreachable block (ram,0x000180008bf1) */
/* WARNING: Removing unreachable block (ram,0x000180008bf9) */

char FUN_1800088e0(ushort *param_1,ushort param_2,wchar_t *param_3)

{
  ulonglong uVar1;
  undefined1 auVar2 [16];
  bool bVar3;
  bool bVar4;
  LANGID LVar5;
  BOOL BVar6;
  int iVar7;
  wchar_t *pwVar8;
  HANDLE hFindFile;
  longlong lVar9;
  FILE *_File;
  char *pcVar10;
  size_t sVar11;
  size_t sVar12;
  longlong *_Memory;
  longlong *plVar13;
  int *piVar14;
  size_t sVar15;
  size_t sVar16;
  size_t sVar17;
  size_t sVar18;
  longlong lVar19;
  undefined *puVar20;
  ushort *puVar21;
  char cVar22;
  WCHAR *pWVar23;
  UINT CodePage;
  longlong lVar24;
  DWORD *lpSrc;
  ushort local_res10;
  int local_2088;
  UINT local_2080;
  tagCHARSETINFO local_2050;
  wchar_t local_2028 [259];
  undefined2 local_1e22;
  wchar_t local_1e18 [259];
  undefined2 local_1c12;
  WCHAR local_1c08 [259];
  undefined2 local_1a02;
  _WIN32_FIND_DATAW local_19f8;
  char local_17a8 [2000];
  WCHAR local_fd8 [1996];
  undefined8 uStack_40;
  
  uStack_40 = 0x180008907;
  lpSrc = (DWORD *)(ulonglong)param_2;
  bVar3 = false;
  local_2080 = 0;
  bVar4 = false;
  cVar22 = '\0';
  _Memory = (longlong *)0x0;
  local_2050.ciCharset = 0;
  local_2050.ciACP = 0;
  local_2050.fs.fsUsb[0] = 0;
  local_2050.fs.fsUsb[1] = 0;
  local_2050.fs.fsUsb[2] = 0;
  local_2050.fs.fsUsb[3] = 0;
  local_2050.fs.fsCsb[0] = 0;
  local_2050.fs.fsCsb[1] = 0;
  if ((param_2 != 4) || (LVar5 = GetSystemDefaultLangID(), (LVar5 & 0x3ff) != 4)) {
    BVar6 = TranslateCharsetInfo(lpSrc,&local_2050,0x1000);
    local_2080 = 0;
    if (BVar6 != 0) {
      local_2080 = local_2050.ciACP;
    }
  }
  wcsncpy(local_1e18,param_3,0x104);
  local_1c12 = 0;
  wcsncpy(local_2028,param_3,0x104);
  local_1e22 = 0;
  local_1c08[0] = L'\0';
  pwVar8 = wcsrchr(local_1e18,L'\\');
  if (pwVar8 == (wchar_t *)0x0) {
    pwVar8 = local_1e18;
  }
  else {
    pwVar8 = pwVar8 + 1;
  }
  *pwVar8 = L'\0';
  hFindFile = FindFirstFileW(local_2028,&local_19f8);
  local_res10 = param_2;
  if (hFindFile != (HANDLE)0xffffffffffffffff) {
    do {
      do {
        wcsncpy(local_2028,local_1e18,0x104);
        local_1e22 = 0;
        lVar9 = FUN_18000111c(local_2028,0x104);
        pWVar23 = local_1c08;
        if (!bVar3) {
          pWVar23 = local_19f8.cFileName;
        }
        wcsncat(local_2028,pWVar23,0x103 - lVar9);
        local_1e22 = 0;
        local_2088 = 0;
        _File = _wfopen(local_2028,L"rt");
        if (_File != (FILE *)0x0) {
          pcVar10 = fgets(local_17a8,2000,_File);
          if (pcVar10 != (char *)0x0) {
            iVar7 = strncmp(pcVar10,&DAT_180076160,3);
            CodePage = local_2080;
            if (iVar7 == 0) {
              pcVar10 = pcVar10 + 3;
              CodePage = 0xfde9;
            }
            sVar11 = strspn(pcVar10," \t\r\n");
            sVar12 = strlen(pcVar10 + sVar11);
            bVar3 = bVar4;
            if (sVar12 != 0) {
              iVar7 = sscanf(pcVar10 + sVar11," lang = %x");
              if ((iVar7 == 1) && ((int)lpSrc == 0)) {
                auVar2._8_8_ = 0;
                auVar2._0_8_ = (longlong)*(int *)(param_1 + 0xc);
                sVar11 = SUB168(ZEXT816(8) * auVar2,0);
                if (SUB168(ZEXT816(8) * auVar2,8) != 0) {
                  sVar11 = 0xffffffffffffffff;
                }
                _Memory = malloc(sVar11);
                iVar7 = 0;
                plVar13 = _Memory;
                if (0 < *(int *)(param_1 + 0xc)) {
                  do {
                    *plVar13 = -1;
                    iVar7 = iVar7 + 1;
                    plVar13 = plVar13 + 1;
                  } while (iVar7 < *(int *)(param_1 + 0xc));
                }
                pcVar10 = fgets(local_17a8,2000,_File);
                if (pcVar10 != (char *)0x0) {
                  do {
                    iVar7 = sscanf(local_17a8," %u =");
                    if (((iVar7 == 1) || (iVar7 = sscanf(local_17a8," %c%u ="), iVar7 == 2)) &&
                       (pcVar10 = strchr(local_17a8,0x3d), pcVar10 != (char *)0x0)) {
                      pWVar23 = (WCHAR *)(pcVar10 + 1);
                      sVar11 = strlen((char *)pWVar23);
                      if (sVar11 == 0) {
LAB_180008c6e:
                        if (sVar11 == 0) goto LAB_180008df0;
                      }
                      else {
                        if (*(char *)((longlong)pWVar23 + (sVar11 - 1)) == '\n') {
                          sVar11 = sVar11 - 1;
                          *(undefined1 *)((longlong)pWVar23 + sVar11) = 0;
                          if (sVar11 == 0) goto LAB_180008c6e;
                        }
                        if (*(char *)((longlong)pWVar23 + (sVar11 - 1)) == '\r') {
                          sVar11 = sVar11 - 1;
                          *(undefined1 *)((longlong)pWVar23 + sVar11) = 0;
                          goto LAB_180008c6e;
                        }
                      }
                      iVar7 = local_2088;
                      piVar14 = (int *)FUN_180008770((longlong)param_1,0);
                      if ((piVar14 != (int *)0x0) &&
                         (lVar9 = (longlong)((*piVar14 - piVar14[1]) + iVar7),
                         *(longlong *)(*(longlong *)(param_1 + 0x14) + lVar9 * 8) != 0)) {
                        sVar12 = FUN_180009180((char *)pWVar23,"\\r","\r");
                        sVar15 = FUN_180009180((char *)pWVar23,"\\n","\n");
                        sVar16 = FUN_180009180((char *)pWVar23,"\\\"","\"");
                        sVar17 = FUN_180009180((char *)pWVar23,"\\\'","\'");
                        sVar18 = FUN_180009180((char *)pWVar23,"\\\\","\\");
                        sVar11 = (((((sVar11 - sVar12) - sVar15) - sVar16) - sVar17) - sVar18) + 1;
                        if ((char)piVar14[3] == '\0') {
                          lVar24 = *(longlong *)(param_1 + 0x1c);
                          if (pWVar23 != (WCHAR *)0x0) goto LAB_180008d8c;
                        }
                        else {
                          iVar7 = MultiByteToWideChar(CodePage,0,(LPCSTR)pWVar23,(int)sVar11,
                                                      local_fd8,2000);
                          if (iVar7 != 0) {
                            lVar24 = *(longlong *)(param_1 + 0x1c);
                            pWVar23 = local_fd8;
                            sVar11 = (longlong)iVar7 * 2;
LAB_180008d8c:
                            puVar21 = param_1 + 0x18;
                            uVar1 = sVar11 + lVar24;
                            if ((*(ulonglong *)(param_1 + 0x20) < uVar1) &&
                               ((lVar19 = FUN_180003340((undefined8 *)puVar21,uVar1), lVar19 == 0 ||
                                (*(longlong *)(param_1 + 0x1c) + *(longlong *)puVar21 == 0)))) {
                              sVar11 = 0;
                            }
                            else {
                              memcpy((void *)(*(ulonglong *)(param_1 + 0x1c) + *(longlong *)puVar21)
                                     ,pWVar23,sVar11);
                              *(ulonglong *)(param_1 + 0x1c) = uVar1;
                            }
                            if (sVar11 != 0) {
                              _Memory[lVar9] = lVar24;
                            }
                          }
                        }
                      }
                    }
LAB_180008df0:
                    pcVar10 = fgets(local_17a8,2000,_File);
                  } while (pcVar10 != (char *)0x0);
                  lpSrc = (DWORD *)(ulonglong)local_res10;
                }
                iVar7 = 0;
                plVar13 = _Memory;
                if (0 < *(int *)(param_1 + 0xc)) {
                  do {
                    if (-1 < (int)*plVar13) {
                      puVar20 = &DAT_180089830;
                      if (*(undefined **)(param_1 + 0x18) != (undefined *)0x0) {
                        puVar20 = *(undefined **)(param_1 + 0x18);
                      }
                      *(undefined **)
                       ((*(longlong *)(param_1 + 0x14) - (longlong)_Memory) + (longlong)plVar13) =
                           puVar20 + *plVar13;
                    }
                    iVar7 = iVar7 + 1;
                    plVar13 = plVar13 + 1;
                  } while (iVar7 < *(int *)(param_1 + 0xc));
                }
                cVar22 = '\x01';
              }
              else if (((ulonglong)lpSrc & 0x3ff) == 0) {
                wcsncpy(local_1c08,local_19f8.cFileName,0x104);
                local_1a02 = 0;
              }
            }
          }
          fclose(_File);
        }
        param_2 = (ushort)lpSrc;
        if ((cVar22 != '\0') || (bVar3)) goto LAB_180008ef9;
        BVar6 = FindNextFileW(hFindFile,&local_19f8);
      } while (BVar6 != 0);
      if (local_1c08[0] == L'\0') break;
      bVar3 = true;
      local_res10 = param_2 & 0x3ff;
      lpSrc = (DWORD *)(ulonglong)local_res10;
      bVar4 = true;
    } while( true );
  }
LAB_180008ef9:
  *param_1 = param_2;
  if (_Memory != (longlong *)0x0) {
    free(_Memory);
  }
  if (hFindFile != (HANDLE)0xffffffffffffffff) {
    FindClose(hFindFile);
  }
  return cVar22;
}


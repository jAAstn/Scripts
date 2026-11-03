// rea decompile_all
// name: FUN_180033640
// address: 0x180033640
// body: available
// range: 0x180033640-0x180033cfe inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_180033640(undefined8 param_1,char *param_2,undefined1 *param_3)

{
  void *pvVar1;
  int iVar2;
  uint uVar3;
  size_t sVar4;
  longlong *_Dest;
  char *pcVar5;
  char *pcVar6;
  char *pcVar7;
  undefined1 *puVar8;
  byte *pbVar9;
  longlong *_Str;
  longlong *plVar10;
  int *piVar11;
  undefined8 *puVar12;
  
  if (param_2 != (char *)0x0) {
    sVar4 = strlen(param_2);
    _Dest = malloc(sVar4 + 1);
    if (_Dest != (longlong *)0x0) {
      strcpy((char *)_Dest,param_2);
      _Str = _Dest;
      do {
        pcVar5 = strchr((char *)_Str,0x2c);
        pcVar6 = strchr((char *)_Str,0x22);
        pcVar7 = (char *)0x0;
        if ((pcVar6 != (char *)0x0) && (pcVar6 < pcVar5)) {
          pcVar7 = strchr(pcVar6 + 1,0x22);
        }
        if ((pcVar5 != (char *)0x0) &&
           ((pcVar7 <= pcVar5 || (pcVar5 = strchr(pcVar7 + 1,0x2c), pcVar5 != (char *)0x0)))) {
          *pcVar5 = '\0';
        }
        for (; ((char)*_Str == ' ' || ((char)*_Str == '\t'));
            _Str = (longlong *)((longlong)_Str + 1)) {
        }
        sVar4 = strlen((char *)_Str);
        if ((int)sVar4 != 0) {
          pbVar9 = (byte *)((longlong)(int)sVar4 + -1 + (longlong)_Str);
          do {
            if ((0x20 < *pbVar9) || ((0x100002200U >> ((longlong)(char)*pbVar9 & 0x3fU) & 1) == 0))
            break;
            *pbVar9 = 0;
            pbVar9 = pbVar9 + -1;
          } while (pbVar9 + (1 - (longlong)_Str) != (byte *)0x0);
        }
        if (((int)*_Str == 0x45505954) && (*(char *)((longlong)_Str + 4) == '=')) {
          pcVar7 = (char *)((longlong)_Str + 5);
          if (*pcVar7 == '\"') {
            pcVar7 = (char *)((longlong)_Str + 6);
          }
          sVar4 = strlen(pcVar7);
          if (pcVar7[(longlong)(int)sVar4 + -1] == '\"') {
            pcVar7[(longlong)(int)sVar4 + -1] = '\0';
          }
          iVar2 = _stricmp(pcVar7,"AUDIO");
          if (iVar2 == 0) {
            *param_3 = 1;
          }
          else {
            iVar2 = _stricmp(pcVar7,"VIDEO");
            if (iVar2 == 0) {
              *param_3 = 2;
            }
            else {
              iVar2 = _stricmp(pcVar7,"SUBTITLES");
              if (iVar2 == 0) {
                *param_3 = 3;
              }
              else {
                iVar2 = _stricmp(pcVar7,"CLOSED-CAPTIONS");
                if (iVar2 == 0) {
                  *param_3 = 4;
                }
              }
            }
          }
          goto LAB_180033cbd;
        }
        if ((*_Str == 0x44492d50554f5247) && ((char)_Str[1] == '=')) {
          pcVar7 = (char *)((longlong)_Str + 9);
          if (*(char *)((longlong)_Str + 9) == '\"') {
            pcVar7 = (char *)((longlong)_Str + 10);
          }
          sVar4 = strlen(pcVar7);
          if (pcVar7[(longlong)(int)sVar4 + -1] == '\"') {
            pcVar7[(longlong)(int)sVar4 + -1] = '\0';
          }
          if (pcVar7 == (char *)0x0) {
            param_3[0x18] = 0;
          }
          else {
            sVar4 = strlen(pcVar7);
            param_3[0x18] = 0;
            iVar2 = (int)sVar4;
            if ((0 < iVar2) &&
               ((iVar2 + 1U <= *(uint *)(param_3 + 0x14) ||
                (uVar3 = FUN_180005e30((undefined8 *)(param_3 + 8),iVar2 + 1U), uVar3 != 0)))) {
              pvVar1 = *(void **)(param_3 + 8);
              *(int *)(param_3 + 0x10) = iVar2;
              *(undefined1 *)((sVar4 & 0xffffffff) + (longlong)pvVar1) = 0;
              memcpy(pvVar1,pcVar7,sVar4 & 0xffffffff);
              goto LAB_180033cbd;
            }
          }
          puVar8 = *(undefined1 **)(param_3 + 8);
          *(undefined4 *)(param_3 + 0x10) = 0;
LAB_180033cb0:
          *puVar8 = 0;
        }
        else {
          if ((*_Str == 0x45474155474e414c) && ((char)_Str[1] == '=')) {
            pcVar7 = (char *)((longlong)_Str + 9);
            if (*(char *)((longlong)_Str + 9) == '\"') {
              pcVar7 = (char *)((longlong)_Str + 10);
            }
            sVar4 = strlen(pcVar7);
            if (pcVar7[(longlong)(int)sVar4 + -1] == '\"') {
              pcVar7[(longlong)(int)sVar4 + -1] = '\0';
            }
            if (pcVar7 == (char *)0x0) {
              param_3[0x48] = 0;
            }
            else {
              sVar4 = strlen(pcVar7);
              param_3[0x48] = 0;
              iVar2 = (int)sVar4;
              if ((0 < iVar2) &&
                 ((iVar2 + 1U <= *(uint *)(param_3 + 0x44) ||
                  (uVar3 = FUN_180005e30((undefined8 *)(param_3 + 0x38),iVar2 + 1U), uVar3 != 0))))
              {
                pvVar1 = *(void **)(param_3 + 0x38);
                *(int *)(param_3 + 0x40) = iVar2;
                *(undefined1 *)((sVar4 & 0xffffffff) + (longlong)pvVar1) = 0;
                memcpy(pvVar1,pcVar7,sVar4 & 0xffffffff);
                goto LAB_180033cbd;
              }
            }
            puVar8 = *(undefined1 **)(param_3 + 0x38);
            *(undefined4 *)(param_3 + 0x40) = 0;
            goto LAB_180033cb0;
          }
          if (((int)*_Str == 0x454d414e) && (*(char *)((longlong)_Str + 4) == '=')) {
            pcVar7 = (char *)((longlong)_Str + 5);
            if (*(char *)((longlong)_Str + 5) == '\"') {
              pcVar7 = (char *)((longlong)_Str + 6);
            }
            sVar4 = strlen(pcVar7);
            if (pcVar7[(longlong)(int)sVar4 + -1] == '\"') {
              pcVar7[(longlong)(int)sVar4 + -1] = '\0';
            }
            if (pcVar7 == (char *)0x0) {
              param_3[0x60] = 0;
            }
            else {
              sVar4 = strlen(pcVar7);
              param_3[0x60] = 0;
              iVar2 = (int)sVar4;
              if ((0 < iVar2) &&
                 ((iVar2 + 1U <= *(uint *)(param_3 + 0x5c) ||
                  (uVar3 = FUN_180005e30((undefined8 *)(param_3 + 0x50),iVar2 + 1U), uVar3 != 0))))
              {
                pvVar1 = *(void **)(param_3 + 0x50);
                *(int *)(param_3 + 0x58) = iVar2;
                *(undefined1 *)((sVar4 & 0xffffffff) + (longlong)pvVar1) = 0;
                memcpy(pvVar1,pcVar7,sVar4 & 0xffffffff);
                goto LAB_180033cbd;
              }
            }
            puVar8 = *(undefined1 **)(param_3 + 0x50);
            *(undefined4 *)(param_3 + 0x58) = 0;
            goto LAB_180033cb0;
          }
          if (*_Str == 0x3d544c5541464544) {
            plVar10 = _Str + 1;
            if ((char)*plVar10 == '\"') {
              plVar10 = (longlong *)((longlong)_Str + 9);
            }
            sVar4 = strlen((char *)plVar10);
            if (*(char *)((longlong)(int)sVar4 + -1 + (longlong)plVar10) == '\"') {
              *(undefined1 *)((longlong)(int)sVar4 + -1 + (longlong)plVar10) = 0;
            }
            iVar2 = _stricmp((char *)plVar10,"YES");
            param_3[1] = iVar2 == 0;
          }
          else {
            if (((*_Str != 0x454c45534f545541) || ((short)_Str[1] != 0x5443)) ||
               (*(char *)((longlong)_Str + 10) != '=')) {
              if ((((int)*_Str == 0x43524f46) && (*(short *)((longlong)_Str + 4) == 0x4445)) &&
                 (*(char *)((longlong)_Str + 6) == '=')) {
                plVar10 = (longlong *)((longlong)_Str + 7);
                if (*(char *)((longlong)_Str + 7) == '\"') {
                  plVar10 = _Str + 1;
                }
                sVar4 = strlen((char *)plVar10);
                if (*(char *)((longlong)(int)sVar4 + -1 + (longlong)plVar10) == '\"') {
                  *(undefined1 *)((longlong)(int)sVar4 + -1 + (longlong)plVar10) = 0;
                }
                if (plVar10 == (longlong *)0x0) {
                  param_3[0x78] = 0;
                }
                else {
                  sVar4 = strlen((char *)plVar10);
                  param_3[0x78] = 0;
                  iVar2 = (int)sVar4;
                  if ((0 < iVar2) &&
                     ((iVar2 + 1U <= *(uint *)(param_3 + 0x74) ||
                      (uVar3 = FUN_180005e30((undefined8 *)(param_3 + 0x68),iVar2 + 1U), uVar3 != 0)
                      ))) {
                    pvVar1 = *(void **)(param_3 + 0x68);
                    *(int *)(param_3 + 0x70) = iVar2;
                    *(undefined1 *)((sVar4 & 0xffffffff) + (longlong)pvVar1) = 0;
                    memcpy(pvVar1,plVar10,sVar4 & 0xffffffff);
                    goto LAB_180033cbd;
                  }
                }
                puVar8 = *(undefined1 **)(param_3 + 0x68);
                *(undefined4 *)(param_3 + 0x70) = 0;
                goto LAB_180033cb0;
              }
              if ((*_Str == 0x4554434152414843) && (_Str[1] == 0x3d53434954534952)) {
                plVar10 = _Str + 2;
                if ((char)_Str[2] == '\"') {
                  plVar10 = (longlong *)((longlong)_Str + 0x11);
                }
                sVar4 = strlen((char *)plVar10);
                if (*(char *)((longlong)(int)sVar4 + -1 + (longlong)plVar10) == '\"') {
                  *(undefined1 *)((longlong)(int)sVar4 + -1 + (longlong)plVar10) = 0;
                }
                puVar12 = (undefined8 *)(param_3 + 0x80);
              }
              else {
                if ((*_Str != 0x454c544954425553) || ((short)_Str[1] != 0x3d53)) {
                  if ((int)*_Str == 0x3d495255) {
                    piVar11 = (int *)((longlong)_Str + 4);
                    if (*(char *)((longlong)_Str + 4) == '\"') {
                      piVar11 = (int *)((longlong)_Str + 5);
                    }
                    sVar4 = strlen((char *)piVar11);
                    if (*(char *)((longlong)(int)sVar4 + -1 + (longlong)piVar11) == '\"') {
                      *(undefined1 *)((longlong)(int)sVar4 + -1 + (longlong)piVar11) = 0;
                    }
                    if (piVar11 == (int *)0x0) {
                      param_3[0x30] = 0;
                    }
                    else {
                      sVar4 = strlen((char *)piVar11);
                      param_3[0x30] = 0;
                      iVar2 = (int)sVar4;
                      if ((0 < iVar2) &&
                         ((iVar2 + 1U <= *(uint *)(param_3 + 0x2c) ||
                          (uVar3 = FUN_180005e30((undefined8 *)(param_3 + 0x20),iVar2 + 1U),
                          uVar3 != 0)))) {
                        pvVar1 = *(void **)(param_3 + 0x20);
                        *(int *)(param_3 + 0x28) = iVar2;
                        *(undefined1 *)((sVar4 & 0xffffffff) + (longlong)pvVar1) = 0;
                        memcpy(pvVar1,piVar11,sVar4 & 0xffffffff);
                        goto LAB_180033cbd;
                      }
                    }
                    puVar8 = *(undefined1 **)(param_3 + 0x20);
                    *(undefined4 *)(param_3 + 0x28) = 0;
                    goto LAB_180033cb0;
                  }
                  goto LAB_180033cbd;
                }
                plVar10 = (longlong *)((longlong)_Str + 10);
                if (*(char *)((longlong)_Str + 10) == '\"') {
                  plVar10 = (longlong *)((longlong)_Str + 0xb);
                }
                sVar4 = strlen((char *)plVar10);
                if (*(char *)((longlong)(int)sVar4 + -1 + (longlong)plVar10) == '\"') {
                  *(undefined1 *)((longlong)(int)sVar4 + -1 + (longlong)plVar10) = 0;
                }
                puVar12 = (undefined8 *)(param_3 + 0x98);
              }
              if (plVar10 == (longlong *)0x0) {
                *(undefined1 *)(puVar12 + 2) = 0;
              }
              else {
                sVar4 = strlen((char *)plVar10);
                *(undefined1 *)(puVar12 + 2) = 0;
                iVar2 = (int)sVar4;
                if ((0 < iVar2) &&
                   ((iVar2 + 1U <= *(uint *)((longlong)puVar12 + 0xc) ||
                    (uVar3 = FUN_180005e30(puVar12,iVar2 + 1U), uVar3 != 0)))) {
                  pvVar1 = (void *)*puVar12;
                  *(int *)(puVar12 + 1) = iVar2;
                  *(undefined1 *)((sVar4 & 0xffffffff) + (longlong)pvVar1) = 0;
                  memcpy(pvVar1,plVar10,sVar4 & 0xffffffff);
                  goto LAB_180033cbd;
                }
              }
              *(undefined4 *)(puVar12 + 1) = 0;
              puVar8 = (undefined1 *)*puVar12;
              goto LAB_180033cb0;
            }
            piVar11 = (int *)((longlong)_Str + 0xb);
            if (*(char *)piVar11 == '\"') {
              piVar11 = (int *)((longlong)_Str + 0xc);
            }
            sVar4 = strlen((char *)piVar11);
            if (*(char *)((longlong)(int)sVar4 + -1 + (longlong)piVar11) == '\"') {
              *(undefined1 *)((longlong)(int)sVar4 + -1 + (longlong)piVar11) = 0;
            }
            iVar2 = _stricmp((char *)piVar11,"YES");
            param_3[2] = iVar2 == 0;
          }
        }
LAB_180033cbd:
      } while ((pcVar5 != (char *)0x0) && (_Str = (longlong *)(pcVar5 + 1), pcVar5[1] != '\0'));
      free(_Dest);
    }
  }
  return 0;
}


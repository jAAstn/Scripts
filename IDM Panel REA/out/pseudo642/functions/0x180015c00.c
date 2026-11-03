// rea decompile_all
// name: FUN_180015c00
// address: 0x180015c00
// body: available
// range: 0x180015c00-0x18001635b inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


DWORD FUN_180015c00(DWORD *param_1)

{
  DWORD *pDVar1;
  char *pcVar2;
  HANDLE hObject;
  char cVar3;
  bool bVar4;
  uint uVar5;
  DWORD DVar6;
  undefined4 uVar7;
  int iVar8;
  BOOL BVar9;
  uint uVar10;
  DWORD DVar11;
  undefined8 uVar12;
  SOCKET s;
  ulonglong uVar13;
  longlong *plVar14;
  undefined1 uVar15;
  HANDLE *pHandles;
  short *psVar16;
  DWORD *pDVar17;
  undefined8 uVar18;
  byte bVar19;
  short *psVar20;
  DWORD *pDVar21;
  uint uVar22;
  undefined4 uVar23;
  int local_res8 [2];
  DWORD local_res10 [2];
  tagMSG local_68;
  
  pDVar1 = param_1 + 0x874;
  uVar22 = 0;
  if (param_1[0x876] == 0) {
    param_1[0x876] = 1;
  }
  **(undefined8 **)pDVar1 = *(undefined8 *)(param_1 + 0x85c);
  if (param_1[0x876] < 2) {
    param_1[0x876] = 2;
  }
  *(undefined8 *)(*(longlong *)pDVar1 + 8) = *(undefined8 *)(param_1 + 0x898);
  if (param_1[0x876] < 3) {
    param_1[0x876] = 3;
  }
  *(undefined8 *)(*(longlong *)pDVar1 + 0x10) = *(undefined8 *)(param_1 + 0x89a);
  if (param_1[0x876] < 4) {
    param_1[0x876] = 4;
  }
  *(undefined8 *)(*(longlong *)pDVar1 + 0x18) = *(undefined8 *)(param_1 + 0x8f8);
  if (param_1[0x876] < 5) {
    param_1[0x876] = 5;
  }
  *(undefined8 *)(*(longlong *)pDVar1 + 0x20) = *(undefined8 *)(param_1 + 0x900);
  if (param_1[0x876] < 6) {
    param_1[0x876] = 6;
  }
  *(undefined8 *)(*(longlong *)pDVar1 + 0x28) = *(undefined8 *)(param_1 + 0x90c);
  pHandles = *(HANDLE **)pDVar1;
  uVar5 = MsgWaitForMultipleObjects(param_1[0x876],pHandles,0,0,0x1cff);
  do {
    if (uVar5 == 0xffffffff) {
LAB_180016334:
      DVar11 = GetLastError();
      return DVar11;
    }
    uVar15 = SUB81(pHandles,0);
    pDVar17 = param_1 + 0x85a;
    pDVar21 = param_1 + 0xbb2;
    if (((char)param_1[0x862] != '\0') &&
       (DVar11 = param_1[0x861], DVar6 = GetTickCount(), (int)(DVar11 - DVar6) < 6)) {
      *(undefined1 *)(param_1 + 0x862) = 0;
      FUN_180035770((longlong *)pDVar17);
    }
    FUN_180042e90((longlong *)pDVar21);
    if (uVar5 < 0x103) {
      if (uVar5 != 0x102) {
        switch((ulonglong)uVar5) {
        case 0:
          DVar11 = FUN_180035620((longlong *)pDVar17);
          if (DVar11 == 0) {
            pcVar2 = *(char **)(param_1 + 0x866);
            uVar7 = 0;
            uVar13 = *(ulonglong *)(param_1 + 0x868);
            uVar12 = 0;
            uVar18 = 0;
            uVar23 = 0;
            cVar3 = -2;
            bVar19 = pcVar2[4] & 1;
            iVar8 = 0;
            switch(*pcVar2) {
            case '\x04':
              bVar19 = 1;
            case '\x01':
            case '\x02':
            case '\x03':
              if ((*(ushort *)((longlong)param_1 + 0x218a) < 0x27) && (0x27 < uVar13)) {
                uVar18 = *(undefined8 *)(pcVar2 + 0x10);
                cVar3 = FUN_180016b80(param_1,pcVar2,(longlong)(pcVar2 + 0x28),uVar13 - 0x28);
              }
              else if (uVar13 < 0x30) {
                iVar8 = 0x18;
              }
              else {
                uVar18 = *(undefined8 *)(pcVar2 + 0x18);
                uVar23 = *(undefined4 *)(pcVar2 + 8);
                uVar12 = FUN_180016720(param_1,pcVar2,(longlong)(pcVar2 + 0x30),uVar13 - 0x30);
                cVar3 = (char)uVar12;
              }
              break;
            case '\x05':
              if (uVar13 < 0x10) {
                iVar8 = 0x18;
                uVar18 = uVar12;
              }
              else {
                uVar7 = FUN_180016be0((longlong)param_1,(longlong)pcVar2);
                cVar3 = (char)uVar7;
                uVar18 = uVar12;
              }
              break;
            case '\x06':
            case '\a':
              if (uVar13 < 0x20) {
                iVar8 = 0x18;
                uVar18 = uVar12;
                uVar23 = uVar7;
              }
              else {
                uVar18 = *(undefined8 *)(pcVar2 + 0x10);
                cVar3 = FUN_18001b450((longlong)param_1,(undefined4 *)pcVar2,
                                      (longlong)(pcVar2 + 0x20),uVar13 - 0x20);
                uVar23 = uVar7;
              }
              break;
            default:
              iVar8 = 0x16;
              uVar18 = uVar12;
              uVar23 = uVar7;
            }
            if ((bVar19 != 0) && (cVar3 != '\0')) {
              FUN_180016f10((longlong)param_1,uVar18,uVar23,cVar3);
            }
            if (iVar8 != 0) {
              FUN_1800355f0((longlong *)(param_1 + 0x85a));
            }
          }
          else if (DVar11 != 0x103) {
            FUN_1800355f0((longlong *)pDVar17);
          }
          break;
        case 1:
          FUN_180018230(param_1);
          FUN_180059610((longlong)param_1);
          if ((char)param_1[0x862] != '\0') {
            *(undefined1 *)(param_1 + 0x862) = 0;
            FUN_180035770((longlong *)pDVar17);
          }
          FUN_180042070((undefined8 *)(param_1 + 0x90e),'\0');
          break;
        case 2:
          uVar13 = FUN_18001af40((longlong)param_1,uVar15);
          if ((char)uVar13 != '\0') {
            FUN_1800166f0((longlong)param_1,-1,-1);
          }
          break;
        case 3:
          ResetEvent(*(HANDLE *)(param_1 + 0x8f8));
          if (DAT_1800858c0 != (code *)0x0) {
            psVar16 = *(short **)(param_1 + 0x8a0);
            psVar20 = psVar16 + (longlong)(int)param_1[0x8a2] * 0x10;
            for (; psVar16 < psVar20; psVar16 = psVar16 + 0x10) {
              local_res8[0] = 0;
              iVar8 = (*DAT_1800858c0)(*(undefined8 *)(psVar16 + 4),local_res8);
              if (((iVar8 == 0) && (local_res8[0] != 0)) && (local_res8[0] != *(int *)(psVar16 + 8))
                 ) {
                *(int *)(psVar16 + 8) = local_res8[0];
                *(uint *)(psVar16 + 10) =
                     (uint)*(ushort *)((longlong)param_1 + 0x119a) * local_res8[0];
                if ((char)psVar16[0xc] != '\0') {
                  FUN_1800166f0((longlong)param_1,-1,-1);
                }
                FUN_1800420f0((undefined8 *)(param_1 + 0x90e),psVar16);
              }
            }
          }
          break;
        case 4:
          WSAEnumNetworkEvents(*(undefined8 *)(param_1 + 0x8fe),*(undefined8 *)(param_1 + 0x900));
          if ((((byte)local_68.hwnd & 8) != 0) &&
             (s = accept(*(SOCKET *)(param_1 + 0x8fe),(sockaddr *)0x0,(int *)0x0),
             s != 0xffffffffffffffff)) {
            plVar14 = malloc(0x490);
            if ((plVar14 == (longlong *)0x0) ||
               (plVar14 = FUN_180037420(plVar14,(longlong)param_1,(longlong)(param_1 + 0x90e)),
               plVar14 == (longlong *)0x0)) {
              shutdown(s,2);
              closesocket(s);
            }
            else {
              uVar13 = FUN_180037ed0((longlong)plVar14,s);
              if ((char)uVar13 == '\0') {
                FUN_180037750(plVar14);
                free(plVar14);
              }
            }
          }
          break;
        case 5:
          BVar9 = GetOverlappedResult(*(HANDLE *)(param_1 + 0x902),(LPOVERLAPPED)(param_1 + 0x904),
                                      local_res10,0);
          ResetEvent(*(HANDLE *)(param_1 + 0x90c));
          if (BVar9 == 0) {
            DVar11 = GetLastError();
            if (DVar11 != 0x3e4) {
              CloseHandle(*(HANDLE *)(param_1 + 0x902));
LAB_180016193:
              FUN_180015b30((longlong)param_1);
            }
          }
          else {
            hObject = *(HANDLE *)(param_1 + 0x902);
            plVar14 = malloc(0x490);
            if ((plVar14 == (longlong *)0x0) ||
               (plVar14 = FUN_180037420(plVar14,(longlong)param_1,(longlong)(param_1 + 0x90e)),
               plVar14 == (longlong *)0x0)) {
              CloseHandle(hObject);
              FUN_180015b30((longlong)param_1);
            }
            else {
              bVar4 = FUN_1800379c0((longlong)plVar14,hObject);
              if (bVar4) goto LAB_180016193;
              FUN_180037750(plVar14);
              free(plVar14);
              FUN_180015b30((longlong)param_1);
            }
          }
          break;
        default:
          goto switchD_180015d79_default;
        }
      }
    }
    else {
switchD_180015d79_default:
      if (uVar5 < param_1[0x876]) {
        plVar14 = FUN_180041f60((undefined8 *)(param_1 + 0x90e),
                                *(longlong *)(*(longlong *)pDVar1 + (ulonglong)uVar5 * 8));
        if (plVar14 == (longlong *)0x0) {
          FUN_180003220((longlong *)pDVar1,uVar5);
        }
        else {
          FUN_180037900(plVar14);
        }
      }
      else {
        uVar10 = uVar5;
        if (uVar5 == param_1[0x876]) {
          BVar9 = PeekMessageW(&local_68,(HWND)0x0,0,0,1);
          if (BVar9 == 0) goto LAB_180015eb6;
          do {
            TranslateMessage(&local_68);
            if (CONCAT71(local_68.hwnd._1_7_,(byte)local_68.hwnd) == 0) {
              if (local_68.message == 0x10) {
                uVar22 = 0x4c7;
              }
              else if (local_68.message == 0xb1d4) {
                FUN_180017630((longlong)param_1,(uint)local_68.wParam);
              }
              else if (local_68.message == 0xb1d6) {
                FUN_180017700((longlong)param_1,
                              CONCAT44(local_68.wParam._4_4_,(uint)local_68.wParam));
              }
              else if ((local_68.message == 0xb1d7) &&
                      (plVar14 = FUN_1800430e0((longlong *)pDVar21,(uint)local_68.wParam),
                      plVar14 != (longlong *)0x0)) {
                FUN_180043210((longlong *)pDVar21,plVar14,(undefined1)local_68.lParam);
              }
            }
            DispatchMessageW(&local_68);
            BVar9 = PeekMessageW(&local_68,(HWND)0x0,0,0,1);
            uVar10 = uVar22;
          } while (BVar9 != 0);
        }
        uVar22 = uVar10;
        if (uVar10 != 0) {
          if (uVar5 != 0xffffffff) {
            return uVar10;
          }
          goto LAB_180016334;
        }
      }
    }
LAB_180015eb6:
    FUN_180035770((longlong *)(param_1 + 0x85a));
    if (*(HANDLE *)(param_1 + 0x85e) != (HANDLE)0xffffffffffffffff) {
      CloseHandle(*(HANDLE *)(param_1 + 0x85e));
      param_1[0x85e] = 0xffffffff;
      param_1[0x85f] = 0xffffffff;
    }
    FUN_1800421b0((undefined8 *)(param_1 + 0x90e));
    FUN_18001c2e0((longlong)param_1);
    if ((char)param_1[0x862] == '\0') {
      uVar5 = 0xffffffff;
    }
    else {
      DVar11 = GetTickCount();
      uVar5 = param_1[0x861] - DVar11;
      if ((int)uVar5 < 0) {
        uVar5 = 0;
      }
    }
    uVar10 = FUN_1800432b0((longlong)(param_1 + 0xbb2));
    plVar14 = FUN_180042260((longlong *)(param_1 + 0x90e));
    DVar11 = FUN_18001c2a0((longlong)param_1);
    pHandles = *(HANDLE **)pDVar1;
    if (uVar5 < uVar10) {
      uVar10 = uVar5;
    }
    uVar5 = (uint)plVar14;
    if (uVar10 < (uint)plVar14) {
      uVar5 = uVar10;
    }
    if (uVar5 < DVar11) {
      DVar11 = uVar5;
    }
    uVar5 = MsgWaitForMultipleObjects(param_1[0x876],pHandles,0,DVar11,0x1cff);
  } while( true );
}


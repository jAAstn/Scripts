// rea decompile_all
// name: FUN_180016490
// address: 0x180016490
// body: available
// range: 0x180016490-0x180016bb8 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


DWORD FUN_180016490(undefined2 *param_1)

{
  longlong *plVar1;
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
  undefined8 uVar11;
  SOCKET s;
  ulonglong uVar12;
  undefined8 *puVar13;
  longlong *plVar14;
  undefined1 uVar15;
  HANDLE *pHandles;
  short *psVar16;
  undefined8 uVar17;
  byte bVar18;
  short *psVar19;
  longlong *plVar20;
  uint uVar21;
  undefined4 uVar22;
  int local_res8 [2];
  DWORD local_res10 [2];
  tagMSG local_68;
  
  plVar1 = (longlong *)(param_1 + 0x10c0);
  uVar21 = 0;
  if (*(int *)(param_1 + 0x10c4) == 0) {
    *(undefined4 *)(param_1 + 0x10c4) = 1;
  }
  *(undefined8 *)*plVar1 = *(undefined8 *)(param_1 + 0x1084);
  if (*(uint *)(param_1 + 0x10c4) < 2) {
    *(undefined4 *)(param_1 + 0x10c4) = 2;
  }
  *(undefined8 *)(*plVar1 + 8) = *(undefined8 *)(param_1 + 0x1108);
  if (*(uint *)(param_1 + 0x10c4) < 3) {
    *(undefined4 *)(param_1 + 0x10c4) = 3;
  }
  *(undefined8 *)(*plVar1 + 0x10) = *(undefined8 *)(param_1 + 0x110c);
  if (*(uint *)(param_1 + 0x10c4) < 4) {
    *(undefined4 *)(param_1 + 0x10c4) = 4;
  }
  *(undefined8 *)(*plVar1 + 0x18) = *(undefined8 *)(param_1 + 0x11c8);
  if (*(uint *)(param_1 + 0x10c4) < 5) {
    *(undefined4 *)(param_1 + 0x10c4) = 5;
  }
  *(undefined8 *)(*plVar1 + 0x20) = *(undefined8 *)(param_1 + 0x11d8);
  if (*(uint *)(param_1 + 0x10c4) < 6) {
    *(undefined4 *)(param_1 + 0x10c4) = 6;
  }
  *(undefined8 *)(*plVar1 + 0x28) = *(undefined8 *)(param_1 + 0x11f0);
  pHandles = (HANDLE *)*plVar1;
  uVar5 = MsgWaitForMultipleObjects(*(DWORD *)(param_1 + 0x10c4),pHandles,0,0,0x1cff);
  do {
    if (uVar5 == 0xffffffff) {
LAB_180016b91:
      DVar6 = GetLastError();
      return DVar6;
    }
    uVar15 = SUB81(pHandles,0);
    plVar14 = (longlong *)(param_1 + 0x1080);
    plVar20 = (longlong *)(param_1 + 0x172c);
    if ((*(char *)(param_1 + 0x1090) != '\0') &&
       (iVar8 = *(int *)(param_1 + 0x108e), DVar6 = GetTickCount(), (int)(iVar8 - DVar6) < 6)) {
      *(undefined1 *)(param_1 + 0x1090) = 0;
      FUN_180036620(plVar14);
    }
    FUN_180044b60(plVar20);
    if (uVar5 < 0x103) {
      if (uVar5 != 0x102) {
        switch((ulonglong)uVar5) {
        case 0:
          DVar6 = FUN_1800364d0(plVar14);
          if (DVar6 == 0) {
            pcVar2 = *(char **)(param_1 + 0x10a4);
            uVar7 = 0;
            uVar12 = *(ulonglong *)(param_1 + 0x10a8);
            uVar11 = 0;
            uVar17 = 0;
            uVar22 = 0;
            cVar3 = -2;
            bVar18 = pcVar2[4] & 1;
            iVar8 = 0;
            switch(*pcVar2) {
            case '\x04':
              bVar18 = 1;
            case '\x01':
            case '\x02':
            case '\x03':
              if (uVar12 < 0x30) {
                iVar8 = 0x18;
              }
              else {
                uVar17 = *(undefined8 *)(pcVar2 + 0x18);
                uVar22 = *(undefined4 *)(pcVar2 + 8);
                uVar11 = FUN_180016fa0((longlong)param_1,pcVar2,(longlong)(pcVar2 + 0x30),
                                       uVar12 - 0x30);
                cVar3 = (char)uVar11;
              }
              break;
            case '\x05':
              if (uVar12 < 0x10) {
                iVar8 = 0x18;
                uVar17 = uVar11;
              }
              else {
                uVar17 = FUN_1800172e0((longlong)param_1,(longlong)pcVar2);
                cVar3 = (char)uVar17;
                uVar17 = uVar11;
              }
              break;
            case '\x06':
            case '\a':
              if (uVar12 < 0x20) {
                iVar8 = 0x18;
                uVar17 = uVar11;
                uVar22 = uVar7;
              }
              else {
                uVar17 = *(undefined8 *)(pcVar2 + 0x10);
                cVar3 = FUN_18001bb50((longlong)param_1,(undefined4 *)pcVar2,
                                      (longlong)(pcVar2 + 0x20),uVar12 - 0x20);
                uVar22 = uVar7;
              }
              break;
            default:
              iVar8 = 0x16;
              uVar17 = uVar11;
              uVar22 = uVar7;
            }
            if ((bVar18 != 0) && (cVar3 != '\0')) {
              FUN_1800175f0((longlong)param_1,uVar17,uVar22,cVar3);
            }
            if (iVar8 != 0) {
              FUN_1800364a0((longlong *)(param_1 + 0x1080));
            }
          }
          else if (DVar6 != 0x103) {
            FUN_1800364a0(plVar14);
          }
          break;
        case 1:
          FUN_180018910(param_1);
          FUN_18005ca30((longlong)param_1);
          if (*(char *)(param_1 + 0x1090) != '\0') {
            *(undefined1 *)(param_1 + 0x1090) = 0;
            FUN_180036620(plVar14);
          }
          FUN_180043ae0((longlong *)(param_1 + 0x11f4),'\0');
          break;
        case 2:
          uVar12 = FUN_18001b640((longlong)param_1,uVar15);
          if ((char)uVar12 != '\0') {
            FUN_180016f70((longlong)param_1,-1,-1);
          }
          break;
        case 3:
          ResetEvent(*(HANDLE *)(param_1 + 0x11c8));
          if (DAT_180089940 != (code *)0x0) {
            psVar16 = *(short **)(param_1 + 0x1118);
            psVar19 = psVar16 + (longlong)*(int *)(param_1 + 0x111c) * 0x10;
            for (; psVar16 < psVar19; psVar16 = psVar16 + 0x10) {
              local_res8[0] = 0;
              iVar8 = (*DAT_180089940)(*(undefined8 *)(psVar16 + 4),local_res8);
              if (((iVar8 == 0) && (local_res8[0] != 0)) && (local_res8[0] != *(int *)(psVar16 + 8))
                 ) {
                *(int *)(psVar16 + 8) = local_res8[0];
                *(uint *)(psVar16 + 10) = (uint)(ushort)param_1[0x8c9] * local_res8[0];
                if ((char)psVar16[0xc] != '\0') {
                  FUN_180016f70((longlong)param_1,-1,-1);
                }
                FUN_180043b70((longlong *)(param_1 + 0x11f4),psVar16);
              }
            }
          }
          break;
        case 4:
          WSAEnumNetworkEvents(*(undefined8 *)(param_1 + 0x11d4),*(undefined8 *)(param_1 + 0x11d8));
          if ((((byte)local_68.hwnd & 8) != 0) &&
             (s = accept(*(SOCKET *)(param_1 + 0x11d4),(sockaddr *)0x0,(int *)0x0),
             s != 0xffffffffffffffff)) {
            puVar13 = malloc(0x548);
            if ((puVar13 == (undefined8 *)0x0) ||
               (puVar13 = FUN_180038a10(puVar13,param_1,(longlong)(param_1 + 0x11f4)),
               puVar13 == (undefined8 *)0x0)) {
              shutdown(s,2);
              closesocket(s);
            }
            else {
              uVar12 = FUN_180039230((longlong)puVar13,s);
              if ((char)uVar12 == '\0') {
                (**(code **)*puVar13)(puVar13,1);
              }
            }
          }
          break;
        case 5:
          BVar9 = GetOverlappedResult(*(HANDLE *)(param_1 + 0x11dc),(LPOVERLAPPED)(param_1 + 0x11e0)
                                      ,local_res10,0);
          ResetEvent(*(HANDLE *)(param_1 + 0x11f0));
          if (BVar9 == 0) {
            DVar6 = GetLastError();
            if (DVar6 != 0x3e4) {
              CloseHandle(*(HANDLE *)(param_1 + 0x11dc));
LAB_1800169ee:
              FUN_1800163c0((longlong)param_1);
            }
          }
          else {
            hObject = *(HANDLE *)(param_1 + 0x11dc);
            puVar13 = malloc(0x548);
            if ((puVar13 == (undefined8 *)0x0) ||
               (plVar14 = FUN_180038a10(puVar13,param_1,(longlong)(param_1 + 0x11f4)),
               plVar14 == (longlong *)0x0)) {
              CloseHandle(hObject);
              FUN_1800163c0((longlong)param_1);
            }
            else {
              bVar4 = FUN_180038cf0(plVar14,(longlong)hObject);
              if (bVar4) goto LAB_1800169ee;
              (**(code **)*plVar14)(plVar14,1);
              FUN_1800163c0((longlong)param_1);
            }
          }
          break;
        default:
          goto switchD_180016609_default;
        }
      }
    }
    else {
switchD_180016609_default:
      if (uVar5 < *(uint *)(param_1 + 0x10c4)) {
        plVar14 = FUN_180043a20((longlong *)(param_1 + 0x11f4),
                                *(longlong *)(*plVar1 + (ulonglong)uVar5 * 8));
        if (plVar14 == (longlong *)0x0) {
          FUN_1800032e0(plVar1,uVar5);
        }
        else {
          FUN_180038c30(plVar14);
        }
      }
      else {
        uVar10 = uVar5;
        if (uVar5 == *(uint *)(param_1 + 0x10c4)) {
          BVar9 = PeekMessageW(&local_68,(HWND)0x0,0,0,1);
          if (BVar9 == 0) goto LAB_18001671c;
          do {
            TranslateMessage(&local_68);
            if (CONCAT71(local_68.hwnd._1_7_,(byte)local_68.hwnd) == 0) {
              if (local_68.message == 0x10) {
                uVar21 = 0x4c7;
              }
              else if (local_68.message == 0xb1d4) {
                FUN_180017ce0((longlong)param_1,(uint)local_68.wParam);
              }
              else if (local_68.message == 0xb1d6) {
                FUN_180017dc0((longlong)param_1,
                              CONCAT44(local_68.wParam._4_4_,(uint)local_68.wParam));
              }
              else if ((local_68.message == 0xb1d7) &&
                      (plVar14 = FUN_180044db0(plVar20,(uint)local_68.wParam),
                      plVar14 != (longlong *)0x0)) {
                FUN_180044ee0(plVar20,plVar14,(undefined1)local_68.lParam);
              }
            }
            DispatchMessageW(&local_68);
            BVar9 = PeekMessageW(&local_68,(HWND)0x0,0,0,1);
            uVar10 = uVar21;
          } while (BVar9 != 0);
        }
        uVar21 = uVar10;
        if (uVar10 != 0) {
          if (uVar5 != 0xffffffff) {
            return uVar10;
          }
          goto LAB_180016b91;
        }
      }
    }
LAB_18001671c:
    FUN_180036620((longlong *)(param_1 + 0x1080));
    if (*(HANDLE *)(param_1 + 0x1088) != (HANDLE)0xffffffffffffffff) {
      CloseHandle(*(HANDLE *)(param_1 + 0x1088));
      *(undefined8 *)(param_1 + 0x1088) = 0xffffffffffffffff;
    }
    FUN_180043c80((longlong *)(param_1 + 0x11f4));
    FUN_18001ca50((longlong)param_1);
    if (*(char *)(param_1 + 0x1090) == '\0') {
      uVar5 = 0xffffffff;
    }
    else {
      DVar6 = GetTickCount();
      uVar5 = *(int *)(param_1 + 0x108e) - DVar6;
      if ((int)uVar5 < 0) {
        uVar5 = 0;
      }
    }
    uVar10 = FUN_180044f80((longlong)(param_1 + 0x172c));
    plVar14 = FUN_180043db0((longlong *)(param_1 + 0x11f4));
    DVar6 = FUN_18001ca10((longlong)param_1);
    pHandles = (HANDLE *)*plVar1;
    if (uVar5 < uVar10) {
      uVar10 = uVar5;
    }
    uVar5 = (uint)plVar14;
    if (uVar10 < (uint)plVar14) {
      uVar5 = uVar10;
    }
    if (uVar5 < DVar6) {
      DVar6 = uVar5;
    }
    uVar5 = MsgWaitForMultipleObjects(*(DWORD *)(param_1 + 0x10c4),pHandles,0,DVar6,0x1cff);
  } while( true );
}


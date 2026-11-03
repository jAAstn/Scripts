// rea decompile_all
// name: FUN_18005c0f0
// address: 0x18005c0f0
// body: available
// range: 0x18005c0f0-0x18005c528 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_18005c0f0(longlong param_1,byte *param_2,uint param_3,char param_4)

{
  int *piVar1;
  longlong *plVar2;
  longlong lVar3;
  longlong lVar4;
  uint uVar5;
  LSTATUS LVar6;
  longlong *plVar7;
  ushort uVar8;
  undefined8 uVar9;
  byte bVar10;
  uint uVar12;
  ushort uVar13;
  longlong *plVar14;
  ulonglong _Size;
  longlong *plVar15;
  char cVar16;
  HKEY local_res8;
  byte *local_res10;
  WCHAR local_a8 [6];
  undefined4 uStack_9c;
  undefined2 local_98;
  WCHAR local_90 [6];
  undefined4 uStack_84;
  undefined2 local_80;
  undefined **local_78;
  byte *local_70;
  ulonglong local_68;
  byte local_60 [40];
  byte bVar11;
  
  local_98 = 0;
  local_80 = 0;
  local_70 = local_60;
  local_a8[0] = L'l';
  local_a8[1] = L'g';
  local_a8[2] = L'f';
  local_a8[3] = L'g';
  stack0xffffffffffffff60 = 0x300030002e0066;
  local_78 = AutoBuffer<30>::vftable;
  _Size = (ulonglong)param_3;
  local_res8 = (HKEY)0x0;
  builtin_memcpy(local_90,L"lgasa.",0xc);
  uStack_84 = 0x300030;
  local_68 = 0x1e;
  local_res10 = param_2;
  if ((*(char *)(param_1 + 100) == '\x06') &&
     (LVar6 = RegCreateKeyExW((HKEY)0xffffffff80000001,L"SOFTWARE\\DownloadManager\\SpecialData",0,
                              (LPWSTR)0x0,0,0xf003f,(LPSECURITY_ATTRIBUTES)0x0,&local_res8,
                              (LPDWORD)0x0), lVar4 = DAT_1800898c0, LVar6 == 0)) {
    if (param_4 == '\0') {
      if (*(char *)(param_1 + 0x65) < '\x01') goto LAB_18005c4ba;
      thunk_FUN_18000fca0((short *)&uStack_9c,(int)*(char *)(param_1 + 0x65));
    }
    else {
      plVar15 = (longlong *)(DAT_1800898c0 + 0x2098);
      cVar16 = '\0';
      uVar12 = 0;
      plVar7 = (longlong *)*plVar15;
      uVar5 = uVar12;
      if ((plVar7 != plVar15) && (uVar5 = 0, plVar7 != (longlong *)0x0)) {
        do {
          bVar10 = *(byte *)((longlong)plVar7 + 0x65);
          if (*(short *)((longlong)plVar7 + 0x66) == *(short *)(param_1 + 0x66)) {
            if (plVar7[2] != 0) {
              lVar3 = *plVar7;
              plVar15 = (longlong *)plVar7[1];
              *plVar15 = lVar3;
              *(longlong **)(lVar3 + 8) = plVar15;
              plVar7[2] = 0;
              piVar1 = (int *)(lVar4 + 0x20a8);
              *piVar1 = *piVar1 + -1;
              if (*(undefined8 **)((longlong)plVar7 + 0x4c) != &DAT_180089844) {
                free((void *)((longlong)*(undefined8 **)((longlong)plVar7 + 0x4c) + -4));
              }
              if (*(undefined8 **)((longlong)plVar7 + 0x34) != &DAT_180089844) {
                free(*(undefined8 **)((longlong)plVar7 + 0x34));
              }
              if (*(undefined8 **)((longlong)plVar7 + 0x1c) != &DAT_180089844) {
                free(*(undefined8 **)((longlong)plVar7 + 0x1c));
              }
              free(plVar7);
            }
            goto LAB_18005c2f8;
          }
          if (bVar10 == 0) {
            cVar16 = cVar16 + '\x01';
          }
          else {
            uVar12 = uVar12 | 1 << ((int)(char)bVar10 & 0x1fU);
          }
          plVar14 = (longlong *)*plVar7;
          uVar5 = uVar12;
        } while ((plVar14 != (longlong *)plVar7[2]) &&
                (plVar7 = plVar14, plVar14 != (longlong *)0x0));
      }
      uVar12 = uVar5;
      bVar11 = 0;
      bVar10 = 0;
      if (*(int *)(DAT_1800898c0 + 0x20a8) - (int)cVar16 < 9) {
LAB_18005c300:
        do {
          bVar10 = bVar11 + 1;
          bVar11 = bVar10;
        } while ((uVar12 >> (bVar10 & 0x1f) & 1) != 0);
      }
      else {
        do {
          plVar7 = (longlong *)*plVar15;
          if ((plVar7 == plVar15) || (plVar14 = (longlong *)0x0, plVar7 == (longlong *)0x0)) break;
          do {
            if ('\0' < *(char *)((longlong)plVar7 + 0x65)) {
              if (plVar14 != (longlong *)0x0) {
                uVar8 = *(ushort *)(plVar7 + 0xd);
                if (*(ushort *)(plVar7 + 0xd) <= *(ushort *)((longlong)plVar7 + 0x6a)) {
                  uVar8 = *(ushort *)((longlong)plVar7 + 0x6a);
                }
                uVar13 = *(ushort *)(plVar14 + 0xd);
                if (*(ushort *)(plVar14 + 0xd) <= *(ushort *)((longlong)plVar14 + 0x6a)) {
                  uVar13 = *(ushort *)((longlong)plVar14 + 0x6a);
                }
                if (uVar13 <= uVar8) goto LAB_18005c289;
              }
              plVar14 = plVar7;
            }
LAB_18005c289:
            plVar2 = (longlong *)*plVar7;
          } while ((plVar2 != (longlong *)plVar7[2]) && (plVar7 = plVar2, plVar2 != (longlong *)0x0)
                  );
          if (plVar14 == (longlong *)0x0) break;
          bVar11 = *(byte *)((longlong)plVar14 + 0x65);
          cVar16 = cVar16 + '\x01';
          uVar12 = uVar12 & ~(1 << ((int)(char)bVar11 & 0x1fU));
          *(undefined1 *)((longlong)plVar14 + 0x65) = 0;
          thunk_FUN_18000fca0((short *)&uStack_9c,(int)(char)bVar11);
          uStack_84 = uStack_9c;
          RegDeleteValueW(local_res8,local_a8);
          RegDeleteValueW(local_res8,local_90);
          bVar10 = 0;
          if ((char)bVar11 < '\n') {
            bVar10 = bVar11;
          }
        } while (8 < *(int *)(lVar4 + 0x20a8) - (int)cVar16);
LAB_18005c2f8:
        bVar11 = 0;
        if (bVar10 == 0) goto LAB_18005c300;
      }
      *(byte *)(param_1 + 0x65) = bVar10;
      thunk_FUN_18000fca0((short *)&uStack_9c,(int)(char)bVar10);
      param_2 = local_res10;
    }
    FUN_180003a80(local_70,(byte *)(param_1 + 100),(ulonglong)*(ushort *)(param_1 + 0x18),'\0');
    LVar6 = RegSetValueExW(local_res8,local_a8,0,3,local_70,(uint)*(ushort *)(param_1 + 0x18));
    if (LVar6 == 0) {
      if ((param_2 != (byte *)0x0) && (param_3 != 0)) {
        if (local_68 < _Size) {
          if ((code *)local_78[1] == FUN_180005da0) {
            if (local_70 != (byte *)0x0) {
              free(local_70);
            }
          }
          else {
            (*(code *)local_78[1])(&local_78,0);
          }
          local_70 = malloc(_Size);
          local_68 = 0;
          if (local_70 != (byte *)0x0) {
            local_68 = _Size;
          }
        }
        if (local_70 != (byte *)0x0) {
          FUN_180003a80(local_70,param_2,_Size,'\0');
          uStack_84 = uStack_9c;
          RegSetValueExW(local_res8,local_90,0,3,local_70,param_3);
        }
      }
      if (param_4 != '\0') {
        FUN_18001a8c0(DAT_1800898c0,'\x01');
      }
      uVar9 = 1;
      goto LAB_18005c4bc;
    }
  }
LAB_18005c4ba:
  uVar9 = 0;
LAB_18005c4bc:
  if (local_70 == local_60) {
    local_70 = (byte *)0x0;
  }
  local_78 = MemBuffer::vftable;
  if (local_70 != (byte *)0x0) {
    free(local_70);
  }
  if (local_res8 != (HKEY)0x0) {
    RegCloseKey(local_res8);
  }
  return uVar9;
}


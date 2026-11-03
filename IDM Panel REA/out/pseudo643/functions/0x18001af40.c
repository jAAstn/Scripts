// rea decompile_all
// name: FUN_18001af40
// address: 0x18001af40
// body: available
// range: 0x18001af40-0x18001b2ea inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_18001af40(longlong param_1,longlong *param_2,ushort param_3)

{
  wchar_t *pwVar1;
  longlong lVar2;
  ulonglong uVar3;
  LSTATUS LVar4;
  uint uVar5;
  ulonglong *puVar6;
  void *pvVar7;
  ulonglong uVar8;
  LPCWSTR lpSubKey;
  undefined8 uVar9;
  int iVar10;
  ulonglong uVar11;
  LPCWSTR lpData;
  int iVar12;
  uint local_res10 [2];
  ushort local_res18;
  HKEY local_res20;
  HKEY local_68;
  uint local_60 [2];
  LPCWSTR local_58;
  int local_50;
  uint local_4c;
  undefined2 local_48;
  
  local_68 = (HKEY)0x0;
  local_res20 = (HKEY)0x0;
  local_res18 = param_3;
  puVar6 = (ulonglong *)FUN_18000efe0(local_60,param_2,'\0');
  lVar2 = *param_2;
  local_48 = 0x1ff;
  uVar3 = *puVar6;
  uVar11 = uVar3 >> 0x20;
  iVar10 = (int)(uVar3 >> 0x20);
  if (iVar10 < 1) {
LAB_18001b294:
    lpSubKey = (LPCWSTR)&DAT_180089844;
  }
  else {
    local_4c = iVar10 * 2 + 0x20;
    pvVar7 = malloc((ulonglong)(iVar10 * 2 + 0x24));
    lpSubKey = (LPCWSTR)((longlong)pvVar7 + 4);
    if (pvVar7 == (void *)0x0) {
      lpSubKey = (LPCWSTR)0x0;
    }
    local_58 = lpSubKey;
    if (lpSubKey == (LPCWSTR)0x0) goto LAB_18001b294;
    lpSubKey[uVar11] = L'\0';
    local_50 = iVar10;
    memcpy(lpSubKey,(void *)(lVar2 + (uVar3 & 0xffffffff) * 2),(ulonglong)(uint)(iVar10 * 2));
    LVar4 = RegCreateKeyExW((HKEY)0xffffffff80000001,L"SOFTWARE\\DownloadManager\\IDMBI",0,
                            (LPWSTR)0x0,0,4,(LPSECURITY_ATTRIBUTES)0x0,&local_68,(LPDWORD)0x0);
    if ((LVar4 == 0) &&
       (LVar4 = RegCreateKeyExW(local_68,lpSubKey,0,(LPWSTR)0x0,0,0xf003f,(LPSECURITY_ATTRIBUTES)0x0
                                ,&local_res20,(LPDWORD)0x0), LVar4 == 0)) {
      pwVar1 = (wchar_t *)(param_1 + 0x1318);
      uVar8 = FUN_18000f660((ulonglong *)&local_58,pwVar1);
      if ((char)uVar8 != '\0') {
        if (local_res20 != (HKEY)0x0) {
          local_res10[0] = (uint)param_3;
          RegSetValueExW(local_res20,L"webext",0,4,(BYTE *)local_res10,4);
        }
        uVar9 = 1;
        goto LAB_18001b2a0;
      }
      uVar8 = FUN_18000f660((ulonglong *)&local_58,(wchar_t *)(param_1 + 0x1330));
      if ((((char)uVar8 == '\0') &&
          (uVar8 = FUN_18000f660((ulonglong *)&local_58,(wchar_t *)(param_1 + 0x1348)),
          (char)uVar8 == '\0')) && (local_res20 != (HKEY)0x0)) {
        FUN_1800099f0(&local_58,param_2);
        lpData = local_58;
        iVar12 = local_50;
        if (local_50 == 0) {
          if (iVar10 != 0 && -1 < (longlong)uVar3) {
            uVar5 = iVar10 * 2 + 2;
            if ((uVar5 <= local_4c) || (uVar5 = FUN_180007a20(&local_58,uVar5), uVar5 != 0)) {
              lpData = local_58;
              local_58[uVar11] = L'\0';
              memcpy(local_58,lpSubKey,(ulonglong)(uint)(iVar10 * 2));
              iVar12 = iVar10;
              goto LAB_18001b15b;
            }
          }
          *local_58 = L'\0';
          lpData = local_58;
          iVar12 = 0;
        }
LAB_18001b15b:
        RegSetValueExW(local_res20,L"name",0,1,(BYTE *)lpData,iVar12 * 2 + 2);
        local_res10[0] = 1;
        RegSetValueExW(local_res20,L"int",0,4,(BYTE *)local_res10,4);
        local_res10[0] = (uint)local_res18;
        RegSetValueExW(local_res20,L"webext",0,4,(BYTE *)local_res10,4);
        if ((*(int *)(param_1 + 0x1320) != 0) &&
           ((uVar5 = *(int *)(param_1 + 0x1320) * 2 + 4, uVar5 <= *(uint *)(param_1 + 0x1324) ||
            (uVar5 = FUN_180007a20((undefined8 *)pwVar1,uVar5), uVar5 != 0)))) {
          *(undefined2 *)(*(longlong *)pwVar1 + (ulonglong)*(uint *)(param_1 + 0x1320) * 2) = 0x7c;
          *(int *)(param_1 + 0x1320) = *(int *)(param_1 + 0x1320) + 1;
          *(undefined2 *)(*(longlong *)pwVar1 + (ulonglong)*(uint *)(param_1 + 0x1320) * 2) = 0;
        }
        if (iVar10 != 0 && -1 < (longlong)uVar3) {
          uVar5 = iVar10 * 2 + (*(int *)(param_1 + 0x1320) + 1) * 2;
          if ((uVar5 <= *(uint *)(param_1 + 0x1324)) ||
             (uVar5 = FUN_180007a20((undefined8 *)pwVar1,uVar5), uVar5 != 0)) {
            pvVar7 = (void *)(*(longlong *)pwVar1 + (ulonglong)*(uint *)(param_1 + 0x1320) * 2);
            *(uint *)(param_1 + 0x1320) = *(uint *)(param_1 + 0x1320) + iVar10;
            *(undefined2 *)((longlong)pvVar7 + uVar11 * 2) = 0;
            memcpy(pvVar7,lpSubKey,(ulonglong)(uint)(iVar10 * 2));
          }
        }
        FUN_18001a8c0(param_1,'\x01');
        uVar9 = 1;
        if (lpData != (LPCWSTR)&DAT_180089844) {
          free(lpData + -2);
        }
        goto LAB_18001b2a0;
      }
    }
  }
  uVar9 = 0;
LAB_18001b2a0:
  if (lpSubKey != (LPCWSTR)&DAT_180089844) {
    free(lpSubKey + -2);
  }
  if (local_res20 != (HKEY)0x0) {
    RegCloseKey(local_res20);
  }
  if (local_68 != (HKEY)0x0) {
    RegCloseKey(local_68);
  }
  return uVar9;
}


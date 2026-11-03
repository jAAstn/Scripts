// rea decompile_all
// name: FUN_18001aac0
// address: 0x18001aac0
// body: available
// range: 0x18001aac0-0x18001af3d inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


/* WARNING: Function: __chkstk replaced with injection: alloca_probe */

bool FUN_18001aac0(longlong param_1,longlong param_2,longlong *param_3)

{
  LPCWSTR pWVar1;
  LSTATUS LVar2;
  uint uVar3;
  ulonglong *puVar4;
  void *pvVar5;
  ulonglong uVar6;
  wchar_t *pwVar7;
  undefined8 *puVar8;
  int iVar9;
  ulonglong uVar10;
  int iVar11;
  longlong lVar12;
  longlong *plVar13;
  LPCWSTR lpSubKey;
  LPCWSTR lpData;
  bool bVar14;
  char local_res18 [8];
  uint local_res20 [2];
  LPCWSTR local_1008;
  undefined8 local_1000;
  undefined2 local_ff8;
  HKEY local_ff0;
  HKEY local_fe8 [2];
  wchar_t local_fd8 [1996];
  undefined8 uStack_40;
  
  uStack_40 = 0x18001aae7;
  uVar10 = 0;
  local_fe8[0] = (HKEY)0x0;
  local_ff0 = (HKEY)0x0;
  puVar4 = (ulonglong *)FUN_18000efe0((uint *)local_res18,param_3,'\0');
  lVar12 = *param_3;
  local_ff8 = 0x1ff;
  uVar6 = *puVar4;
  iVar9 = (int)(uVar6 >> 0x20);
  if (iVar9 < 1) {
LAB_18001ab7b:
    local_1008 = (LPCWSTR)&DAT_180089844;
    lpSubKey = (LPCWSTR)&DAT_180089844;
    local_1000 = 0;
  }
  else {
    local_1000._4_4_ = iVar9 * 2 + 0x20;
    pvVar5 = malloc((ulonglong)(iVar9 * 2 + 0x24));
    lpSubKey = (LPCWSTR)((longlong)pvVar5 + 4);
    if (pvVar5 == (void *)0x0) {
      lpSubKey = (LPCWSTR)0x0;
    }
    if (lpSubKey == (LPCWSTR)0x0) goto LAB_18001ab7b;
    local_1000 = CONCAT44(local_1000._4_4_,iVar9);
    lpSubKey[uVar6 >> 0x20] = L'\0';
    local_1008 = lpSubKey;
    memcpy(lpSubKey,(void *)(lVar12 + (uVar6 & 0xffffffff) * 2),(ulonglong)(uint)(iVar9 * 2));
    uVar10 = uVar6 >> 0x20;
  }
  bVar14 = true;
  iVar9 = (int)uVar10;
  if (iVar9 != 0) {
    uVar6 = FUN_18000f660((ulonglong *)&local_1008,(wchar_t *)(param_1 + 0x1318));
    if ((char)uVar6 != '\0') goto LAB_18001aef0;
    uVar6 = FUN_18000f660((ulonglong *)&local_1008,(wchar_t *)(param_1 + 0x1330));
    if (((char)uVar6 == '\0') &&
       (uVar6 = FUN_18000f660((ulonglong *)&local_1008,(wchar_t *)(param_1 + 0x1348)),
       (char)uVar6 == '\0')) {
      uVar6 = FUN_18000f660((ulonglong *)&local_1008,(wchar_t *)(param_1 + 0x1390));
      local_res18[0] = (char)uVar6;
      if (((local_res18[0] != '\0') || (*(char *)(param_1 + 0x11ba) != '\0')) &&
         ((LVar2 = RegCreateKeyExW((HKEY)0xffffffff80000001,L"SOFTWARE\\DownloadManager\\IDMBI",0,
                                   (LPWSTR)0x0,0,4,(LPSECURITY_ATTRIBUTES)0x0,local_fe8,(LPDWORD)0x0
                                  ), LVar2 == 0 &&
          (LVar2 = RegCreateKeyExW(local_fe8[0],lpSubKey,0,(LPWSTR)0x0,0,0xf003f,
                                   (LPSECURITY_ATTRIBUTES)0x0,&local_ff0,(LPDWORD)0x0), LVar2 == 0))
         )) {
        FUN_1800099f0(&local_1008,param_3);
        lpData = local_1008;
        iVar11 = (int)local_1000;
        if ((int)local_1000 == 0) {
          if (0 < iVar9) {
            uVar3 = iVar9 * 2 + 2;
            if ((uVar3 <= local_1000._4_4_) ||
               (uVar3 = FUN_180007a20(&local_1008,uVar3), uVar3 != 0)) {
              lpData = local_1008;
              local_1008[uVar10] = L'\0';
              memcpy(local_1008,lpSubKey,(ulonglong)(uint)(iVar9 * 2));
              iVar11 = iVar9;
              goto LAB_18001acfc;
            }
          }
          *local_1008 = L'\0';
          lpData = local_1008;
          iVar11 = 0;
        }
LAB_18001acfc:
        RegSetValueExW(local_ff0,L"name",0,1,(BYTE *)lpData,iVar11 * 2 + 2);
        if (local_res18[0] == '\0') {
          puVar8 = (undefined8 *)(param_2 + 0x10);
          if (*(int *)(param_2 + 0x18) == 0) {
            puVar8 = (undefined8 *)
                     ((longlong)*(int *)(*(longlong *)(param_2 + 8) + 8) + 0x70 + param_2);
          }
          local_1008 = (LPCWSTR)&DAT_180089844;
          local_1000 = 0;
          local_ff8 = 0xff;
          FUN_180007aa0((longlong *)&local_1008,(LPCWSTR)*puVar8,*(uint *)(puVar8 + 1),
                        *(byte *)(puVar8 + 2),0);
          pwVar7 = (wchar_t *)FUN_180008730(0x4000002);
          pWVar1 = local_1008;
          FUN_180015600(local_fd8,2000,pwVar7,lpData);
          local_res20[0] = MessageBoxW((HWND)0x0,local_fd8,L"Internet Download Manager",0x50024);
          bVar14 = local_res20[0] == 6;
          if (pWVar1 != (LPCWSTR)&DAT_180089844) {
            free(pWVar1 + -2);
          }
        }
        local_res20[0] = (uint)bVar14;
        RegSetValueExW(local_ff0,L"int",0,4,(BYTE *)local_res20,4);
        lVar12 = 0x1318;
        if (bVar14 == false) {
          lVar12 = 0x1330;
        }
        plVar13 = (longlong *)(lVar12 + param_1);
        if (((int)plVar13[1] != 0) &&
           ((uVar3 = (int)plVar13[1] * 2 + 4, uVar3 <= *(uint *)((longlong)plVar13 + 0xc) ||
            (uVar3 = FUN_180007a20(plVar13,uVar3), uVar3 != 0)))) {
          *(undefined2 *)(*plVar13 + (ulonglong)*(uint *)(plVar13 + 1) * 2) = 0x7c;
          *(int *)(plVar13 + 1) = (int)plVar13[1] + 1;
          *(undefined2 *)(*plVar13 + (ulonglong)*(uint *)(plVar13 + 1) * 2) = 0;
        }
        if (0 < iVar9) {
          uVar3 = iVar9 * 2 + ((int)plVar13[1] + 1) * 2;
          if ((uVar3 <= *(uint *)((longlong)plVar13 + 0xc)) ||
             (uVar3 = FUN_180007a20(plVar13,uVar3), uVar3 != 0)) {
            pvVar5 = (void *)(*plVar13 + (ulonglong)*(uint *)(plVar13 + 1) * 2);
            *(uint *)(plVar13 + 1) = iVar9 + *(uint *)(plVar13 + 1);
            *(undefined2 *)((longlong)pvVar5 + uVar10 * 2) = 0;
            memcpy(pvVar5,lpSubKey,(ulonglong)(uint)(iVar9 * 2));
          }
        }
        FUN_18001a8c0(param_1,'\x01');
        if (lpData != (LPCWSTR)&DAT_180089844) {
          free(lpData + -2);
        }
        goto LAB_18001aef0;
      }
    }
  }
  bVar14 = false;
LAB_18001aef0:
  if (lpSubKey != (LPCWSTR)&DAT_180089844) {
    free(lpSubKey + -2);
  }
  if (local_ff0 != (HKEY)0x0) {
    RegCloseKey(local_ff0);
  }
  if (local_fe8[0] != (HKEY)0x0) {
    RegCloseKey(local_fe8[0]);
  }
  return bVar14;
}


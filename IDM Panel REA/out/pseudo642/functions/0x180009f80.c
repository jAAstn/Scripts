// rea decompile_all
// name: FUN_180009f80
// address: 0x180009f80
// body: available
// range: 0x180009f80-0x18000a31c inclusive
// range: 0x18000a320-0x18000a36c inclusive
// range: 0x18000a370-0x18000a5a3 inclusive
// non_contiguous: true
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


/* WARNING: Removing unreachable block (ram,0x00018000a57b) */
/* WARNING: Removing unreachable block (ram,0x00018000a580) */
/* WARNING: Type propagation algorithm not settling */

int * FUN_180009f80(int *param_1,byte *param_2,byte *param_3,longlong param_4,int param_5,
                   int param_6,char param_7)

{
  byte bVar1;
  uint uVar2;
  bool bVar3;
  int iVar4;
  size_t sVar5;
  byte *pbVar6;
  byte *pbVar7;
  byte *pbVar8;
  byte *pbVar9;
  int iVar10;
  bool bVar11;
  int local_res10;
  byte bStack0000000000000040;
  int local_1e0;
  
  sVar5 = strlen((char *)param_2);
  pbVar8 = param_3 + param_4;
  bStack0000000000000040 = *param_2;
  local_1e0 = 0;
  bVar11 = param_5 == 0;
  iVar10 = 0;
  local_res10 = 0;
  pbVar7 = param_3;
  bVar3 = bVar11;
  do {
    if (pbVar8 + -(ulonglong)((int)sVar5 + 3) < pbVar7) break;
    bVar1 = *pbVar7;
    switch(bVar1) {
    case 0x22:
    case 0x27:
    case 0x60:
      pbVar6 = pbVar7 + 1;
      pbVar9 = pbVar6;
      while ((pbVar7 = pbVar9, pbVar7 < pbVar8 && (*pbVar7 != bVar1))) {
        pbVar9 = pbVar7 + 1;
        if (*pbVar7 == 0x5c) {
          pbVar9 = pbVar7 + 2;
        }
      }
      if (!bVar11) goto LAB_18000a163;
      if (((longlong)pbVar7 - (longlong)pbVar6 != (sVar5 & 0xffffffff)) ||
         (iVar4 = strncmp((char *)param_2,(char *)pbVar6,sVar5 & 0xffffffff), iVar4 != 0))
      goto LAB_18000a160;
      pbVar7 = pbVar7 + 1;
      pbVar9 = pbVar7;
      goto joined_r0x00018000a18b;
    case 0x23:
    case 0x24:
    case 0x25:
    case 0x26:
    case 0x28:
    case 0x29:
    case 0x2a:
    case 0x2b:
    case 0x2d:
    case 0x2e:
    case 0x2f:
    case 0x30:
    case 0x31:
    case 0x32:
    case 0x33:
    case 0x34:
    case 0x35:
    case 0x36:
    case 0x37:
    case 0x38:
    case 0x39:
    case 0x3a:
    case 0x3b:
    case 0x3c:
    case 0x3d:
    case 0x3e:
    case 0x3f:
    case 0x40:
    case 0x41:
    case 0x42:
    case 0x43:
    case 0x44:
    case 0x45:
    case 0x46:
    case 0x47:
    case 0x48:
    case 0x49:
    case 0x4a:
    case 0x4b:
    case 0x4c:
    case 0x4d:
    case 0x4e:
    case 0x4f:
    case 0x50:
    case 0x51:
    case 0x52:
    case 0x53:
    case 0x54:
    case 0x55:
    case 0x56:
    case 0x57:
    case 0x58:
    case 0x59:
    case 0x5a:
    case 0x5c:
    case 0x5e:
    case 0x5f:
    case 0x61:
    case 0x62:
    case 99:
    case 100:
    case 0x65:
    case 0x66:
    case 0x67:
    case 0x68:
    case 0x69:
    case 0x6a:
    case 0x6b:
    case 0x6c:
    case 0x6d:
    case 0x6e:
    case 0x6f:
    case 0x70:
    case 0x71:
    case 0x72:
    case 0x73:
    case 0x74:
    case 0x75:
    case 0x76:
    case 0x77:
    case 0x78:
    case 0x79:
    case 0x7a:
    case 0x7c:
      break;
    case 0x2c:
      goto switchD_18000a05d_caseD_2c;
    case 0x5b:
    case 0x7b:
      iVar10 = iVar10 + 1;
      local_res10 = iVar10;
      if ((param_5 <= iVar10) && (iVar10 <= param_6)) {
        bVar11 = true;
        bVar3 = true;
        goto LAB_18000a163;
      }
      bVar3 = false;
      goto switchD_18000a05d_caseD_2c;
    case 0x5d:
    case 0x7d:
      local_res10 = iVar10 + -1;
      iVar10 = local_res10;
      if ((local_res10 < param_5) || (param_6 < local_res10)) {
        bVar3 = false;
      }
      else {
        bVar3 = true;
      }
      goto LAB_18000a160;
    }
    if ((bVar11) && (iVar10 = local_res10, ((&DAT_18006a4d0)[(ulonglong)bVar1 * 4] & 1) == 0)) {
      if (bVar1 == bStack0000000000000040) {
        iVar4 = strncmp((char *)param_2,(char *)pbVar7,sVar5 & 0xffffffff);
        if (iVar4 == 0) {
          pbVar7 = pbVar7 + (sVar5 & 0xffffffff);
          pbVar9 = pbVar7;
          goto joined_r0x00018000a18b;
        }
      }
LAB_18000a160:
      bVar11 = false;
    }
LAB_18000a163:
    pbVar7 = pbVar7 + 1;
  } while (-1 < iVar10);
  param_1[0] = 0;
  param_1[1] = 0;
  *(undefined1 *)(param_1 + 2) = 0;
  param_1[3] = 0;
  param_1[4] = 0;
  param_1[5] = 0;
  do {
    bVar11 = local_1e0 != 0;
    local_1e0 = local_1e0 + -1;
  } while (bVar11);
  return param_1;
switchD_18000a05d_caseD_2c:
  bVar11 = bVar3;
  bVar3 = bVar11;
  goto LAB_18000a163;
joined_r0x00018000a18b:
  if (pbVar8 <= pbVar7) goto LAB_18000a1b6;
  if (((&DAT_18006a4d0)[(ulonglong)*pbVar7 * 4] & 1) == 0) {
    if ((-1 < (int)pbVar7 - (int)pbVar9) && (pbVar9 = pbVar7 + 1, *pbVar7 == 0x3a))
    goto joined_r0x00018000a1ef;
    goto LAB_18000a1b6;
  }
  pbVar7 = pbVar7 + 1;
  goto joined_r0x00018000a18b;
joined_r0x00018000a1ef:
  if (pbVar8 <= pbVar9) {
LAB_18000a1b6:
    param_1[0] = 0;
    param_1[1] = 0;
    param_1[3] = 0;
    param_1[4] = 0;
    *(undefined1 *)(param_1 + 2) = 0xff;
    param_1[5] = 0;
    do {
      bVar11 = local_1e0 != 0;
      local_1e0 = local_1e0 + -1;
    } while (bVar11);
    return param_1;
  }
  bVar1 = *pbVar9;
  uVar2 = *(uint *)(&DAT_18006a4d0 + (ulonglong)bVar1 * 4);
  if ((uVar2 & 1) == 0) {
    if (-1 < (int)pbVar9 - (int)(pbVar7 + 1)) {
      pbVar7 = (byte *)((longlong)pbVar9 + 1);
      if ((uVar2 >> 9 & 1) != 0) {
        pbVar6 = pbVar7;
        iVar4 = 0;
        if ('\x02' < param_7) {
          param_1[0] = 0;
          param_1[1] = 0;
          *(undefined1 *)(param_1 + 2) = 0xfe;
          param_1[3] = 0;
          param_1[4] = 0;
          param_1[5] = 0;
          do {
            bVar11 = local_1e0 != 0;
            local_1e0 = local_1e0 + -1;
          } while (bVar11);
          return param_1;
        }
        goto joined_r0x00018000a254;
      }
      if ((uVar2 & 0xe) != 0) {
        if (('\0' < param_7) && (param_7 != '\x04')) {
          param_1[0] = 0;
          param_1[1] = 0;
          param_1[3] = 0;
          param_1[4] = 0;
          *(undefined1 *)(param_1 + 2) = 0xfe;
          param_1[5] = 0;
          do {
            bVar11 = local_1e0 != 0;
            local_1e0 = local_1e0 + -1;
          } while (bVar11);
          return param_1;
        }
        goto LAB_18000a320;
      }
      if ((uVar2 & 0xd0) != 0) {
        if ('\x03' < param_7) {
          param_1[0] = 0;
          param_1[1] = 0;
          param_1[3] = 0;
          param_1[4] = 0;
          *(undefined1 *)(param_1 + 2) = 0xfe;
          param_1[5] = 0;
          do {
            bVar11 = local_1e0 != 0;
            local_1e0 = local_1e0 + -1;
          } while (bVar11);
          return param_1;
        }
        goto LAB_18000a370;
      }
      if ((uVar2 >> 10 & 1) == 0) {
        param_1[0] = 0;
        param_1[1] = 0;
        param_1[3] = 0;
        param_1[4] = 0;
        *(undefined1 *)(param_1 + 2) = 0xfe;
        param_1[5] = 0;
        do {
          bVar11 = local_1e0 != 0;
          local_1e0 = local_1e0 + -1;
        } while (bVar11);
        return param_1;
      }
      if (bVar1 == 0x5b) {
        if (param_7 != '\x05') {
          if ('\0' < param_7) {
            param_1[0] = 0;
            param_1[1] = 0;
            param_1[3] = 0;
            param_1[4] = 0;
            *(undefined1 *)(param_1 + 2) = 0xfe;
            param_1[5] = 0;
            do {
              bVar11 = local_1e0 != 0;
              local_1e0 = local_1e0 + -1;
            } while (bVar11);
            return param_1;
          }
          param_7 = '\x05';
        }
      }
      else {
        if (bVar1 != 0x7b) {
          param_1[0] = 0;
          param_1[1] = 0;
          param_1[3] = 0;
          param_1[4] = 0;
          *(undefined1 *)(param_1 + 2) = 0xfe;
          param_1[5] = 0;
          do {
            bVar11 = local_1e0 != 0;
            local_1e0 = local_1e0 + -1;
          } while (bVar11);
          return param_1;
        }
        if (param_7 != '\x06') {
          if ('\0' < param_7) {
            param_1[0] = 0;
            param_1[1] = 0;
            param_1[3] = 0;
            param_1[4] = 0;
            *(undefined1 *)(param_1 + 2) = 0xfe;
            param_1[5] = 0;
            do {
              bVar11 = local_1e0 != 0;
              local_1e0 = local_1e0 + -1;
            } while (bVar11);
            return param_1;
          }
          param_7 = '\x06';
        }
      }
      iVar4 = 1;
      if (pbVar8 <= pbVar7) goto LAB_18000a511;
      goto LAB_18000a480;
    }
    goto LAB_18000a1b6;
  }
  pbVar9 = (byte *)((longlong)pbVar9 + 1);
  goto joined_r0x00018000a1ef;
joined_r0x00018000a254:
  pbVar7 = pbVar6;
  if (pbVar8 <= pbVar7) {
LAB_18000a27b:
    param_1[0] = 0;
    param_1[1] = 0;
    *(undefined1 *)(param_1 + 2) = 0xff;
    param_1[3] = 0;
    param_1[4] = 0;
    param_1[5] = 0;
    do {
      bVar11 = local_1e0 != 0;
      local_1e0 = local_1e0 + -1;
    } while (bVar11);
    return param_1;
  }
  if (*pbVar7 == bVar1) {
    if (pbVar7 < pbVar8) {
      if ((iVar4 != 0) && (param_7 == '\x01')) {
        param_1[0] = 0;
        param_1[1] = 0;
        param_1[3] = 0;
        param_1[4] = 0;
        *(undefined1 *)(param_1 + 2) = 0xfe;
        param_1[5] = 0;
        do {
          bVar11 = local_1e0 != 0;
          local_1e0 = local_1e0 + -1;
        } while (bVar11);
        return param_1;
      }
      pbVar9 = (byte *)((longlong)pbVar9 + 1);
      param_7 = (iVar4 != 0) + '\x01';
      goto LAB_18000a4dc;
    }
    goto LAB_18000a27b;
  }
  pbVar6 = pbVar7 + 1;
  if (*pbVar7 == 0x5c) {
    pbVar6 = pbVar7 + 2;
    iVar4 = iVar4 + 1;
  }
  goto joined_r0x00018000a254;
  while (bVar1 = *pbVar7, pbVar7 = pbVar7 + 1, ((&DAT_18006a4d0)[(ulonglong)bVar1 * 4] & 0x1e) != 0)
  {
LAB_18000a320:
    if (pbVar8 <= pbVar7) break;
  }
  param_7 = '\x04';
  goto LAB_18000a4dc;
  while( true ) {
    bVar1 = *pbVar7;
    pbVar7 = pbVar7 + 1;
    if ((*(uint *)(&DAT_18006a4d0 + (ulonglong)bVar1 * 4) & 0xd8) == 0) break;
LAB_18000a370:
    if (pbVar8 <= pbVar7) goto LAB_18000a3b3;
  }
  if ((pbVar7 < pbVar8) && ((*(uint *)(&DAT_18006a4d0 + (ulonglong)bVar1 * 4) & 0x1e) != 0)) {
    param_1[0] = 0;
    param_1[1] = 0;
    param_1[3] = 0;
    param_1[4] = 0;
    *(undefined1 *)(param_1 + 2) = 0xfe;
    param_1[5] = 0;
    do {
      bVar11 = local_1e0 != 0;
      local_1e0 = local_1e0 + -1;
    } while (bVar11);
    return param_1;
  }
LAB_18000a3b3:
  param_7 = '\x03';
  goto LAB_18000a4dc;
LAB_18000a480:
  do {
    bVar1 = *pbVar7;
    uVar2 = *(uint *)(&DAT_18006a4d0 + (ulonglong)bVar1 * 4);
    if ((uVar2 >> 9 & 1) == 0) {
      if ((uVar2 >> 10 & 1) == 0) {
        if (((uVar2 >> 0xb & 1) != 0) && (iVar4 = iVar4 + -1, iVar4 == 0)) goto LAB_18000a4d9;
      }
      else {
        iVar4 = iVar4 + 1;
      }
    }
    else {
      pbVar6 = pbVar7 + 1;
      while ((pbVar7 = pbVar6, pbVar7 < pbVar8 && (*pbVar7 != bVar1))) {
        pbVar6 = pbVar7 + 1;
        if (*pbVar7 == 0x5c) {
          pbVar6 = pbVar7 + 2;
        }
      }
    }
    pbVar7 = pbVar7 + 1;
  } while (pbVar7 < pbVar8);
  if (iVar4 != 0) {
LAB_18000a511:
    param_1[0] = 0;
    param_1[1] = 0;
    param_1[3] = 0;
    param_1[4] = 0;
    *(undefined1 *)(param_1 + 2) = 0xff;
    param_1[5] = 0;
    do {
      bVar11 = local_1e0 != 0;
      local_1e0 = local_1e0 + -1;
    } while (bVar11);
    return param_1;
  }
LAB_18000a4d9:
  pbVar9 = (byte *)((longlong)pbVar9 + 1);
LAB_18000a4dc:
  param_1[1] = (int)pbVar7 - (int)pbVar9;
  *param_1 = (int)pbVar9 - (int)param_3;
  *(char *)(param_1 + 2) = param_7;
  param_1[3] = iVar10;
  param_1[4] = 0;
  param_1[5] = (int)pbVar8 - (int)param_3;
  do {
    bVar11 = local_1e0 != 0;
    local_1e0 = local_1e0 + -1;
  } while (bVar11);
  return param_1;
}


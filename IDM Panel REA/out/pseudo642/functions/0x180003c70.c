// rea decompile_all
// name: FUN_180003c70
// address: 0x180003c70
// body: available
// range: 0x180003c70-0x180003dc7 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


/* WARNING: Function: __chkstk replaced with injection: alloca_probe */

VARIANTARG * FUN_180003c70(VARIANTARG *param_1,char *param_2)

{
  longlong lVar1;
  bool bVar2;
  int iVar3;
  size_t sVar4;
  ulonglong uVar5;
  OLECHAR *pOVar6;
  BSTR pOVar7;
  OLECHAR *pOVar8;
  undefined1 *puVar9;
  undefined1 *puVar10;
  OLECHAR *pOVar11;
  OLECHAR *psz;
  ulonglong uVar12;
  OLECHAR *pOVar13;
  size_t local_res8;
  undefined1 auStack_58 [48];
  
  puVar9 = auStack_58;
  pOVar11 = (OLECHAR *)0x0;
  pOVar8 = (OLECHAR *)0x0;
  VariantClear(param_1);
  (param_1->n1).n2.vt = 8;
  pOVar6 = pOVar11;
  puVar10 = auStack_58;
  psz = pOVar11;
  if (param_2 != (char *)0x0) {
    sVar4 = strlen(param_2);
    lVar1 = (longlong)((int)sVar4 + 1) * 2;
    pOVar6 = pOVar8;
    puVar10 = auStack_58;
    if (lVar1 + 0x80000000U < 0x100000000) {
      iVar3 = (int)lVar1;
      uVar12 = (ulonglong)iVar3;
      if ((iVar3 < 0x401) && (bVar2 = FUN_180003c00(uVar12), bVar2)) {
        uVar5 = uVar12 + 0xf;
        if (uVar5 <= uVar12) {
          uVar5 = 0xffffffffffffff0;
        }
        pOVar8 = pOVar11;
        puVar9 = auStack_58 + -(uVar5 & 0xfffffffffffffff0);
        pOVar13 = (OLECHAR *)(&stack0xffffffffffffffd8 + -(uVar5 & 0xfffffffffffffff0));
      }
      else {
        sVar4 = uVar12 + 0x10;
        if (~uVar12 < 0x10) {
          sVar4 = local_res8;
        }
        pOVar6 = malloc(sVar4);
        pOVar13 = pOVar11;
        if (pOVar6 != (OLECHAR *)0x0) {
          pOVar6[0] = L'\0';
          pOVar6[1] = L'\0';
          pOVar6[2] = L'\0';
          pOVar6[3] = L'\0';
          pOVar8 = pOVar6;
          puVar9 = auStack_58;
          pOVar13 = pOVar6 + 8;
        }
      }
      pOVar6 = pOVar8;
      puVar10 = puVar9;
      if (pOVar13 != (OLECHAR *)0x0) {
        *(int *)(puVar9 + 0x28) = (int)(uVar12 >> 1);
        *(OLECHAR **)(puVar9 + 0x20) = pOVar13;
        *pOVar13 = L'\0';
        *(undefined8 *)(puVar9 + -8) = 0x180003d66;
        iVar3 = MultiByteToWideChar(3,0,param_2,-1,*(LPWSTR *)(puVar9 + 0x20),
                                    *(int *)(puVar9 + 0x28));
        psz = pOVar13;
        if (iVar3 == 0) {
          psz = pOVar11;
        }
      }
    }
  }
  *(undefined8 *)(puVar10 + -8) = 0x180003d78;
  pOVar7 = SysAllocString(psz);
  (param_1->n1).decVal.u2.Lo64 = (ULONGLONG)pOVar7;
  if ((pOVar7 == (BSTR)0x0) && (param_2 != (char *)0x0)) {
    (param_1->n1).n2.vt = 10;
    *(undefined4 *)((longlong)&param_1->n1 + 8) = 0x8007000e;
  }
  while (pOVar6 != (OLECHAR *)0x0) {
    pOVar8 = *(OLECHAR **)pOVar6;
    *(undefined8 *)(puVar10 + -8) = 0x180003dac;
    free(pOVar6);
    pOVar6 = pOVar8;
  }
  return param_1;
}


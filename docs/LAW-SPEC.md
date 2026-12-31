# LAW-SPEC: Italy 2026 RAL to Net Salary (3-Tier IRPEF 23% / 33% / 43% & 9.19% INPS) (`it-ral-netto`)

## 1. Metadata & Effective Window
- **App Slug**: `it-ral-netto`
- **Jurisdiction**: Italy (IT — Agenzia delle Entrate / INPS)
- **Statute / Scheme**: Legge di Bilancio 2026 (TUIR Art. 11) — 2026 3-Bracket IRPEF: 23% <= €28,000, 33% €28,001–€50,000 (Reduced From 35% in 2025), 43% > €50,000; Standard Private Employee INPS 9.19%
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: EUR (€); rounded half-up to 2 decimal places (`r2`).
- **R0 Status**: `DRAFT`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Agenzia delle Entrate (agenziaentrate.gov.it) | Scaglioni e aliquote IRPEF 2026 (23 % fino a €28.000; 33 % da €28.001 a €50.000; 43 % oltre €50.000) | https://www.agenziaentrate.gov.it/portale/web/guest/schede/dichiarazioni/irpef |
| S2 | INPS (inps.it) | Aliquote contributive lavoro dipendente settore privato (9,19 % quota lavoratore) | https://www.inps.it/ |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `annualRalEur` | number | `>= 0` | `35000` | Gross annual salary (*Retribuzione Annua Lorda* — RAL) in EUR. |
| `inpsEmployeeRatePct` | number | `0..15` | `9.19` | Standard private employee INPS rate (`9.19%`; `+1%` IVS above ~€55k where modeled). |

### 3.2 Core Statutory Constants (2026 Legge di Bilancio, S1, S2)
1. **Employee INPS**: **`9.19%`** of RAL -> `imponibileIrpef = RAL - INPS`.
2. **2026 Gross IRPEF Brackets (on `imponibileIrpef`)**:
   - `€0 – €28,000`: **`23%`** (`max €6,440.00`)
   - `€28,000 – €50,000`: **`33%`** (lowered from `35%` in 2026; `max €7,260.00`)
   - `> €50,000`: **`43%`**

### 3.3 Exact Calculation Algorithm
```text
inpsEur = round2(annualRalEur * (inpsEmployeeRatePct / 100))
imponibileIrpef = round2(max(0, annualRalEur - inpsEur))
grossIrpefEur = round2(
    0.23 * min(imponibileIrpef, 28000)
  + 0.33 * max(0, min(imponibileIrpef, 50000) - 28000)
  + 0.43 * max(0, imponibileIrpef - 50000)
)
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Imponibile IRPEF €28,000 exact -> 23% = €6,440.00 gross IRPEF)**: `imponibileIrpef=28000, grossIrpefEur=6440` (S1).
2. **Case 2 (Imponibile IRPEF €40,000 -> 2026 33% 2nd bracket: €6,440 + €12,000 × 33% = €10,400.00)**: `imponibileIrpef=40000, grossIrpefEur=10400` (S1).
3. **Case 3 (Imponibile IRPEF €50,000 exact -> €6,440 + €22,000 × 33% = €13,700.00)**: `imponibileIrpef=50000, grossIrpefEur=13700` (S1).
4. **Case 4 (Imponibile IRPEF €70,000 -> €13,700 + €20,000 × 43% = €22,300.00)**: `imponibileIrpef=70000, grossIrpefEur=22300` (S1).
5. **Case 5 (INPS employee deduction on €40,000 RAL at 9.19% -> €3,676.00 -> imponibile €36,324.00)**: `annualRalEur=40000, inpsEmployeeRatePct=9.19, inpsEur=3676, imponibileIrpef=36324` (S2).

## 5. Uncertainties & Open Questions
- **Runtime Audit (`OUTDATED_YEAR`, `MED`)**: 2026 IRPEF (`23%`/`33%`/`43%`) and `9.19%` INPS pass all 5 spot checks when `taxYear='2026'` is selected, but `app.js` `DEFAULT_STATE`, `calc.js` `normalizeConfig`, and `computeIrpefLorda` default to `taxYear='2025'` (`35%` 2nd tier, €10,640 vs €10,400 at €40k).

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `implementation-bug` | Independent R0 audit found `calc.js` passes all 5 spot checks when `taxYear='2026'` is selected, but defaults to `taxYear='2025'` (35% 2nd tier instead of 2026 33%). | S1, S2 |

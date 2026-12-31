# LAW-SPEC: Italy 2026 RAL to Net Salary (3-Tier IRPEF 23% / 33% / 43% & 9.19% INPS) (`it-ral-netto`)

## 1. Metadata & Effective Window
- **App Slug**: `it-ral-netto`
- **Jurisdiction**: Italy (IT — Agenzia delle Entrate / INPS)
- **Statute / Scheme**: Legge di Bilancio 2026 (TUIR Art. 11 & Art. 13) — 2026 3-Bracket IRPEF: 23% <= €28,000, 33% €28,000.01–€50,000 (Reduced From 35% in 2025), 43% > €50,000; Standard Private Employee INPS 9.19%; Art. 13 TUIR Employee Tax Credits (365 days); Legge di Bilancio 2025–2026 Cuneo Fiscale Relief (<= €40,000); Regional & Municipal Addizionali; 13/14 Mensilità
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: EUR (€, computed in exact integer cents, 1 EUR = 100 cents); rounded half-up to 2 decimal places (`HALF_UP`).
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Agenzia delle Entrate (agenziaentrate.gov.it) | Scaglioni e aliquote IRPEF 2026 (23% fino a €28.000; 33% da €28.001 a €50.000; 43% oltre €50.000) e detrazioni lavoro dipendente Art. 13 TUIR | https://www.agenziaentrate.gov.it/portale/web/guest/schede/dichiarazioni/irpef |
| S2 | INPS (inps.it) | Aliquote contributive lavoro dipendente settore privato (9,19% quota lavoratore IVS) | https://www.inps.it/ |
| S3 | Gazzetta Ufficiale / Ministero dell'Economia e delle Finanze (MEF) | Legge di Bilancio 2025–2026 — Taglio del Cuneo Fiscale (somma esente ≤ €20.000; ulteriore detrazione €20.001–€40.000) e aliquota 2° scaglione IRPEF al 33% dal 2026 | https://www.mef.gov.it/ |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `annualRalEur` | money (EUR) | `0.00` .. `500000.00` | `35000.00` | Gross annual salary (*Retribuzione Annua Lorda* — RAL) in EUR; ungrouped, <= 2 dp. |
| `inpsEmployeeRatePct` | money (% bps) | `0.00` .. `15.00` | `9.19` | Employee INPS contribution rate (`9.19%` standard private employee; `0.00%` allows direct imponibile IRPEF check). |
| `taxYear` | enum | `2026` \| `2025` | `2026` | Defaults strictly to `2026` (`23% / 33% / 43%` IRPEF); `2025` (`23% / 35% / 43%`) retained for side-by-side comparison. |
| `mensilita` | enum | `13` \| `14` | `13` | Number of annual salary installments (13 = *tredicesima*; 14 = *tredicesima + quattordicesima*). |
| `cuneoFiscale` | enum | `on` \| `off` | `on` | Legge di Bilancio 2025–2026 fiscal wedge relief (`<= €40,000` imponibile IRPEF). |
| `regionPreset` | enum | `avg` \| `lombardia` \| `lazio` \| `emilia` \| `veneto` \| `piemonte` \| `toscana` \| `campania` \| `none` | `avg` | Regional + municipal *addizionali* preset (national avg `1.73% + 0.80%`; `none` = `0.00% + 0.00%`). |

### 3.2 Core Statutory Constants (2026 Legge di Bilancio, S1, S2, S3)
1. **Employee INPS**: **`9.19%`** of RAL -> `imponibileIrpefEur = RAL - INPS`.
2. **2026 Gross IRPEF Brackets (on `imponibileIrpefEur`)**:
   - `€0.00 – €28,000.00`: **`23%`** (`max €6,440.00`)
   - `€28,000.01 – €50,000.00`: **`33%`** in `2026` (lowered from `35%` in `2025`; `max €7,260.00` in 2026 vs `€7,700.00` in 2025, saving up to `€440.00/yr`)
   - `> €50,000.00`: **`43%`**
3. **Art. 13 TUIR Employee Tax Credit (365 days)**:
   - `€0.01 – €15,000.00`: `€1,955.00`
   - `€15,000.01 – €28,000.00`: `€1,910.00 + €1,190.00 × ((28,000 - imponibile) / 13,000)`
   - `€28,000.01 – €50,000.00`: `€1,910.00 × ((50,000 - imponibile) / 22,000)`
   - `> €50,000.00`: `€0.00`
   - Supplementary `+€65.00` band for `€25,000.00 < imponibile <= €35,000.00`.
4. **Legge di Bilancio 2025–2026 Cuneo Fiscale (when `cuneoFiscale == "on"`)**:
   - Tax-free bonus (`imponibile <= €20,000.00`): `7.1%` (`<= €8,500`), `5.3%` (`€8,500.01–€15,000`), `4.8%` (`€15,000.01–€20,000`).
   - Extra IRPEF tax credit (`€20,000.01 – €40,000.00`): `€1,000.00` (`<= €32,000`), linear taper `€1,000.00 × ((40,000 - imponibile) / 8,000)` (`€32,000.01–€40,000`).
5. **Regional & Municipal Addizionali**: Applied to `imponibileIrpefEur` only when `netIrpefEur > 0`.

### 3.3 Exact Calculation Algorithm
```text
inpsEur             = roundHalfUp(annualRalEur * inpsEmployeeRatePct / 100)
imponibileIrpefEur  = max(0, annualRalEur - inpsEur)
midRate             = (taxYear == "2026") ? 0.33 : 0.35
irpefTier1Eur       = roundHalfUp(min(imponibileIrpefEur, 28000) * 0.23)
irpefTier2Eur       = roundHalfUp(max(0, min(imponibileIrpefEur, 50000) - 28000) * midRate)
irpefTier3Eur       = roundHalfUp(max(0, imponibileIrpefEur - 50000) * 0.43)
grossIrpefEur       = irpefTier1Eur + irpefTier2Eur + irpefTier3Eur
appliedDetrazione   = min(grossIrpefEur, detrazioneBaseEur + cuneoExtraDetrazioneEur)
netIrpefEur         = max(0, grossIrpefEur - appliedDetrazione)
totalAddizionaliEur = (netIrpefEur > 0) ? (roundHalfUp(imponibileIrpefEur * regRate) + roundHalfUp(imponibileIrpefEur * munRate)) : 0
annualNetEur        = max(0, annualRalEur - inpsEur - netIrpefEur - totalAddizionaliEur + cuneoBonusEur)
monthlyNetEur       = roundHalfUp(annualNetEur / mensilita)
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Imponibile IRPEF €28,000 exact -> 23% = €6,440.00 gross IRPEF)**: `annualRalEur=28000.00, inpsEmployeeRatePct=0.00, taxYear=2026, imponibileIrpefEur=28000.00, grossIrpefEur=6440.00` (S1).
2. **Case 2 (Imponibile IRPEF €40,000 -> 2026 33% 2nd bracket: €6,440 + €12,000 × 33% = €10,400.00)**: `annualRalEur=40000.00, inpsEmployeeRatePct=0.00, taxYear=2026, imponibileIrpefEur=40000.00, grossIrpefEur=10400.00` (S1, S3).
3. **Case 3 (Imponibile IRPEF €50,000 exact -> €6,440 + €22,000 × 33% = €13,700.00)**: `annualRalEur=50000.00, inpsEmployeeRatePct=0.00, taxYear=2026, imponibileIrpefEur=50000.00, grossIrpefEur=13700.00` (S1, S3).
4. **Case 4 (Imponibile IRPEF €70,000 -> €13,700 + €20,000 × 43% = €22,300.00)**: `annualRalEur=70000.00, inpsEmployeeRatePct=0.00, taxYear=2026, imponibileIrpefEur=70000.00, grossIrpefEur=22300.00` (S1, S3).
5. **Case 5 (INPS employee deduction on €40,000 RAL at 9.19% -> €3,676.00 -> imponibile €36,324.00)**: `annualRalEur=40000.00, inpsEmployeeRatePct=9.19, taxYear=2026, inpsEur=3676.00, imponibileIrpefEur=36324.00` (S2).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `implementation-bug` | Independent R0 audit found `calc.js` passes all 5 spot checks when `taxYear='2026'` is selected, but defaults to `taxYear='2025'` (35% 2nd tier instead of 2026 33%). | S1, S2 |
| 2026-12-31 | v1.2 Remediation & Upgrade | `verified-enacted-in-force` | Fixed T1-URGENT default year bug (`taxYear` now defaults strictly to `'2026'` with 23%/33%/43% IRPEF), added configurable `inpsEmployeeRatePct` (default `9.19%`), and migrated to single-source-of-truth `calculator-kit v1.2` descriptor with 34 independent hand-calculated Oracles. | S1, S2, S3 |

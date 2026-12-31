'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "it-ral-netto",
  "revision": "1.2.0",
  "mode": "production",
  "templates": [
    "A",
    "B",
    "D"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "IT",
    "jurisdiction": "Italy (Agenzia delle Entrate & INPS)",
    "taxYear": 2026,
    "effectiveFrom": "2026-01-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-01-15",
    "authority": "Agenzia delle Entrate & INPS",
    "officialUrl": "https://www.agenziaentrate.gov.it/portale/web/guest/schede/dichiarazioni/irpef",
    "checkedAt": "2026-12-31",
    "timeZone": "Europe/Rome",
    "sources": [
      "Agenzia delle Entrate — Scaglioni e aliquote IRPEF 2026 (23% <= €28,000; 33% €28,000.01–€50,000; 43% > €50,000) & Art. 13 TUIR employee tax credits (365 days).",
      "INPS — Aliquote contributive lavoro dipendente settore privato (9.19% employee IVS rate).",
      "MEF / Legge di Bilancio 2025–2026 — Taglio del Cuneo Fiscale (tax-free bonus <= €20,000; extra tax credit €20,000.01–€40,000) & 2026 2nd IRPEF tier cut to 33%."
    ],
    "exclusions": [
      "Does not model CCNL-specific allowances, family dependent credits (detrazioni carichi di famiglia), fringe benefits, TFR accrual, or the +1% IVS employee surcharge above the annual INPS first-tier ceiling (~€55k).",
      "Regional and municipal addizionali use representative flat-rate presets; actual local brackets may be progressive by region/municipality."
    ],
    "assumptions": [
      "All EUR amounts are computed in exact integer cents (1 EUR = 100 cents) with HALF_UP rounding to 2 decimal places.",
      "Art. 13 TUIR employee tax credits assume full-year employment (365 days) and include the €65 supplementary band (€25,000 < imponibile <= €35,000)."
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "ruleSets": [
    {
      "id": "it-ral-netto-2026",
      "from": "2026-01-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "it2026"
    }
  ],
  "format": {
    "currency": "EUR",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "annualRalEur",
      "type": "money",
      "min": "0",
      "max": "50000000",
      "default": "35000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "inpsEmployeeRatePct",
      "type": "money",
      "min": "0",
      "max": "1500",
      "default": "9.19",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "taxYear",
      "type": "enum",
      "options": [
        "2026",
        "2025"
      ],
      "default": "2026",
      "privacy": "private",
      "required": true
    },
    {
      "id": "mensilita",
      "type": "enum",
      "options": [
        "13",
        "14"
      ],
      "default": "13",
      "privacy": "private",
      "required": true
    },
    {
      "id": "cuneoFiscale",
      "type": "enum",
      "options": [
        "on",
        "off"
      ],
      "default": "on",
      "privacy": "private",
      "required": true
    },
    {
      "id": "regionPreset",
      "type": "enum",
      "options": [
        "avg",
        "lombardia",
        "lazio",
        "emilia",
        "veneto",
        "piemonte",
        "toscana",
        "campania",
        "none"
      ],
      "default": "avg",
      "privacy": "private",
      "required": true
    }
  ],
  "params": {
    "it2026": {
      "zero": "0",
      "one": "1",
      "hundred": "100",
      "thousand": "1000",
      "tenThousand": "10000",
      "rateTier1Pct": "23",
      "rateTier2Pct2026": "33",
      "rateTier2Pct2025": "35",
      "rateTier3Pct": "43",
      "cap8500Cents": "850000",
      "cap15000Cents": "1500000",
      "cap20000Cents": "2000000",
      "cap25000Cents": "2500000",
      "cap28000Cents": "2800000",
      "cap32000Cents": "3200000",
      "cap35000Cents": "3500000",
      "cap40000Cents": "4000000",
      "cap50000Cents": "5000000",
      "span13000Cents": "1300000",
      "span22000Cents": "2200000",
      "span8000Cents": "800000",
      "detLowCents": "195500",
      "detMidBaseCents": "191000",
      "detMidVarCents": "119000",
      "detExtra65Cents": "6500",
      "cuneoBonusRate1": "71",
      "cuneoBonusRate2": "53",
      "cuneoBonusRate3": "48",
      "cuneoCreditMaxCents": "100000",
      "validTaxYearTable": {
        "2025": "1",
        "2026": "1"
      },
      "irpefMidRateTable": {
        "2025": "35",
        "2026": "33"
      },
      "validMensilitaTable": {
        "13": "1",
        "14": "1"
      },
      "mensilitaNumTable": {
        "13": "13",
        "14": "14"
      },
      "validCuneoTable": {
        "on": "1",
        "off": "1"
      },
      "cuneoEnabledTable": {
        "on": "1",
        "off": "0"
      },
      "validRegionTable": {
        "avg": "1",
        "lombardia": "1",
        "lazio": "1",
        "emilia": "1",
        "veneto": "1",
        "piemonte": "1",
        "toscana": "1",
        "campania": "1",
        "none": "1"
      },
      "regionalRateBpsTable": {
        "avg": "173",
        "lombardia": "173",
        "lazio": "333",
        "emilia": "203",
        "veneto": "123",
        "piemonte": "213",
        "toscana": "162",
        "campania": "333",
        "none": "0"
      },
      "municipalRateBpsTable": {
        "avg": "80",
        "lombardia": "80",
        "lazio": "90",
        "emilia": "80",
        "veneto": "80",
        "piemonte": "80",
        "toscana": "20",
        "campania": "90",
        "none": "0"
      }
    }
  },
  "nodes": [
    {
      "id": "guardRal",
      "op": "round.clamp",
      "args": [
        "$in.annualRalEur"
      ],
      "hardMin": "0",
      "hardMax": "50000000",
      "errorField": "annualRalEur"
    },
    {
      "id": "guardInpsRate",
      "op": "round.clamp",
      "args": [
        "$in.inpsEmployeeRatePct"
      ],
      "hardMin": "0",
      "hardMax": "1500",
      "errorField": "inpsEmployeeRatePct"
    },
    {
      "id": "taxYearValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validTaxYearTable",
        "$in.taxYear"
      ]
    },
    {
      "id": "guardTaxYear",
      "op": "round.clamp",
      "args": [
        "$n.taxYearValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "taxYear"
    },
    {
      "id": "mensValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validMensilitaTable",
        "$in.mensilita"
      ]
    },
    {
      "id": "guardMensilita",
      "op": "round.clamp",
      "args": [
        "$n.mensValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "mensilita"
    },
    {
      "id": "cuneoValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validCuneoTable",
        "$in.cuneoFiscale"
      ]
    },
    {
      "id": "guardCuneo",
      "op": "round.clamp",
      "args": [
        "$n.cuneoValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "cuneoFiscale"
    },
    {
      "id": "regionValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validRegionTable",
        "$in.regionPreset"
      ]
    },
    {
      "id": "guardRegion",
      "op": "round.clamp",
      "args": [
        "$n.regionValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "regionPreset"
    },
    {
      "id": "zeroVal",
      "op": "math.add",
      "args": [
        "$p.zero",
        "$p.zero"
      ]
    },
    {
      "id": "irpefMidRateRaw",
      "op": "lookup.exact",
      "args": [
        "$p.irpefMidRateTable",
        "$in.taxYear"
      ],
      "requires": [
        "$n.guardTaxYear"
      ]
    },
    {
      "id": "irpefMidRatePct",
      "op": "math.add",
      "args": [
        "$n.irpefMidRateRaw",
        "$p.zero"
      ]
    },
    {
      "id": "mensilitaNum",
      "op": "lookup.exact",
      "args": [
        "$p.mensilitaNumTable",
        "$in.mensilita"
      ],
      "requires": [
        "$n.guardMensilita"
      ]
    },
    {
      "id": "cuneoEnabledNum",
      "op": "lookup.exact",
      "args": [
        "$p.cuneoEnabledTable",
        "$in.cuneoFiscale"
      ],
      "requires": [
        "$n.guardCuneo"
      ]
    },
    {
      "id": "isCuneoOn",
      "op": "logic.eq",
      "args": [
        "$n.cuneoEnabledNum",
        "$p.one"
      ]
    },
    {
      "id": "regionalRateBps",
      "op": "lookup.exact",
      "args": [
        "$p.regionalRateBpsTable",
        "$in.regionPreset"
      ],
      "requires": [
        "$n.guardRegion"
      ]
    },
    {
      "id": "municipalRateBps",
      "op": "lookup.exact",
      "args": [
        "$p.municipalRateBpsTable",
        "$in.regionPreset"
      ],
      "requires": [
        "$n.guardRegion"
      ]
    },
    {
      "id": "inpsEur",
      "op": "math.mulDivRound",
      "args": [
        "$in.annualRalEur",
        "$in.inpsEmployeeRatePct",
        "$p.tenThousand"
      ],
      "requires": [
        "$n.guardRal",
        "$n.guardInpsRate"
      ]
    },
    {
      "id": "taxableRaw",
      "op": "math.sub",
      "args": [
        "$in.annualRalEur",
        "$n.inpsEur"
      ]
    },
    {
      "id": "imponibileIrpefEur",
      "op": "math.max",
      "args": [
        "$n.zeroVal",
        "$n.taxableRaw"
      ]
    },
    {
      "id": "t1Base",
      "op": "math.min",
      "args": [
        "$n.imponibileIrpefEur",
        "$p.cap28000Cents"
      ]
    },
    {
      "id": "irpefTier1Eur",
      "op": "math.mulDivRound",
      "args": [
        "$n.t1Base",
        "$p.rateTier1Pct",
        "$p.hundred"
      ]
    },
    {
      "id": "t2Cap",
      "op": "math.min",
      "args": [
        "$n.imponibileIrpefEur",
        "$p.cap50000Cents"
      ]
    },
    {
      "id": "t2Diff",
      "op": "math.sub",
      "args": [
        "$n.t2Cap",
        "$p.cap28000Cents"
      ]
    },
    {
      "id": "t2Base",
      "op": "math.max",
      "args": [
        "$n.zeroVal",
        "$n.t2Diff"
      ]
    },
    {
      "id": "irpefTier2Eur",
      "op": "math.mulDivRound",
      "args": [
        "$n.t2Base",
        "$n.irpefMidRatePct",
        "$p.hundred"
      ]
    },
    {
      "id": "irpefTier2At2025",
      "op": "math.mulDivRound",
      "args": [
        "$n.t2Base",
        "$p.rateTier2Pct2025",
        "$p.hundred"
      ]
    },
    {
      "id": "t3Diff",
      "op": "math.sub",
      "args": [
        "$n.imponibileIrpefEur",
        "$p.cap50000Cents"
      ]
    },
    {
      "id": "t3Base",
      "op": "math.max",
      "args": [
        "$n.zeroVal",
        "$n.t3Diff"
      ]
    },
    {
      "id": "irpefTier3Eur",
      "op": "math.mulDivRound",
      "args": [
        "$n.t3Base",
        "$p.rateTier3Pct",
        "$p.hundred"
      ]
    },
    {
      "id": "irpef12",
      "op": "math.add",
      "args": [
        "$n.irpefTier1Eur",
        "$n.irpefTier2Eur"
      ]
    },
    {
      "id": "grossIrpefEur",
      "op": "math.add",
      "args": [
        "$n.irpef12",
        "$n.irpefTier3Eur"
      ]
    },
    {
      "id": "irpef2025Diff",
      "op": "math.sub",
      "args": [
        "$n.irpefTier2At2025",
        "$n.irpefTier2Eur"
      ]
    },
    {
      "id": "irpefSavingsVs2025Eur",
      "op": "math.max",
      "args": [
        "$n.zeroVal",
        "$n.irpef2025Diff"
      ]
    },
    {
      "id": "hasTaxable",
      "op": "logic.gt",
      "args": [
        "$n.imponibileIrpefEur",
        "$p.zero"
      ]
    },
    {
      "id": "lte15k",
      "op": "logic.lte",
      "args": [
        "$n.imponibileIrpefEur",
        "$p.cap15000Cents"
      ]
    },
    {
      "id": "lte28k",
      "op": "logic.lte",
      "args": [
        "$n.imponibileIrpefEur",
        "$p.cap28000Cents"
      ]
    },
    {
      "id": "lte50k",
      "op": "logic.lte",
      "args": [
        "$n.imponibileIrpefEur",
        "$p.cap50000Cents"
      ]
    },
    {
      "id": "diff28kRaw",
      "op": "math.sub",
      "args": [
        "$p.cap28000Cents",
        "$n.imponibileIrpefEur"
      ]
    },
    {
      "id": "diff28k",
      "op": "math.max",
      "args": [
        "$n.zeroVal",
        "$n.diff28kRaw"
      ]
    },
    {
      "id": "detMidVar",
      "op": "math.mulDivRound",
      "args": [
        "$p.detMidVarCents",
        "$n.diff28k",
        "$p.span13000Cents"
      ]
    },
    {
      "id": "detMidTotal",
      "op": "math.add",
      "args": [
        "$p.detMidBaseCents",
        "$n.detMidVar"
      ]
    },
    {
      "id": "diff50kRaw",
      "op": "math.sub",
      "args": [
        "$p.cap50000Cents",
        "$n.imponibileIrpefEur"
      ]
    },
    {
      "id": "diff50k",
      "op": "math.max",
      "args": [
        "$n.zeroVal",
        "$n.diff50kRaw"
      ]
    },
    {
      "id": "detHighTotal",
      "op": "math.mulDivRound",
      "args": [
        "$p.detMidBaseCents",
        "$n.diff50k",
        "$p.span22000Cents"
      ]
    },
    {
      "id": "detAbove28k",
      "op": "logic.if",
      "args": [
        "$n.lte50k",
        "$n.detHighTotal",
        "$n.zeroVal"
      ]
    },
    {
      "id": "detAbove15k",
      "op": "logic.if",
      "args": [
        "$n.lte28k",
        "$n.detMidTotal",
        "$n.detAbove28k"
      ]
    },
    {
      "id": "detBaseNonZero",
      "op": "logic.if",
      "args": [
        "$n.lte15k",
        "$p.detLowCents",
        "$n.detAbove15k"
      ]
    },
    {
      "id": "gt25k",
      "op": "logic.gt",
      "args": [
        "$n.imponibileIrpefEur",
        "$p.cap25000Cents"
      ]
    },
    {
      "id": "lte35k",
      "op": "logic.lte",
      "args": [
        "$n.imponibileIrpefEur",
        "$p.cap35000Cents"
      ]
    },
    {
      "id": "inExtra65Band",
      "op": "logic.and",
      "args": [
        "$n.gt25k",
        "$n.lte35k"
      ]
    },
    {
      "id": "detExtra65",
      "op": "logic.if",
      "args": [
        "$n.inExtra65Band",
        "$p.detExtra65Cents",
        "$n.zeroVal"
      ]
    },
    {
      "id": "detSum",
      "op": "math.add",
      "args": [
        "$n.detBaseNonZero",
        "$n.detExtra65"
      ]
    },
    {
      "id": "detrazioneBaseEur",
      "op": "logic.if",
      "args": [
        "$n.hasTaxable",
        "$n.detSum",
        "$n.zeroVal"
      ]
    },
    {
      "id": "lte8500",
      "op": "logic.lte",
      "args": [
        "$n.imponibileIrpefEur",
        "$p.cap8500Cents"
      ]
    },
    {
      "id": "lte20k",
      "op": "logic.lte",
      "args": [
        "$n.imponibileIrpefEur",
        "$p.cap20000Cents"
      ]
    },
    {
      "id": "lte32k",
      "op": "logic.lte",
      "args": [
        "$n.imponibileIrpefEur",
        "$p.cap32000Cents"
      ]
    },
    {
      "id": "lte40k",
      "op": "logic.lte",
      "args": [
        "$n.imponibileIrpefEur",
        "$p.cap40000Cents"
      ]
    },
    {
      "id": "cuneoBonus1",
      "op": "math.mulDivRound",
      "args": [
        "$n.imponibileIrpefEur",
        "$p.cuneoBonusRate1",
        "$p.thousand"
      ]
    },
    {
      "id": "cuneoBonus2",
      "op": "math.mulDivRound",
      "args": [
        "$n.imponibileIrpefEur",
        "$p.cuneoBonusRate2",
        "$p.thousand"
      ]
    },
    {
      "id": "cuneoBonus3",
      "op": "math.mulDivRound",
      "args": [
        "$n.imponibileIrpefEur",
        "$p.cuneoBonusRate3",
        "$p.thousand"
      ]
    },
    {
      "id": "cuneoBonusMid",
      "op": "logic.if",
      "args": [
        "$n.lte15k",
        "$n.cuneoBonus2",
        "$n.cuneoBonus3"
      ]
    },
    {
      "id": "cuneoBonusActive",
      "op": "logic.if",
      "args": [
        "$n.lte8500",
        "$n.cuneoBonus1",
        "$n.cuneoBonusMid"
      ]
    },
    {
      "id": "cuneoBonusEligible1",
      "op": "logic.and",
      "args": [
        "$n.isCuneoOn",
        "$n.hasTaxable"
      ]
    },
    {
      "id": "cuneoBonusEligible",
      "op": "logic.and",
      "args": [
        "$n.cuneoBonusEligible1",
        "$n.lte20k"
      ]
    },
    {
      "id": "cuneoBonusEur",
      "op": "logic.if",
      "args": [
        "$n.cuneoBonusEligible",
        "$n.cuneoBonusActive",
        "$n.zeroVal"
      ]
    },
    {
      "id": "gt20k",
      "op": "logic.gt",
      "args": [
        "$n.imponibileIrpefEur",
        "$p.cap20000Cents"
      ]
    },
    {
      "id": "diff40kRaw",
      "op": "math.sub",
      "args": [
        "$p.cap40000Cents",
        "$n.imponibileIrpefEur"
      ]
    },
    {
      "id": "diff40k",
      "op": "math.max",
      "args": [
        "$n.zeroVal",
        "$n.diff40kRaw"
      ]
    },
    {
      "id": "cuneoTaper",
      "op": "math.mulDivRound",
      "args": [
        "$p.cuneoCreditMaxCents",
        "$n.diff40k",
        "$p.span8000Cents"
      ]
    },
    {
      "id": "cuneoCreditVal",
      "op": "logic.if",
      "args": [
        "$n.lte32k",
        "$p.cuneoCreditMaxCents",
        "$n.cuneoTaper"
      ]
    },
    {
      "id": "cuneoCreditBand",
      "op": "logic.and",
      "args": [
        "$n.gt20k",
        "$n.lte40k"
      ]
    },
    {
      "id": "cuneoCreditEligible",
      "op": "logic.and",
      "args": [
        "$n.isCuneoOn",
        "$n.cuneoCreditBand"
      ]
    },
    {
      "id": "cuneoExtraDetrazioneRaw",
      "op": "logic.if",
      "args": [
        "$n.cuneoCreditEligible",
        "$n.cuneoCreditVal",
        "$n.zeroVal"
      ]
    },
    {
      "id": "cuneoExtraDetrazioneEur",
      "op": "math.add",
      "args": [
        "$n.cuneoExtraDetrazioneRaw",
        "$p.zero"
      ]
    },
    {
      "id": "totalDetrazioneCap",
      "op": "math.add",
      "args": [
        "$n.detrazioneBaseEur",
        "$n.cuneoExtraDetrazioneEur"
      ]
    },
    {
      "id": "appliedDetrazioneEur",
      "op": "math.min",
      "args": [
        "$n.grossIrpefEur",
        "$n.totalDetrazioneCap"
      ]
    },
    {
      "id": "netIrpefRaw",
      "op": "math.sub",
      "args": [
        "$n.grossIrpefEur",
        "$n.appliedDetrazioneEur"
      ]
    },
    {
      "id": "netIrpefEur",
      "op": "math.max",
      "args": [
        "$n.zeroVal",
        "$n.netIrpefRaw"
      ]
    },
    {
      "id": "hasNetIrpef",
      "op": "logic.gt",
      "args": [
        "$n.netIrpefEur",
        "$p.zero"
      ]
    },
    {
      "id": "addRegRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.imponibileIrpefEur",
        "$n.regionalRateBps",
        "$p.tenThousand"
      ]
    },
    {
      "id": "addMunRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.imponibileIrpefEur",
        "$n.municipalRateBps",
        "$p.tenThousand"
      ]
    },
    {
      "id": "addizionaleRegionaleEur",
      "op": "logic.if",
      "args": [
        "$n.hasNetIrpef",
        "$n.addRegRaw",
        "$n.zeroVal"
      ]
    },
    {
      "id": "addizionaleComunaleEur",
      "op": "logic.if",
      "args": [
        "$n.hasNetIrpef",
        "$n.addMunRaw",
        "$n.zeroVal"
      ]
    },
    {
      "id": "totalAddizionaliEur",
      "op": "math.add",
      "args": [
        "$n.addizionaleRegionaleEur",
        "$n.addizionaleComunaleEur"
      ]
    },
    {
      "id": "totalTaxesEur",
      "op": "math.add",
      "args": [
        "$n.netIrpefEur",
        "$n.totalAddizionaliEur"
      ]
    },
    {
      "id": "ralAfterInpsAndTax",
      "op": "math.sub",
      "args": [
        "$n.imponibileIrpefEur",
        "$n.totalTaxesEur"
      ]
    },
    {
      "id": "annualNetRaw",
      "op": "math.add",
      "args": [
        "$n.ralAfterInpsAndTax",
        "$n.cuneoBonusEur"
      ]
    },
    {
      "id": "annualNetEur",
      "op": "math.max",
      "args": [
        "$n.zeroVal",
        "$n.annualNetRaw"
      ]
    },
    {
      "id": "monthlyNetEur",
      "op": "math.divRound",
      "args": [
        "$n.annualNetEur",
        "$n.mensilitaNum"
      ]
    },
    {
      "id": "monthlyGrossEur",
      "op": "math.divRound",
      "args": [
        "$in.annualRalEur",
        "$n.mensilitaNum"
      ],
      "requires": [
        "$n.guardRal"
      ]
    },
    {
      "id": "totalDeductionRaw",
      "op": "math.sub",
      "args": [
        "$in.annualRalEur",
        "$n.annualNetEur"
      ]
    },
    {
      "id": "totalDeductionEur",
      "op": "math.max",
      "args": [
        "$n.zeroVal",
        "$n.totalDeductionRaw"
      ]
    },
    {
      "id": "hasRal",
      "op": "logic.gt",
      "args": [
        "$in.annualRalEur",
        "$p.zero"
      ]
    },
    {
      "id": "safeRalDenom",
      "op": "logic.if",
      "args": [
        "$n.hasRal",
        "$in.annualRalEur",
        "$p.one"
      ]
    },
    {
      "id": "effRateRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.totalDeductionEur",
        "$p.tenThousand",
        "$n.safeRalDenom"
      ]
    },
    {
      "id": "effectiveRateBps",
      "op": "logic.if",
      "args": [
        "$n.hasRal",
        "$n.effRateRaw",
        "$n.zeroVal"
      ]
    },
    {
      "id": "netRatioRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.annualNetEur",
        "$p.tenThousand",
        "$n.safeRalDenom"
      ]
    },
    {
      "id": "netRatioBps",
      "op": "logic.if",
      "args": [
        "$n.hasRal",
        "$n.netRatioRaw",
        "$n.zeroVal"
      ]
    }
  ],
  "outputs": [
    {
      "id": "inpsEur",
      "ref": "$n.inpsEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "imponibileIrpefEur",
      "ref": "$n.imponibileIrpefEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "irpefTier1Eur",
      "ref": "$n.irpefTier1Eur",
      "type": "money",
      "primary": false
    },
    {
      "id": "irpefTier2Eur",
      "ref": "$n.irpefTier2Eur",
      "type": "money",
      "primary": false
    },
    {
      "id": "irpefTier3Eur",
      "ref": "$n.irpefTier3Eur",
      "type": "money",
      "primary": false
    },
    {
      "id": "grossIrpefEur",
      "ref": "$n.grossIrpefEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "irpefMidRatePct",
      "ref": "$n.irpefMidRatePct",
      "type": "integer",
      "primary": false
    },
    {
      "id": "irpefSavingsVs2025Eur",
      "ref": "$n.irpefSavingsVs2025Eur",
      "type": "money",
      "primary": false
    },
    {
      "id": "detrazioneBaseEur",
      "ref": "$n.detrazioneBaseEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "cuneoExtraDetrazioneEur",
      "ref": "$n.cuneoExtraDetrazioneEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "cuneoBonusEur",
      "ref": "$n.cuneoBonusEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "appliedDetrazioneEur",
      "ref": "$n.appliedDetrazioneEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "netIrpefEur",
      "ref": "$n.netIrpefEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "addizionaleRegionaleEur",
      "ref": "$n.addizionaleRegionaleEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "addizionaleComunaleEur",
      "ref": "$n.addizionaleComunaleEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "totalAddizionaliEur",
      "ref": "$n.totalAddizionaliEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "totalTaxesEur",
      "ref": "$n.totalTaxesEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "annualNetEur",
      "ref": "$n.annualNetEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "monthlyNetEur",
      "ref": "$n.monthlyNetEur",
      "type": "money",
      "primary": true
    },
    {
      "id": "monthlyGrossEur",
      "ref": "$n.monthlyGrossEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "totalDeductionEur",
      "ref": "$n.totalDeductionEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "effectiveRateBps",
      "ref": "$n.effectiveRateBps",
      "type": "integer",
      "primary": false
    },
    {
      "id": "netRatioBps",
      "ref": "$n.netRatioBps",
      "type": "integer",
      "primary": false
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "advanced"
      },
      {
        "type": "kpi"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ]
  },
  "oracles": {
    "file": "tools/oracles/index.json"
  },
  "acceptance": {
    "desktopMaxWidth": 1280,
    "mobileMinWidth": 360,
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ]
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));

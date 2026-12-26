'use strict';

// Italian RAL -> Netto calculation engine (2025-2026 IRPEF, INPS 9.19%, Art. 13 TUIR, Cuneo Fiscale, Addizionali).
const INPS_RATE = 0.0919;

const REGION_PRESETS = Object.freeze({
  avg: { id: 'avg', regionalRate: 1.73, municipalRate: 0.80 },
  lombardia: { id: 'lombardia', regionalRate: 1.73, municipalRate: 0.80 },
  lazio: { id: 'lazio', regionalRate: 3.33, municipalRate: 0.90 },
  emilia: { id: 'emilia', regionalRate: 2.03, municipalRate: 0.80 },
  veneto: { id: 'veneto', regionalRate: 1.23, municipalRate: 0.80 },
  piemonte: { id: 'piemonte', regionalRate: 2.13, municipalRate: 0.80 },
  toscana: { id: 'toscana', regionalRate: 1.62, municipalRate: 0.20 },
  campania: { id: 'campania', regionalRate: 3.33, municipalRate: 0.90 },
  custom: { id: 'custom', regionalRate: 1.73, municipalRate: 0.80 }
});

function round2(n) {
  return Math.round((Number(n) || 0) * 100) / 100;
}

function clamp(value, min, max, fallback) {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.min(max, Math.max(min, num));
}

function normalizeConfig(raw = {}) {
  const region = Object.hasOwn(REGION_PRESETS, raw.region) ? raw.region : 'avg';
  const preset = REGION_PRESETS[region];
  return {
    schemaVersion: 1,
    ral: Math.round(clamp(raw.ral, 0, 500000, 35000)),
    mensilita: Number(raw.mensilita) === 14 ? 14 : 13,
    taxYear: raw.taxYear === '2026' ? '2026' : '2025',
    useCuneo: raw.useCuneo !== false,
    region,
    regionalRate: round2(clamp(raw.regionalRate, 0, 5, preset.regionalRate)),
    municipalRate: round2(clamp(raw.municipalRate, 0, 2, preset.municipalRate))
  };
}

// 3-tier IRPEF: 23% up to €28k, 35% (2025) or 33% (2026) €28k-€50k, 43% above €50k.
function computeIrpefLorda(taxable, taxYear = '2025') {
  const r = Math.max(0, taxable);
  const midRate = taxYear === '2026' ? 0.33 : 0.35;
  const tier1 = Math.min(r, 28000) * 0.23;
  const tier2 = r > 28000 ? (Math.min(r, 50000) - 28000) * midRate : 0;
  const tier3 = r > 50000 ? (r - 50000) * 0.43 : 0;
  return {
    tier1: round2(tier1),
    tier2: round2(tier2),
    tier3: round2(tier3),
    total: round2(tier1 + tier2 + tier3),
    midRate
  };
}

// Art. 13 TUIR full-year (365 days) employee tax credit + €65 supplementary band (€25k-€35k).
function computeDetrazioneDipendente(taxable) {
  const r = Math.max(0, taxable);
  if (r <= 0 || r > 50000) return 0;
  let base = 0;
  if (r <= 15000) {
    base = 1955;
  } else if (r <= 28000) {
    base = 1910 + 1190 * ((28000 - r) / 13000);
  } else {
    base = 1910 * ((50000 - r) / 22000);
  }
  const extra65 = r > 25000 && r <= 35000 ? 65 : 0;
  return round2(base + extra65);
}

// Legge di Bilancio 2025/2026 fiscal wedge:
// - Up to €20k taxable: tax-free bonus (7.1% <=8.5k, 5.3% <=15k, 4.8% <=20k)
// - €20,001 to €40k taxable: extra tax credit (€1,000 <=32k, linear taper 32k-40k)
function computeCuneoFiscale(taxable, enabled = true) {
  const r = Math.max(0, taxable);
  if (!enabled || r <= 0 || r > 40000) return { bonus: 0, extraDetrazione: 0 };
  if (r <= 8500) return { bonus: round2(r * 0.071), extraDetrazione: 0 };
  if (r <= 15000) return { bonus: round2(r * 0.053), extraDetrazione: 0 };
  if (r <= 20000) return { bonus: round2(r * 0.048), extraDetrazione: 0 };
  if (r <= 32000) return { bonus: 0, extraDetrazione: 1000 };
  return { bonus: 0, extraDetrazione: round2(1000 * ((40000 - r) / 8000)) };
}

function calculateRalToNetto(rawConfig = {}) {
  const cfg = normalizeConfig(rawConfig);
  const ral = cfg.ral;
  const inps = round2(ral * INPS_RATE);
  const taxable = round2(Math.max(0, ral - inps));
  const irpef = computeIrpefLorda(taxable, cfg.taxYear);
  const detrazioneBase = computeDetrazioneDipendente(taxable);
  const cuneo = computeCuneoFiscale(taxable, cfg.useCuneo);
  const totalDetrazioneCap = round2(detrazioneBase + cuneo.extraDetrazione);
  const appliedDetrazione = round2(Math.min(irpef.total, totalDetrazioneCap));
  const irpefNetta = round2(Math.max(0, irpef.total - appliedDetrazione));

  // Regional and municipal addizionali apply when net IRPEF > 0.
  const addizionaleRegionale = irpefNetta > 0 ? round2(taxable * (cfg.regionalRate / 100)) : 0;
  const addizionaleComunale = irpefNetta > 0 ? round2(taxable * (cfg.municipalRate / 100)) : 0;
  const totalAddizionali = round2(addizionaleRegionale + addizionaleComunale);
  const totalTaxes = round2(irpefNetta + totalAddizionali);

  const annualNet = round2(Math.max(0, ral - inps - totalTaxes + cuneo.bonus));
  const monthlyNet = round2(annualNet / cfg.mensilita);
  const monthlyGross = round2(ral / cfg.mensilita);
  const totalDeduction = round2(Math.max(0, ral - annualNet));
  const effectiveRate = ral > 0 ? round2((totalDeduction / ral) * 100) : 0;
  const netRatio = ral > 0 ? round2((annualNet / ral) * 100) : 0;

  return {
    config: cfg,
    ral,
    inps,
    taxable,
    irpefLorda: irpef.total,
    irpefMidRate: irpef.midRate,
    detrazioneBase,
    cuneoExtraDetrazione: cuneo.extraDetrazione,
    cuneoBonus: cuneo.bonus,
    appliedDetrazione,
    irpefNetta,
    addizionaleRegionale,
    addizionaleComunale,
    totalAddizionali,
    totalTaxes,
    annualNet,
    monthlyNet,
    monthlyGross,
    totalDeduction,
    effectiveRate,
    netRatio
  };
}

if (typeof module !== 'undefined') {
  module.exports = {
    INPS_RATE,
    REGION_PRESETS,
    normalizeConfig,
    computeIrpefLorda,
    computeDetrazioneDipendente,
    computeCuneoFiscale,
    calculateRalToNetto
  };
}

'use strict';

const el = id => document.getElementById(id);
const storageKey = 'it-ral-netto.language';
const stateKey = 'it-ral-netto.state.v1';
const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const undoBtn = el('undoBtn');

const DEFAULT_STATE = Object.freeze({
  schemaVersion: 1,
  ral: 35000,
  mensilita: 13,
  taxYear: '2025',
  useCuneo: true,
  region: 'avg',
  regionalRate: 1.73,
  municipalRate: 0.80
});

const REGION_KEYS = [
  ['avg', 'regionAvg'],
  ['lombardia', 'regionLombardia'],
  ['lazio', 'regionLazio'],
  ['emilia', 'regionEmilia'],
  ['veneto', 'regionVeneto'],
  ['piemonte', 'regionPiemonte'],
  ['toscana', 'regionToscana'],
  ['campania', 'regionCampania'],
  ['custom', 'regionCustom']
];

let state = loadState();
let lastUndoSnapshot = null;
let toastTimer = 0;

function showToast(message, options = {}) {
  if (!toast || !toastText) return;
  const durationMs = options.durationMs ?? 1800;
  clearTimeout(toastTimer);
  toastText.textContent = String(message ?? '');
  if (options.canUndo && undoBtn) {
    undoBtn.hidden = false;
    toast.classList.add('has-action');
  } else if (undoBtn) {
    undoBtn.hidden = true;
    toast.classList.remove('has-action');
  }
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    toast.classList.remove('show', 'has-action');
    if (undoBtn) undoBtn.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }, durationMs);
}

function loadState() {
  try {
    const raw = localStorage.getItem(stateKey);
    if (!raw) return normalizeConfig(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return normalizeConfig(DEFAULT_STATE);
    return normalizeConfig(parsed);
  } catch {
    return normalizeConfig(DEFAULT_STATE);
  }
}

function saveState() {
  try {
    localStorage.setItem(stateKey, JSON.stringify({ ...state, schemaVersion: 1 }));
  } catch {
    // Ignore storage quota or private mode restrictions cleanly.
  }
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(storageKey)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

const regionSelect = el('regionSelect');
for (const [key] of REGION_KEYS) regionSelect.add(new Option(key, key));

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function formatEuro(amount, signed = false) {
  const rounded = Math.round(amount);
  const abs = Math.abs(rounded).toLocaleString('en-US');
  if (signed && rounded > 0) return '+€' + abs;
  if (rounded < 0) return '−€' + abs;
  return '€' + abs;
}

function formatNegEuro(amount) {
  const rounded = Math.round(Math.abs(amount));
  if (rounded === 0) return '€0';
  return '−€' + rounded.toLocaleString('en-US');
}

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = 'ltr';
  document.title = t.appTitle;
  el('appTitle').textContent = t.appTitle;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (let i = 0; i < REGION_KEYS.length; i++) {
    const [, msgKey] = REGION_KEYS[i];
    regionSelect.options[i].textContent = t[msgKey];
  }
  for (const id of ['language', 'help', 'close']) {
    const node = el(id);
    if (node) node.setAttribute('aria-label', t[id]);
  }
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (Object.hasOwn(t, key)) node.textContent = t[key];
  }
  const moreApps = el('moreApps');
  if (moreApps) moreApps.setAttribute('aria-label', t.moreAppsAria);
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'it-ral-netto', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  render();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(storageKey, choice);
    else localStorage.removeItem(storageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
el('help').onclick = () => dialog.showModal();

const shareBtn = el('share');
if (shareBtn) {
  shareBtn.onclick = async () => {
    const t = messages[currentLang()];
    const url = /^https?:$/.test(location.protocol) ? location.origin + location.pathname : '';
    const title = document.title;
    const summary = url ? `${title} — ${url}` : title;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(url ? { title, text: title, url } : { title, text: title });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(summary);
        showToast(t.shareCopied);
        return;
      } catch {}
    }
    try {
      const area = document.createElement('textarea');
      area.value = summary;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.append(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      showToast(ok ? t.shareCopied : t.shareFailed);
    } catch {
      showToast(t.shareFailed);
    }
  };
}

function svgEl(tag, attrs = {}) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  return node;
}

function renderSplitBar(res) {
  const svg = el('splitSvg');
  if (!svg) return;
  const W = 600;
  const H = 28;
  const total = Math.max(1, res.annualNet + res.totalTaxes + res.inps);
  const wNet = (res.annualNet / total) * W;
  const wTax = (res.totalTaxes / total) * W;
  const wInps = Math.max(0, W - wNet - wTax);
  svg.replaceChildren(
    svgEl('rect', { x: 0, y: 0, width: wNet.toFixed(1), height: H, fill: '#2f5746' }),
    svgEl('rect', { x: wNet.toFixed(1), y: 0, width: wTax.toFixed(1), height: H, fill: '#7d6b4f' }),
    svgEl('rect', { x: (wNet + wTax).toFixed(1), y: 0, width: wInps.toFixed(1), height: H, fill: '#b46a52' })
  );
}

function render() {
  const t = messages[currentLang()];
  const res = calculateRalToNetto(state);
  state = res.config;

  el('monthlyNetValue').textContent = formatEuro(res.monthlyNet);
  el('monthlySub').textContent = t.monthlySub.replace('{m}', String(state.mensilita));
  el('ratioPill').textContent = res.netRatio.toFixed(1) + t.netRatioSuffix;
  el('annualNetValue').textContent = formatEuro(res.annualNet);
  el('effectiveRateValue').textContent = res.effectiveRate.toFixed(1) + '%';
  el('monthlyGrossText').textContent = t.monthlyGrossSub.replace('{val}', formatEuro(res.monthlyGross));

  const ralInput = el('ralInput');
  if (document.activeElement !== ralInput) ralInput.value = String(state.ral);
  el('ralRange').value = String(Math.min(120000, Math.max(10000, state.ral)));

  regionSelect.value = state.region;
  const regInput = el('regRateInput');
  const munInput = el('munRateInput');
  if (document.activeElement !== regInput) regInput.value = state.regionalRate.toFixed(2);
  if (document.activeElement !== munInput) munInput.value = state.municipalRate.toFixed(2);

  for (const btn of document.querySelectorAll('.pill-sm[data-ral]')) {
    btn.setAttribute('aria-pressed', String(Number(btn.dataset.ral) === state.ral));
  }
  for (const btn of document.querySelectorAll('.mode-btn[data-mens]')) {
    btn.setAttribute('aria-pressed', String(Number(btn.dataset.mens) === state.mensilita));
  }
  for (const btn of document.querySelectorAll('.rule-btn[data-tax-year]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.taxYear === state.taxYear));
  }
  for (const btn of document.querySelectorAll('.rule-btn[data-cuneo]')) {
    btn.setAttribute('aria-pressed', String((btn.dataset.cuneo === 'on') === state.useCuneo));
  }

  el('labelIrpefGross').textContent = state.taxYear === '2026' ? t.rowIrpefGross2026 : t.rowIrpefGross2025;
  el('valRal').textContent = formatEuro(res.ral);
  el('valInps').textContent = formatNegEuro(res.inps);
  el('valTaxable').textContent = formatEuro(res.taxable);
  el('valIrpefGross').textContent = formatEuro(res.irpefLorda);
  el('valDetrazioni').textContent = formatNegEuro(res.appliedDetrazione);

  const bonusRow = el('cuneoBonusRow');
  bonusRow.hidden = res.cuneoBonus <= 0;
  el('valCuneoBonus').textContent = formatEuro(res.cuneoBonus, true);

  el('valIrpefNet').textContent = formatNegEuro(res.irpefNetta);
  el('valAddizionali').textContent = formatNegEuro(res.totalAddizionali);
  el('valNetAnnual').textContent = formatEuro(res.annualNet);

  renderSplitBar(res);
}

function updateState(patch) {
  state = normalizeConfig({ ...state, ...patch });
  saveState();
  render();
}

el('ralDown').onclick = () => updateState({ ral: Math.max(0, state.ral - 1000) });
el('ralUp').onclick = () => updateState({ ral: Math.min(500000, state.ral + 1000) });

el('ralInput').oninput = e => {
  const val = Number(e.target.value);
  if (Number.isFinite(val) && val >= 0) updateState({ ral: val });
};

el('ralRange').oninput = e => {
  updateState({ ral: Number(e.target.value) });
};

for (const btn of document.querySelectorAll('.pill-sm[data-ral]')) {
  btn.onclick = () => updateState({ ral: Number(btn.dataset.ral) });
}

for (const btn of document.querySelectorAll('.mode-btn[data-mens]')) {
  btn.onclick = () => updateState({ mensilita: Number(btn.dataset.mens) });
}

regionSelect.onchange = e => {
  const key = e.target.value;
  const preset = REGION_PRESETS[key] || REGION_PRESETS.avg;
  if (key === 'custom') {
    updateState({ region: 'custom' });
  } else {
    updateState({
      region: key,
      regionalRate: preset.regionalRate,
      municipalRate: preset.municipalRate
    });
  }
};

el('regRateInput').oninput = e => {
  const val = Number(e.target.value);
  if (Number.isFinite(val) && val >= 0) updateState({ region: 'custom', regionalRate: val });
};

el('munRateInput').oninput = e => {
  const val = Number(e.target.value);
  if (Number.isFinite(val) && val >= 0) updateState({ region: 'custom', municipalRate: val });
};

for (const btn of document.querySelectorAll('.rule-btn[data-tax-year]')) {
  btn.onclick = () => updateState({ taxYear: btn.dataset.taxYear });
}

for (const btn of document.querySelectorAll('.rule-btn[data-cuneo]')) {
  btn.onclick = () => updateState({ useCuneo: btn.dataset.cuneo === 'on' });
}

el('copySummary').onclick = async () => {
  const t = messages[currentLang()];
  const res = calculateRalToNetto(state);
  const text = t.summaryTemplate
    .replace('{year}', state.taxYear)
    .replace('{m}', String(state.mensilita))
    .replace('{ral}', formatEuro(res.ral))
    .replace('{inps}', formatEuro(res.inps))
    .replace('{irpef}', formatEuro(res.irpefNetta))
    .replace('{add}', formatEuro(res.totalAddizionali))
    .replace('{netAnnual}', formatEuro(res.annualNet))
    .replace('{netMonthly}', formatEuro(res.monthlyNet));

  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      showToast(t.copied);
      return;
    } catch {}
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    showToast(ok ? t.copied : t.copyFallback);
  } catch {
    showToast(t.copyFallback);
  }
};

el('resetBtn').onclick = () => {
  const t = messages[currentLang()];
  lastUndoSnapshot = { ...state };
  updateState(DEFAULT_STATE);
  showToast(t.resetDone, { canUndo: true, durationMs: 3600 });
};

if (undoBtn) {
  undoBtn.onclick = () => {
    if (!lastUndoSnapshot) return;
    const snap = lastUndoSnapshot;
    lastUndoSnapshot = null;
    updateState(snap);
    toast.classList.remove('show', 'has-action');
    undoBtn.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  };
}

translate();

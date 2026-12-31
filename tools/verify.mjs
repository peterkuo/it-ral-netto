import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { createCalculatorEngine } from './calculator-kit/runtime/engine.mjs';
import { validateDirectoryNames } from './directory-names.mjs';

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');

const calc = require(path.join(root, 'calc.js'));
const shell = require(path.join(root, 'calc-shell.js'));
const descriptor = require(path.join(root, 'calc-descriptor.js'));
const descriptorJson = JSON.parse(read('tools/calculator-kit/descriptor.json'));
const oracles = JSON.parse(read('tools/oracles/index.json'));
const { messages } = require(path.join(root, 'locales.js'));

const BASE_DEFAULTS = Object.fromEntries(descriptor.inputs.map(f => [f.id, String(f.default)]));

test('R219 test scope is versioned, linked and confirmed', () => {
  const profile = JSON.parse(read('tools/test-profile.json'));
  assert.equal(profile.status, 'confirmed');
  assert.equal(profile.checkedVersion, 'v003');
  assert.ok(Array.isArray(profile.tasks) && profile.tasks.length >= 1);
  assert.match(read('docs/HANDOFF.md'), /test-profile\.json/);
  validateDirectoryNames(JSON.parse(read('tools/directory-names.json')));
});

test('HTML invariants, zero inline styles, mobile first-screen 3 metrics, manual copy box, and SHA-256 CSP offline bundle', () => {
  const html = read('index.html');
  assert.match(html, /<html\b[^>]*\blang="it"[^>]*\bdata-region="IT"/);
  assert.doesNotMatch(html, /\sstyle="/);
  assert.match(html, /<dialog\b[^>]*\bid="aboutDialog"[^>]*\baria-labelledby="aboutTitle"/);
  assert.match(html, /id="msMonthlyVal"/);
  assert.match(html, /id="msAnnualVal"/);
  assert.match(html, /id="msRateVal"/);
  assert.match(html, /id="manualCopyBox"/);
  const offline = read('offline.html');
  assert.match(offline, /Content-Security-Policy/);
  assert.match(offline, /sha256-/);
  assert.doesNotMatch(offline, /unsafe-inline/i);
  assert.deepStrictEqual(descriptor, descriptorJson);
});

test('Trilingual it + en + zh-TW dictionary completeness (including update & recovery keys)', () => {
  const itKeys = Object.keys(messages.it).sort();
  const enKeys = Object.keys(messages.en).sort();
  const zhKeys = Object.keys(messages['zh-TW']).sort();
  assert.deepStrictEqual(enKeys, itKeys);
  assert.deepStrictEqual(zhKeys, itKeys);
  const html = read('index.html');
  for (const [, field] of html.matchAll(/data-text="([^"]+)"/g)) {
    assert.ok(messages.it[field], `Missing it.${field}`);
    assert.ok(messages.en[field], `Missing en.${field}`);
    assert.ok(messages['zh-TW'][field], `Missing zh-TW.${field}`);
  }
  for (const k of ['checking', 'latest', 'updated', 'updateFailed', 'conflictNotice', 'corruptNotice', 'clearFailedNotice', 'clearCorruptOnly', 'manualCopyLabel']) {
    assert.ok(messages.it[k] && messages.en[k] && messages['zh-TW'][k], `missing key ${k}`);
  }
});

test('T1-URGENT statutory regression guards: defaults strictly to 2026 IRPEF (23%/33%/43%) and 9.19% INPS', () => {
  assert.equal(BASE_DEFAULTS.taxYear, '2026', 'Default taxYear must be 2026');
  assert.equal(BASE_DEFAULTS.inpsEmployeeRatePct, '9.19', 'Default INPS rate must be 9.19%');

  const at40kImp = calc.computeItRalNetto({ ...BASE_DEFAULTS, annualRalEur: '40000.00', inpsEmployeeRatePct: '0.00', regionPreset: 'none' }, { evaluationDate: '2026-06-01' });
  assert.equal(at40kImp.ok, true);
  assert.equal(at40kImp.irpefMidRatePct, 33, 'Default 2026 2nd tier must be 33%');
  assert.equal(at40kImp.grossIrpefEur, 1040000, 'EUR 40k imponibile in 2026 must yield EUR 10,400.00 gross IRPEF (not 2025 EUR 10,640.00)');
  assert.equal(at40kImp.irpefSavingsVs2025Eur, 24000, 'EUR 40k imponibile saves EUR 240.00 vs 2025');

  const at40kRal = calc.computeItRalNetto({ ...BASE_DEFAULTS, annualRalEur: '40000.00' }, { evaluationDate: '2026-06-01' });
  assert.equal(at40kRal.ok, true);
  assert.equal(at40kRal.inpsEur, 367600, 'EUR 40k RAL at 9.19% INPS must deduct EUR 3,676.00');
  assert.equal(at40kRal.imponibileIrpefEur, 3632400, 'Imponibile IRPEF must be EUR 36,324.00');
});

test('All 34 independent-hand-calculation Oracles match BOTH computeItRalNetto AND native descriptor engine', () => {
  const engine = createCalculatorEngine(descriptor);
  assert.ok(oracles.cases.length >= 34);
  for (const c of oracles.cases) {
    assert.equal(c.origin, 'independent-hand-calculation');
    const opt = { evaluationDate: c.evaluationDate };
    const a = calc.computeItRalNetto(c.input, opt);
    assert.equal(a.ok, true, `calc.js failed on ${c.id}: ${a.reason}`);
    const bRes = engine.evaluate(c.input, opt);
    assert.ok(bRes && bRes.snapshot && bRes.snapshot.outputs, `descriptor engine failed on ${c.id}`);
    const b = bRes.snapshot.outputs;
    for (const [k, exp] of Object.entries(c.expected)) {
      if (typeof exp === 'number') {
        assert.strictEqual(typeof a[k], 'number', `calc.js type mismatch ${c.id}.${k} (got ${typeof a[k]})`);
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(Number(b[k]), exp, `descriptor mismatch ${c.id}.${k}`);
      } else {
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(b[k], exp, `descriptor mismatch ${c.id}.${k}`);
      }
    }
  }
});

test('Dual-layer input validation rejects malformed dates, out-of-window dates, grouped/3-decimal EUR, out-of-range INPS, and invalid enums', () => {
  const engine = createCalculatorEngine(descriptor);

  const badCases = [
    [{ ...BASE_DEFAULTS, annualRalEur: '-1.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, annualRalEur: '500000.01' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, annualRalEur: '35,000.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, annualRalEur: '35000.123' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, inpsEmployeeRatePct: '-0.01' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, inpsEmployeeRatePct: '15.01' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, inpsEmployeeRatePct: '9.195' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, taxYear: '2024' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, mensilita: '12' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, cuneoFiscale: 'maybe' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, regionPreset: 'sicilia' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS }, '2026-02-30'],
    [{ ...BASE_DEFAULTS }, '2025-12-31'],
    [{ ...BASE_DEFAULTS }, '2027-01-01']
  ];

  for (const [inp, dt] of badCases) {
    assert.equal(calc.computeItRalNetto(inp, { evaluationDate: dt }).ok, false, `calc.js should reject ${JSON.stringify(inp)} @ ${dt}`);
    assert.equal(engine.evaluate(inp, { evaluationDate: dt }).actionsAllowed, false, `native engine should reject ${JSON.stringify(inp)} @ ${dt}`);
  }
});

test('Shell CSV formula-injection guard, clean share URL, and V2 storage opt-in/clear invariants', () => {
  assert.equal(shell.escapeCsvCell('=1+1'), `"'=1+1"`);
  assert.equal(shell.escapeCsvCell('+SUM(A1)'), `"'+SUM(A1)"`);
  assert.equal(shell.getCleanShareUrl('it-ral-netto', { protocol: 'file:', origin: 'null', pathname: '/x' }), 'https://peterkuo.github.io/it-ral-netto/');
  assert.equal(shell.getCleanShareUrl('it-ral-netto', { protocol: 'https:', origin: 'https://example.test', pathname: '/it-ral-netto/' }), 'https://example.test/it-ral-netto/');
  assert.equal(calc.isValidStateV2(null), false);
  assert.equal(calc.isValidStateV2({ ...BASE_DEFAULTS, taxYear: '2024' }), false);
  assert.equal(calc.isValidStateV2(BASE_DEFAULTS), true);
  assert.equal(Object.keys(calc.PRESETS).length, 4);
  for (const [k, p] of Object.entries(calc.PRESETS)) {
    assert.equal(calc.computeItRalNetto(p).ok, true, `Preset ${k} must evaluate cleanly`);
  }
});

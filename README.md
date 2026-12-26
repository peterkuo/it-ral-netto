# IT RAL to Netto Salary

An offline-ready Italian gross-to-net salary calculator (*RAL → Netto*) for phones, tablets, and desktop browsers (`data-region="IT"`).

- **Live URL (pending GH publisher)**: https://peterkuo.github.io/it-ral-netto/
- **Public App Directory**: https://peterkuo.github.io/webApps/

## Features

- **13 or 14 Monthly Payments**: Instantly toggle between 13 (*tredicesima*) and 14 (*quattordicesima*) payments per year.
- **2025–2026 Italian Payroll Model**:
  - **INPS** employee IVS contribution (**9.19%**).
  - **3-Tier IRPEF**: 23% up to €28,000, 35% (2025 model) or 33% (2026 Legge di Bilancio model) from €28,000 to €50,000, and 43% over €50,000 (switchable in **?** Help & Rules).
  - **Detrazioni Lavoro Dipendente**: Art. 13 TUIR full-year (365 days) employee tax credits plus optional **Taglio Cuneo Fiscale 2025–2026** (tax-free bonus up to €20k and extra deduction up to €40k).
  - **Addizionali Regionali e Comunali**: Quick presets for major Italian regions/cities (Lombardia/Milano, Lazio/Roma, Emilia-Romagna/Bologna, Veneto/Venezia, Piemonte/Torino, Toscana/Firenze, Campania/Napoli, National Average) plus custom rate inputs.
- **Privacy & Offline**: All calculations and preferences stay strictly in your browser (`localStorage`), with zero uploads and a standalone zero-CDN `offline.html` download (`Ctrl+S` / `⌘S`).

## Disclaimer

For local reference and estimation only (Italy 2025–2026 IRPEF/INPS parameters). Not official tax, legal, or financial advice.

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/it-ral-netto/` with a random cache buster, excluding URL parameters, fragments, and user inputs. Local previews, offline launches, and downloaded HTML files skip counting.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)

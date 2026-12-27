# it-ral-netto 接手紀錄

## 專案定位與地區標記
- **產品名稱**：IT RAL to Netto Salary（義大利 RAL→Netto 薪資實領）
- **Slug / Repo**：`it-ral-netto` / `peterkuo/it-ral-netto`（待建倉）
- **地區分類**：**(A) 類硬法規／硬格式地區限定 App**，ISO 3166-1 alpha-2 地區代碼：**`IT`**（公開清單 `webApps` 標記 `data-region="IT"`）。
- **語系政策**：產品內文 UI 支援 `[it, en]`（首選語系不支援時自動回退至 `en`）；`tools/directory-names.json` 已填齊全 18 語系簡短名稱並註明適用義大利（IT）。
- **目前版本**：`v001 · Beta`（`version.js` 為 `v001`，頁首純文字低調顯示 `v001 · Beta by TaiOne`）。

## 預覽編號與離線單檔
- 執行 `node tools/icons.mjs` 產生 180/192/512 PNG 圖示、`node tools/prepare-preview.mjs` 確認 `v001` 並產出零 CDN 單檔 `offline.html`。
- `offline.html` 僅保留精確白名單 `#moreApps`（`https://peterkuo.github.io/webApps/`）與 `#feedback`（`https://peterkuo.github.io/webApps/feedback/`），含完整 MIT License。

## 本機預覽與測試指令
```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```
共用庫品質閘門：
```sh
node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs it-ral-netto --strict
node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs it-ral-netto
```

## GitHub 儲存庫、Pages 與公開目錄狀態
- **目前狀態**：已完成本機 `git init -b main`、乾淨 `git commit` 與 Local `catalog.mjs` 登記；**待 GH 發布員統一建倉、推送、啟用 Pages 與投遞 `directory-queue`**（遵循 GH 單線發布解耦規範，未執行 `gh repo create` 或 `git push`）。
- **目標儲存庫與 Pages 規格**：`https://github.com/peterkuo/it-ral-netto`（Public，`main` 分支 `/` 根目錄部署）、正式網址 `https://peterkuo.github.io/it-ral-netto/`。
- **公開清單投遞規格**：類別 **(A) 硬地區限定**、`data-region="IT"`、標籤 `Beta`、18 語名稱來源 `tools/directory-names.json`。

## 已測項目與結果
- `node tools/icons.mjs`：PASS（產出 `icons/app-180.png`、`192.png`、`512.png`）
- `node tools/prepare-preview.mjs`：PASS（`v001`，同步產出零 CDN 單檔 `offline.html`）
- `node --test tools/verify.mjs`：19/19 PASS（含 `calc.js` 零值 / 免稅區 / 13 vs 14 薪 / 2025 vs 2026 稅率 / >€50k 邊界驗證、`(A)` 類 `it`+`en` 語系回退、18 語 `directory-names.json`、`#moreApps` 與 `#feedback` 精確白名單及 SW 一致性）
- `node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs it-ral-netto --strict`：PASS（0 error, 0 warn）
- `node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs it-ral-netto`（於 `concurrency-gate` 槽位保護下執行）：PASS（5/5 gates）
- 無頭 Edge 深度互動與 Hit-Test（`1280x800` 與 `390x844`、`en`↔`it` 切換、RAL 預設/13↔14 薪/2025↔2026 稅率、Reset+Undo、`?` 彈窗 `#moreApps`/`#share`、`file://offline.html`）：ALL PASS（0 溢位、0 遮擋、手機互動控件全數 ≥ 44×44px）

## 免責與法規常數依據
- 主畫面結果區與「？」說明頁均明示「僅供本機試算參考，非正式法律／稅務／財務意見」。
- 模型依據（2025–2026）：INPS IVS 9.19%、3 級距 IRPEF（23% ≤ €28k、35% [2025] / 33% [2026] €28k–€50k、43% > €50k）、Art. 13 TUIR detrazioni lavoro dipendente（365 天全年度含 €25k–€35k 加給 €65）、Legge di Bilancio 2025–2026 Cuneo Fiscale（≤ €20k 免稅加給 / €20k–€40k 額外扣除）、Regional & Municipal Addizionali。

## 已知限制與下一步
- **待 GH 發布員接手**：統一建立 `peterkuo/it-ral-netto` 遠端倉、推送 `main`、啟用 Pages（`main` `/`）、驗收正式站並投遞 `directory-queue`（帶 `data-region="IT"` 與 `Beta`）。
- 轉正（移除 `Beta`）前須補齊 18 語系 UI 翻譯與 5 角色黑盒假人驗貨（Persona QA）。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-26T23:53:40.800Z
- **GitHub 儲存庫**：https://github.com/peterkuo/it-ral-netto（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/it-ral-netto/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs it-ral-netto --sync --queue` 投遞至 `webApps` 待合批收錄。

- 2026-12-27 (v002): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。

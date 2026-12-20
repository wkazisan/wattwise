# WattWise ⚡ — Open Source Electrical Calculator

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Tests](https://github.com/wkazisan/wattwise/actions/workflows/test.yml/badge.svg)](https://github.com/wkazisan/wattwise/actions/workflows/test.yml)

**বাংলাদেশের নিয়মে সব electrical হিসাব** — BNBC 2020, DESCO নীতিমালা ও BERC tariff অনুযায়ী।
An open-source electrical calculation website: load, cable sizing, voltage drop,
MCB/MCCB/RCBO protection, earthing, electricity bill, power factor, transformer,
solar-ready modules — built for Bangladesh first, open to every country and language.

🌐 **Live:** https://wattwise.asf.sale/  
📱 **Android APK (beta v0.30, offline):** https://wattwise.asf.sale/api/apk-download — file name `WattWise.apk` (no version in the file name; the version is shown inside the app and in the download section on the home page)  
🏷️ **Releases:** https://github.com/wkazisan/wattwise/releases — current and past versions, each with its `WattWise.apk` attached

> **Open Source (MIT) · Built with Muse AI**
>
> যে কেউ contribute করতে পারবে — নতুন calculator, **যেকোনো দেশের হিসাব**
> (country pack), **যেকোনো ভাষা** (i18n)। শুরু করতে [CONTRIBUTING.md](CONTRIBUTING.md) পড়ুন।

## Contribute / অংশ নিন

- 🧮 **New calculator** — one file in `assets/js/modules/` (template included), page auto-generated
- 🌍 **New country** — copy `assets/js/data/countries/_template.js` (Bangladesh `bd.js` is the example): your voltage, code clauses, tariff slabs
- 🗣️ **New language** — copy `assets/js/i18n/_template.js` (Bangla `bn.js` is the example)
- ✅ Every value needs a **source/clause**; unverified values are marked **"যাচাই করে নিবেন"** (please verify), never claimed as law
- 🧪 `npm install && npm run check` — TypeScript build + all tests must pass

## কী আছে

- **২২ calculator, beta v0.30:** Load, Cable + Voltage Drop, Protection Device (MCB/MCCB/RCCB/RCBO/overload/SPD/fuse), Earthing (pipe/chemical/plate/rod), বিদ্যুৎ বিল, PF/PFI, Transformer, Short-Circuit, Motor, UPS/IPS ও Battery, Generator, Solar PV, Phase Balancing, Busbar, IR Test, Maintenance, Protection Coordination ও Relay, Safety, Lightning/LPS, Basic Tools, Wiring Quick Reference, Electronics Study Tools
- **Interactive Components** (`/components`): transformer exploded view (part-এ tap করলে নাম/কাজ), PLC wiring drag/tap practice, DOL simulate (fault-এ সঠিক device trip), ABC viva quiz — নিজের SVG, phone touch, offline
- **৮টি Bangla guide** (`/guides`): বিদ্যুৎ বিল, cable size, MCB/RCCB, earthing, load, solar net metering, PF/PFI, motor/VFD — প্রতিটায় ব্যাখ্যা, FAQ ও calculator link
- **Android APK:** home page থেকে download, ২২ calculator + guides offline চলে (Components APK-তে নেই, website-এ আছে); নতুন version এলে app খুললেই update banner/notification
- **Pre-render:** সব 62 route-এর static HTML — প্রথম HTML-এই title/H1/content/schema, তার ওপর app hydrate হয়; sitemap 62 URL
- যন্ত্র **select** করলেই BNBC/DESCO গড় watt auto আসে (edit করা যায়) → সংখ্যা → row মোট → নিচে final মান + suggestion (কত mm² তার, কত A MCB, voltage drop %, সর্বোচ্চ দৈর্ঘ্য, earth wire, DB way)
- দৈর্ঘ্য **মিটারে**, উচ্চতা **cm-এ** (switch 122, socket 25, kitchen 110, AC 200, DB 165, geyser 180)
- প্রতিটা page-এ **Clear** button — শুধু বসানো তথ্য মুছবে, সূত্র/default নয়
- **PWA:** ফোনে install করা যায়, offline-এও হিসাব চলে
- **Data export/import:** Report থেকে JSON / CSV / TXT export, Print/PDF, আর JSON import করে আগের হিসাব ফিরিয়ে আনা
- Dark/light theme, বাংলা interface

## যাচাই করা মান

- BNBC: 230/400 V, voltage drop সীমা 2.5%, ন্যূনতম তার 5A→1.5 / 10A→2.5 / 15A→4 / 20A→6 mm²
- BERC LT-A tariff (জুন ২০২৬): lifeline 4.63, তারপর 5.26 / 8.50 / 9.10 / 9.62 / 15.01 / 17.35 ৳/kWh; demand charge 42 ৳/kW/মাস, VAT 5%
- Net metering: export credit 90% (Net Metering Guideline 2025); inverter AC sanctioned load-এর বেশি নয়
- MCB curve: B = 3–5×In, C = 5–10×In, D = 10–20×In (IEC 60898-1)

যে মান এখনো অফিসিয়াল সূত্রে যাচাই হয়নি, সেগুলোতে **"যাচাই করে নিবেন"** লেখা আছে — আইন হিসেবে ধরবেন না। চূড়ান্ত design লাইসেন্সপ্রাপ্ত প্রকৌশলী দিয়ে যাচাই করুন।

## Guides (বাংলায়)

- [বিদ্যুৎ বিল হিসাব — BERC slab ও demand charge](https://wattwise.asf.sale/guides/electricity-bill-bangladesh)
- [কত mm² তার লাগবে](https://wattwise.asf.sale/guides/cable-size-selection)
- [MCB, MCCB, RCCB, RCBO বাছাই](https://wattwise.asf.sale/guides/mcb-rccb-selection)
- [Earthing system](https://wattwise.asf.sale/guides/earthing-system)
- [বাসার load calculation](https://wattwise.asf.sale/guides/load-calculation-home)
- [Rooftop solar ও net metering (90% credit)](https://wattwise.asf.sale/guides/solar-net-metering-bangladesh)
- [Power factor ও PFI](https://wattwise.asf.sale/guides/power-factor-pfi)
- [Motor starter ও VFD](https://wattwise.asf.sale/guides/motor-starter-vfd)
- [Interactive Components — transformer/PLC/DOL](https://wattwise.asf.sale/components)

জনপ্রিয় calculator: [বিদ্যুৎ বিল](https://wattwise.asf.sale/electricity-bill-calculator) ·
[Cable ও Voltage Drop](https://wattwise.asf.sale/cable-voltage-drop-calculator) ·
[Protection Device](https://wattwise.asf.sale/protection-device-calculator) ·
[Earthing](https://wattwise.asf.sale/earthing-calculator) ·
[Solar PV](https://wattwise.asf.sale/solar-pv-calculator)

## Docs

- [Contributing](CONTRIBUTING.md) — calculator / country pack / language যোগ করার নিয়ম
- [Code of Conduct](CODE_OF_CONDUCT.md) · [Changelog / কাজের রেকর্ড](CHANGELOG.md)
- [নতুন calculation যোগ করা](docs/ADDING_A_MODULE.md) — এক ফাইলেই নতুন calculator, মূল code ছোঁয়া লাগে না
- [UI বদলানো](docs/EDITING_UI.md) — নাম/রঙ/theme এক ফাইল থেকে (`assets/js/site.config.js`)
- [প্রতিটা module-এর calculation system diagram](docs/module-diagrams.html)
- [Test report](docs/TEST_REPORT.md)
- [Backlink preparation (no spam)](docs/BACKLINKS.md) · [Embed badge](docs/EMBED.md)

## Tech

Dynamic architecture, কিন্তু site দেখতে কোনো build step লাগে না (GitHub Pages static):

- `index.html` shell + `assets/css/app.css` + `assets/js/app.js`
- `assets/js/site.config.js` — নাম, tagline, রঙ, default theme
- `assets/js/data.js` — tariff slab, cable table, যন্ত্রের তালিকা (rate বদলাতে এক জায়গা)
- `assets/js/modules/` — module registry: এক ফাইল = এক calculator, page নিজে তৈরি হয়
- `src/engine/*.ts` — TypeScript calculation engine (Watt/Ampere branded type, সূত্র type-safe);
  compile করা `dist/engine/` repo-তেই আছে
- `tests/` — engine-এর জানা-উত্তর test, DOM test, asset/HTTP test; push হলেই GitHub Actions-এ চলে
- `scripts/prerender.mjs` — সব route-এর static HTML তৈরি (`npm run prerender`)
- `api/` — Vercel functions: view count, APK download/open count, weekly Sheet report

## Android APK — repo-তে কোথায় আছে

APK binary file হিসেবে repo-তে নেই। Signed `WattWise.apk` (beta v0.30)
base64 **text** হিসেবে [`api/_apk-data.js`](api/_apk-data.js)-এ রাখা আছে,
আর [`api/apk-download.js`](api/apk-download.js) সেটা decode করে
`WattWise.apk` নামে serve করে (সঙ্গে download count)। Version তথ্য
[`app-version.json`](app-version.json)-এ — app এটা check করে update
notification দেখায়। নতুন APK build হলে `_apk-data.js` regenerate করতে হয়।

```bash
npm install && npm run check   # TypeScript build + সব test
```

## Repo structure / কাঠামো

Website Vercel-এ repo root থেকে deploy হয় বলে website-এর file root-এই থাকে;
app-এর অংশ `api/` + `app-version.json`-এ, documentation `docs/`-এ।
পুরো map: [docs/REPO_STRUCTURE.md](docs/REPO_STRUCTURE.md)

```text
index.html, <calculator>-calculator/, guides/, components/   # Website (pre-rendered page)
assets/        # CSS, JS, calculator module, data, i18n, WASM
src/engine/    # TypeScript calculation engine   rust-engine/  # Rust source
api/           # Vercel function: view/APK download/open count, Sheet report
app-version.json + api/_apk-data.js   # Android APK (base64) ও version
docs/          # Documentation ও releases/ (প্রতি version-এর notes)
scripts/ tests/ .github/              # Pre-render, test, CI ও template
```

## Keywords

electrical-calculator · open-source · bangladesh · bnbc · electrical-engineering ·
cable-sizing · voltage-drop · solar-pv · power-factor · earthing · typescript ·
pwa · calculator · energy · i18n · load-calculation · mcb · transformer · desco · berc

## License

[MIT](LICENSE) © 2026 Waiz Kuruni Ahmed Zisan (wkazisan). **Built with Muse AI.**

## Rust engine (WebAssembly)

Core calculations also exist in Rust (`rust-engine/`, cdylib) compiled to
`assets/wasm/wattwise-engine.wasm` (~11 KB). The loader
(`assets/js/rust-engine.js`) uses it for bill/current/voltage-drop when
WebAssembly is available and silently falls back to the JS engine otherwise —
results are identical. Rebuild:

```bash
rustup target add wasm32-unknown-unknown
cd rust-engine && cargo build --release --target wasm32-unknown-unknown
cp target/wasm32-unknown-unknown/release/wattwise_engine.wasm ../assets/wasm/wattwise-engine.wasm
node rust-engine/bench.mjs   # JS vs Rust WASM benchmark
```

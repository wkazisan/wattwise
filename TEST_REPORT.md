# WattWise — Test Report

তারিখ: 14 December 2026 · Version 2.0 (dynamic architecture upgrade)

## কী বদলেছে
- Monolith `index.html` (125 KB) ভেঙে: shell + `assets/css/app.css` + `assets/js/app.js`
- `assets/js/site.config.js` — নাম/tagline/রঙ/default theme/footer এক ফাইল থেকে
- `assets/js/data.js` — tariff slab, cable table, যন্ত্রের তালিকা এক জায়গায়
- Module registry (`assets/js/modules/`): এক ফাইল = এক calculator, page নিজে তৈরি হয়
- **৫টা নতুন Phase 2 calculator:** Phase Balancing (#10), Lighting (#11), Motor (#12),
  UPS/IPS ও Battery (#14), PLC Analog Scaling (#34) — মোট সচল calculator এখন ১৫টা
- TypeScript calculation engine `src/engine/` (branded Watt/Ampere/Volt type),
  compile করা `dist/engine/` repo-তে আছে — site দেখতে build লাগে না
- GitHub Actions-এ push হলেই test চলে (`.github/workflows/test.yml`)
- SEO: sitemap.xml, robots.txt, Open Graph meta

## Test ফলাফল — 36/36 pass, 0 fail
`npm run check` = TypeScript compile (strict) + `node --test` (36 test):

### Engine (জানা উত্তরের সঙ্গে মিলিয়ে) — 20 test
- বিল: 350 unit + 6 kW sanctioned → energy ৳2,848, demand ৳252, VAT ৳157, মোট **৳3,297**
  (BERC June-2026 slab: 5.26/8.50/9.10/9.62/15.01/17.35 + lifeline 4.63)
- Lifeline, prepaid rebate 0.5%
- Current 1φ/3φ, voltage drop (10 A, 30 m, 2.5 mm² → 1.93%, BNBC 2.5% pass) ও fail case
- BNBC minimum cable, cable pick (ampacity + VD), earth wire size
- Breaker pick, B/C/D curve trip range, Ib ≤ In ≤ Iz
- PF capacitor (100 kW, 0.80→0.98 → 54.7 kVAr), transformer kVA/current
- Earth rod ohm, motor FLC (5 HP → 7.2 A) + starting range
- Phase balance: সমান load-এ neutral 0 A; এক phase-এ সব হলে neutral = phase current
- Lighting lumen method, battery Ah (DoD/efficiency সহ), PLC 4–20 mA scaling

### DOM (আসল page load করে, jsdom) — 9 test
- Home render, sidebar-এ নতুন ৫ calculator + brand নাম config থেকে
- Library-তে 36 module, নতুনগুলো "এখনই চলছে"
- Motor উদাহরণ → FLC 7.2 A; Clear চাপলে ফল মুছে যায়
- Battery উদাহরণ → 236 Ah; Phase/Lighting/PLC উদাহরণের ফল যাচাই
  (PLC 12 mA → raw count 13,824)
- পুরনো calculator অক্ষত: Bill উদাহরণে ৳3,297, Load/Cable উদাহরণ চলে
- নতুন module Report-এ যোগ হয়

### Site/asset — 7 test
- HTML sanity: title, manifest link, CSS, script load order (config→data→registry→modules→app)
- সব JS ফাইলের syntax (`node --check`, 15+ ফাইল)
- Manifest valid JSON, icon আছে
- Service worker: cache `wattwise-v2`, নতুন সব asset তালিকায়
- Registry: ৫ module register, প্রতিটার calculate() উদাহরণে ফল দেয়, খালি input-এ ফাঁকা ফল
- data.js-তে verified tariff + Iron "গড় মান · যাচাই বাকি" label
- Local HTTP server-এ 16টা asset path — সব 200, কোনোটা খালি নয়

## Live যাচাই
- Push: commit `8d06224` (v2 upgrade, 49 ফাইল) + `932b05c` (sidebar order + category + audit)
- https://wkazisan.github.io/wattwise/ — live, নতুন version serve হচ্ছে
  (live `assets/js/modules/motor.js`-এ categoryসহ নতুন module পাওয়া গেছে)
- http://wkazisan.pro.bd/wattwise/ — live, একই নতুন `app.js`
  (sidebar-এ Calculator তালিকা প্রধান পেজের আগে — live code-এ যাচাই করা)
- GitHub Actions workflow ফাইল (`.github/workflows/test.yml`) repo-তে আছে local-এ,
  কিন্তু GitHub App-এর workflow permission না থাকায় push-এ 403 এসেছে —
  Zisan GitHub web থেকে ফাইলটা যোগ করলে বা App-কে workflows permission দিলে
  push-এই test চলবে। ততদিন `npm run check` local-এই ভরসা।

## জানা সীমাবদ্ধতা
- Cable ampacity table এখনো "যাচাই বাকি" (IEC 60364-5-52 ভিত্তি, catalogue মেলানো বাকি)
- Lighting-এর lux মান সাধারণ সুপারিশ, BNBC-র বাধ্যতামূলক মান নয়
- Motor starting গুণক, charger C/10 — আনুমানিক thumb rule, page-এ লেখা আছে
- RCD: IEC অনুযায়ী সুপারিশকৃত; BNBC clause যাচাই বাকি (আগের মতোই)
- Google Sheet-এর Bill tab-এ এখনো পুরনো placeholder rate — Zisan-এর অনুমতি পেলে ঠিক করা হবে
- Engine আর website-এর সূত্র দুই জায়গায় আছে (mirror) — একটা বদলালে অন্যটাও বদলাতে হবে;
  test দুটোকেই একই জানা উত্তরে আটকে রাখে

## আরো সাজেশন (অগ্রাধিকার অনুযায়ী)
1. **HTTPS enforce** — GitHub Settings → Pages-এ "Enforce HTTPS" চালু করা (wkazisan.pro.bd-তে এখন http দেখায়)
2. **Sheet-এর পুরনো rate ঠিক করা** — অনুমতি পেলেই Bill tab-এ June-2026 rate বসানো
3. **Phase 2-এর বাকি module** registry দিয়ে যোগ করা: Generator (#13), CT/PT (#15),
   Conduit/BOQ (#17) — প্রতিটা এখন এক ফাইলের কাজ
4. **Result share link** — হিসাবের মান URL-এ রেখে link পাঠালে একই ফল খুলবে
5. **Print/PDF report** — Report page থেকে সুন্দর print layout (এখন .txt download আছে)
6. **Analytics** — কে কোন calculator বেশি ব্যবহার করে (privacy-friendly, যেমন GoatCounter)
7. **Bangla font subset/self-host** — Google Fonts ছাড়াই দ্রুত load + পুরোপুরি offline
8. **PWA icon PNG** (192/512) — কিছু Android-এ install prompt-এর জন্য SVG যথেষ্ট নয়
9. **Custom domain wattwise.wkazisan.pro.bd** — আলাদা subdomain হলে HTTPS + branding পরিষ্কার
10. **User account / হিসাব save** — অনেক পরে, backend লাগবে; এখন localStorage-এ
    শেষ হিসাব মনে রাখা যেতে পারে (সহজ, server ছাড়া)

## Sidebar change (Zisan-এর নির্দেশ, screenshot অনুযায়ী)
- Sidebar-এ এখন **আগে calculator-গুলোর তালিকা** (১৫টা সচল), তার **নিচে "প্রধান পেজ"**
  (Final Plan, Home, Calculator Library, Report, Reference, Settings), সবার নিচে footer।
- Mobile-এ bottom nav আগের মতোই প্রধান পেজ নিয়ে থাকে — thumb-এর কাছে, ব্যবহার সহজ।
  Calculator-এ যেতে Library বা Home-এর search ব্যবহার হবে।
- DOM test দিয়ে order যাচাই করা হয়েছে।

## Drive audit findings (14 Dec 2026, folder আবার পড়ে)
পড়া হয়েছে: 7 subfolder-এর সব ফাইলের তালিকা, মূল 10টা note (163 list, module plan,
priority, inventory, book note, IR/tariff note, solar, tech decision, UI plan, gap check),
Line_by_Line_Notes-এর 18 item-এর তালিকা, আর Sheet-এর 13 tab + "258 তালিকা" ও Bill tab-এর মান।
**কিছু edit করা হয়নি** (আগের নিষেধ অনুযায়ী শুধু রিপোর্ট)।

### মিল আছে ✓
- Sheet-এর "258 তালিকা"-তে সত্যিই **258 entry** (259 row, headerসহ) — site-এর দাবি ঠিক।
- Solar note-এ net metering **100%** (2025 guideline) ঠিক আছে — site-এর সঙ্গে মেলে।
- Tariff note-এ LT-A 8.50, demand 42 ৳/kW ঠিক আছে।
- Fan capacitor (priority স্তর-১) site-এর Basic Tools-এ আছে।

### ভুল / অসঙ্গতি ⚠
1. **Sheet Bill tab-এ এখনো পুরনো placeholder rate** (75→4.63, 200→5.26, 300→7.20,
   400→7.59, 600→8.02, তার বেশি 12.67): 350 unit-এ Sheet দেয় **৳2,471.96**,
   যেখানে verified June-2026 rate-এ site দেয় **৳3,297** (6 kW ধরে)।
   Sheet নিজেই "placeholder — যাচাই বাকি" লিখে রেখেছে। অনুমতি পেলে ঠিক করা যাবে।
2. **Drive-এ তিন প্রজন্মের সংখ্যা পাশাপাশি আছে, কোনটা শেষ তা লেখা নেই:**
   module plan note-এ 30 module (MVP 8/Phase2 12/Phase3 10), 163-list ফাইলের শেষে
   32 module (9/13/10), আর চূড়ান্ত plan-এ **36 module (9/14/13)** — site শেষটাই ব্যবহার করে।
   Calculation সংখ্যাও 90 → 163 → 258 এভাবে বেড়েছে। পুরনো ফাইলগুলোতে
   "superseded/পুরনো" চিহ্ন দিলে ভবিষ্যতে গুলিয়ে যাবে না।
3. **258 তালিকার Module column-এ 51 রকম label** (যেমন "Transformer/Metering/Panel",
   "Advanced", "Estimate", "Motor/Generator (শিক্ষামূলক)") — 36 module-এর নামের সঙ্গে
   সরাসরি মেলে না। কোন entry কোন module-এ যাবে তা বুঝতে mapping দরকার।
   সবচেয়ে বড় দল EEE Study Tools (42 entry)।
4. **Tech decision note-এ Next.js + React সুপারিশ** ছিল; বর্তমান site vanilla JS +
   TypeScript engine (build ছাড়া GitHub Pages)। সিদ্ধান্তটা বদলেছে কিন্তু note-এ
   হালনাগাদ নেই — engine আলাদা রাখায় পরে Next.js-এ গেলেও সূত্র ফেলে দিতে হবে না।
5. 163-list-এ কিছু মান "যাচাই বাকি" চিহ্নিত যা এখন যাচাই হয়ে গেছে
   (VD সীমা 2.5% BNBC clause, MCB curve) — note হালনাগাদ করা যায়।

### Site-এ এখনো বাদ (পরিকল্পনা অনুযায়ী, ভুল নয়)
- Phase 2-এর বাকি: Generator (#13), CT/PT (#15), Conduit/BOQ (#17), IR Evaluator (#18),
  Load Schedule/SLD (#19), Maintenance (#20), ABC Viva (#21), EEE Study (#22)
  — registry দিয়ে প্রতিটা এক ফাইলে যোগ করা যাবে।
- Phase 3-এর 13 module-ই Library-তে তালিকা হিসেবে আছে, calculator হয়নি।
- 258-এর মধ্যে Lighting-এর LED driver (#258)-এর মতো ছোট entry আলাদা করে নেই।

## Module split প্রস্তাব (category অনুযায়ী)
36 module-এর মূল কাঠামো **বদলানো হয়নি** — শুধু registry-তে `category` field যোগ করা হয়েছে
(নতুন module-এ category লিখলেই হবে), যাতে পরে অনুমতি পেলে Library/sidebar category ধরে সাজানো যায়।

প্রস্তাবিত ৫ category:
| Category | Module নম্বর | কেন |
|---|---|---|
| বাসা ও ভবন | 2 Load, 3 Cable, 4 Protection, 5 Earthing, 9 DESCO, 10 Phase Balance, 11 Lighting, 16 Panel/DB, 17 Conduit/BOQ, 19 Load Schedule | বাসা/ভবনের wiring design-এর সব |
| Energy ও বিল | 6 Bill, 7 PF/PFI, 13 Generator, 14 UPS/Battery, 29 Solar, 33 Plant Economics | খরচ, backup, সাশ্রয় |
| শিল্প ও Automation | 8 Transformer, 12 Motor, 15 CT/PT, 18 IR Test, 20 Maintenance, 23 Short-Circuit, 24 Relay, 28 Transformer Analysis, 34 PLC | কারখানা/চাকরির কাজ |
| Line ও Safety | 25 Earthing Grid, 26 Overhead, 27 Line VD, 30 Power Quality, 31 Safety/LPS, 32 Audit | বিতরণ লাইন ও নিরাপত্তা |
| Study ও Viva | 1 Basic Tools, 21 ABC Viva, 22 EEE Study, 35 Electronics, 36 Communication | পড়াশোনা/লাইসেন্স পরীক্ষা |

সুবিধা: user নিজের কাজ অনুযায়ী খুঁজে পাবে; phase (MVP/2/3) বানানোর ক্রম হিসেবে ভেতরে থাকবে।
অনুমতি পেলে Library-তে category filter chip আর sidebar-এ category heading যোগ করা যাবে —
registry-তে category থাকায় কাজটা ছোট।

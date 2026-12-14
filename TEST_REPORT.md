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

## Test ফলাফল — 35/35 pass, 0 fail
`npm run check` = TypeScript compile (strict) + `node --test` (35 test):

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

### DOM (আসল page load করে, jsdom) — 8 test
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
- (publish-এর পর update করা হবে)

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

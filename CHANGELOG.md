# WattWise — কাজের রেকর্ড (CHANGELOG)

## 2027-01-01 — v0.50 design update (cache v37)

- Calculator pages follow the reference layout: breadcrumb, big title with subtitle, white input card, tinted result box with a big answer; formula/guide/example/FAQ stay below inside each calculator.
- Guide pages link to each other and to calculators from inside the text; related guides are chosen by category.
- Home page helpline strip with official distribution-company numbers (DESCO 16120, DPDC 16116, BREB 16899, NESCO 16603, BPDB 16200, WZPDCL 16117, Power Division central service 16999), each verified against an official source.
- Box spacing increased everywhere boxes touched, including FAQ items.
- Footer rebuilt as a card (icon, name, domain, description, bullets, June 2026 BERC tariff source box, EN/বাংলা language toggle); duplicate Built-by line removed, policy/contribute/portfolio/blog links kept.
- Mega dropdown opens on hover, fits the viewport height with its own scroll, and adapts columns to screen width.
- "The full plan" stat cards removed from the home page.
- Load calculator: home-type preset cards, "Your appliances" with days-per-month stepper, Custom item and Clear; add-appliance modal grouped by category with search, watt per appliance and a Done button.
- Prepaid recharge calculator in the reference style: amount chips (500/1,000/2,000/5,000), single/three-phase toggle, clear first/second recharge buttons, months-skipped stepper, big "reaches your meter" figure, colour breakdown bar with VAT/demand/meter-rent/rebate rows, and a second-recharge note.
- Maths unchanged: bill 180 units / 2 kW = ৳1,481.55; prepaid 600 Tk / 2 kW first recharge ৳449.67, second ৳574.29. Rebate basis unchanged.
- Version labels updated to beta v0.50; Android APK binary is still the v0.30 build, rebuild pending.

## 2026-12-29 — SEO audit fixes (cache v36)

- Components redirect is now permanent (308); all 22 maths pages consolidated into their calculator page formula section with permanent 308 redirects to the #formula anchor, removed from sitemap and internal links.
- Sitemap: real per-page lastmod, privacy/use policy excluded (35 URLs).
- Shorter home title, longer library and calculator meta descriptions, IR description trimmed to 160 characters.
- Related guide links from calculator pages; per-calculator WebApplication and FAQ schema; expanded calculator FAQ.
- Bill calculation unchanged: 180 units / 2 kW = ৳1,481.55.

## 2026-12-28 — v0.40 with V10.0 Alpha design, phase 1 (cache v35)

- Emerald/mint BITAC-style shell: off-white background, white rounded cards, pill buttons, notice ticker and hero stat card.
- Interactive Components removed completely: navigation, library card, routing, sitemap and prerender route removed; /components now redirects to /library. All 22 calculators unchanged.
- View counts are no longer shown on pages; backend counting continues unchanged.
- Mega dropdown navigation (calculator categories with counts and descriptions, More menu with Report/Reference/Settings/Guides/Privacy) and an EN/বাংলা toggle translating the main UI strings (full guide-body translation is phase 2).
- Every calculator page now has a formula/guide/example/FAQ section below the calculator; the bill page adds a unit-wise table (50–1000 units, LT-A, 1 kW, meter rent excluded) with a demand-charge guide link.
- Load calculator: home-type preset chips (single room/mess, small flat, flat+AC, large flat, village, summer peak) and a searchable add-appliance modal.
- Fixes: Report persists in localStorage across reloads; guide back button returns to the guides list; negative bill units/kW show a Bangla error; IR DAR is 1min/30s and PI is 10min/1min with separate 30s/1min/10min readings; UPS size label no longer claims 25%. Reference standard cable table kept as-is with its warning (128/156 mm² are not standard sizes — verify before use).
- v0.40 parked items included: AI-crawler robots rules now disallow /api/; guide pages gained static tables (LT-A slab, MCB/RCCB sizes, cable ampacity); meta keywords removed; home title shortened; FAQ schema now matches the page FAQ; calculator card titles are H3 with a skip-link; case-insensitive URLs redirect / route lowercase; Content-Security-Policy added in Report-Only mode first (enforce after observing reports); import JSON is sanitized (primitive-only, prototype-pollution keys stripped, report pg whitelist) against XSS; CSV export guards spreadsheet formula injection; silent undersize caps now warn (breaker 630 A, transformer 2500 kVA, IPS 5000 VA, generator 1000 kVA); negative earthing resistivity and negative load watt are rejected; form labels are associated with inputs (for/id); bill page gained prepaid-recharge and appliance running-cost sections; sitemap gained hreflang alternates; Organization and maths HowTo schema added.
- Version labels updated to beta v0.40 (hero, footer, policies, llms, README, app-version.json 0.40.0/40). The Android APK binary is still the v0.30 build — APK rebuild is phase 2.
- Bill check unchanged: 180 units / 2 kW = 1481.55 Tk.

## 2026-12-28 — Maths back navigation fix (cache v34)

- Back from any of the 22 maths pages now returns to its own calculator page instead of Home/Library: in-page back button targets the parent calculator, browser/phone back is seeded Home → calculator → maths, and calculator → maths navigation pushes history instead of replacing it.

## 2026-12-27 — Performance and code-quality fixes (cache v33)

- Tests no longer hardcode asset version or og-image.svg: dynamic ?v=<version> checks, og-image.png, index/service-worker version consistency — CI stays green on version bumps.
- updateMeta() now keeps rich guide Article fields (dates, image, publisher) and correct breadcrumb names (guide title, maths parent calculator) instead of codenames after JS render.
- Search typing is debounced (140 ms) and re-renders only the page body, skipping nav/meta/view-count work per keystroke.
- Fonts trimmed to Hind Siliguri 400+700 and IBM Plex Mono 500 (500/600 mapped to 400/700); dead GA fallback and Vercel Web Analytics removed, GA4 kept.
- Service worker: smaller precache (no og-image/module-diagrams/inline CSS), per-asset install tolerance, cache-first versioned assets, same-origin + font caching only, branded 404 fallback instead of homepage. site.config/data/rust-engine now versioned for immutable caching.
- Guide titles shortened to 60 characters or less, maths descriptions to 160 or less; /report and /settings are noindex and removed from the sitemap (60 URLs).
- Removed dead /downloads header config. All 22 calculators unchanged; bill check 180 units / 2 kW = 1481.55 Tk still passes.

## 2026-12-27 — SEO fixes (codename titles, og PNG, schema, redirect)

- Fixed prerender metadata parsing to accept double-quoted module metadata: 14 calculator pages (and their maths pages) no longer show codenames (phasebal, motor, solarpv…) in title/meta description; llms.txt names/descriptions fixed too.
- Maths pages now have unique meta descriptions per calculator instead of one shared text.
- Guide Article JSON-LD now includes datePublished, dateModified, image and publisher.
- og:image/twitter:image now point to a real PNG (/assets/og-image.png, 1200×630, served via api/og-image.js) because social crawlers do not render SVG previews.
- Old-domain redirect (wkazisan.pro.bd/wattwise/…) now keeps the path instead of sending every deep link to the homepage.
- Guide pages: og:type=article with published/modified times and author; visible byline (author, dates), contents list and sources section on every guide.
- Maths breadcrumb is now Home → Calculator → Maths (guides: Home → Guide → article); maths pages gained an explanatory intro from the calculator's own description.
- Added twitter:image:alt, branded 404 page, security headers (nosniff, Referrer-Policy, Permissions-Policy, X-Frame-Options), immutable cache for versioned (?v=) assets, deferred app scripts, PNG PWA icons (192/512/maskable) + apple-touch-icon, manifest theme_color matched to meta, removed empty data:, favicon. Cache v32.
## 2026-12-27 — Verification files

- Added Gridinsoft and Yandex site verification files.

## 2026-12-26 — SEO landing content and author credit

- Added explanation, formula, worked example and FAQ sections to the electricity bill, cable/voltage-drop, IPS/battery and solar PV calculator pages (verified maths; unverified values marked যাচাই করে নিবেন).
- Footer now credits: Built by Waiz Kuruni Ahmed Zisan (wkazisan) — Diploma Electrical Engineer, Bangladesh, linking to wkazisan.pro.bd.

কবে কী কাজ হলো, তার তালিকা। নতুন কাজ হলে সবার ওপরে নতুন তারিখের entry যোগ হবে।
ফরম্যাট: তারিখ — কী যোগ/বদল হলো (যোগ / বদল / ঠিক / যাচাই)

---

## 25 December 2026

- **বদল (Analytics):** Google Analytics GA4 এখন WattWise-এর নিজস্ব আলাদা property (G-HRP9H85QVR) — আগের combined property বাদ, deferred load ও UI/calculator অপরিবর্তিত।
- **যোগ (Analytics):** Google Analytics GA4 যোগ — page load-এর পরে deferred load, UI/calculator অপরিবর্তিত।

- **ঠিক (Redirect):** পুরনো ছোট URL (`/bill`, `/load`, `/cable`, `/wiringref`সহ ২২ calculator-এর সব short slug) আসল calculator page-এ redirect আগেই ছিল — live যাচাইয়ে সব 308 ঠিক পাওয়া গেছে। বাকি ছিল `/maths` (404 আসত; maths page প্রতি calculator-এর নিচে, একক index নেই) → এখন `/library`-তে 302, আর `/home` → `/` 301। `vercel.json` ও `_redirects` দুটোতেই যোগ, regression testসহ।

## 23 December 2026

- **যোগ (SEO entity):** Person schema-তে স্থায়ী `@id` (wkazisan.pro.bd/#person), alternateName (Ahmed Zisan, Engineer Zisan, ইঞ্জিনিয়ার জিসান, আহম্মেদ জিসান, ওয়াইজ কুরুনি আহম্মেদ জিসান, wkazisan) ও sameAs (portfolio, blog wkazisan.ami.bd, WattWise, GitHub, LinkedIn, Facebook); WebSite/WebApplication-এর author/creator/publisher ওই Person-এর দিকে নির্দেশ করে। Footer-এ Portfolio ও Blog link, llms.txt-তে Author অংশ। Calculator/UI অপরিবর্তিত; Auto/Light/Dark theme আগের মতোই।

## 20 December 2026

- **ঠিক (CI test):** GitHub Actions-এর Test check fail হচ্ছিল — rust test আলাদা `assets/wasm/wattwise-engine.wasm` binary ফাইল খুঁজত, কিন্তু snapshot push text-only বলে binary repo-তে কখনো যায়নি (site-এ WASM loader-এর ভেতরে base64 embedded, তাই website ঠিকই চলত)। এখন test loader-এর embedded base64 decode করেই যাচাই করে — CI-তেও 98/98 pass।
- **যোগ (GitHub Release):** v0.30 release notes `docs/releases/v0.30.md`-এ তৈরি, README-তে Releases link (github.com/wkazisan/wattwise/releases) — `WattWise.apk` assetসহ release, যাতে মানুষ current ও আগের সব release দেখতে পারে।
- **যোগ (Repo structure):** `docs/REPO_STRUCTURE.md` map + README-তে কাঠামো — website root-এই (Vercel/pre-render URL না ভেঙে), app-এর অংশ `api/` + `app-version.json`, docs `docs/`-এ; Android app কোথায় আছে তাও লেখা।
- **বদল (Docs):** README ও CONTRIBUTING v0.30 অনুযায়ী হালনাগাদ — ২২ calculator-এর আসল তালিকা, Interactive Components, ৮ guide, Android APK download ও repo-তে APK কোথায় আছে (`api/_apk-data.js`-এ base64 text, `api/apk-download.js` serve করে) লেখা; সব md/template-এ "যাচাই বাকি" বদলে "যাচাই করে নিবেন"।
- **যোগ (Contribute):** footer-এ Privacy Policy ও Use Policy-র পাশে Contribute link — GitHub repo (github.com/wkazisan/wattwise), নতুন tab-এ খুলবে। Cache v31।
- **যোগ (APK download):** Home-এ Android APK download section — file-এর নাম শুধু `WattWise.apk` (version নামে নেই, app-এর ভেতরে footer-এ ও download section-এ beta v0.30)। `/api/apk-download` দিয়ে download count, app দিনে একবার `/api/app-open`-এ open count ping (কোনো personal তথ্য নয়), নতুন version এলে app খুললেই online check করে banner + Android notification (`app-version.json`)। Friday Sheet report-এ APK download/open count (মোট + 7 দিন) views-এর সঙ্গে যাবে। Cache v30, tests 98/98।
- **ঠিক (load stability audit, একবারে সব):** video-তে দেখা লেখার চেহারা বদলানোর কারণ ছিল Google Fonts `display=swap` — প্রথমে system Bangla font, পরে Hind Siliguri এসে hero wrap/layout নড়ত। এখন আসল woff2 preload + `display=optional` (দেরি হলে মাঝপথে swap হয় না), view count-এর জায়গা fixed width (… থেকে সংখ্যা এলেও card নড়ে না), scrollbar-gutter stable। Cache v29, tests 97/97।
- **ঠিক (load flash, পুরোপুরি):** pre-render এখন আসল app code jsdom-এ চালিয়ে তৈরি — প্রথম HTML-এই পুরো website structure (top nav, hero, search, category chip, 22 calculator card), মাঝখানের আলাদা card-list আর loading bar বাদ, পুরো CSS inline, fade dimming বাদ। JS ছাড়া first paint আর JS-সহ hydrated page screenshot-এ pixel-identical (desktop/mobile/Load, 0% diff)। Cache v28, tests 96/96।
- **ঠিক (plain-text flash / FOUC):** page load-এর শুরুতে pre-rendered লেখা plain text হয়ে ভেসে উঠত, তারপর website আসত — inline critical CSS যোগ, pre-rendered content এখন site-এর card design-এই প্রথম paint থেকে দেখায়, static brand/bottom-nav shell ও loading bar, Google Fonts non-blocking। Cache v27, tests 96/96।
- **যোগ (Policy):** Privacy Policy ও Use Policy আলাদা readable page (`/privacy-policy`, `/use-policy`) — pre-rendered HTML-এও পুরো লেখা থাকে (JS ছাড়াও পড়া যায়); main pageসহ সব page-এর footer থেকে ছোট করে দুটো link, যাতে যে কেউ ঢুকে পড়তে পারে। Cache v26।
- **ঠিক (Components label):** Transformer SVG-র label কালো box-এ কালো লেখা আর PLC box dark theme-এ সাদা পটভূমিতে সাদা লেখা দেখাত — CSS-এ না-থাকা variable (`--text/--surface/--border`) ব্যবহার হয়েছিল। এখন site-এর আসল theme variable (`--ink/--card/--card2/--line`), core/motor label-এ গাঢ় লেখা, fault/wire বোতাম wrap হয়ে card-এর বাইরে যায় না। Cache v25।

### v0.30 (beta) — Interactive Components, cable standard, earthing types
- **যোগ:** `/components` Interactive Components ও Tools — Transformer exploded view (core/HV/LV/oil/conservator/breather/bushing/radiator/tap/Buchholz part-এ tap করলে নাম, কাজ ও related calculator), PLC wiring drag/tap practice (sensor/push button input, lamp/contactor output; ঠিক হলে সবুজ, ভুল হলে hint), DOL simulate (start/stop, overload/short/earth-leakage fault-এ সঠিক device trip), ABC viva quiz, সব component catalogue। নিজের SVG, phone touch, offline।
- **বদল (Cable):** তারের ধরন selector — BYA, BYA-FR/FRLS, LSZH, BYM/BYFY, flexible, NYY, XLPE 2XY/N2XY, armoured, MV XLPE 6/10(12) kV; প্রতিটার company standard label (BDS 900/BS 6004, BS 7211, BDS 899/BS 6500, VDE 0271/IEC 60502-1, IEC 60502-2), voltage grade U0/U(Um) ও peak voltage check, installation/ambient/grouping derating, resistance Ω/km ও I²R loss। Size শুধু ampere/table দিয়ে নয় — current, resistance, peak voltage, voltage drop একসঙ্গে বিবেচনা করে। Standard cable table-কে ব্যক্তিগত note বলা বন্ধ।
- **যোগ (Earthing):** Pipe/chemical/plate/rod অনুযায়ী আলাদা input ও formula live (আগে local coded, এখন v0.30-তে push)।
- **সংখ্যা:** footer beta v0.30, sitemap 53 URL, cache v23, tests 91/91।
- **যোগ (Guide pages):** `/guides` + 8টি Bangla guide (বিদ্যুৎ বিল, cable size, MCB/RCCB, earthing, load, solar net metering 90%, PF/PFI, motor/VFD) — প্রতিটায় ব্যাখ্যা, FAQ ও calculator link; Article+FAQ schema।
- **যোগ (Pre-render):** সব 62 route-এর static HTML (`scripts/prerender.mjs`) — আসল title/description/canonical/OG/H1/content/schema প্রথম HTML-এই, SPA তার ওপর hydrate হয়। Sitemap 62 URL।
- **যোগ (AI SEO):** robots.txt-এ AI crawler allow (GPTBot/ClaudeBot/PerplexityBot/Google-Extended), `/api/` disallow; `llms.txt` হালনাগাদ + `llms-full.txt`; WebSite/WebApplication/Breadcrumb/Article/FAQ schema।
- **যোগ (Backlink prep, no spam):** README-তে guide/calculator deep link, `docs/BACKLINKS.md` (legit জায়গা + ready copy), `docs/EMBED.md` badge snippet। Cache v24, tests 93/93।


- **ঠিক (Earthing):** ধরন বদলালে এখন সেই ধরনের তথ্যই চায় — Pipe-এ pipe-এর ধরন/ব্যাস/wall/ছিদ্র/backfill, Chemical-এ compound-এর ধরন/bore ব্যাস/compound kg/রক্ষণাবেক্ষণ, Plate-এ ধরন/মাপ/পুরুত্ব/গভীরতা/backfill, Rod-এ rod-এর ধরন। প্রতিটার নিজস্ব সূত্রে ফল বদলায় (plate: R≈(ρ/4)√(π/A); chemical: bore ব্যাসের electrode); backfill/compound-এর কম ধরা আনুমানিক বলে লেখা, কাঠকয়লা+লবণের মরিচা/ধুয়ে যাওয়ার সতর্কতা আছে। Cache v22, tests 88/88।
- **ঠিক (mobile view):** Load calculator-এ যন্ত্র select, সংখ্যা, Watt, মোট আর Phase field-এর লেখা কেটে যেত — appliance row এখন wrap হয় (select পুরো প্রস্থে, সংখ্যা/Watt/মোট পরের সারিতে), mobile-এ field এক কলামে full width। Cache v21।
- **ঠিক (live bug, একই দিন):** Generator ও Solar PV calculator-এ ফল ফাঁকা আসত — stats তালিকায় comma বাদ থাকায় পরের row গুলো index হয়ে হারিয়ে যেত; comma ঠিক, Fuel/Inverterসহ সব row এখন দেখায়। সব 22 calculator-এর maths page-এ আসল formula (আগে generic 7+ page-এ শুধু সাধারণ লেখা ছিল — এখন সব generic module-এর নিজস্ব formula)। `/privacy` → `/privacy-policy` (আর `/use` → `/use-policy`) redirect। Settings-এর লেখা ঠিক + “সব খসড়া ও পছন্দ মুছুন” reset বোতাম সত্যিই যোগ (আগে লেখা ছিল, বোতাম ছিল না)। Home spacing (hero/search/chips/section) সমান করা। Cache v20, tests 86/86, সব 22 calculator উদাহরণে ফল যাচাই।

### v0.27 (beta) — 39 → 25 calculator, Zisan-এর নির্দেশে
- **বাদ (নাম ধরে বলা 14টি):** Generation/Plant Economics, CT/PT ও Metering, Audit Checklist, Earthing Grid, Overhead Sag, Distribution Line VD, Transformer Analysis, Power Quality (SPD Lightning/LPS-এর সঙ্গে থাকে), ABC Viva, EEE Study, Communication Study, DESCO sanctioned load, বাসা Layout/DB, PLC Analog Scaling। পুরনো URL Library-তে redirect। নাম না-বলা কোনো calculator বাদ হয়নি।
- **যোগ/বড়:** Protection Device (MCB/MCCB/RCBO/RCCB/overload/SPD/fuse, BD-তে পাওয়া size, curve/category, breaking capacity), PF/PFI advanced (step, detuned, APFC, discharge, fuse/contactor), Transformer industry (%Z, fault, tap, vector, cooling, protection) + Short-Circuit, Motor type/torque/RPM-slip/VFD rating ও affinity, UPS/IPS+Battery (surge, series/parallel, DoD, C-rate, runtime, charging, waveform), Generator (fuel, derating, exhaust/ventilation/noise, sync), Solar all-in-one (inverter/MPPT, controller, cable, roof, net metering **90% credit**), Phase Balancing+Busbar ধারণা, Maintenance expanded (battery/boiler, PM schedule), LPS deeper (SPD coordination), Basic Tools (RMS, capacitor/resistor code, runtime, star-delta, load factor, series/parallel), earthing types, cable সর্বোচ্চ দৈর্ঘ্য ও derating, load/demand/diversity factor।
- **ঠিক:** BNBC socket 250 mm, switch 1220 mm; prepaid recharge (প্রথম recharge-এ demand+rent, VAT 5%, rebate 0.5%, বাদ পড়া মাস); Wiring service cable kW অনুযায়ী বদলায়; “যাচাই বাকি” বদলে “যাচাই করে নিবেন”।
- **UI/SEO:** হিসাব/রিসেট/উদাহরণ বোতাম input-এর নিচে, feedback/link-copy box বাদ, Load overlap ঠিক, Enter-এ পরের field ও শেষে auto-calc, Home/Library/title একই নাম, প্রতি calculator-এর নিচে গণিত/Formula page (`/<slug>-calculator/maths`), URL `/...-calculator` + পুরনো redirect, footer শুধু WattWise · Open Source (MIT) · Built with Muse AI · beta v0.27, Privacy/Use Policy (সরকারি reference, লাইসেন্সপ্রাপ্ত প্রকৌশলী দিয়ে যাচাই), About Me page `/about-me` (SEO/Person JSON-LD, sitemap-এ আছে, home/nav/footer-এ link নেই)।
- **সংখ্যা:** 25 calculator, sitemap 58 URL, SW cache v18। বানানো সংখ্যা নেই।
- **ঠিক (full audit, একই দিন):** Motor-এ torque/slip/VFD rating/affinity saving এখন ফলে দেখায় (আগে input থাকলেও ফলে আসত না); UPS/IPS-এ motor surge এখন VA বাছাইয়ে ধরা হয়; Wiring Quick Reference ক্রমে সবার শেষে; PF/PFI নাম সব জায়গায় এক; manifest/package-এ পুরনো “39 modules” বদলে 25 calculators।
- **বাদ (একই দিন, AutoCAD-এর জন্য):** Lighting, Conduit/Trunking ও BOQ, Load Schedule ও SLD main থেকে সরানো (তথ্য Drive-এ parked); এখন **22 calculator**, sitemap 52 URL, SW cache v19। পুরনো URL Library-তে redirect।
- **Hosting:** Netlify backup (wattwise-bd) সরানোর নির্দেশ — মূল site Vercel-এই (wattwise.asf.sale), domain অপরিবর্তিত।
- **যাচাই:** tests 81/81; bill 180 unit/2 kW = ৳1,481.55 অপরিবর্তিত।
- **ঠিক (একই দিন, live bug):** `/about-me` ও `/<slug>-calculator/maths` route-এ title ঠিক এলেও body home/আগের page থেকে যেত — router fallback (`isValidPage`) about/policy/maths চিনত না, আর maths page-এ undefined `NOTES` crash করত। দুটোই ঠিক; cache v17। Bill slab breakdown যাচাই: 75×৳5.26 + 105×৳8.50, মোট ৳1,481.55 — আগেই ঠিক ছিল, regression test যোগ। Tests 82/82।

---

## 17 December 2026

### Practical addition (বই + note থেকে, theory বাদ) — 36 → 39 calculator
- **যোগ (নতুন calculator):** Lightning/LPS (`/lps`) — down conductor সংখ্যা, air terminal protection radius, BNBC Gazette earth লক্ষ্য (10 তলা পর্যন্ত ≤10 Ω, high-rise ≤2 Ω); class/mesh/spacing IEC 62305-3 প্রচলিত মান, যাচাই বাকি labelসহ
- **যোগ (নতুন calculator):** Busbar Sizing (`/busbar`) — current থেকে mm×mm বাছাই, তামা 1.5 / অ্যালুমিনিয়াম 1 A/mm² thumb rule, আনুমানিক ও যাচাই বাকি labelসহ
- **যোগ (নতুন page):** Wiring Quick Reference (`/wiringref`) — subcircuit limit, service cable, সুইচ-সকেটের উচ্চতা, fan capacitor, pole burial; BNBC-নিশ্চিত আর যাচাই বাকি মান আলাদা করে লেখা
- **যোগ (Motor):** Magnetic Contactor বাছাই Zisan-এর note-এর standard rating list (9–2250 A) দিয়ে — FLC-র পরের সাইজ; manufacturer catalogue-ই চূড়ান্ত বলে লেখা
- **যোগ (Transformer Analysis):** parallel load sharing (kVA/%Z অনুপাতে ভাগ, overload সতর্কতা) আর all-day efficiency (দিনের load ধরন অনুযায়ী)
- **যোগ (DESCO):** demand charge দেখানো (BERC LT-A ৳42/kW/মাস, VATসহ) আর supply threshold (1-phase ≤7.5 kW, 3-phase LT 8–80 kW, MT 11 kV >80 kW)
- **যোগ (IR Test):** 50/point নিয়ম, transformer IR নির্দেশিকা (200 MΩ, বইয়ের মান যাচাই বাকি), motor IR নিয়ম
- **যোগ (Line VD):** PBS VDF পদ্ধতি (VD% = kW × km × VDF, kW-km) আর system loss %
- **যোগ (PLC):** timer preset (delay ÷ resolution, Siemens TON TIMEসহ) আর counter preset
- **যোগ (Reference):** Zisan-এর note-এর cable table হুবহু, source ও অমিলসহ — হিসাবের IEC মান বদলানো হয়নি
- **ঠিক (Protection/Cable):** 16A breaker-এ অযথা 6 mm² তার আসত — এখন BNBC floor অনুযায়ী 4 mm² (ampacity check আগের মতোই)
- **ঠিক (Google Sheet):** Bill tab-এর পুরনো placeholder rate বদলে June 2026 BERC LT-A (lifeline 4.63, slab 5.26/8.50/9.10/9.62/15.01/17.35); 350 unit/6 kW = ৳3,297, 180 unit/2 kW = ৳1,481.55 যাচাই করা
- **বদল (সংখ্যা):** 39 calculator, sitemap 44 URL, llms.txt/API view-count whitelist/SW cache v15 হালনাগাদ; আগের 36 calculator-এর একটাও বাদ/লুকানো হয়নি
- **যাচাই:** tests 83/83; bill 180 unit = ৳1,481.55 অপরিবর্তিত

---

## 16 December 2026

### Weekly view report auto Google Sheet-এ (Vercel Cron, Muse ছাড়া)
- **যোগ (server):** `api/cron-weekly-views.js` — Vercel Cron প্রতি শুক্রবার 03:00 UTC (সকাল ৯টা Asia/Dhaka, `vercel.json` crons `0 3 * * 5`) Upstash থেকে সব ৪১ page-এর count নিয়ে Google Apps Script webhook-এ (`SHEET_WEBHOOK_URL` + `SHEET_WEBHOOK_SECRET`) পাঠায়; `CRON_SECRET` বসালে বাইরের ডাকে 401; storage/webhook না থাকলে graceful `ok:false`, crash নয়
- **যোগ (Sheet):** `docs/google-sheet-views.gs` — secret যাচাই করে `Weekly Views` sheet-এ তারিখ, মোট, Δ মোট, প্রতি page-এর count ও আগের সপ্তাহ থেকে Δ row যোগ করে (header প্রথমবার নিজে তৈরি)
- **যোগ (guide):** `docs/VIEWS_SHEET_SETUP.md` — Bangla ধাপে ধাপে একবারের setup (Sheet → Apps Script → Web app deploy → Vercel env → redeploy → যাচাই); Hobby plan-এ সপ্তাহে একবার cron চলবে
- **অক্ষত:** site-এর load/render-এ কোনো প্রভাব নেই (cron server-side), ৩৬ calculator / 258 calculation

### PageSpeed fix: underline, bill counter, কম network call, llms.txt
- **ঠিক (design):** home card ও related link-এ live-এ থেকে যাওয়া underline স্পষ্টভাবে বাদ (`.tool`/`.rellink`সহ সব link-এ `text-decoration:none!important`); asset cache-bust (`app.css?v=14`, `app.js?v=14`) + service worker cache v14, যাতে পুরনো CSS cache থেকে না আসে
- **ঠিক (counter):** বিদ্যুৎ বিল pageসহ সব page-এ 👁 counter এখন render-এর সঙ্গে সঙ্গেই দেখায় (`👁 … বার দেখা` placeholder, তারপর আসল সংখ্যা); session-এ প্রতি page একবার count (`ww_seen_bill`সহ)
- **বদল (গতি):** `/api/views` unconfigured থাকলে home-এ card প্রতি ৩৬টা abacus call (404সহ) আর হয় না — cache-এর সংখ্যা বা `…` দেখায়, page-এর নিজের একটাই fallback hit থাকে; `pf` page-এর abacus key `pf-page` (2-অক্ষর key-তে abacus 400 দিত); font preconnect + `display=swap` আগের মতোই
- **যোগ (SEO/AI):** `llms.txt` — site summary + সব ৩৬ calculator-এর clean URL তালিকা
- **অক্ষত:** ৩৬ calculator / 258 calculation, clean URL, theme, Rust WASM; PageSpeed live: Mobile Performance 92, Desktop 99, SEO 100

### View count Vercel server-এ (load time-এ প্রভাব ছাড়া)
- **যোগ (server):** Vercel serverless function `api/view.js` (POST-এ count বাড়ে, GET-এ শুধু পড়ে) ও `api/views.js` (সব ৪১ page-এর count এক call-এ); storage Upstash Redis (Vercel Marketplace), env `KV_REST_API_URL/TOKEN` বা `UPSTASH_REDIS_REST_URL/TOKEN`; শুধু page-প্রতি সংখ্যা জমে, personal data নয়; অজানা page বাতিল, `/api`-তে no-store
- **অক্ষত (fallback):** storage চালু না থাকলে API `configured:false` দেয়, client আগের abacus counter-এই count করে — কোনো view হারায় না; চালুর সময় `scripts/views-seed.mjs` দিয়ে পুরনো abacus সংখ্যা seed করা যাবে (সংখ্যা কমে দেখাবে না)
- **বদল (গতি):** count-এর সব কাজ page render-এর পর browser idle-এ (`requestIdleCallback`, fetch keepalive) — load/render কখনো আটকায় না; শেষ জানা সংখ্যা cache থেকে সঙ্গে সঙ্গে দেখায়; home card-এর ৩৬টা আলাদা call বদলে একটাই batched `/api/views`; session-এ প্রতি page একবারই count
- **যোগ (report):** `scripts/views-report.mjs` — তারিখসহ CSV (Excel-এ খোলে) + Markdown + JSON snapshot, আগের report থেকে deltaসহ; রোজ বা চাইলেই চালানো যাবে
- **অক্ষত:** clean URL (rewrite এখন `/api` গেলে না), service worker cache v13 (`/api` কখনো cache নয়), ৩৬ calculator / 258 calculation

### Link underline বাদ
- **ঠিক (design):** card/nav/footer/relatedসহ সব জায়গায় link-এর underline বাদ (`a{text-decoration:none}`, hover-এও নেই); keyboard focus-এ outline আগের মতোই থাকে; service worker cache v12

### SEO title ঠিক + share image (og:image)
- **ঠিক (title):** calculator-এর নামে আগে থেকেই “Calculator” থাকলে title-এ আর দ্বিতীয়বার যোগ হয় না — যেমন “Load Calculator Calculator” বদলে এখন “Load Calculator — WattWise”; সব ৩৬ calculator-এর title যাচাই করা, “বিদ্যুৎ বিল Calculator — WattWise” আগের মতোই
- **যোগ (share image):** `assets/og-image.svg` (1200×630, সবুজ #0B6E4F পটভূমি, amber bolt, Bangla headline, “36 calculator · 258 calculation”, wattwise.asf.sale); `og:image` + width/height/alt ও `twitter:image` meta, Twitter card এখন `summary_large_image` — Facebook/WhatsApp/X-এ link share করলে ছবিসহ preview আসার ব্যবস্থা
- **অক্ষত:** service worker cache v11 (og-image precacheসহ), clean URL, ৩৬ calculator / 258 calculation

### SEO: clean URL (hash বাদ) + robots/sitemap/meta
- **বদল (URL):** `/#/home`, `/#/bill` ধরনের hash ঠিকানা বাদ — এখন home শুধু `https://wattwise.asf.sale/`, calculator `https://wattwise.asf.sale/bill` ধরনের clean URL (History API routing); পুরনো hash link খুললে নিজে clean URL-এ বদলে যায়, share করা link ভাঙে না; back দিলে আগের মতোই Home
- **যোগ (server):** `vercel.json` rewrite (সব route → index.html, deep link/refresh চলবে) + Netlify backup-এর জন্য `_redirects`
- **যোগ (SEO):** `robots.txt` (সব allow + sitemap link), `sitemap.xml`-এ সব ৪১ page (home + ৩৬ calculator + library/reference/report/settings), প্রতি page-এ আলাদা title/meta description/canonical/OG/Twitter, JSON-LD WebApplication + BreadcrumbList + visible FAQসহ FAQPage (ভুয়া rating নেই), hreflang bn, crawlable `<a href>` card/nav link, noscript link তালিকা
- **অক্ষত:** ৩৬ calculator / 258 calculation, Rust WASM, theme Auto/Light/Dark + sun/moon, view counter key, analytics route এখন clean path, export/import, PWA (service worker cache v10, navigation fallback); বিল 180 unit = ৳1,481.55, Load = 1,700W

### Theme button header-এর ডানদিকে (sun/moon)
- **বদল (theme):** header-এর সবার ডানে সবসময় দেখা যায় এমন sun/moon icon button — Dark-এ থাকলে ☀️ (sun), Light-এ থাকলে 🌙 (moon); click করলেই Light ↔ Dark বদলায়, পছন্দ localStorage-এ (`ww-theme`) থাকে; desktop ও mobile দুটোতেই
- **অক্ষত:** নতুন user-এর জন্য Auto (device অনুযায়ী) default; Auto option আরো menu ও Settings-এ রয়ে গেছে; service worker cache v9

### New UI v2 + theme (Auto / Light / Dark)
- **বদল (design):** অনুমোদিত mockup অনুযায়ী — সবুজ #0B6E4F + amber, Hind Siliguri, sticky blur header (হোম · সব Calculator · বিভাগ ▼ · আরো ▼ · যোগাযোগ · desktop search Ctrl K), সাদা hero panel (BNBC · DESCO/DPDC · BERC জুন ২০২৬, “ইলেকট্রিক্যাল হিসাব এখন সহজ, নির্ভুল ও অফলাইনে”, বিল CTA), বড় search, category chip আসল সংখ্যাসহ (10/6/8/7/5), সব ৩৬ calculator-এর card (বিভাগ অনুযায়ী রঙিন icon, Bangla বর্ণনা, source, 👁 auto count), mobile-এ ৪-tab floating bottom nav (হোম · হিসাব ৩৬ · বিদ্যুৎ বিল · আরো)
- **যোগ (theme):** Auto device অনুযায়ী (device dark হলে dark, light হলে light) + manual Auto/Light/Dark option (আরো menu ও Settings-এ), পছন্দ localStorage-এ থাকে, paint-এর আগেই বসে বলে flash হয় না; দুই theme-এই পড়ার মতো contrast
- **অক্ষত:** ৩৬ calculator / 258 calculation, Rust WASM + JS fallback, view counter, analytics, hash link, back দিলে Home, export/import, PWA, tariff সব category + late fee; বিল 180 unit = ৳1,481.55, Load = 1,700W; service worker cache v8

---

## 15 December 2026

### Phone feedback fix + tariff সম্পূর্ণ
- **ঠিক (mobile):** header compact (logo+নাম এক সারিতে, search ছোট, phone-এ Ctrl K badge বাদ, যোগাযোগ ছোট); floating bottom nav (rounded, shadow, margin) + sticky header; dropdown (বিভাগ/Electrical/আরো) animationসহ ভেসে খোলে, বাইরে চাপ/Escape-এ বন্ধ; dark theme-এ dropdown/header-এর সাদা background-এ ফ্যাকাশে লেখা ঠিক
- **ঠিক (back button):** calculator পেজ থেকে phone/browser back দিলে site থেকে বেরিয়ে না গিয়ে Home-এ যায়; সরাসরি hash link (#/bill) আগের মতোই চলে
- **বাদ:** Final Plan পেজ পুরোপুরি সরানো; সব জায়গায় Home সবার প্রথমে (bottom nav-এও)
- **যোগ (tariff, BERC জুন ২০২৬):** বিলে সব category — LT-B সেচ ৳6.04, LT-C2 নির্মাণ ৳18.09, LT-D2 street light ৳11.46, LT-D3 EV ৳11.36, LT-T অস্থায়ী ৳23.81 (আগের LT-A/E/C1/D1 অপরিবর্তিত); late fee এককালীন 5% option; Reference পেজে সব category-র রেট + demand + মিটার ভাড়া (40/250/নিজের ০) তালিকা
- **যাচাই:** বিল 180 unit/2 kW = ৳1,481.55, Load fan×4+AC×1 = 1,700W আগের মতোই; service worker cache v7


### নতুন design (light + সবুজ) + Rust WASM engine
- **বদল (design):** CalculatorX-ধাঁচের নিজস্ব design — light theme, সবুজ hero, top nav (হোম · সকল Calculator · Electrical ▼ dropdown · search Ctrl K · যোগাযোগ email); Home-এ hero + ▼ বিভাগ dropdown (বাসা ও বিল ১০, Energy ও ব্যাকআপ ৬, শিল্প ও সেফটি ৮, Line ও Power System ৭, Study Tools ৫) + সব ৩৬ calculator-এর card (icon, বর্ণনা, category, 👁 auto view count); calculator পেজে বড় শিরোনাম, trust line, দ্রুত হিসাব preset (বিল), সবুজ result box, হিসাব করুন/রিসেট button, পাশে link copy + সম্পর্কিত calculator + ভুল জানান email; Facebook/WhatsApp share icon বাদ; কোনো হিসাব বাদ যায়নি (৩৬ module, 258 calculation)
- **যোগ (Rust):** `rust-engine/` crate (cdylib) — core হিসাব (tariff/bill, current, voltage drop, capacitor kVAr, transformer kVA, motor FLC, earth rod, battery Ah, analog scaling, breaker/cable বাছাই) Rust-এ লিখে WebAssembly-তে compile (`assets/wasm/wattwise-engine.wasm`, ~11 KB); `assets/js/rust-engine.js` loader WASM চললে bill/current/voltage-drop Rust দিয়ে হিসাব করে, না চললে JS fallback — ফল হুবহু এক (180 unit = ৳1,481.55, 350 unit = ৳3,297)
- **যোগ:** benchmark `node rust-engine/bench.mjs` (100k tariff হিসাব: Rust WASM JS-এর চেয়ে ~2.6× দ্রুত, একই ফল); service worker cache v6


### Phase 2 + Phase 3 শেষ — 36/36 module + নতুন design
- **যোগ:** বাকি ২১টা calculator — Generator, CT/PT ও Metering, Conduit/BOQ, IR Test, Load Schedule ও SLD, Maintenance, ABC Viva, EEE Study, Short-Circuit, Relay Coordination, Earthing Grid, Overhead Line, Line VD ও Loss, Transformer Analysis, Solar PV, Power Quality/SPD, Safety, Audit, Plant Economics, Electronics Study, Communication Study — এখন **৩৬ module-এর সবকটাই চলছে**
- **বদল (design):** Home-এ search + category chip (বাসা ও ভবন / Energy ও বিল / শিল্প ও Automation / Line ও Safety / Study ও Viva) অনুযায়ী সব calculator button; কোনো হিসাব বাদ যায়নি
- **বদল:** Bill calculator — এলাকাসহ বিতরণ সংস্থা select (DESCO/DPDC/NESCO/BPDB/BREB/WZPDCL, সব জায়গায় একই BERC রেট), category LT-A/LT-E/LT-C1/LT-D1, প্রিপেইড 0.5% ছাড়, বড় total card, slab ভাগ, সারাংশ copy + WhatsApp share + ভুল জানান (email)
- **যোগ:** প্রতি calculator পেজে সূত্র + যাচাই তারিখের trust line
- **ঠিক:** view counter-এর fetch না থাকলেও page render আটকায় না
- **যোগ:** নতুন module-গুলোর test (tests/modules.test.mjs)

### নিজের domain + Netlify hosting + SEO
- **যোগ:** নিজের domain **wattwise.asf.sale** (ready.bd থেকে ফ্রি, মেয়াদ 15 Dec 2027, personal use)
- **বদল:** মূল hosting এখন **Netlify** (wattwise-bd.netlify.app, GitHub main থেকে auto deploy; publish root, build command নেই) — GitHub Pages-ও চালু আছে
- **যোগ:** প্রতি calculator-এ দর্শক সংখ্যা (👁 বার দেখা)
- **যোগ:** Vercel Analytics (কোন calculator বেশি চলে), hash link (#/bill ইত্যাদি), footer-এ report/feedback email (wkazisan@gmail.com)
- **যোগ:** wkazisan.pro.bd/wattwise থেকে https://wattwise.asf.sale/-এ auto redirect
- **যোগ (SEO):** robots meta (index, follow), canonical wattwise.asf.sale, Open Graph/Twitter card, JSON-LD WebApplication schema, sitemap.xml ও robots.txt নতুন domain-এ

## 14 December 2026

### v2.1 — হিসাবের data export / import + Open Source ঘোষণা
- **ঘোষণা:** WattWise এখন **open source (MIT License)** — যে কেউ contribute করতে পারবে: নতুন calculator, যেকোনো দেশের হিসাব (country pack), যেকোনো ভাষা (i18n)
- **যোগ:** `LICENSE` (MIT), `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, GitHub issue/PR template
- **যোগ:** Country pack কাঠামো (`assets/js/data/countries/` — template + BD উদাহরণ) আর language pack কাঠামো (`assets/js/i18n/` — template + বাংলা)
- **যোগ:** Site-এ "Open Source (MIT) · Built with Muse AI · Contribute on GitHub" credit (sidebar footer + Settings)
- **যোগ:** Report page-এ **JSON export** — সব calculator-এর input (registry moduleসহ), report আর summary এক ফাইলে (`WattWise-export-তারিখ-সময়.json`)
- **যোগ:** **JSON import** — আগের export ফাইল বেছে নিলে input আর report হুবহু ফিরে আসে; ভুল ফাইলে Bangla error
- **যোগ:** **CSV export** — Excel/Google Sheet-এ খোলে, Bangla ঠিক দেখায় (UTF-8 BOM)
- **যোগ:** **Print / PDF** — শুধু report অংশ ছাপা হয়, sidebar/nav আসে না
- **বদল:** TXT report-এর নামে তারিখ-সময় যোগ; service worker cache v3
- **যোগ:** export/import-এর 6টা test — মোট 42টা test, সব pass

### v2.0 — Dynamic architecture + Phase 2 calculator
- **বদল:** এক ফাইলের site ভেঙে dynamic কাঠামো — `index.html` shell + `assets/css/app.css` + `assets/js/app.js`
- **যোগ:** `assets/js/site.config.js` — নাম, tagline, রঙ, theme, footer এক ফাইল থেকে বদলানো যায়
- **যোগ:** `assets/js/data.js` — tariff slab, cable table, যন্ত্রের তালিকা এক জায়গায়
- **যোগ:** Module registry (`assets/js/modules/`) — এক ফাইল = এক calculator, page নিজে তৈরি হয়; Bangla template ফাইলসহ
- **যোগ:** ৫টা নতুন Phase 2 calculator — Phase Balancing (#10), Lighting (#11), Motor (#12), UPS/IPS ও Battery (#14), PLC Analog Scaling (#34)। মোট সচল calculator ১৫টা
- **যোগ:** TypeScript calculation engine (`src/engine/`) — Watt/Ampere/Volt আলাদা type, ভুল একক compile-এ ধরা পড়ে
- **যোগ:** 36টা test (engine 20 + page 9 + site 7) — সব pass
- **যোগ:** GitHub Actions auto-test — push হলেই test নিজে চলে
- **বদল:** Sidebar-এ calculator তালিকা আগে, "প্রধান পেজ" অংশ নিচে
- **যোগ:** SEO (sitemap, robots, share preview), PWA offline cache v2
- **যোগ:** গাইড — `docs/ADDING_A_MODULE.md`, `docs/EDITING_UI.md`, `TEST_REPORT.md`
- **যাচাই:** Drive-এর সব ফাইল audit — Sheet Bill tab-এ পুরনো rate আছে (ঠিক করা বাকি), বাকি মিল আছে

### v1.0 — প্রথম প্রকাশ
- **যোগ:** GitHub repo `wkazisan/wattwise` তৈরি, website push
- **যোগ:** GitHub Pages চালু — live: wkazisan.github.io/wattwise (wkazisan.pro.bd/wattwise-এও চলে)
- **যোগ:** ১০টা calculator — Load, Cable+Voltage Drop, Protection, Earthing, বিল, PF/PFI, Transformer, DESCO Load, বাসা Layout ও DB, Basic Tools
- **যোগ:** Final Plan page, Calculator Library (36 module), Report, Reference, Settings; dark/light theme; ফোনে install (PWA) + offline
- **যাচাই:** BERC June-2026 tariff, BNBC voltage drop 2.5%, net metering 100%, MCB curve, RCD — সব মান যাচাই করে বসানো
- **যোগ:** 36 module-এর calculation diagram page (`docs/module-diagrams.html`)

### এর আগের কাজ (Drive-এ)
- 258 calculation-এর তালিকা, 36 module-এর plan (MVP 9, Phase 2: 14, Phase 3: 13)
- Google Sheet (13 tab) — formulaসহ হিসাবের খসড়া
- UI prototype — select-system, final value + suggestion একসঙ্গে, Clear বোতাম

---

## বাকি কাজ (পরের ধাপ)
- Phase 2-র বাকি ৮টা + Phase 3-র ১৩টা calculator বানানো
- Sheet Bill tab-এর পুরনো rate ঠিক করা (অনুমতি পেলে)
- GitHub Pages-এ Enforce HTTPS চালু করা
- Result share link

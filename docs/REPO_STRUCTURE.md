# WattWise repo structure / Repo-র কাঠামো

এই repo-তে **website, Android app-এর download অংশ, আর docs** একসঙ্গে আছে।
Site Vercel-এ repo root থেকেই deploy হয়, তাই website-এর file root-এই থাকে —
folder বদলে `website/`-এ সরালে Vercel root, pre-render route আর সব URL ভেঙে
যেতে পারে। তাই কাঠামো পরিষ্কার রাখা হয়েছে **নাম আর এই map দিয়ে**, file
না সরিয়ে।

## Map

```text
wattwise/
├── index.html                  # Website shell (home, pre-rendered)
├── <calculator>-calculator/    # প্রতি calculator-এর pre-rendered page
│                               #   যেমন electricity-bill-calculator/,
│                               #   cable-voltage-drop-calculator/ … (22টি)
├── guides/                     # ৮টি Bangla guide page (/guides/…)
├── components/                 # Interactive Components page (/components)
├── about-me/                   # About Me page (/about-me)
├── privacy-policy/             # Privacy Policy page
├── use-policy/                 # Use Policy page
├── library/  reference/        # Library ও reference page
├── report/  settings/          # Report (export/import) ও Settings page
├── assets/
│   ├── css/app.css             # Website-এর সব style
│   ├── js/app.js               # Website-এর মূল app code
│   ├── js/modules/             # এক file = এক calculator
│   ├── js/data/                # Tariff/cable/appliance data, country pack
│   ├── js/i18n/                # ভাষা (Bangla bn.js, templateসহ)
│   └── wasm/                   # Rust WebAssembly engine
├── src/engine/                 # TypeScript calculation engine (source)
├── dist/engine/                # Compile করা engine (repo-তেই রাখা)
├── rust-engine/                # Rust engine-এর source
├── api/                        # Vercel serverless function
│   ├── view.js / views.js      #   Page view count
│   ├── apk-download.js         #   APK download + download count
│   ├── _apk-data.js            #   Signed WattWise.apk base64 text হিসেবে
│   ├── app-open.js             #   App open count ping
│   └── cron-weekly-views.js    #   Friday Sheet report
├── app-version.json            # Android app-এর version (update check)
├── scripts/                    # Pre-render ও report script
├── tests/                      # সব test (npm run check)
├── docs/                       # Documentation
│   ├── REPO_STRUCTURE.md       #   এই map
│   ├── releases/               #   প্রতি version-এর release notes (v0.30.md…)
│   ├── ADDING_A_MODULE.md      #   নতুন calculator যোগ করা
│   ├── EDITING_UI.md           #   UI বদলানো
│   └── …                       #   Backlink, embed, Sheet setup, test report
├── .github/
│   ├── workflows/test.yml      # Push হলেই test চলে
│   ├── ISSUE_TEMPLATE/         # Issue template
│   └── PULL_REQUEST_TEMPLATE.md
├── README.md                   # Project পরিচিতি + contribute
├── CONTRIBUTING.md             # Contribute করার নিয়ম
├── CHANGELOG.md                # কবে কী কাজ হলো, তার রেকর্ড
├── LICENSE                     # MIT
├── manifest.webmanifest        # PWA manifest
├── robots.txt / sitemap.xml    # SEO
├── llms.txt / llms-full.txt    # AI crawler-এর জন্য site summary
├── sw.js                       # Service worker (offline/PWA)
└── vercel.json                 # Vercel hosting config
```

## Android app কোথায়?

- **Download করার APK:** GitHub Releases-এ asset হিসেবে
  (https://github.com/wkazisan/wattwise/releases) আর website-এর home page থেকে
  (`/api/apk-download`)। File-এর নাম সবসময় `WattWise.apk`, version app-এর
  ভেতরে ও release page-এ লেখা থাকে।
- **Repo-র ভেতরে:** APK binary নেই — signed APK base64 text হিসেবে
  `api/_apk-data.js`-এ, `api/apk-download.js` decode করে serve করে।
  Version তথ্য `app-version.json`-এ।
- **App-এর source/build:** এই repo-তে নেই, আলাদা জায়গায় build হয়; নতুন APK
  build হলে `api/_apk-data.js` regenerate করে push করতে হয়, আর
  `docs/releases/<tag>.md` notesসহ নতুন GitHub Release বানাতে হয়।
  আগের release গুলো Releases page-এই থেকে যায়।

## কেন website root-এই?

Vercel এই repo-র root-কেই website হিসেবে serve করে, আর pre-render করা
62 route-এর folder root-এই বসে। `website/` folder-এ সরাতে গেলে Vercel
Root Directory, `vercel.json` rewrite, service worker scope আর সব canonical
URL একসঙ্গে বদলাতে হবে — লাভের চেয়ে ভাঙার ঝুঁকি বেশি। ভবিষ্যতে বড় rewrite
(v3.0/Astro) হলে তখন `apps/website`, `apps/android`, `docs/` ভাগ করা যাবে,
redirectসহ পরিকল্পনা করে।

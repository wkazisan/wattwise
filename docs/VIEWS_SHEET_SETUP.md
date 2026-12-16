# WattWise Weekly Views → Google Sheet (auto, কারো সাহায্য ছাড়া)

প্রতি **শুক্রবার সকাল ৯টায়** (Asia/Dhaka) Vercel নিজে থেকে সব page-এর
view count Google Sheet-এ জমা দেবে। Muse বা কারো হাতে চালাতে হবে না।
একবারের setup, ~৫ মিনিট।

কীভাবে চলে:
`Vercel Cron (শুক্র 09:00 Dhaka) → /api/cron-weekly-views → Upstash থেকে count → Google Apps Script → Sheet-এ নতুন row`

শর্ত: আগে Upstash storage চালু থাকতে হবে (view count Vercel-এ জমা হওয়ার
ব্যবস্থা), নাহলে cron চালু হলেও পাঠানোর মতো সংখ্যা পাবে না।

---

## ধাপ ১ — Google Sheet বানান

1. [sheets.google.com](https://sheets.google.com) → **Blank spreadsheet**
2. নাম দিন যেমন: `WattWise Views`
3. ভেতরে কিছু লিখতে হবে না — `Weekly Views` tab আর header নিজে তৈরি হবে

## ধাপ ২ — Apps Script বসান

1. Sheet-এর মেনু থেকে **Extensions → Apps Script**
2. খোলা editor-এ যা আছে সব মুছে, এই repo-র
   [`docs/google-sheet-views.gs`](google-sheet-views.gs) ফাইলের পুরো code paste করুন
3. সবার ওপরে `var SECRET = "CHANGE-ME-long-random-secret";` — এখানে নিজের
   একটা লম্বা গোপন শব্দ বসান (যেমন এলোমেলো ২০+ অক্ষর)। এই একই শব্দ
   ধাপ ৪-এ Vercel-এও দিতে হবে
4. **Save** (💾) চাপুন

## ধাপ ৩ — Web app হিসেবে Deploy

1. ডানদিকে ওপরে **Deploy → New deployment**
2. ⚙️ (gear) থেকে type বাছুন: **Web app**
3. সেটিং:
   - **Execute as:** Me (আপনার account)
   - **Who has access:** Anyone (link জানলেই পাঠাতে পারবে — secret দিয়ে আটকানো আছে)
4. **Deploy** → Google অনুমতি চাইলে নিজের account দিয়ে **Allow** করুন
   ("unverified" সতর্কতা এলে Advanced → Go to … (unsafe) — এটা আপনার নিজের script)
5. পাওয়া **Web app URL** কপি করুন — দেখতে এমন:
   `https://script.google.com/macros/s/AKfyc.../exec`

> পরে code বদলালে Deploy → Manage deployments → ✏️ → Version: New version
> না করলে পুরনো code-ই চলবে। URL একই থাকে।

## ধাপ ৪ — Vercel-এ env বসান

1. [vercel.com](https://vercel.com) → project **wattwise** → **Settings → Environment Variables**
2. তিনটা variable যোগ করুন (Production):
   - `SHEET_WEBHOOK_URL` = ধাপ ৩-এর Web app URL
   - `SHEET_WEBHOOK_SECRET` = ধাপ ২-এর SECRET (হুবহু একই)
   - `CRON_SECRET` = আরেকটা লম্বা গোপন শব্দ (Vercel Cron নিজে এটা পাঠায়;
     বাইরের কেউ endpoint ডাকলে আটকে যাবে)
3. **Redeploy** করুন (Deployments → সর্বশেষ → Redeploy) — env নতুন
   deployment থেকেই কাজ করে, cron schedule-ও (`vercel.json`) তখন চালু হয়

## ধাপ ৫ — যাচাই

- Vercel dashboard → project **wattwise** → **Settings → Cron Jobs**-এ
  `/api/cron-weekly-views` দেখা উচিত (schedule `0 3 * * 5` = শুক্র 03:00 UTC
  = সকাল ৯টা Dhaka)। ওখান থেকে **Run** চেপে এখনই একবার চালিয়ে দেখা যায়।
- Sheet খুললে `Weekly Views` tab-এ তারিখ, মোট view, আগের সপ্তাহের চেয়ে
  কত বাড়ল (Δ), আর প্রতি page-এর count + Δ দেখা যাবে।
- সরাসরি browser-এ endpoint খুললে (CRON_SECRET বসানো থাকলে) `401` আসবে —
  এটাই ঠিক, বাইরের ডাকে report যাবে না।

## খেয়াল রাখুন

- **Vercel Hobby plan:** cron দিনে সর্বোচ্চ একবার চলতে পারে — সপ্তাহে
  একবারের এই job তার ভেতরেই পড়ে, সমস্যা নেই। সময় কয়েক মিনিট এদিক-ওদিক
  হতে পারে, সংখ্যায় কোনো ক্ষতি নেই (count জমতেই থাকে)।
- Secret কারো সঙ্গে share করবেন না; ফাঁস হলে দুই জায়গাতেই (script + Vercel
  env) বদলে redeploy করুন।
- Sheet-এ শুধু সংখ্যা যায়, কোনো personal data নয়।

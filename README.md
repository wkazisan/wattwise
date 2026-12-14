# WattWise ⚡

**বাংলাদেশের নিয়মে সব electrical হিসাব** — BNBC 2020, DESCO নীতিমালা ও BERC tariff অনুযায়ী।

🌐 Live: https://wkazisan.github.io/wattwise/

## কী আছে

- **৩৬ module, ২৫৮ calculation** — MVP ৯, Phase 2-তে ১৪, Phase 3-তে ১৩
- **১০টা সচল calculator:** Load, Cable + Voltage Drop, MCB/MCCB/RCBO, Earthing, বিদ্যুৎ বিল, PF/PFI, Transformer, DESCO Sanctioned Load, বাসা Layout ও DB, Basic Tools
- যন্ত্র **select** করলেই BNBC/DESCO গড় watt auto আসে (edit করা যায়) → সংখ্যা → row মোট → নিচে final মান + suggestion (কত mm² তার, কত A MCB, voltage drop %, সর্বোচ্চ দৈর্ঘ্য, earth wire, DB way)
- দৈর্ঘ্য **মিটারে**, উচ্চতা **cm-এ** (switch 120, socket 30, kitchen 110, AC 200, DB 165, geyser 180)
- প্রতিটা page-এ **Clear** button — শুধু বসানো তথ্য মুছবে, সূত্র/default নয়
- **PWA:** ফোনে install করা যায়, offline-এও হিসাব চলে
- Dark/light theme, বাংলা interface

## যাচাই করা মান

- BNBC: 230/400 V, voltage drop সীমা 2.5%, ন্যূনতম তার 5A→1.5 / 10A→2.5 / 15A→4 / 20A→6 mm²
- BERC LT-A tariff (জুন ২০২৬): lifeline 4.63, তারপর 5.26 / 8.50 / 9.10 / 9.62 / 15.01 / 17.35 ৳/kWh; demand charge 42 ৳/kW/মাস, VAT 5%
- Net metering: sanctioned load-এর 100% পর্যন্ত (নেট মিটারিং নির্দেশিকা-২০২৫)
- MCB curve: B = 3–5×In, C = 5–10×In, D = 10–20×In (IEC 60898-1)

যে মান এখনো অফিসিয়াল সূত্রে যাচাই হয়নি, সেগুলোতে **"যাচাই বাকি"** লেখা আছে — আইন হিসেবে ধরবেন না। চূড়ান্ত design লাইসেন্সপ্রাপ্ত প্রকৌশলী দিয়ে যাচাই করুন।

## Docs

- [প্রতিটা module-এর calculation system diagram](docs/module-diagrams.html)

## Tech

একটাই HTML ফাইল, কোনো build step নেই। GitHub Pages-এ static hosting, service worker দিয়ে offline cache।

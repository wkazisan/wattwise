# নতুন calculation (module) যোগ করা

WattWise এখন dynamic — নতুন calculator যোগ করতে মূল code (`app.js`) ছোঁয়ার দরকার নেই।
একটা ছোট ফাইল বানালেই page, sidebar, Library, Home, Clear (মুছুন) বোতাম, live ফল,
Report-এ যোগ — সব নিজে নিজে তৈরি হয়ে যাবে।

## ধাপে ধাপে

### ১. Template copy করো
`assets/js/modules/_template.js` ফাইলটা copy করে নতুন নাম দাও,
যেমন `assets/js/modules/generator.js`।

### ২. নিজের হিসাব বসাও
ফাইলের ভেতরে `WW.register({ ... })` অংশটা comment থেকে বের করে মান বদলাও:

- `id` — ছোট ইংরেজি নাম, space ছাড়া (page-এর ঠিকানা হবে)
- `moduleNo` — ৩৬ module-এর তালিকার নম্বর; দিলে Library-তে ওই module-টাই
  "এখনই চলছে" হয়ে যাবে
- `name`, `desc` — শিরোনাম আর এক লাইনের বর্ণনা (বাংলায়)
- `inputs` — যত খুশি input। দুই ধরনের:
  - সংখ্যা: `{ k: "kw", label: "মোট load", unit: "kW", type: "number", ph: "যেমন 50" }`
  - select: `{ k: "kind", label: "ধরন", type: "select", def: "a", options: [["a","প্রথমটা"],["b","দ্বিতীয়টা"]] }`
  - `def` দিলে ওই মান আগে থেকে বসে থাকবে (Clear চাপলেও default-ই ফিরবে)
- `example` — "উদাহরণ বসান" বোতামে যে মান বসবে
- `calculate(v, h)` — আসল সূত্র এখানে। `v`-তে input-এর মান, `h`-তে সাহায্যকারী:
  - `h.n(x)` সংখ্যায় রূপ, `h.has(x)` মান দেওয়া আছে কিনা
  - `h.f(x)` দশমিকসহ সাজানো, `h.fi(x)` পূর্ণ সংখ্যা
  - `h.pickBreaker(amp)` কাছাকাছি standard breaker rating
  - মান না দিলে `return null` — ফাঁকা ফল দেখাবে
  - ভুল মান হলে `return { error: "বাংলায় কারণ" }`
  - ঠিক হলে ফেরত দাও `{ stats, checks, note, summary }`:
    - `stats`: `[["নাম", "মান", true]]` — `true` দিলে বড় করে দেখাবে (final মান)
    - `checks`: `[["ok"|"warn"|"bad", "শিরোনাম", "ছোট ব্যাখ্যা"]]`
    - `note`: সূত্র আর সতর্কতা। আনুমানিক/thumb rule হলে অবশ্যই লেখো **"আনুমানিক"**;
      যাচাই না হওয়া মানকে আইন বলা যাবে না — লেখো **"যাচাই করে নিবেন"**
    - `summary`: Report-এর জন্য `{ t: "শিরোনাম", lines: ["..."] }`

### ৩. index.html-এ এক লাইন যোগ করো
Module-গুলোর তালিকায়, `app.js`-এর **আগে**:

```html
<script src="assets/js/modules/generator.js"></script>
```

### ৪. Offline cache-এ যোগ করো
`sw.js` ফাইলে `ASSETS` তালিকায় নতুন ফাইলটা যোগ করো আর
`CACHE = "wattwise-v2"`-এর নম্বর এক বাড়াও (v3, v4…)।
না হলে পুরনো ব্যবহারকারীর ফোনে পুরনো version-ই থেকে যাবে।

### ৫. Test চালাও
```bash
npm install   # প্রথমবার
npm run check # TypeScript build + সব test
```
সবুজ (pass) হলে push করো — GitHub Pages নিজে live করে দেবে,
আর GitHub Actions-এও test চলবে।

## নিয়ম (design rule) — মনে রেখো
- যন্ত্রের নাম আগে থেকে বসানো থাকবে না — user select করবে, গড় মান আসবে, edit করা যাবে
- Final মান + suggestion একসঙ্গে নিচে (mm², A, %, মিটার…)
- দৈর্ঘ্য মিটারে, উচ্চতা cm-এ
- Clear বোতাম শুধু user-এর বসানো তথ্য মুছবে
- সহজ বাংলা label, লম্বা ব্যাখ্যা নয়; technical শব্দ English-এই থাকবে

## সূত্র TypeScript engine-এও রাখতে চাইলে
`src/engine/`-এ pure function হিসেবে সূত্রটা যোগ করে `tests/engine.test.mjs`-এ
জানা উত্তরের test লেখো, তারপর `npm run build` — `dist/engine/` update হয়ে যাবে।
এতে সূত্রটা website-এর বাইরেও যাচাই করা থাকে।

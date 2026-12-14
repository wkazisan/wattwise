# UI বদলানো (নাম, রঙ, theme)

## সবচেয়ে সহজ: একটা ফাইলই যথেষ্ট
`assets/js/site.config.js` — এখান থেকে বদলায়:

| কী | কোথায় |
|---|---|
| Site-এর নাম | `name` |
| Tagline (নামের নিচের লেখা + browser tab-এর title) | `tagline` |
| Sidebar-এর নিচের footer লেখা | `footer` |
| Default theme | `defaultTheme`: `"auto"` / `"light"` / `"dark"` |
| প্রধান highlight রঙ | `colors.accent` (এখন amber `#f5b301`) |
| দ্বিতীয় রঙ | `colors.teal` |
| Sidebar/result-এর গাঢ় রঙ | `colors.navy` |

রঙ যেকোনো CSS মান হতে পারে, যেমন `"#e63946"`। বদলে save করে push করলেই live।
মনে রেখো: `sw.js`-এর `CACHE` নম্বর এক বাড়াতে হবে, নাহলে পুরনো ফোনে পুরনো রঙ থেকে যাবে।

## আরও গভীরে বদলাতে চাইলে
- **সব রঙ/ফাঁক/font:** `assets/css/app.css`-এর একদম উপরে `:root { --bg: …; --card: … }`
  অংশে সব CSS variable। Dark theme-এর মান তার নিচেই `:root[data-theme="dark"]`-এ।
  এক জায়গায় বদলালে পুরো site বদলে যাবে।
- **Tariff rate / cable table / যন্ত্রের তালিকা:** `assets/js/data.js` — এক জায়গাতেই সব।
  BERC নতুন rate দিলে শুধু `SLABS` বদলালেই বিলের হিসাব update।
- **Page-এর লেখা/গঠন:** `assets/js/app.js` (পুরনো ১০ calculator এখানে)।
- **নতুন calculator:** `docs/ADDING_A_MODULE.md` দেখো — `app.js` ছোঁয়া লাগে না।
- **Icon:** `icon.svg` ফাইলটা বদলালেই browser tab + install করা app-এর icon বদলাবে।

## ফোল্ডারের গঠন
```
index.html                  ← শুধু খোলস (shell), সব ফাইল এখান থেকে load হয়
assets/css/app.css          ← সব design
assets/js/site.config.js    ← নাম, রঙ, theme (UI বদলের ফাইল)
assets/js/data.js           ← tariff, cable table, যন্ত্রের তালিকা
assets/js/modules/          ← নতুন calculatorগুলো (এক ফাইল = এক module)
assets/js/app.js            ← মূল app + পুরনো ১০ calculator + generic renderer
src/engine/*.ts             ← TypeScript calculation engine (সূত্র, type-safe)
dist/engine/*.js            ← compile করা engine (repo-তেই থাকে, build লাগে না)
tests/                      ← সব test (npm test)
docs/                       ← এই guideগুলো + module diagram
sw.js                       ← offline cache (নতুন ফাইল যোগ হলে CACHE নম্বর বাড়াও)
```

## চালানো ও test
```bash
npm install     # প্রথমবার (TypeScript + jsdom)
npm run build   # TypeScript engine compile
npm test        # সব test
npm run check   # দুটোই একসঙ্গে
```
Site দেখতে কোনো build লাগে না — `index.html` খুললেই চলে,
অথবা `npx serve .` দিয়ে local server।

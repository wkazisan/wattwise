# Contributing to WattWise

**বাংলা সারাংশ:** WattWise সম্পূর্ণ **open source (MIT)** — যে কেউ contribute করতে পারবে। নতুন calculator, নতুন দেশের হিসাব (country pack), নতুন ভাষা — সবই স্বাগত। মান বসালে অবশ্যই source/clause লিখতে হবে; যাচাই না হলে "যাচাই করে নিবেন" চিহ্ন দিতে হবে, আইন বলে দাবি করা যাবে না। Test চালাতে: `npm install && npm run check`।

WattWise is **open source (MIT)** — anyone, from any country, in any language, can contribute. It started as a Bangladesh electrical-calculation site (BNBC / DESCO / BERC rules, Bangla interface), and the architecture is built so other countries and languages can be added as data, not rewrites.

**Built with Muse AI.**

Live site: https://wattwise.asf.sale/ (beta v0.30 — 22 calculators, interactive `/components`, 8 Bangla `/guides`, Android APK download on the home page)

## Ways to contribute

### 1. A new calculator (module)

One file = one calculator. Copy `assets/js/modules/_template.js`, fill in
`{ id, moduleNo, category, name, desc, inputs[], calculate(), example }`,
add one `<script>` line in `index.html` before `app.js` — the page, Clear
button, live result and Report entry are generated automatically.
Full guide (Bangla): [docs/ADDING_A_MODULE.md](docs/ADDING_A_MODULE.md).

Rules for calculators:

- The user **selects** an appliance/item → an average value auto-fills → it stays **editable** → quantity → row total. Never pre-fill names.
- Show the **final value + suggestion together** (cable mm², breaker A, voltage drop %, max length, earth wire, DB way…).
- Lengths in **metres**, heights in **cm**.
- Every page has a **Clear** button that clears only user input, never formulas or defaults.
- Simple labels, no long explanations. Technical terms may stay in English.

### 2. A new country (country pack)

Copy `assets/js/data/countries/_template.js` to
`assets/js/data/countries/<code>.js` (ISO code, e.g. `in.js`, `pk.js`, `np.js`)
and fill in your country's data — see `bd.js` (Bangladesh) as the worked example:

- supply voltage / frequency
- national code name, voltage-drop limit, minimum cable sizes — **with clause numbers**
- tariff authority, effective date, slabs, demand charge, VAT
- appliance average watts, soil resistivity, mounting heights

**Every value needs a source.** If you cannot cite an official source, mark it
`average · unverified` (Bangla: "যাচাই করে নিবেন"). Never present an unverified
value as law or code. Wiring a new pack into the UI is done together with the
maintainer — open an issue first using the "Country pack" template.

### 3. A new language (i18n)

Copy `assets/js/i18n/_template.js` to `assets/js/i18n/<code>.js`
(e.g. `en.js`, `hi.js`, `ur.js`, `ar.js`), keep the keys, translate the values,
set `dir: "rtl"` where needed. See `bn.js` (Bangla, the original language).

### 4. Guides, components, and the Android APK

- **Guides** (`/guides`): Bangla explanation + FAQ pages that link to the
  calculators. Fix wording, add a worked example, or propose a new guide —
  same source rule as calculators.
- **Interactive Components** (`/components`): transformer exploded view, PLC
  wiring practice, DOL simulate, ABC viva quiz (own SVG, no copied book
  images). New component ideas welcome via issue first.
- **Android APK**: the signed APK is **not** a binary in this repo — it is
  stored as base64 text in `api/_apk-data.js` and served decoded by
  `api/apk-download.js` as `WattWise.apk` (version shown inside the app and
  in `app-version.json`, never in the file name). Do not commit `.apk`
  binaries or signing keys.

### 5. Fix a value, formula, or bug

Open an issue with the source (document + clause/page + date) for value changes.
For formula fixes, add or update a known-answer test in `tests/`.

## Development

No build step is needed to view the site — open `index.html` or serve the folder.
The calculation engine is TypeScript (`src/engine/`), compiled output is committed
in `dist/engine/` so GitHub Pages works as-is.

```bash
npm install
npm run check   # TypeScript build (strict) + all tests
```

All tests must pass. Add tests for new calculators, country data and formulas
(known-answer cases, e.g. "350 units → bill ৳3,297").

## Pull requests

1. Fork, branch from `main`, keep the change focused (one calculator / one country / one language / one fix).
2. Run `npm run check` — green before you open the PR.
3. Describe **what** changed and, for any electrical value, **the source** (authority, document, clause, date). Mark unverified values clearly.
4. Update `CHANGELOG.md` with a dated entry. Commit messages in **English**.
5. Do not commit `node_modules/`, personal data, or credentials.

## Safety & accuracy rules (non-negotiable)

- WattWise is a **preliminary design aid**. Final design approval belongs to a licensed engineer — this disclaimer stays in the UI and exports.
- No source → no law claim. Unverified values are labelled "যাচাই করে নিবেন" / "please verify".
- Thumb rules (motor starting multipliers, battery derating, solar PSH…) are labelled as estimates.
- Do not mix bases (e.g. IEC 30 °C ampacity with catalogue 35 °C values) without stating the basis.

## Code of conduct

Be kind — see [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md). Newcomers, students and
electricians are especially welcome; questions in Bangla or English are both fine.

## License

MIT — see [LICENSE](LICENSE). By contributing you agree your contribution is
licensed under the same terms.

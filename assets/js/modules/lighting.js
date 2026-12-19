"use strict";
/* Module 11 — Lighting Calculator (Phase 2) — lumen method */
WW.register({
  id: "lighting", moduleNo: 11, name: "Lighting Calculator", icon: "bulb",
  category: "বাসা ও ভবন",
  desc: "ঘরের মাপ আর target lux দিলে কয়টা fitting লাগবে, মোট কত watt।",
  inputs: [
    { k: "len", label: "ঘরের দৈর্ঘ্য", unit: "মিটার", type: "number", ph: "যেমন 4" },
    { k: "wid", label: "ঘরের প্রস্থ", unit: "মিটার", type: "number", ph: "যেমন 3.5" },
    { k: "room", label: "ঘরের ধরন (target lux)", unit: "", type: "select", def: "200",
      options: [["100", "বারান্দা / করিডোর — 100 lux"], ["150", "শোবার ঘর — 150 lux"],
        ["200", "বসার ঘর — 200 lux"], ["300", "রান্নাঘর — 300 lux"],
        ["500", "পড়ার টেবিল / অফিস — 500 lux"], ["custom", "নিজে lux লিখব"]] },
    { k: "lux", label: "Target lux (নিজে লিখলে)", unit: "lux", type: "number", ph: "যেমন 250" },
    { k: "lumen", label: "একটা fitting-এর আলো", unit: "lumen", type: "number", def: 1500, ph: "যেমন 1500" },
    { k: "watt", label: "একটা fitting-এর watt", unit: "W", type: "number", def: 18 },
    { k: "uf", label: "Utilization factor (UF)", unit: "", type: "number", def: 0.6, step: "0.05" },
    { k: "mf", label: "Maintenance factor (MF)", unit: "", type: "number", def: 0.8, step: "0.05" }
  ],
  example: { len: 4, wid: 3.5, room: "200", lumen: 1500, watt: 18, uf: 0.6, mf: 0.8 },
  calculate: function (v, h) {
    if (!h.has(v.len) || !h.has(v.wid)) return null;
    var area = h.n(v.len) * h.n(v.wid);
    var lux = v.room === "custom" ? h.n(v.lux) : h.n(v.room);
    if (!(area > 0) || !(lux > 0)) return { error: "ঘরের মাপ আর target lux ঠিকমতো বসাও।" };
    var lumen = h.has(v.lumen) ? h.n(v.lumen) : 1500;
    var uf = h.has(v.uf) ? h.n(v.uf) : 0.6, mf = h.has(v.mf) ? h.n(v.mf) : 0.8;
    if (!(lumen > 0) || !(uf > 0 && uf <= 1) || !(mf > 0 && mf <= 1))
      return { error: "Lumen শূন্যের বেশি, UF/MF 0–1-এর মধ্যে হতে হবে।" };
    var exact = lux * area / (lumen * uf * mf);
    var count = Math.max(1, Math.ceil(exact));
    var watt = h.has(v.watt) ? h.n(v.watt) : 0;
    var totalW = count * watt;
    var achieved = count * lumen * uf * mf / area;
    return {
      stats: [
        ["ঘরের ক্ষেত্রফল", h.f(area, 1) + " m²"],
        ["Fitting লাগবে", count + " টি", true],
        ["মোট watt", watt > 0 ? h.fi(totalW) + " W" : "—", true],
        ["Watt প্রতি m²", watt > 0 ? h.f(totalW / area, 1) + " W/m²" : "—"],
        ["পাওয়া যাবে প্রায়", h.fi(achieved) + " lux"]
      ],
      checks: [["ok", count + "টি fitting-এ target " + h.fi(lux) + " lux পূরণ হবে",
        "হিসাবমতো ঠিক " + h.f(exact) + "টি — উপরের পূর্ণ সংখ্যা নেওয়া হয়েছে"]],
      note: "Lumen method: N = (lux × area) ÷ (lumen × UF × MF)। Lux-এর মানগুলো সাধারণ সুপারিশ — BNBC-র বাধ্যতামূলক মান নয়, যাচাই করে নিবেন। UF দেয়াল/ছাদের রঙ আর fitting-এর ধরন অনুযায়ী বদলায়।",
      summary: { t: "Lighting",
        lines: ["ঘর " + v.len + "×" + v.wid + " m, target " + h.fi(lux) + " lux",
          "Fitting " + count + "টি, মোট " + h.fi(totalW) + " W"] }
    };
  }
});

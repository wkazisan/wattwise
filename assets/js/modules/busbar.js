"use strict";
/* Module 38 — Busbar Sizing — 17 Dec 2026 যোগ
   Thumb rule: তামা ~1.5 A/mm², অ্যালুমিনিয়াম ~1 A/mm² (বইয়ের 1mm²=2A
   thumb-এর রক্ষণশীল রূপ) — আনুমানিক, যাচাই করে নিবেন। আসল rating
   temperature rise, enclosure, spacing ও manufacturer table দিয়ে। */
WW.register({
  id: "busbar", moduleNo: 38, name: "Busbar Sizing", icon: "cable",
  category: "শিল্প ও Automation",
  desc: "Current থেকে panel-এর busbar কত mm × কত mm লাগবে — তামা/অ্যালুমিনিয়াম, প্রতি phase-এ কয়টা bar।",
  inputs: [
    { k: "amps", label: "Busbar current", unit: "A", type: "number", ph: "যেমন 630" },
    { k: "mat", label: "উপাদান", unit: "", type: "select", def: "cu",
      options: [["cu", "তামা (Copper)"], ["al", "অ্যালুমিনিয়াম (Aluminium)"]] },
    { k: "margin", label: "ভবিষ্যৎ margin", unit: "%", type: "number", def: 25 },
    { k: "thick", label: "Bar-এর পুরুত্ব পছন্দ", unit: "mm", type: "select", def: "auto",
      options: [["auto", "Auto — হিসাব বাছবে"], ["5", "5 mm"], ["6", "6 mm"], ["8", "8 mm"], ["10", "10 mm"]] }
  ],
  example: { amps: 630, mat: "cu", margin: 25, thick: "auto" },
  calculate: function (v, h) {
    if (!h.has(v.amps)) return null;
    var amps = h.n(v.amps);
    if (!(amps > 0)) return { error: "Current শূন্যের বেশি হতে হবে।" };
    var margin = h.has(v.margin) ? h.n(v.margin) : 25;
    var design = amps * (1 + margin / 100);
    var density = v.mat === "al" ? 1.0 : 1.5; /* A/mm² thumb rule — আনুমানিক */
    var needArea = design / density;
    /* প্রচলিত bar size (চওড়া × পুরুত্ব mm) — ছোট থেকে বড় */
    var sizes = [[20,5],[25,5],[30,5],[40,5],[50,5],[50,6],[60,6],[60,8],[80,8],[80,10],
      [100,10],[120,10],[150,10],[160,10],[200,10]];
    function pick(area) {
      for (var i = 0; i < sizes.length; i++) {
        if (v.thick !== "auto" && sizes[i][1] !== h.n(v.thick)) continue;
        if (sizes[i][0] * sizes[i][1] >= area) return { bars: 1, w: sizes[i][0], t: sizes[i][1] };
      }
      /* এক bar-এ না হলে দুই bar পাশাপাশি */
      for (var j = 0; j < sizes.length; j++) {
        if (v.thick !== "auto" && sizes[j][1] !== h.n(v.thick)) continue;
        if (2 * sizes[j][0] * sizes[j][1] >= area) return { bars: 2, w: sizes[j][0], t: sizes[j][1] };
      }
      return { bars: 2, w: 200, t: 10 };
    }
    var bar = pick(needArea);
    var area = bar.bars * bar.w * bar.t;
    var capacity = area * density;
    var label = (bar.bars > 1 ? bar.bars + " × " : "") + bar.w + " × " + bar.t + " mm";
    return {
      stats: [
        ["প্রতি phase-এ busbar", label + " " + (v.mat === "al" ? "অ্যালুমিনিয়াম" : "তামা"), true],
        ["Design current (margin সহ)", h.fi(design) + " A"],
        ["দরকারি cross-section", h.fi(needArea) + " mm²"],
        ["বাছাই করা cross-section", h.fi(area) + " mm²"],
        ["আনুমানিক ক্ষমতা", h.fi(capacity) + " A", true],
        ["Neutral busbar", "Phase-এর অন্তত অর্ধেক; harmonic load বেশি হলে সমান"]
      ],
      checks: [
        ["warn", "এটা thumb rule-এর হিসাব — আনুমানিক, যাচাই করে নিবেন",
          "তামা 1.5 A/mm², অ্যালুমিনিয়াম 1 A/mm² ধরা। আসল rating temperature rise, panel-এর বাতাস চলাচল আর manufacturer table দিয়ে ঠিক হয়"],
        ["ok", "Short-circuit সহ্য ক্ষমতা আলাদা যাচাই করতে হয়",
          "Fault kA আর সময় (1s/3s) দেখে bar-এর thermal ও mechanical strength মিলিয়ে নাও"]
      ],
      note: "সূত্র: দরকারি mm² = design current ÷ current density। বইয়ের thumb rule 1 mm² ≈ 2 A (তামা, খোলা বাতাস) — panel-এর ভেতরে গরম বেশি বলে এখানে রক্ষণশীল 1.5 A/mm² ধরা, আনুমানিক ও যাচাই করে নিবেন। চূড়ান্ত বাছাই manufacturer-এর temperature-rise table দিয়ে।",
      summary: { t: "Busbar Sizing",
        lines: [amps + " A, margin " + margin + "%, " + (v.mat === "al" ? "অ্যালুমিনিয়াম" : "তামা"),
          "Busbar প্রতি phase " + label + " (" + h.fi(area) + " mm², আনুমানিক " + h.fi(capacity) + " A)"] }
    };
  }
});

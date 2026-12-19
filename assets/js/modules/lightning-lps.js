"use strict";
/* Module 37 — Lightning / LPS (ভবনের বজ্র সুরক্ষা) — 17 Dec 2026 যোগ
   Earth resistance: BNBC 2020 Gazette (Drive-এর বই থেকে পড়া) — LPS earth
   ≤10 Ω (10 তলা পর্যন্ত), high-rise-এ ≤2 Ω।
   Rolling sphere / mesh / down-conductor spacing: IEC 62305-3-এর প্রচলিত
   মান — বইয়ে পুরোপুরি পাওয়া যায়নি, তাই "যাচাই করে নিবেন" label সহ। */
WW.register({
  id: "lps", moduleNo: 37, name: "Lightning / LPS", icon: "bolt",
  category: "Line ও Safety",
  desc: "Risk assessment, rolling sphere, mesh, down conductor, SPD coordination আর BNBC earth লক্ষ্য।",
  inputs: [
    { k: "len", label: "ভবনের দৈর্ঘ্য", unit: "মিটার", type: "number", ph: "যেমন 25" },
    { k: "wid", label: "ভবনের প্রস্থ", unit: "মিটার", type: "number", ph: "যেমন 15" },
    { k: "floors", label: "তলা সংখ্যা", unit: "", type: "number", ph: "যেমন 6" },
    { k: "cls", label: "LPS class (risk assessment দিয়ে ঠিক হয়)", unit: "", type: "select", def: "3",
      options: [["1", "Class I — সবচেয়ে কড়া"], ["2", "Class II"], ["3", "Class III — সাধারণ ভবন"], ["4", "Class IV — হালকা"]] },
    { k: "rod", label: "Air terminal (rod) উচ্চতা", unit: "মিটার", type: "number", def: 3, step: "0.5" },
    { k: "earth", label: "মাপা earth resistance (থাকলে)", unit: "Ω", type: "number", ph: "যেমন 8", step: "0.1" }
  ],
  example: { len: 25, wid: 15, floors: 6, cls: "3", rod: 3, earth: 8 },
  calculate: function (v, h) {
    if (!h.has(v.len) || !h.has(v.wid)) return null;
    var len = h.n(v.len), wid = h.n(v.wid);
    if (!(len > 0) || !(wid > 0)) return { error: "দৈর্ঘ্য আর প্রস্থ শূন্যের বেশি হতে হবে।" };
    var floors = h.has(v.floors) ? Math.round(h.n(v.floors)) : 0;
    var cls = v.cls || "3";
    /* IEC 62305-3 প্রচলিত মান — যাচাই করে নিবেন */
    var sphere = { "1": 20, "2": 30, "3": 45, "4": 60 }[cls];
    var mesh = { "1": 5, "2": 10, "3": 15, "4": 20 }[cls];
    var spacing = { "1": 10, "2": 10, "3": 15, "4": 20 }[cls];
    var perimeter = 2 * (len + wid);
    var down = Math.max(2, Math.ceil(perimeter / spacing));
    var rodH = h.has(v.rod) && h.n(v.rod) > 0 ? h.n(v.rod) : 3;
    var radius = rodH < 2 * sphere ? Math.sqrt(rodH * (2 * sphere - rodH)) : sphere;
    /* BNBC Gazette: ≤10 তলা 10 Ω, high-rise 2 Ω */
    var highRise = floors > 10;
    var earthTarget = highRise ? 2 : 10;
    var stats = [
      ["Down conductor লাগবে", down + " টি", true],
      ["ভবনের পরিধি (perimeter)", h.f(perimeter, 1) + " মিটার"],
      ["Down conductor ব্যবধান (সর্বোচ্চ)", spacing + " মিটার · Class " + ["", "I", "II", "III", "IV"][+cls]],
      ["ছাদের mesh size", mesh + " × " + mesh + " মিটার"],
      ["একটা rod-এর protection radius", h.f(radius, 1) + " মিটার", true],
      ["Earth resistance-এর লক্ষ্য (BNBC)", "≤ " + earthTarget + " Ω" + (highRise ? " (high-rise)" : " (10 তলা পর্যন্ত)"), true],
      ["SPD coordination", "Main DB-তে Type 1/2, sub DB-তে Type 2 — LPS-এর সঙ্গে bond, lead যত ছোট তত ভালো"],
      ["Earth termination", "প্রতিটা down conductor-এর নিচে pit, সব একসঙ্গে bond"],
    ];
    var checks = [
      ["warn", "LPS class উচ্চতা দিয়ে নয়, risk assessment দিয়ে ঠিক হয়",
        "Rolling sphere " + sphere + " মিটার, mesh আর spacing IEC 62305-3-এর প্রচলিত মান — যাচাই করে নিবেন"],
      ["ok", "Earth লক্ষ্য BNBC 2020 Gazette থেকে: 10 তলা পর্যন্ত ≤10 Ω, high-rise ≤2 Ω",
        "প্রতিটা down conductor-এর নিচে earth pit, সব pit একসঙ্গে bond করতে হয়"]
    ];
    if (h.has(v.earth)) {
      var e = h.n(v.earth);
      stats.push(["মাপা earth resistance", h.f(e, 1) + " Ω"]);
      checks.push([e <= earthTarget ? "ok" : "bad",
        e <= earthTarget ? "Earth resistance লক্ষ্যের মধ্যে আছে" : "Earth resistance বেশি — আরও rod / লম্বা rod / treatment লাগবে",
        "মাপা " + h.f(e, 1) + " Ω, লক্ষ্য ≤" + earthTarget + " Ω"]);
    }
    return {
      stats: stats, checks: checks,
      note: "সূত্র: down conductor = ceil(পরিধি ÷ spacing), কমপক্ষে 2টি। Rod radius r = √(h×(2R−h)), R = rolling sphere radius। Earth লক্ষ্য BNBC 2020 Gazette (বই থেকে যাচাই, 16 Dec 2026); class/mesh/spacing IEC 62305-3 প্রচলিত মান, যাচাই করে নিবেন। ESE rod-এর radius vendor-ভেদে বদলায় — এখানে conventional rod ধরা। চূড়ান্ত নকশা risk assessment ও লাইসেন্সপ্রাপ্ত প্রকৌশলী দিয়ে।",
      summary: { t: "Lightning / LPS",
        lines: ["ভবন " + len + "×" + wid + " মিটার, " + floors + " তলা, Class " + ["", "I", "II", "III", "IV"][+cls],
          "Down conductor " + down + "টি, rod radius " + h.f(radius, 1) + " মিটার, earth লক্ষ্য ≤" + earthTarget + " Ω (BNBC)"] }
    };
  }
});

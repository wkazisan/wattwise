"use strict";
/* Module 39 — বাসা Wiring Quick Reference — 17 Dec 2026 যোগ
   মানগুলো বই থেকে (অ্যাডভান্স ইলেকট্রিক্যাল, Basic Electricity) — অনেক জায়গায়
   বইয়ে অমিল আছে, তাই প্রতিটা মানের পাশে অবস্থা লেখা: BNBC-নিশ্চিত /
   প্রচলিত / যাচাই করে নিবেন। কোনোটাই যাচাই ছাড়া আইন বলে দাবি করা হয়নি। */
WW.register({
  id: "wiringref", moduleNo: 39, name: "Wiring Quick Reference", icon: "layout",
  category: "বাসা ও ভবন",
  desc: "Subcircuit limit, service cable, সুইচ-সকেটের উচ্চতা, fan capacitor, pole burial — বাসা wiring-এর রোজকার মান এক page-এ।",
  inputs: [
    { k: "topic", label: "কোন বিষয় দেখবে", unit: "", type: "select", def: "",
      options: [["", "— বিষয় select করুন —"], ["all", "সব একসঙ্গে"], ["sub", "Subcircuit limit"], ["service", "Service cable"],
        ["height", "সুইচ-সকেটের উচ্চতা"], ["misc", "Fan capacitor, pole, earth"]] },
    { k: "kw", label: "বাসার মোট load (service cable-এর জন্য)", unit: "kW", type: "number", ph: "যেমন 4", step: "0.1" }
  ],
  example: { topic: "all", kw: 4 },
  calculate: function (v, h) {
    if (!v.topic) return null;
    var stats = [], checks = [];
    var show = function (t) { return v.topic === "all" || v.topic === t; };
    if (show("sub")) {
      stats.push(
        ["লাইট/ফ্যান subcircuit", "সর্বোচ্চ 800 W · 5 A · 10 point (বইয়ের মান, যাচাই করে নিবেন)"],
        ["Power subcircuit", "সর্বোচ্চ 3,000 W · 2 socket (বইয়ের মান, যাচাই করে নিবেন)"],
        ["Socket circuit", "সর্বোচ্চ 3টি socket (BNBC-নিশ্চিত)"],
        ["লাইট/ফ্যান point-এর তার", "অন্তত 1.5 mm² (BNBC-নিশ্চিত)"],
        ["Branch circuit-এ spare", "20% (BNBC-নিশ্চিত)"]
      );
    }
    if (show("service")) {
      stats.push(
        ["Service cable 2.5 kW পর্যন্ত", "2.5 mm² (বইয়ের উদাহরণ, যাচাই করে নিবেন)"],
        ["Service cable 4 kW পর্যন্ত", "4 mm² (বইয়ের উদাহরণ, যাচাই করে নিবেন)"],
        ["1-phase সংযোগ", "7.5 kW পর্যন্ত (BNBC/DESCO)"],
        ["3-phase LT সংযোগ", "80 kW পর্যন্ত (BNBC)"]
      );
      if (h.has(v.kw) && h.n(v.kw) > 0) {
        var kw = h.n(v.kw);
        var svc = kw <= 2.5 ? "2.5 mm²" : kw <= 4 ? "4 mm²" : kw <= 7.5 ? "6 mm² (আনুমানিক)" : "3-phase — Cable calculator দিয়ে বাছো";
        var ampsSvc=kw*1000/(kw<=7.5?230*0.9:Math.sqrt(3)*400*0.9);stats.push(["তোমার " + kw + " kW-এর service cable", svc, true],["Service current (আনুমানিক)", ampsSvc.toFixed(1)+" A"],["Main breaker ধারণা", (kw<=7.5?"MCB":"MCCB")+" — Protection Device calculator-এ curve/category দেখুন"]);
      }
    }
    if (show("height")) {
      stats.push(
        ["সুইচ বোর্ড", "122 cm / 1220 mm (BNBC)"],
        ["সাধারণ সকেট", "25 cm / 250 mm (BNBC)"],
        ["রান্নাঘরের সকেট", "110 cm (প্রচলিত, যাচাই করে নিবেন)"],
        ["AC পয়েন্ট", "200 cm (প্রচলিত, যাচাই করে নিবেন)"],
        ["DB বক্সের মাঝখান", "165 cm (প্রচলিত, যাচাই করে নিবেন)"],
        ["গিজার পয়েন্ট", "180 cm (প্রচলিত, যাচাই করে নিবেন)"]
      );
    }
    if (show("misc")) {
      stats.push(
        ["সিলিং ফ্যানের capacitor", "সাধারণত 2.5 µF (nameplate দেখে নাও)"],
        ["Pole মাটিতে পোঁতা", "দৈর্ঘ্যের 1/5–1/6 অংশ (বইয়ের মান, যাচাই করে নিবেন)"],
        ["বাড়ির earth resistance", "সর্বোচ্চ 5 Ω (বইয়ের মান — বইভেদে অমিল, যাচাই করে নিবেন)"],
        ["Substation earth", "সর্বোচ্চ 1 Ω (বইয়ের মান, যাচাই করে নিবেন)"],
        ["LPS earth (BNBC Gazette)", "10 তলা পর্যন্ত ≤10 Ω, high-rise ≤2 Ω"],
        ["IR test (বাসা wiring)", "50 ÷ point সংখ্যা MΩ (বইয়ের নিয়ম, যাচাই করে নিবেন)"]
      );
    }
    checks.push(
      ["warn", "বইয়ের মানগুলোতে অমিল আছে — যাচাই করে নিবেন লেখা মান আইন নয়",
        "Earth/IR/voltage-drop সীমা বইভেদে আলাদা পাওয়া গেছে (17 Dec 2026 বই পড়ে)। BNBC-নিশ্চিত লেখাগুলোই শুধু gazette থেকে যাচাই করা"],
      ["ok", "হিসাবের জন্য আলাদা calculator ব্যবহার করো",
        "Cable size Cable page-এ, breaker Protection-এ, sanctioned load Load calculator-এ — এই page শুধু quick reference"]
    );
    return {
      stats: stats, checks: checks,
      note: "সূত্র: অ্যাডভান্স ইলেকট্রিক্যাল ও Basic Electricity বই (17 Dec 2026 পড়া) + BNBC 2020 Gazette। যেখানে বইয়ে অমিল, সেখানে যাচাই করে নিবেন লেখা — অফিসিয়াল সূত্রে মেলানো হয়নি।",
      summary: { t: "Wiring Quick Reference",
        lines: ["Subcircuit: লাইট/ফ্যান 800W/10 point, power 3000W/2 socket (যাচাই করে নিবেন)",
          "Service cable: 2.5kW→2.5mm², 4kW→4mm² (বইয়ের উদাহরণ); উচ্চতা সুইচ 122cm, সকেট 25cm, DB 165cm"] }
    };
  }
});

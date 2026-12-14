"use strict";
/* ============================================================
   নতুন calculator-এর নমুনা (template) — এই ফাইলটা copy করে
   নতুন নাম দাও, যেমন generator.js। তারপর:
   ১. নিচের মানগুলো নিজের হিসাব অনুযায়ী বদলাও
   ২. index.html-এ এক লাইন যোগ করো:
      <script src="assets/js/modules/generator.js"></script>
      (app.js-এর আগের লাইনগুলোর সঙ্গে)
   ৩. sw.js-এর ASSETS তালিকায় ফাইলটা যোগ করে CACHE নম্বর বাড়াও
   ব্যস — page, sidebar, Library, Home, Clear বোতাম সব নিজে হবে।
   বিস্তারিত: docs/ADDING_A_MODULE.md
   ============================================================ */
/*
WW.register({
  id: "generator",              // ছোট ইংরেজি নাম, space ছাড়া — page-এর ঠিকানা
  moduleNo: 13,                 // ৩৬ module-এর তালিকার নম্বর (Library-তে মিলবে)
  category: "Energy ও Solar",  // বাসা ও ভবন / শিল্প ও Automation / Energy ও Solar / Study ও Viva
  name: "Generator Sizing",     // page-এর শিরোনাম
  icon: "bolt",                 // bolt/gauge/bulb/shield/cable/earth/receipt/calc…
  desc: "এক লাইনে এই calculator কী করে।",
  inputs: [                     // যত খুশি input — নিজে নিজে সাজবে
    { k: "kw", label: "মোট load", unit: "kW", type: "number", ph: "যেমন 50" },
    { k: "pf", label: "Power factor", unit: "", type: "number", def: 0.8, step: "0.01" },
    { k: "kind", label: "ধরন", unit: "", type: "select", def: "a",
      options: [["a", "প্রথমটা"], ["b", "দ্বিতীয়টা"]] }
  ],
  example: { kw: 50, pf: 0.8 }, // "উদাহরণ বসান" বোতামে এই মান বসবে
  calculate: function (v, h) {
    // v = input-এর মান (লেখা হিসেবে), h = সাহায্যকারী:
    // h.n(x) সংখ্যা, h.has(x) মান আছে কিনা, h.f(x) দশমিকসহ, h.fi(x) পূর্ণ সংখ্যা
    // h.pickBreaker(amp) কাছাকাছি standard breaker rating
    if (!h.has(v.kw)) return null;              // মান না দিলে ফাঁকা ফল
    var kva = h.n(v.kw) / (h.n(v.pf) || 0.8);
    return {
      stats: [                                   // [নাম, মান, বড় করে দেখাবে?]
        ["Generator লাগবে", h.f(kva, 1) + " kVA", true]
      ],
      checks: [["ok", "সব ঠিক আছে", "ছোট ব্যাখ্যা"]],  // ok / warn / bad
      note: "সূত্র আর সতর্কতা এখানে লেখো। আনুমানিক মান হলে লিখো: আনুমানিক।",
      summary: { t: "Generator Sizing",           // Report-এ যোগ করার জন্য
        lines: ["Load " + v.kw + " kW → " + h.f(kva, 1) + " kVA"] }
    };
  }
});
*/

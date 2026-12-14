"use strict";
/* ============================================================
   Module registry — নতুন calculator যোগ করার ব্যবস্থা
   ------------------------------------------------------------
   ১. assets/js/modules/ ফোল্ডারে নতুন একটা .js ফাইল বানাও
      (নমুনা: _template.js)
   ২. ফাইলে WW.register({...}) দিয়ে module-টা ঘোষণা করো
   ৩. index.html-এ ওই ফাইলের একটা <script> লাইন যোগ করো
   ব্যস — Home, Library, sidebar, page, Clear বোতাম, live ফল
   সব নিজে নিজে তৈরি হয়ে যাবে। app.js ছোঁয়ার দরকার নেই।
   ============================================================ */
window.WW = {
  modules: [],
  register: function (def) {
    if (!def || !def.id || typeof def.calculate !== "function") {
      if (window.console) console.warn("WW.register: id আর calculate() লাগবে", def);
      return;
    }
    def.inputs = def.inputs || [];
    window.WW.modules.push(def);
  }
};

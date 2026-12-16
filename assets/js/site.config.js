"use strict";
/* ============================================================
   WattWise — site config
   UI বদলাতে চাইলে শুধু এই ফাইলটা edit করো:
   নাম, tagline, রঙ, default theme, footer — সব এখান থেকে আসে।
   ============================================================ */
window.WW_CONFIG = {
  name: "WattWise",
  tagline: "বাংলাদেশের Electrical Calculation",
  footer: "BNBC 2020 · DESCO · BERC — প্রাথমিক নকশা সহায়ক হিসাব",
  repo: "https://github.com/wkazisan/wattwise",   // open source repo
  credit: "Open Source (MIT) · Built with Muse AI",
  defaultTheme: "auto",            // "auto" | "light" | "dark"
  colors: {                        // যেকোনো CSS রঙ বসানো যাবে (#hex)
    accent: "#F2A900",             // প্রধান highlight (amber)
    teal:   "#0B6E4F",             // দ্বিতীয় রঙ
    navy:   "#0B6E4F"              // sidebar / result প্যানেলের গাঢ় রঙ
  }
};

/**
 * WattWise — Weekly Views → Google Sheet
 *
 * Vercel Cron প্রতি শুক্রবার সকাল ৯টায় (Asia/Dhaka) এই web app-এ
 * সব page-এর view count পাঠায়; এখানে "Weekly Views" sheet-এ
 * তারিখসহ একটা নতুন row যোগ হয় (আগের সপ্তাহের সঙ্গে delta-সহ)।
 *
 * Setup: docs/VIEWS_SHEET_SETUP.md দেখুন।
 * নিচের SECRET বদলে নিজের গোপন শব্দ বসান — Vercel-এর
 * SHEET_WEBHOOK_SECRET env-এ হুবহু একইটা দিতে হবে।
 */
var SECRET = "CHANGE-ME-long-random-secret";

var PAGES = [
  "home",
  "load", "cable", "protection", "earthing", "bill", "pf", "xfmr", "desco",
  "layout", "basic", "abcviva", "audit", "battery", "communication", "conduit",
  "ctpt", "earthgrid", "eeestudy", "electronics", "generator", "irtest",
  "lighting", "linevd", "loadschedule", "maintenance", "motor", "overhead",
  "phasebal", "plantecon", "plcscale", "powerquality", "relay", "safety",
  "shortcircuit", "solarpv", "xfmrana",
  "library", "reference", "report", "settings"
];

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    if (!data || data.secret !== SECRET) {
      return json_({ ok: false, error: "bad secret" });
    }
    var views = data.views || {};
    var total = Number(data.total) || 0;
    var date = String(data.date || "");

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName("Weekly Views") || ss.insertSheet("Weekly Views");

    // Header প্রথমবার তৈরি: Date | Total | Δ Total | প্রতি page | Δ প্রতি page
    if (sheet.getLastRow() === 0) {
      var headers = ["Date", "Total", "Δ Total"]
        .concat(PAGES)
        .concat(PAGES.map(function (p) { return "Δ " + p; }));
      sheet.appendRow(headers);
      sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold");
      sheet.setFrozenRows(1);
    }

    // আগের row থেকে delta (প্রথম data row হলে delta = পুরো সংখ্যাটাই)
    var lastRow = sheet.getLastRow();
    var prev = null;
    if (lastRow >= 2) {
      prev = sheet.getRange(lastRow, 1, 1, 3 + PAGES.length).getValues()[0];
    }
    var prevTotal = prev ? Number(prev[1]) || 0 : 0;

    var counts = PAGES.map(function (p) { return Number(views[p]) || 0; });
    var deltas = PAGES.map(function (p, i) {
      var before = prev ? Number(prev[3 + i]) || 0 : 0;
      return counts[i] - before;
    });

    sheet.appendRow([date, total, total - prevTotal].concat(counts).concat(deltas));
    return json_({ ok: true, date: date, total: total, row: sheet.getLastRow() });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

// Browser-এ URL খুললে যাচাইয়ের জন্য ছোট উত্তর।
function doGet() {
  return json_({ ok: true, service: "WattWise Weekly Views webhook" });
}

function json_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

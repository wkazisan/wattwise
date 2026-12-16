import { test, before } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { JSDOM } from "jsdom";

const root = new URL("..", import.meta.url).pathname;
let dom, doc, W;
before(async () => {
  const html = readFileSync(join(root, "index.html"), "utf8")
    .replace(/<link[^>]*fonts[^>]*>/g, "")
    .replace(/(src|href)="\//g, "$1=\"");
  dom = new JSDOM(html, { url: "file://" + root + "index.html",
    runScripts: "dangerously", resources: "usable", pretendToBeVisual: true });
  await new Promise((res, rej) => {
    dom.window.addEventListener("load", res);
    setTimeout(() => rej(new Error("load timeout")), 15000);
  });
  doc = dom.window.document;
  W = dom.window;
  // কিছু হিসাব বসানো: পুরনো calculator + registry module
  W.S.bill.units = 350; W.S.bill.kw = 6;
  W.S.motor.hp = 5;
  W.S.battery.load = 400;
  W.S._loadOut = { w: 999 }; // ভেতরের হিসাব — export-এ যাবে না
  W.report.push({ pg: "bill", t: "বিদ্যুৎ বিল", lines: ["আবাসিক 350 unit, sanctioned 6 kW", 'মোট বিল "৳3,297"'] });
  W.summaries.bill = { t: "বিদ্যুৎ বিল", lines: ["মোট ৳3,297"] };
  W.summaries.cable = null;
});

test("Export JSON structure: kind, তারিখ, inputs, report, summaries", () => {
  const d = JSON.parse(W.exportJSONText());
  assert.equal(d.app, "WattWise");
  assert.equal(d.kind, "wattwise-export");
  assert.equal(d.version, 1);
  assert.ok(!Number.isNaN(Date.parse(d.exportedAt)), "exportedAt ISO তারিখ");
  assert.equal(d.inputs.bill.units, 350);
  assert.equal(d.inputs.motor.hp, 5, "registry module-এর input আছে");
  assert.equal(d.inputs.battery.load, 400);
  assert.ok(!("_loadOut" in d.inputs), "ভেতরের _ state export হয় না");
  assert.equal(d.report.length, 1);
  assert.equal(d.report[0].t, "বিদ্যুৎ বিল");
  assert.equal(d.summaries.bill.lines[0], "মোট ৳3,297");
  assert.ok(!("cable" in d.summaries), "খালি summary বাদ");
});

test("Export ফাইলের নামের stamp: YYYYMMDD-HHmm", () => {
  assert.equal(W.exportStamp(new Date(2026, 11, 14, 18, 5)), "20261214-1805");
});

test("CSV: BOM, header, comma/quote escaping, Bangla", () => {
  const csv = W.exportCSVText();
  assert.equal(csv.charCodeAt(0), 0xfeff, "UTF-8 BOM");
  const lines = csv.slice(1).trimEnd().split("\r\n");
  assert.equal(lines[0], "Calculator,বিবরণ");
  assert.equal(lines[1], 'বিদ্যুৎ বিল,"আবাসিক 350 unit, sanctioned 6 kW"');
  assert.equal(lines[2], 'বিদ্যুৎ বিল,"মোট বিল ""৳3,297"""');
  assert.equal(W.csvCell("সাধারণ"), "সাধারণ");
  assert.equal(W.csvCell('a"b'), '"a""b"');
  assert.equal(W.csvCell("a\nb"), '"a\nb"');
});

test("Import round-trip: export → বদলে ফেলা → import → হুবহু ফিরে আসে", () => {
  const text = W.exportJSONText();
  const beforeInputs = JSON.parse(text).inputs;
  // state বদলে ফেলো
  W.S.bill.units = ""; W.S.motor.hp = ""; W.report.length = 0;
  W.applyImport(W.parseImport(text));
  assert.equal(W.S.bill.units, beforeInputs.bill.units);
  assert.equal(W.S.bill.kw, 6);
  assert.equal(W.S.motor.hp, 5);
  assert.equal(W.S.battery.load, 400);
  assert.equal(W.report.length, 1);
  assert.equal(W.report[0].lines[1], 'মোট বিল "৳3,297"');
  assert.equal(W.summaries.bill.t, "বিদ্যুৎ বিল");
  // আবার export করলে inputs একই
  assert.deepEqual(JSON.parse(W.exportJSONText()).inputs, beforeInputs);
});

test("ভুল ফাইল import reject হয় Bangla error দিয়ে", () => {
  assert.throws(() => W.parseImport("এটা JSON নয়"), /JSON export ফাইল/);
  assert.throws(() => W.parseImport('{"kind":"অন্য","inputs":{}}'), /WattWise export ফাইল নয়/);
  assert.throws(() => W.parseImport('{"kind":"wattwise-export"}'), /WattWise export ফাইল নয়/);
  assert.throws(() => W.parseImport("[1,2,3]"), /WattWise export ফাইল নয়/);
});

test("Report page-এ export/import বোতাম আছে", () => {
  doc.querySelector('[data-go="report"]').click();
  for (const act of ["expjson", "expcsv", "dlreport", "printreport", "copyreport", "importreport"])
    assert.ok(doc.querySelector(`[data-act="${act}"]`), act);
  const fi = doc.querySelector("#importfile");
  assert.ok(fi && fi.accept.includes(".json"), "JSON file input");
  const txt = doc.querySelector("#page").textContent;
  for (const label of ["JSON export", "CSV export", "TXT report", "Print / PDF", "JSON import"])
    assert.ok(txt.includes(label), label);
});

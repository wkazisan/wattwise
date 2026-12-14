import { test, before } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { JSDOM } from "jsdom";

const root = new URL("..", import.meta.url).pathname;
let dom, doc;
before(async () => {
  const html = readFileSync(join(root, "index.html"), "utf8")
    .replace(/<link[^>]*fonts[^>]*>/g, "");
  dom = new JSDOM(html, { url: "file://" + root + "index.html",
    runScripts: "dangerously", resources: "usable", pretendToBeVisual: true });
  await new Promise((res, rej) => {
    dom.window.addEventListener("load", res);
    setTimeout(() => rej(new Error("load timeout")), 15000);
  });
  doc = dom.window.document;
});
const go = (p) => doc.querySelector(`[data-go="${p}"]`).click();
const pageText = () => doc.querySelector("#page").textContent;

test("Home render হয়, নতুন calculator sidebar-এ আছে", () => {
  assert.match(pageText(), /কী হিসাব করতে চান/);
  const side = doc.querySelector("#sidebar").textContent;
  for (const name of ["WattWise", "Motor Calculator", "Phase Balancing",
    "Lighting Calculator", "UPS/IPS", "PLC Analog Scaling", "Load Calculator"])
    assert.ok(side.includes(name), name);
});
test("Library-তে 36 module, Phase 2 নতুনগুলো চলছে", () => {
  go("library");
  assert.match(pageText(), /36টি module/);
  assert.ok(doc.querySelector('[data-go="motor"]'));
  assert.ok(doc.querySelector('[data-go="battery"]'));
});
test("Motor: উদাহরণ বসালে FLC আসে, Clear মুছে দেয়", () => {
  go("motor");
  doc.querySelector('[data-act="example"]').click();
  assert.match(pageText(), /Full-load current/);
  assert.match(pageText(), /7\.2 A/);
  doc.querySelector('[data-act="clear"]').click();
  assert.match(pageText(), /ফল এখানে আসবে/);
});
test("Battery: 400W 3 ঘণ্টা → 236 Ah", () => {
  go("battery");
  doc.querySelector('[data-act="example"]').click();
  assert.match(pageText(), /236 Ah/);
  assert.match(pageText(), /VA/);
});
test("Phase balance + Lighting + PLC উদাহরণ চলে", () => {
  go("phasebal"); doc.querySelector('[data-act="example"]').click();
  assert.match(pageText(), /Neutral current/);
  go("lighting"); doc.querySelector('[data-act="example"]').click();
  assert.match(pageText(), /4 টি/);
  go("plcscale"); doc.querySelector('[data-act="example"]').click();
  assert.match(pageText(), /13,824/); // 12 mA = অর্ধেক = 27648/2
});
test("পুরনো calculator অক্ষত: Bill উদাহরণে 350 unit-এর বিল", () => {
  go("bill");
  doc.querySelector('[data-act="example"]').click();
  assert.match(pageText(), /3,297/);
});
test("পুরনো calculator অক্ষত: Load + Cable উদাহরণ", () => {
  go("load"); doc.querySelector('[data-act="example"]').click();
  assert.match(pageText(), /MCB|breaker/i);
  go("cable"); doc.querySelector('[data-act="example"]').click();
  assert.match(pageText(), /mm²/);
});
test("Report-এ নতুন module যোগ হয়", () => {
  go("motor"); doc.querySelector('[data-act="example"]').click();
  doc.querySelector('[data-act="report"]').click();
  go("report");
  assert.match(pageText(), /Motor/);
});

test("Sidebar order: calculator আগে, প্রধান পেজ নিচে", () => {
  const side = doc.querySelector("#sidebar").innerHTML;
  assert.ok(side.indexOf("Calculator — এখনই চলছে") < side.indexOf("প্রধান পেজ"));
  assert.ok(side.indexOf('data-go="motor"') < side.indexOf('data-go="plan"'));
  // mobile bottom nav-এ প্রধান পেজই থাকে
  assert.ok(doc.querySelector("#bottomnav").textContent.includes("Library"));
});

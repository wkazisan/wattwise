// Benchmark: JS vs Rust WASM — একই tariff হিসাব 100k বার।
// চালাও: node rust-engine/bench.mjs
import { readFileSync } from "node:fs";
const bytes = readFileSync(new URL("../assets/wasm/wattwise-engine.wasm", import.meta.url));
const { instance } = await WebAssembly.instantiate(bytes, {});
const rust = instance.exports.ww_bill_total;
const SLABS = [[75,5.26],[200,8.50],[300,9.10],[400,9.62],[600,15.01],[Infinity,17.35]];
function jsBill(units, kw, rent, prepaid, flat, demandRate) {
  const u = Math.max(0, units); let energy = 0;
  if (flat > 0) energy = u * flat;
  else if (u > 0 && u <= 50) energy = u * 4.63;
  else { let prev = 0; for (const [upTo, rate] of SLABS) {
    energy += Math.max(0, Math.min(u, upTo) - prev) * rate; prev = upTo; } }
  const demand = kw * demandRate;
  const rebate = prepaid ? (energy + demand + rent) * 0.005 : 0;
  const vat = (energy + demand + rent - rebate) * 0.05;
  return energy + demand + rent - rebate + vat;
}
const N = 100000;
function bench(name, fn) {
  let sum = 0; const t0 = performance.now();
  for (let i = 0; i < N; i++) sum += fn(50 + (i % 900), 2 + (i % 10), 40, 0, 0, 42);
  const ms = performance.now() - t0;
  console.log(`${name}: ${ms.toFixed(1)} ms (${N} calcs, sum=${sum.toFixed(2)})`);
  return ms;
}
bench("warmup JS  ", jsBill); bench("warmup Rust", rust);
const js = bench("JS         ", jsBill);
const rs = bench("Rust WASM  ", rust);
console.log(`Rust ${js >= rs ? (js/rs).toFixed(2) + "x faster" : (rs/js).toFixed(2) + "x slower"} than JS in this loop`);
console.log("vectors:", rust(180,2,40,0,0,42), rust(350,6,40,0,0,42),
  instance.exports.ww_load_total(4,100,1,1300));

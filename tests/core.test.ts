
import { test } from "node:test";
import assert from "node:assert/strict";
import { diagnose, diagnoseOne } from "../src/core.ts";
import { DEMO } from "../src/demo.ts";
import { graficoSvg } from "../src/grafico.ts";

test("demo diagnosis: worst first, bottlenecks counted", () => {
  const r = diagnose(DEMO);
  assert.equal(r.summary.contracts, 6);
  assert.equal(r.diagnoses[0].id, "C-205");
  assert.ok(r.summary.high_risk >= 1);
  assert.ok(r.bottlenecks.no_index >= 2);
  assert.ok(r.summary.average_score > 0 && r.summary.average_score < 100);
});
test("clean contract scores 100, low risk", () => {
  const d = diagnoseOne({ id: "X", client: "Ok", value: 1000, penalty_pct: 5, payment_days: 30,
    auto_renew: false, notice_days: 30, liability_cap_months: 12, index: "IPCA" });
  assert.equal(d.score, 100); assert.equal(d.bucket, "low"); assert.equal(d.findings.length, 0);
});
test("auto-renewal trap needs long notice", () => {
  const base = { id: "X", client: "Ok", value: 1, penalty_pct: 0, payment_days: 10,
    notice_days: 180, liability_cap_months: 12, index: "IPCA" };
  assert.ok(diagnoseOne({ ...base, auto_renew: true }).findings.some((f) => f.code === "auto_renewal_trap"));
  assert.ok(!diagnoseOne({ ...base, auto_renew: false }).findings.length);
});
test("empty portfolio is zeroed", () => {
  const r = diagnose([]);
  assert.equal(r.summary.contracts, 0); assert.equal(r.headline, 0);
});
test("grafico deterministic bordeaux svg", () => {
  assert.equal(graficoSvg(), graficoSvg());
  assert.ok(graficoSvg().includes("#e5486c"));
});

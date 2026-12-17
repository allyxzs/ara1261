
export interface ContractClauses {
  id: string; client: string; value: number; penalty_pct: number; payment_days: number;
  auto_renew: boolean; notice_days: number; liability_cap_months: number; index: string;
}
export interface Finding { code: string; points: number; suggestion: string }
export interface Diagnosis { id: string; client: string; value: number; score: number; bucket: string; findings: Finding[] }

export function diagnoseOne(c: ContractClauses): Diagnosis {
  const findings: Finding[] = [];
  if (c.penalty_pct > 10) findings.push({ code: "penalty", points: Math.min(25, (c.penalty_pct - 10) * 2),
    suggestion: "Cap the penalty at 10% and tie it to proven loss." });
  if (c.payment_days > 45) findings.push({ code: "payment_term", points: Math.min(20, (c.payment_days - 45) / 3),
    suggestion: "Shorten payment to 30 days or price the financing explicitly." });
  if (c.auto_renew && c.notice_days > 90) findings.push({ code: "auto_renewal_trap", points: 20,
    suggestion: "Add a renewal reminder and cut the notice window to 60 days." });
  else if (c.auto_renew) findings.push({ code: "auto_renewal", points: 8,
    suggestion: "Calendar the renewal date and review terms before it rolls." });
  if (c.liability_cap_months < 3) findings.push({ code: "liability_cap", points: 15,
    suggestion: "Raise the liability cap to at least 6 months of fees." });
  if (!c.index) findings.push({ code: "no_index", points: 12,
    suggestion: "Add a price index (e.g. IPCA) so inflation does not erode the fee." });
  const lost = findings.reduce((s, f) => s + f.points, 0);
  const score = Math.max(0, Math.round(100 - lost));
  const bucket = score < 50 ? "high" : score < 80 ? "medium" : "low";
  return { id: c.id, client: c.client, value: c.value, score, bucket, findings };
}

export function diagnose(contracts: ContractClauses[]) {
  const list = contracts.map(diagnoseOne).sort((x, y) => x.score - y.score);
  const bottlenecks: Record<string, number> = {};
  for (const d of list) for (const f of d.findings) bottlenecks[f.code] = (bottlenecks[f.code] || 0) + 1;
  const avg = list.length ? Math.round(list.reduce((s, d) => s + d.score, 0) / list.length) : 0;
  const high = list.filter((d) => d.bucket === "high");
  return {
    headline: avg,
    summary: {
      average_score: avg,
      high_risk: high.length,
      bottlenecks: list.reduce((s, d) => s + d.findings.length, 0),
      contracts: list.length,
      worst_score: list.length ? list[0].score : 0,
      at_risk_value: high.reduce((s, d) => s + d.value, 0),
    },
    items: list.map((d) => ({ name: `${d.id} · ${d.client}`, value: d.score, detail: d.findings.length, bucket: d.bucket })),
    diagnoses: list,
    bottlenecks,
  };
}

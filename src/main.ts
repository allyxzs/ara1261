
import { readFileSync, writeFileSync } from "node:fs";
import { diagnose } from "./core.ts";
import { DEMO } from "./demo.ts";
import { graficoSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";

const [cmd = "demo", arg] = process.argv.slice(2);
function printReport(contracts: any[]) {
  const r = diagnose(contracts);
  for (const d of r.diagnoses) {
    console.log(`- ${d.id} ${d.client}: score ${d.score} (${d.bucket})`);
    for (const f of d.findings) console.log(`    ${f.code}: ${f.suggestion}`);
  }
  console.log(`average ${r.summary.average_score} · high risk ${r.summary.high_risk} · bottlenecks ${r.summary.bottlenecks} · at-risk value ${r.summary.at_risk_value}`);
}
switch (cmd) {
  case "--version": case "version": console.log("ara1261 1.0.0"); break;
  case "demo":
    console.log("ARA 1261 — Commercial Contract Consultant (demo, 2026-12-17)");
    printReport(DEMO);
    break;
  case "diagnose": {
    const parsed = JSON.parse(readFileSync(arg || "exemplo/clausulas.json", "utf-8"));
    printReport(Array.isArray(parsed) ? parsed : parsed.contracts || []);
    break;
  }
  case "grafico": {
    const path = arg || "assets/grafico.svg";
    writeFileSync(path, graficoSvg());
    console.log("wrote", path);
    break;
  }
  case "serve": serve(); break;
  default:
    console.error("usage: ara1261 [demo|diagnose <file>|grafico [path]|serve|--version]");
    process.exit(2);
}

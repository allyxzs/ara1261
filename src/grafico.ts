
import { diagnose } from "./core.ts";
import { DEMO } from "./demo.ts";

export function graficoSvg(): string {
  const r = diagnose(DEMO);
  const bars = r.diagnoses.map((d, i) => {
    const h = Math.max(4, (d.score / 100) * 260);
    const x = 80 + i * 140;
    const fill = d.bucket === "high" ? "#ff4d5e" : d.bucket === "medium" ? "#ffb02e" : "#e5486c";
    return `<rect x="${x}" y="${(360 - h).toFixed(1)}" width="76" height="${h.toFixed(1)}" rx="8" fill="${fill}"/><text x="${x + 38}" y="392" text-anchor="middle" font-size="15" fill="#aab6c6">${d.id}</text>`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 980 430"><rect width="980" height="430" rx="24" fill="#0b0e14"/><text x="48" y="56" font-family="sans-serif" font-size="30" font-weight="700" fill="#eef2f7">ARA 1261 — clause score by contract</text><line x1="48" y1="360" x2="932" y2="360" stroke="#ffffff33"/>${bars}</svg>\n`;
}

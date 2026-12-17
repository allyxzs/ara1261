
import { createServer } from "node:http";
import { diagnose } from "./core.ts";
import { DEMO } from "./demo.ts";
import { PAGINA_HTML } from "./pagina.ts";

export const PORTA = 12610;

export function handler(req: any, res: any) {
  const url = req.url || "/";
  if (url === "/api/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ ok: true, agente: "ara1261", porta: PORTA }));
  } else if (url === "/api/demo") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(diagnose(DEMO)));
  } else if (url === "/api/diagnose" && req.method === "POST") {
    let body = "";
    req.on("data", (c: any) => (body += c));
    req.on("end", () => {
      try {
        const parsed = JSON.parse(body);
        const contracts = Array.isArray(parsed) ? parsed : parsed.contracts || [];
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(diagnose(contracts)));
      } catch {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "invalid JSON" }));
      }
    });
  } else {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(PAGINA_HTML);
  }
}

export function serve() {
  createServer(handler).listen(PORTA, "127.0.0.1", () =>
    console.log(`ARA 1261 at http://127.0.0.1:${PORTA}`));
}

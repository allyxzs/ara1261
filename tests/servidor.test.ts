
import { test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { handler } from "../src/servidor.ts";

test("health, demo and diagnose endpoints", async () => {
  const server = createServer(handler);
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  const port = (server.address() as any).port;
  try {
    const health = await (await fetch(`http://127.0.0.1:${port}/api/health`)).json();
    assert.deepEqual(health, { ok: true, agente: "ara1261", porta: 12610 });
    const demo = await (await fetch(`http://127.0.0.1:${port}/api/demo`)).json();
    assert.equal(demo.summary.contracts, 6);
    const post = await (await fetch(`http://127.0.0.1:${port}/api/diagnose`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contracts: [] }) })).json();
    assert.equal(post.summary.contracts, 0);
  } finally { server.close(); }
});

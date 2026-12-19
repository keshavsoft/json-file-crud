import { Hono } from "hono";
import { mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import JsonFileStore from "json-file-operations-store";
import apiRoutes from "../api/routes.js";

const dataRoot = await mkdtemp(path.join(os.tmpdir(), "flat-json-crud-"));
const dataStore = new JsonFileStore({ dataRoot });
const testApp = new Hono();
testApp.route("/api", apiRoutes(dataStore));

async function call(method, route, payload) {
  const response = await testApp.request(`/api${route}`, {
    method,
    headers: { "Content-Type": "application/json" },
    ...(payload === undefined ? {} : { body: JSON.stringify(payload) })
  });
  const data = await response.json();
  console.log(`\n${method} ${route} -> ${response.status}`);
  console.log(JSON.stringify(data, null, 2));
  if (!response.ok) throw new Error(`${route} failed: ${JSON.stringify(data)}`);
  return data.result;
}

try {
  console.log("\n=== READ OPERATIONS ===");
  await call("GET", "/receipts/read-all");
  await call("POST", "/receipts/append", { row: { description: "Alpha", amount: 100, group: "A" } });
  await call("POST", "/receipts/append-with-time-stamp", { row: { description: "Beta", amount: 200, group: "B" } });
  await call("POST", "/receipts/append-with-ts-token", { row: { description: "Gamma", amount: 300, group: "C" } });
  await call("POST", "/receipts/append-many", { items: [{ description: "Delta", amount: 400, group: "D" }, { description: "Epsilon", amount: 500, group: "E" }] });
  await call("POST", "/receipts/prepend", { row: { description: "Start", amount: 50, group: "S" } });
  await call("POST", "/receipts/insert-at", { index: 1, row: { description: "Inserted", amount: 75, group: "I" } });

  const all = await call("GET", "/receipts/read-all");
  const firstId = all[0].id;
  const secondId = all[1].id;
  await call("POST", "/receipts/read-by-id", { id: firstId });
  await call("POST", "/receipts/read-by-ids", { ids: [firstId, secondId] });
  await call("GET", "/receipts/read-first");
  await call("GET", "/receipts/read-last");
  await call("POST", "/receipts/read-by-index", { index: 0 });
  await call("POST", "/receipts/read-by-path", { propertyPath: "group", value: "A" });

  console.log("\n=== UPDATE OPERATIONS ===");
  await call("POST", "/receipts/update-by-id", { id: firstId, changes: { status: "paid" } });
  await call("POST", "/receipts/replace-by-id", { id: secondId, replacement: { description: "Replaced", amount: 250 } });
  await call("POST", "/receipts/merge-by-id", { id: firstId, changes: { note: "Merged" } });
  await call("POST", "/receipts/update-many", { updates: [{ id: firstId, changes: { batchUpdated: true } }] });
  await call("POST", "/receipts/update-with-time-stamp", { id: firstId, changes: { reviewed: true } });

  console.log("\n=== DELETE OPERATIONS ===");
  const current = await call("GET", "/receipts/read-all");
  await call("POST", "/receipts/delete-by-id", { id: current[current.length - 1].id });
  const afterOneDelete = await call("GET", "/receipts/read-all");
  await call("POST", "/receipts/delete-by-ids", { ids: [afterOneDelete[afterOneDelete.length - 1].id] });
  await call("POST", "/receipts/delete-by-path", { propertyPath: "group", value: "C" });
  await call("POST", "/receipts/delete-at", { index: 0 });
  await call("POST", "/receipts/delete-all");
  await call("GET", "/receipts/read-all");
  console.log("\nAll 23 Store operations were exercised through their HTTP endpoints.");
} finally {
  await rm(dataRoot, { recursive: true, force: true });
}

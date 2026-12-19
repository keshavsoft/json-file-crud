import { Hono } from "hono";

const operationDefinitions = [
  { path: "/read-all", method: "get", name: "readAll", description: "Read all records" },
  { path: "/read-by-id", method: "post", name: "readById", description: "Read one record by ID" },
  { path: "/read-by-ids", method: "post", name: "readByIds", description: "Read records by IDs" },
  { path: "/read-first", method: "get", name: "readFirst", description: "Read first record" },
  { path: "/read-last", method: "get", name: "readLast", description: "Read last record" },
  { path: "/read-by-index", method: "post", name: "readByIndex", description: "Read record by array index" },
  { path: "/read-by-path", method: "post", name: "readByPath", description: "Read records by property path and value" },
  { path: "/append", method: "post", name: "append", description: "Append one record" },
  { path: "/append-with-time-stamp", method: "post", name: "appendWithTimeStamp", description: "Append one record with timestamp" },
  { path: "/append-with-ts-token", method: "post", name: "appendWithTSToken", description: "Append one record with timestamp token" },
  { path: "/append-many", method: "post", name: "appendMany", description: "Append multiple records" },
  { path: "/prepend", method: "post", name: "prepend", description: "Insert one record at the beginning" },
  { path: "/insert-at", method: "post", name: "insertAt", description: "Insert one record at an index" },
  { path: "/update-by-id", method: "post", name: "updateById", description: "Update fields on a record" },
  { path: "/replace-by-id", method: "post", name: "replaceById", description: "Replace a record by ID" },
  { path: "/merge-by-id", method: "post", name: "mergeById", description: "Merge fields into a record by ID" },
  { path: "/update-many", method: "post", name: "updateMany", description: "Update multiple records" },
  { path: "/update-with-time-stamp", method: "post", name: "updateWithTimeStamp", description: "Update a record and timestamp it" },
  { path: "/delete-by-id", method: "post", name: "deleteById", description: "Delete one record by ID" },
  { path: "/delete-by-ids", method: "post", name: "deleteByIds", description: "Delete multiple records by IDs" },
  { path: "/delete-by-path", method: "post", name: "deleteByPath", description: "Delete records matching a property path and value" },
  { path: "/delete-at", method: "post", name: "deleteAt", description: "Delete record at an array index" },
  { path: "/delete-all", method: "post", name: "deleteAll", description: "Delete all records" },
];

export function getOperationCatalog() {
  return operationDefinitions;
}

export default function receiptsRoutes(dataStore) {
  const honoRoutes = new Hono();
  const receipts = dataStore.resource("receipts");

  honoRoutes.get("/read-all", async (c) => {
    const input = {};
    const result = await receipts.readAll();
    console.log("[API read-all]", result);
    return c.json({ ok: true, operation: "readAll", result });
  });

  honoRoutes.post("/read-by-id", async (c) => {
    const input = c.req.method === "GET" ? {} : await c.req.json();
    const result = await receipts.readById(input.id);
    console.log("[API read-by-id]", result);
    return c.json({ ok: true, operation: "readById", result });
  });

  honoRoutes.post("/read-by-ids", async (c) => {
    const input = c.req.method === "GET" ? {} : await c.req.json();
    const result = await receipts.readByIds(input.ids);
    console.log("[API read-by-ids]", result);
    return c.json({ ok: true, operation: "readByIds", result });
  });

  honoRoutes.get("/read-first", async (c) => {
    const input = {};
    const result = await receipts.readFirst();
    console.log("[API read-first]", result);
    return c.json({ ok: true, operation: "readFirst", result });
  });

  honoRoutes.get("/read-last", async (c) => {
    const input = {};
    const result = await receipts.readLast();
    console.log("[API read-last]", result);
    return c.json({ ok: true, operation: "readLast", result });
  });

  honoRoutes.post("/read-by-index", async (c) => {
    const input = c.req.method === "GET" ? {} : await c.req.json();
    const result = await receipts.readByIndex(Number(input.index));
    console.log("[API read-by-index]", result);
    return c.json({ ok: true, operation: "readByIndex", result });
  });

  honoRoutes.post("/read-by-path", async (c) => {
    const input = c.req.method === "GET" ? {} : await c.req.json();
    const result = await receipts.readByPath(input.propertyPath, input.value);
    console.log("[API read-by-path]", result);
    return c.json({ ok: true, operation: "readByPath", result });
  });

  honoRoutes.post("/append", async (c) => {
    const input = c.req.method === "GET" ? {} : await c.req.json();
    const result = await receipts.append(input.row);
    console.log("[API append]", result);
    return c.json({ ok: true, operation: "append", result });
  });

  honoRoutes.post("/append-with-time-stamp", async (c) => {
    const input = c.req.method === "GET" ? {} : await c.req.json();
    const result = await receipts.appendWithTimeStamp(input.row);
    console.log("[API append-with-time-stamp]", result);
    return c.json({ ok: true, operation: "appendWithTimeStamp", result });
  });

  honoRoutes.post("/append-with-ts-token", async (c) => {
    const input = c.req.method === "GET" ? {} : await c.req.json();
    const result = await receipts.appendWithTSToken(input.row);
    console.log("[API append-with-ts-token]", result);
    return c.json({ ok: true, operation: "appendWithTSToken", result });
  });

  honoRoutes.post("/append-many", async (c) => {
    const input = c.req.method === "GET" ? {} : await c.req.json();
    const result = await receipts.appendMany(input.items);
    console.log("[API append-many]", result);
    return c.json({ ok: true, operation: "appendMany", result });
  });

  honoRoutes.post("/prepend", async (c) => {
    const input = c.req.method === "GET" ? {} : await c.req.json();
    const result = await receipts.prepend(input.row);
    console.log("[API prepend]", result);
    return c.json({ ok: true, operation: "prepend", result });
  });

  honoRoutes.post("/insert-at", async (c) => {
    const input = c.req.method === "GET" ? {} : await c.req.json();
    const result = await receipts.insertAt(Number(input.index), input.row);
    console.log("[API insert-at]", result);
    return c.json({ ok: true, operation: "insertAt", result });
  });

  honoRoutes.post("/update-by-id", async (c) => {
    const input = c.req.method === "GET" ? {} : await c.req.json();
    const result = await receipts.updateById(input.id, input.changes);
    console.log("[API update-by-id]", result);
    return c.json({ ok: true, operation: "updateById", result });
  });

  honoRoutes.post("/replace-by-id", async (c) => {
    const input = c.req.method === "GET" ? {} : await c.req.json();
    const result = await receipts.replaceById(input.id, input.replacement);
    console.log("[API replace-by-id]", result);
    return c.json({ ok: true, operation: "replaceById", result });
  });

  honoRoutes.post("/merge-by-id", async (c) => {
    const input = c.req.method === "GET" ? {} : await c.req.json();
    const result = await receipts.mergeById(input.id, input.changes);
    console.log("[API merge-by-id]", result);
    return c.json({ ok: true, operation: "mergeById", result });
  });

  honoRoutes.post("/update-many", async (c) => {
    const input = c.req.method === "GET" ? {} : await c.req.json();
    const result = await receipts.updateMany(input.updates);
    console.log("[API update-many]", result);
    return c.json({ ok: true, operation: "updateMany", result });
  });

  honoRoutes.post("/update-with-time-stamp", async (c) => {
    const input = c.req.method === "GET" ? {} : await c.req.json();
    const result = await receipts.updateWithTimeStamp(input.id, input.changes);
    console.log("[API update-with-time-stamp]", result);
    return c.json({ ok: true, operation: "updateWithTimeStamp", result });
  });

  honoRoutes.post("/delete-by-id", async (c) => {
    const input = c.req.method === "GET" ? {} : await c.req.json();
    const result = await receipts.deleteById(input.id);
    console.log("[API delete-by-id]", result);
    return c.json({ ok: true, operation: "deleteById", result });
  });

  honoRoutes.post("/delete-by-ids", async (c) => {
    const input = c.req.method === "GET" ? {} : await c.req.json();
    const result = await receipts.deleteByIds(input.ids);
    console.log("[API delete-by-ids]", result);
    return c.json({ ok: true, operation: "deleteByIds", result });
  });

  honoRoutes.post("/delete-by-path", async (c) => {
    const input = c.req.method === "GET" ? {} : await c.req.json();
    const result = await receipts.deleteByPath(input.propertyPath, input.value);
    console.log("[API delete-by-path]", result);
    return c.json({ ok: true, operation: "deleteByPath", result });
  });

  honoRoutes.post("/delete-at", async (c) => {
    const input = c.req.method === "GET" ? {} : await c.req.json();
    const result = await receipts.deleteAt(Number(input.index));
    console.log("[API delete-at]", result);
    return c.json({ ok: true, operation: "deleteAt", result });
  });

  honoRoutes.post("/delete-all", async (c) => {
    const input = {};
    const result = await receipts.deleteAll();
    console.log("[API delete-all]", result);
    return c.json({ ok: true, operation: "deleteAll", result });
  });

  return honoRoutes;
}


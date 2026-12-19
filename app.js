import { Hono } from "hono";
import { serve } from "@hono/node-server";
import { serveStatic } from "@hono/node-server/serve-static";
import dataStore from "./dataStore.js";
import apiRoutes from "./api/routes.js";
import tallyRoutes from "./tally/routes.js";

dataStore.configure({ dataRoot: new URL("./data/", import.meta.url) });

const honoApp = new Hono();

honoApp.route("/api", apiRoutes(dataStore));
honoApp.route("/tally", tallyRoutes());

honoApp.use("/*", serveStatic({ root: "./public" }));
honoApp.get("/", (c) => c.redirect("/index.html"));

honoApp.onError((error, c) => {
  console.error("[SERVER ERROR]", error);
  return c.json({ ok: false, error: error.message }, 500);
});

const port = Number(process.env.PORT ?? 3000);
console.log(`Flat JSON CRUD playground: http://localhost:${port}`);
serve({ fetch: honoApp.fetch, port });

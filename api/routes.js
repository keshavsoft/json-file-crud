import { Hono } from "hono";
import receiptsRoutes, { getOperationCatalog } from "./receipts/routes.js";

export default function apiRoutes(dataStore) {
  const honoRoutes = new Hono();
  honoRoutes.get("/operations", (c) => c.json(getOperationCatalog()));
  honoRoutes.route("/receipts", receiptsRoutes(dataStore));
  return honoRoutes;
}

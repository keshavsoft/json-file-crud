import { Hono } from "hono";
import masters from "./masters/routes.js";

export default function apiRoutes() {
  const honoRoutes = new Hono();

  honoRoutes.route("/masters", masters());

  return honoRoutes;
}

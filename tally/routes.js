import { Hono } from "hono";
import masters from "./masters/routes.js";

const hono = new Hono();

hono.route("/masters", masters);

export default hono;

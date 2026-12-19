import { Hono } from "hono";
import { Ledger } from "tally-masters";

const hono = new Hono();

hono.get("/ledgers", async (c) => {
  const result = await Ledger();

  return c.json(result);
});

export default hono;
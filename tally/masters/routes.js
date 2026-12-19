import { Hono } from "hono";
import { Ledger } from "tally-masters";

export default function receiptsRoutes() {
  const honoRoutes = new Hono();

  honoRoutes.get("/ledgers", async (c) => {
    const result = await Ledger();

    return c.json(result);
  });

  return honoRoutes;
};
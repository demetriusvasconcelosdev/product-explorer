import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { select } from "../src/domain/product.ts";
import { loadProducts } from "../src/application/catalog.ts";
const rows = JSON.parse(readFileSync("public/catalog.json", "utf8"));
test("combines search with filters and preserves the original order", async () => {
  const items = await loadProducts(async () => rows);
  const options = { category: "Audio", query: "", order: "low" };
  assert.deepEqual(
    select(items, options).map((p) => p.id),
    [4, 1],
  );
  assert.equal(select(items, { ...options, query: "  BRAIDED " }).length, 1);
  assert.equal(items[0].id, 1);
});
test("rejects malformed prices and duplicate IDs", async () => {
  for (const data of [[rows[0], rows[0]], [{ ...rows[0], cents: 0.2 }], null])
    await assert.rejects(loadProducts(async () => data));
});

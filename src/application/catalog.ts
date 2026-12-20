import type { Product } from "../domain/product.ts";
export type Catalog = () => Promise<unknown>;
export async function loadProducts(source: Catalog): Promise<Product[]> {
  const rows = await source();
  const ids = new Set<number>();
  if (!Array.isArray(rows)) throw Error("Invalid catalog");
  return rows.map((row) => {
    if (
      !row ||
      !Number.isSafeInteger(row.id) ||
      ids.has(row.id) ||
      !Number.isSafeInteger(row.cents) ||
      row.cents < 0 ||
      ![row.name, row.category, row.description].every(
        (field) => typeof field === "string" && field.trim(),
      )
    )
      throw Error("Invalid product");
    ids.add(row.id);
    return {
      id: row.id,
      name: row.name,
      category: row.category,
      cents: row.cents,
      description: row.description,
    };
  });
}

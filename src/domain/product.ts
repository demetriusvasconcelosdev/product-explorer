export type Product = {
  id: number;
  name: string;
  category: string;
  cents: number;
  description: string;
};
export type Filters = { query: string; category: string; order: string };
export function select(
  products: Product[],
  { query, category, order }: Filters,
) {
  const term = query.trim().toLowerCase();
  const results = products.filter(
    (p) =>
      (!category || p.category === category) &&
      [p.name, p.description].some((s) => s.toLowerCase().includes(term)),
  );
  if (order === "low" || order === "high")
    results.sort((a, b) => (a.cents - b.cents) * (order === "low" ? 1 : -1));
  return results;
}

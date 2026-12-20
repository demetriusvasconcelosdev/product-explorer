import type { Catalog } from "../application/catalog.ts";
export function httpCatalog(url: string): Catalog {
  return async () => {
    const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw Error("Catalog unavailable");
    return response.json();
  };
}

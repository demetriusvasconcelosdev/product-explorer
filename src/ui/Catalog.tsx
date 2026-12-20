import { useState, useEffect, useRef } from "react";
import { loadProducts, type Catalog } from "../application/catalog.ts";
import { select, type Product } from "../domain/product.ts";
import { Illustration } from "./Illustration.tsx";
const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});
const defaults = { category: "", query: "", order: "original" };
export function Browse({ source }: { source: Catalog }) {
  const [items, setItems] = useState<Product[]>();
  const [error, setError] = useState(false);
  const [filters, update] = useState(defaults);
  const [selected, open] = useState<Product>();
  const dialog = useRef<HTMLDialogElement>(null);
  function reload() {
    setError(false);
    loadProducts(source)
      .then(setItems)
      .catch(() => setError(true));
  }
  useEffect(reload, [source]);
  const results = select(items ?? [], filters);
  return (
    <main>
      <header>
        Object Index <span>Collection 01</span>
      </header>
      <h1>
        Everyday tools<span>.</span>
      </h1>
      <div className="filters">
        <label>
          Search
          <input
            type="search"
            placeholder="Find an object"
            value={filters.query}
            onChange={(e) => update({ ...filters, query: e.target.value })}
          />
        </label>
        <label>
          Category
          <select
            value={filters.category}
            onChange={(e) => update({ ...filters, category: e.target.value })}
          >
            <option value="">All categories</option>
            {[...new Set(items?.map((p) => p.category))].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label>
          Sort by
          <select
            value={filters.order}
            onChange={(e) => update({ ...filters, order: e.target.value })}
          >
            <option value="original">Featured</option>
            <option value="low">Price ↑</option>
            <option value="high">Price ↓</option>
          </select>
        </label>
      </div>
      {error ? (
        <p role="alert">
          The catalog is unavailable. <button onClick={reload}>Retry</button>
        </p>
      ) : !items ? (
        <p role="status">Loading objects…</p>
      ) : (
        <>
          <div className="count">
            <span role="status">
              {results.length
                ? results.length + " objects"
                : "No matching products"}
            </span>
            <button onClick={() => update(defaults)}>Clear filters</button>
          </div>
          <div className="grid">
            {results.map((p) => (
              <article key={p.id}>
                <Illustration id={p.id} />
                <small>{p.category}</small>
                <h2>
                  <button
                    aria-haspopup="dialog"
                    onClick={() => {
                      open(p);
                      dialog.current?.showModal();
                    }}
                  >
                    {p.name}
                  </button>
                  <span>{currency.format(p.cents / 100)}</span>
                </h2>
              </article>
            ))}
          </div>
        </>
      )}
      <dialog ref={dialog} aria-labelledby="title">
        <h2 id="title">{selected?.name}</h2>
        <p>{selected?.description}</p>
        <button onClick={() => dialog.current?.close()}>Close</button>
      </dialog>
    </main>
  );
}

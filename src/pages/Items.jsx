import { useState } from "react";
import { items } from "../data/items";
import ItemCard from "../components/ItemCard";

export default function Items() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const filtered = items.filter(
    (item) =>
      item.name.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.area.toLowerCase().includes(q) ||
      item.bestTime.toLowerCase().includes(q)
  );

  return (
    <section>
      <h1>Items</h1>
      <div className="toolbar">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search places, category, or area..."
          aria-label="Search items"
        />
      </div>
      <p className="muted">
        Showing {filtered.length} of {items.length}
      </p>

      {filtered.length === 0 ? (
        <div className="status">Nothing found</div>
      ) : (
        <div className="grid">
          {filtered.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </section>
  );
}
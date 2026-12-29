import { useEffect, useMemo, useState } from "react";
import ItemList from "../components/ItemList.jsx";
import { getItems } from "../services/item.service.js";

const categories = ["Electronics", "ID Card", "Books", "Bags", "Accessories", "Other"];

export default function BrowseItems() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All reports");
  const [category, setCategory] = useState("All categories");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getItems()
      .then(setItems)
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false));
  }, []);

  const filteredItems = useMemo(() => items.filter((item) => {
    const matchesSearch = item.itemName.toLowerCase().includes(search.trim().toLowerCase());
    const matchesType = type === "All reports" || item.reportType === type;
    const matchesCategory = category === "All categories" || item.category === category;
    return matchesSearch && matchesType && matchesCategory;
  }), [items, search, type, category]);

  return (
    <section className="content-page">
      <div className="page-heading browse-heading">
        <div><p className="eyebrow">THE COMMUNITY BOARD</p><h1>Browse reports.</h1><p>Search the board and help an item find its way home.</p></div>
        <span className="result-count">{filteredItems.length} {filteredItems.length === 1 ? "report" : "reports"}</span>
      </div>
      <div className="filter-bar">
        <label className="search-field"><span aria-hidden="true">⌕</span><input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search item names…" aria-label="Search item names" /></label>
        <select value={type} onChange={(event) => setType(event.target.value)} aria-label="Filter by report type">
          <option>All reports</option><option>Lost</option><option>Found</option>
        </select>
        <select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Filter by category">
          <option>All categories</option>{categories.map((name) => <option key={name}>{name}</option>)}
        </select>
      </div>
      {error && <p className="inline-error" role="alert">Could not load reports: {error}</p>}
      {loading ? <div className="loading-state">Loading reports…</div> : <ItemList items={filteredItems} emptyMessage={error ? "Reports will appear here once the API is available." : "Nothing matches those filters. Try a different search."} />}
    </section>
  );
}

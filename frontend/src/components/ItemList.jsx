import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge.jsx";

function formatDate(value) {
  return new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(new Date(value));
}

export default function ItemList({ items, emptyMessage = "No reports found." }) {
  if (!items.length) {
    return <div className="empty-state"><span className="empty-icon">⌕</span><p>{emptyMessage}</p></div>;
  }

  return (
    <div className="item-grid">
      {items.map((item) => (
        <Link className="item-card" to={`/items/${item._id}`} key={item._id}>
          <div className="item-card-top">
            <span className={`type-label type-${item.reportType.toLowerCase()}`}>
              {item.reportType === "Lost" ? "Lost item" : "Found item"}
            </span>
            <StatusBadge status={item.status} />
          </div>
          <h3>{item.itemName}</h3>
          <p className="item-description">{item.description}</p>
          <div className="item-meta">
            <span>⌖ {item.location}</span>
            <span>{formatDate(item.reportDate)}</span>
          </div>
          <div className="item-card-bottom">
            <span>{item.category}</span>
            <span className="view-link">View details ↗</span>
          </div>
        </Link>
      ))}
    </div>
  );
}

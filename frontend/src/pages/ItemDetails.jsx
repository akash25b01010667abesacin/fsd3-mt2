import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import StatusBadge from "../components/StatusBadge.jsx";
import { deleteItem, getItem, updateItem } from "../services/item.service.js";

function formatDate(value) {
  return new Intl.DateTimeFormat("en", { dateStyle: "long" }).format(new Date(value));
}

export default function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getItem(id)
      .then(setItem)
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false));
  }, [id]);

  async function handleStatusChange(event) {
    const status = event.target.value;
    setSaving(true);
    setError("");
    try {
      setItem(await updateItem(id, { status }));
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!window.confirm("Delete this item report? This cannot be undone.")) return;
    setError("");
    try {
      await deleteItem(id);
      navigate("/items", { replace: true });
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  if (loading) return <div className="loading-state">Loading item details…</div>;
  if (!item) return <section className="content-page"><p className="inline-error" role="alert">{error || "Item report not found."}</p><Link className="text-link" to="/items">← Back to reports</Link></section>;

  return (
    <section className="content-page">
      <Link to="/items" className="back-link">← Back to reports</Link>
      <article className="detail-card">
        <div className="detail-topline">
          <span className={`type-label type-${item.reportType.toLowerCase()}`}>{item.reportType} item</span>
          <StatusBadge status={item.status} />
        </div>
        <h1>{item.itemName}</h1>
        <p className="detail-description">{item.description}</p>
        <div className="detail-facts">
          <div><span>Category</span><strong>{item.category}</strong></div>
          <div><span>Last seen / found</span><strong>{item.location}</strong></div>
          <div><span>Report date</span><strong>{formatDate(item.reportDate)}</strong></div>
        </div>
        <div className="contact-panel">
          <div><p className="eyebrow">REPORTED BY</p><strong>{item.studentName}</strong><span>Roll no. {item.rollNumber}</span></div>
          <a className="button button-primary" href={`mailto:${encodeURIComponent(item.contactEmail)}?subject=${encodeURIComponent(`Campus ${item.reportType.toLowerCase()} item: ${item.itemName}`)}`}>Contact student ↗</a>
        </div>
        <div className="detail-actions">
          <label className="status-control"><span>Update status</span><select value={item.status} onChange={handleStatusChange} disabled={saving}><option>Open</option><option>Claimed</option><option>Returned</option></select></label>
          {saving && <span className="saving-note">Saving…</span>}
          <button type="button" className="button button-danger" onClick={handleDelete}>Delete report</button>
        </div>
        {error && <p className="form-error" role="alert">{error}</p>}
      </article>
    </section>
  );
}

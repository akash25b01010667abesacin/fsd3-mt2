import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ItemList from "../components/ItemList.jsx";
import { getDashboard } from "../services/dashboard.service.js";
import { getItems } from "../services/item.service.js";

const stats = [
  { key: "totalReports", label: "Total reports", icon: "▤", tone: "stat-ink" },
  { key: "totalLost", label: "Lost items", icon: "⌕", tone: "stat-coral" },
  { key: "totalFound", label: "Found items", icon: "⌖", tone: "stat-green" },
  { key: "totalOpen", label: "Open reports", icon: "◷", tone: "stat-amber" },
  { key: "totalReturned", label: "Returned", icon: "✓", tone: "stat-blue" }
];

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [recentItems, setRecentItems] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([getDashboard(), getItems()])
      .then(([dashboard, items]) => {
        setSummary(dashboard);
        setRecentItems(items.slice(0, 3));
      })
      .catch((requestError) => setError(requestError.message));
  }, []);

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> CAMPUS COMMUNITY</p>
          <h1>Lost something?<br /><em>Let’s find it.</em></h1>
          <p className="hero-text">A little help from your campus community can go a long way. Report a missing item or help reunite something found with its owner.</p>
          <div className="hero-actions">
            <Link to="/report" className="button button-dark">Report an item <span aria-hidden="true">↗</span></Link>
            <Link to="/items" className="text-link">Browse reports <span aria-hidden="true">→</span></Link>
          </div>
          <div className="community-note"><span className="avatar-stack"><i>A</i><i>C</i><i>+</i></span><span>Neighbors helping neighbors.</span></div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="sun-shape" />
          <div className="art-note"><span>FOUND</span><strong>Good things<br />find their way<br />back.</strong><i>✳</i></div>
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="art-leaf leaf-one" /><div className="art-leaf leaf-two" />
          <span className="art-spark spark-one">✳</span><span className="art-spark spark-two">✦</span>
        </div>
      </section>

      <section className="stats-section">
        <div className="section-heading">
          <div><p className="eyebrow">THE BIG PICTURE</p><h2>A community that cares.</h2></div>
          <Link to="/items" className="text-link">All reports <span aria-hidden="true">→</span></Link>
        </div>
        {error && <p className="inline-error" role="alert">Could not load live report data: {error}</p>}
        <div className="stats-grid">
          {stats.map((stat) => (
            <article className={`stat-card ${stat.tone}`} key={stat.key}>
              <span className="stat-icon" aria-hidden="true">{stat.icon}</span>
              <strong>{summary ? summary[stat.key] : "—"}</strong>
              <span>{stat.label}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="recent-section">
        <div className="section-heading">
          <div><p className="eyebrow">FRESH OFF THE BOARD</p><h2>Recently reported</h2></div>
          <Link to="/items" className="text-link">See everything <span aria-hidden="true">→</span></Link>
        </div>
        {error ? <div className="empty-state"><p>Recent reports are unavailable until the API is connected.</p></div> : <ItemList items={recentItems} emptyMessage="No reports yet. Be the first to post one." />}
      </section>
    </>
  );
}

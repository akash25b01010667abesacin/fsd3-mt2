export default function StatusBadge({ status }) {
  const variant = status?.toLowerCase() || "open";
  return <span className={`status-badge status-${variant}`}>{status || "Open"}</span>;
}

const API_URL = import.meta.env.VITE_API_URL || "/api";

export async function getDashboard() {
  const response = await fetch(`${API_URL}/dashboard`);
  const body = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(body?.message || `Request failed (${response.status})`);
  }
  return body;
}
